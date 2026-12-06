package com.spartanlabs.testing.integration.generaltools.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.generaltools.build.GeneralToolsBuild
import com.spartanlabs.generaltools.build.rehearsalDirectory
import com.spartanlabs.generaltools.build.sharedRehearsalCleanup
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
// 3.3 Third party
import org.gradle.api.DefaultTask
import org.gradle.api.InvalidUserDataException
import org.gradle.api.Project
import org.gradle.api.tasks.Delete
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import org.gradle.testfixtures.ProjectBuilder
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertNull
import org.junit.jupiter.api.Assertions.assertSame
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.BeforeEach
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.assertThrows
import org.junit.jupiter.api.io.TempDir
//endregion

/**
 * Integration-set coverage of [sharedRehearsalCleanup] and [rehearsalDirectory] on Gradle's own project model: a root
 * project with two child projects, the shape of a build with several published modules, built by [ProjectBuilder] in a
 * temporary directory.
 */
class SharedRehearsalCleanupTest {
    @TempDir
    lateinit var directory: File

    private lateinit var root: Project
    private lateinit var core: Project
    private lateinit var desktop: Project

    @BeforeEach
    fun buildProjects() {
        root = ProjectBuilder.builder().withProjectDir(directory).withName("root").build()
        core = child("core")
        desktop = child("desktop")
    }

    private fun child(name: String): Project =
        ProjectBuilder.builder().withParent(root).withName(name).withProjectDir(File(directory, name)).build()

    private fun rootRehearsalDirectory(): File =
        File(root.layout.buildDirectory.get().asFile, GeneralToolsBuild.REHEARSAL_DIRECTORY)

    @Test
    fun `two projects that ask get one task, registered on the root project`() {
        val first = core.sharedRehearsalCleanup()
        val second = desktop.sharedRehearsalCleanup()

        assertSame(first.get(), second.get())
        assertEquals(
            listOf(GeneralToolsBuild.REHEARSAL_CLEANUP_TASK),
            root.tasks.withType(Delete::class.java).names.toList(),
        )
        assertNull(core.tasks.findByName(GeneralToolsBuild.REHEARSAL_CLEANUP_TASK))
        assertNull(desktop.tasks.findByName(GeneralToolsBuild.REHEARSAL_CLEANUP_TASK))
    }

    @Test
    fun `the root project and a child that ask get one task, registered on the root project`() {
        val first = root.sharedRehearsalCleanup()
        val second = core.sharedRehearsalCleanup()

        assertSame(first.get(), second.get())
        assertEquals(
            listOf(GeneralToolsBuild.REHEARSAL_CLEANUP_TASK),
            root.tasks.withType(Delete::class.java).names.toList(),
        )
        assertNull(core.tasks.findByName(GeneralToolsBuild.REHEARSAL_CLEANUP_TASK))
    }

    @Test
    fun `the task deletes the rehearsal directory and nothing else`() {
        assertEquals(setOf(rootRehearsalDirectory()), core.sharedRehearsalCleanup().get().targetFiles.files)
    }

    @Test
    fun `a child project's rehearsal directory is under the root project's build directory`() {
        assertEquals(rootRehearsalDirectory(), core.rehearsalDirectory.get().asFile)
        assertEquals(rootRehearsalDirectory(), desktop.rehearsalDirectory.get().asFile)
    }

    @Test
    fun `a task of another type under the cleanup's name is rejected`() {
        root.tasks.register(GeneralToolsBuild.REHEARSAL_CLEANUP_TASK, DefaultTask::class.java)

        val failure = assertThrows<InvalidUserDataException> { core.sharedRehearsalCleanup() }
        assertTrue(GeneralToolsBuild.REHEARSAL_CLEANUP_TASK in failure.message.orEmpty(), failure.message)
    }
}
