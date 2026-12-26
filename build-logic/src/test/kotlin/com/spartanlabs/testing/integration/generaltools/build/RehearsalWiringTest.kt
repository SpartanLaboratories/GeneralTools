package com.spartanlabs.testing.integration.generaltools.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.generaltools.build.GeneralToolsBuild
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
// 3.3 Third party
import org.gradle.api.Project
import org.gradle.api.Task
import org.gradle.api.artifacts.repositories.MavenArtifactRepository
import org.gradle.api.publish.PublishingExtension
import org.gradle.api.publish.maven.MavenPublication
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import org.gradle.testfixtures.ProjectBuilder
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertFalse
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.BeforeEach
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.io.TempDir
//endregion

/**
 * Integration-set coverage of the publishing convention's rehearsal repository, with the convention applied by its id
 * to two child projects of a [ProjectBuilder] root, each with one Maven publication: the repository is the root
 * project's rehearsal directory, and every task that publishes to it depends on the shared cleanup, while no task that
 * publishes to Maven Central does so itself.
 */
class RehearsalWiringTest {
    @TempDir
    lateinit var directory: File

    private lateinit var root: Project
    private lateinit var core: Project
    private lateinit var desktop: Project

    @BeforeEach
    fun buildProjects() {
        root = ProjectBuilder.builder().withProjectDir(directory).withName("root").build()
        core = publishedChild("GeneralTools-core")
        desktop = publishedChild("GeneralTools-desktop")
    }

    private fun publishedChild(name: String): Project =
        published(ProjectBuilder.builder().withParent(root).withName(name).withProjectDir(File(directory, name)).build())

    private fun published(project: Project): Project {
        project.pluginManager.apply("generaltools.published-library")
        project.extensions.configure(PublishingExtension::class.java) {
            publications.create("probe", MavenPublication::class.java) {
                groupId = "probe"
                artifactId = project.name
                version = "1"
            }
        }
        return project
    }

    private fun Project.rehearsalRepositoryDirectory(): File {
        val repository = extensions.getByType(PublishingExtension::class.java).repositories
            .getByName(GeneralToolsBuild.REHEARSAL_REPOSITORY_NAME) as MavenArtifactRepository
        return File(repository.url)
    }

    private fun Project.dependenciesOf(taskName: String): Set<Task> {
        val task = tasks.getByName(taskName)
        return task.taskDependencies.getDependencies(task)
    }

    private fun cleanup(): Task = root.tasks.getByName(GeneralToolsBuild.REHEARSAL_CLEANUP_TASK)

    @Test
    fun `the rehearsal repository is the root project's rehearsal directory`() {
        val expected = File(root.layout.buildDirectory.get().asFile, GeneralToolsBuild.REHEARSAL_DIRECTORY)

        assertEquals(expected, core.rehearsalRepositoryDirectory())
    }

    @Test
    fun `every task that publishes to the rehearsal repository runs the shared cleanup first`() {
        assertTrue(cleanup() in core.dependenciesOf("publishProbePublicationToRehearsalRepository"))
        assertTrue(cleanup() in desktop.dependenciesOf("publishProbePublicationToRehearsalRepository"))
    }

    @Test
    fun `a task that publishes to Maven Central does not itself depend on the cleanup`() {
        assertFalse(cleanup() in core.dependenciesOf("publishProbePublicationToMavenCentralRepository"))
    }

    @Test
    fun `a root project that applies the convention itself publishes to its own rehearsal directory, after the cleanup`() {
        val single = published(
            ProjectBuilder.builder().withProjectDir(File(directory, "single")).withName("GeneralTools").build(),
        )
        val expected = File(single.layout.buildDirectory.get().asFile, GeneralToolsBuild.REHEARSAL_DIRECTORY)
        val singleCleanup = single.tasks.getByName(GeneralToolsBuild.REHEARSAL_CLEANUP_TASK)

        assertEquals(expected, single.rehearsalRepositoryDirectory())
        assertTrue(singleCleanup in single.dependenciesOf("publishProbePublicationToRehearsalRepository"))
    }
}
