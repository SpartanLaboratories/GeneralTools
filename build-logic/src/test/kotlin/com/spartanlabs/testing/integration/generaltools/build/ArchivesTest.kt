package com.spartanlabs.testing.integration.generaltools.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.generaltools.build.requireFoldedSources
import com.spartanlabs.generaltools.build.requireReferenceOf
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.io.IOException
import java.util.zip.ZipEntry
import java.util.zip.ZipOutputStream
// 3.3 Third party
import org.gradle.api.GradleException
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import org.junit.jupiter.api.Assertions.assertDoesNotThrow
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.assertThrows
import org.junit.jupiter.api.io.TempDir
//endregion

/**
 * Integration-set coverage of [requireReferenceOf] and [requireFoldedSources] on folders and jars written to a temporary
 * directory: complete content passes, content that lacks a module's part fails naming what is wrong, and a path that is
 * neither a folder nor an archive fails as it is read.
 */
class ArchivesTest {
    @TempDir
    lateinit var directory: File

    private fun jar(vararg entries: String): File = File(directory, "probe.jar").also { file ->
        ZipOutputStream(file.outputStream()).use { zip ->
            entries.forEach { zip.putNextEntry(ZipEntry(it)); zip.closeEntry() }
        }
    }

    private fun folder(vararg files: String): File = File(directory, "html").also { folder ->
        files.forEach { path -> File(folder, path).apply { parentFile.mkdirs() }.writeText("") }
    }

    @Test
    fun `a reference with pages of every module passes, as a folder and as a jar`() {
        val files = arrayOf("index.html", "core/index.html", "core/a/b.html", "desktop/index.html", "desktop/a/c.html")

        assertDoesNotThrow { requireReferenceOf(folder(*files), listOf("core", "desktop")) }
        assertDoesNotThrow { requireReferenceOf(jar(*files), listOf("core", "desktop")) }
    }

    @Test
    fun `a reference without a page of one module fails naming it`() {
        val reference = folder("index.html", "core/index.html", "core/a/b.html", "desktop/index.html")

        val failure = assertThrows<GradleException> { requireReferenceOf(reference, listOf("core", "desktop")) }
        assertEquals("The API reference $reference holds no page of [desktop].", failure.message)
    }

    @Test
    fun `a sources jar with as many Kotlin files as its modules passes`() {
        val sources = jar("META-INF/MANIFEST.MF", "commonMain/", "commonMain/A.kt", "jvmMain/B.kt", "generaltools/C.kt")

        assertDoesNotThrow { requireFoldedSources(sources, 3) }
    }

    @Test
    fun `a sources jar with a file too few or too many fails with both numbers`() {
        val sources = jar("commonMain/A.kt", "generaltools/C.kt")

        listOf(3, 1).forEach { expected ->
            val failure = assertThrows<GradleException> { requireFoldedSources(sources, expected) }
            assertEquals("$sources holds 2 Kotlin files; the modules it is folded from have $expected.", failure.message)
        }
    }

    @Test
    fun `a path that is neither a folder nor an archive fails with the reader's own exception`() {
        val text = File(directory, "notes.txt").apply { writeText("text") }

        listOf(text, File(directory, "absent.jar")).forEach { path ->
            assertThrows<IOException>("for $path") { requireFoldedSources(path, 0) }
        }
    }
}
