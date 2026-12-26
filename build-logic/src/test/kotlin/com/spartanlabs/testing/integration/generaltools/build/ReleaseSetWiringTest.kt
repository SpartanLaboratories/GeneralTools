package com.spartanlabs.testing.integration.generaltools.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.generaltools.build.GeneralToolsBuild
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
// 3.3 Third party
import org.gradle.api.GradleException
import org.gradle.api.Project
import org.gradle.api.Task
import org.gradle.api.publish.PublishingExtension
import org.gradle.api.publish.maven.MavenPublication
import org.gradle.execution.plan.FinalizedExecutionPlan
import org.gradle.execution.plan.QueryableExecutionPlan
import org.gradle.execution.taskgraph.TaskExecutionGraphInternal
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import io.mockk.every
import io.mockk.mockk
import org.gradle.testfixtures.ProjectBuilder
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.BeforeEach
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.assertThrows
import org.junit.jupiter.api.io.TempDir
//endregion

/**
 * Integration-set coverage of the release set's wiring, with the conventions applied by their ids to a
 * [ProjectBuilder] root and to one child project per module of the set: an upload asked of any module stages every
 * module, and stages none before the root's component-set task has passed; that task publishes every module to the
 * rehearsal repository and compares what it then holds with the listing; and an upload of less than the whole set, or
 * one without a rebuild, stops before its first task.
 */
class ReleaseSetWiringTest {
    @TempDir
    lateinit var directory: File

    private lateinit var root: Project
    private lateinit var modules: List<Project>

    @BeforeEach
    fun buildProjects() {
        root = ProjectBuilder.builder().withProjectDir(directory).withName("root").build()
        root.pluginManager.apply("generaltools.release-set")
        modules = GeneralToolsBuild.RELEASE_SET.map(::child)
        modules.forEach { it.pluginManager.apply("generaltools.published-library") }
    }

    private fun child(name: String): Project =
        ProjectBuilder.builder().withParent(root).withName(name).withProjectDir(File(directory, name)).build()

    private fun Project.dependenciesOf(taskName: String): Set<Task> {
        val task = tasks.getByName(taskName)
        return task.taskDependencies.getDependencies(task)
    }

    private fun stagingTasks(): Set<Task> =
        modules.map { it.tasks.getByName("publishAllPublicationsToMavenCentralRepository") }.toSet()

    /**
     * The message that stops an invocation of [scheduled]. Gradle hands an invocation's tasks over in types of its own,
     * [TaskExecutionGraphInternal] and the plans it takes, which are not its API: a new version of it can change them.
     */
    private fun refusal(scheduled: Set<Task>): String {
        val contents = mockk<QueryableExecutionPlan> { every { tasks } returns scheduled }
        val plan = mockk<FinalizedExecutionPlan> { every { getContents() } returns contents }
        val graph = root.gradle.taskGraph as TaskExecutionGraphInternal
        return assertThrows<GradleException> { graph.populate(plan) }.message.orEmpty()
    }

    private fun wholeUpload(): Set<Task> =
        stagingTasks() + modules.map { it.tasks.getByName("prepareMavenCentralPublishing") }

    //region The upload's wiring
    @Test
    fun `an upload asked of any module stages every module and waits on no other upload`() {
        modules.forEach { module ->
            val upload = module.dependenciesOf("publishToMavenCentral")
            assertEquals(stagingTasks(), upload, "of ${module.name}")

            val release = module.dependenciesOf("publishAndReleaseToMavenCentral")
            val automatic = module.tasks.getByName("enableAutomaticMavenCentralPublishing")
            assertEquals(stagingTasks() + automatic, release, "of ${module.name}")
        }
    }

    @Test
    fun `a publishing module outside the release set is rejected`() {
        val stranger = child("stranger")

        val failure = assertThrows<Exception> { stranger.pluginManager.apply("generaltools.published-library") }
        // Gradle wraps the convention's exception in its own.
        assertTrue(
            generateSequence<Throwable>(failure) { it.cause }.any { ":stranger publishes" in it.message.orEmpty() },
            failure.stackTraceToString(),
        )
    }

    @Test
    fun `no publication is staged and no module registered before the component-set task has passed`() {
        modules.forEach { module ->
            module.extensions.configure(PublishingExtension::class.java) {
                publications.create("probe", MavenPublication::class.java)
            }
            val staging = module.dependenciesOf("publishProbePublicationToMavenCentralRepository")
            assertTrue(module.tasks.getByName("prepareMavenCentralPublishing") in staging, "of ${module.name}")

            val registration = module.dependenciesOf("prepareMavenCentralPublishing")
            assertEquals(setOf(root.tasks.getByName("verifyComponentSet")), registration, "of ${module.name}")
        }
    }
    //endregion

    //region The component-set task
    @Test
    fun `the component-set task publishes every module to the rehearsal repository first`() {
        val rehearsal = modules.map { it.tasks.getByName("publishAllPublicationsToRehearsalRepository") }.toSet()
        assertEquals(rehearsal, root.dependenciesOf("verifyComponentSet"))
    }

    @Test
    fun `the component-set task compares the rehearsal repository with the listing`() {
        root.group = "org.probe"
        root.version = "1.0"
        val repository = File(root.layout.buildDirectory.get().asFile, GeneralToolsBuild.REHEARSAL_DIRECTORY)
        val component = File(repository, "org/probe/tool/1.0").apply { mkdirs() }
        File(component, "tool-1.0.pom").writeText("<project/>")
        val listing = File(directory, "gradle/component-set.txt").apply { parentFile.mkdirs() }
        listing.writeText("tool: file .jar")

        val task = root.tasks.getByName("verifyComponentSet")
        // A ProjectBuilder project runs no build, so the test runs the task's actions itself.
        val failure = assertThrows<GradleException> { task.actions.forEach { it.execute(task) } }
        assertEquals(
            """
            $repository does not hold the components of $listing:
              missing: tool: file .jar
              not in the listing: tool: file .pom, not signed
            """.trimIndent(),
            failure.message,
        )
    }
    //endregion

    //region Refused uploads
    @Test
    fun `an upload of one module stops before its first task`() {
        val umbrella = modules.last()
        val scheduled = wholeUpload().filter { it.project == umbrella }.toSet()

        assertTrue("[GeneralTools-core, GeneralTools-desktop]" in refusal(scheduled))
    }

    @Test
    fun `an upload with --exclude-task stops before its first task`() {
        root.gradle.startParameter.setExcludedTaskNames(listOf("jvmTest"))

        assertTrue("leaves out [jvmTest]" in refusal(wholeUpload()))
    }

    @Test
    fun `an upload with --no-rebuild stops before its first task`() {
        root.gradle.startParameter.setBuildProjectDependencies(false)

        assertTrue("without rebuilding" in refusal(wholeUpload()))
    }
    //endregion
}
