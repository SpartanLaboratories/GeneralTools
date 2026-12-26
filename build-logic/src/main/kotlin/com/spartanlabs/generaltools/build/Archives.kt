package com.spartanlabs.generaltools.build

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.util.zip.ZipFile
// 3.3 Third party
import org.gradle.api.GradleException
//endregion

// Dokka writes these pages at the top of a reference, and at the top of each module's folder in a reference of several
// modules, whether or not it found anything to document.
//language=RegExp
private val framePage = Regex("""([^/]+/)?(index|navigation)\.html""")

/**
 * The files of a folder or an archive.
 *
 * @param container the folder, or the jar.
 * @return the files' paths relative to it, separated by `/`, in no particular order; folders are not among them.
 */
internal fun filesIn(container: File): List<String> =
    if (container.isDirectory) {
        container.walkTopDown().filter(File::isFile).map { it.relativeTo(container).invariantSeparatorsPath }.toList()
    } else {
        ZipFile(container).use { zip ->
            zip.entries().asSequence().filterNot { it.isDirectory }.map { it.name }.toList()
        }
    }

/**
 * The folders at the top of an API reference that hold pages of documented declarations.
 *
 * Pure: the same files always give the same folders.
 *
 * @param files the paths of the reference's files, separated by `/`.
 * @return the folders' names, sorted: one per module in a reference of several modules.
 */
internal fun documentedFolders(files: Collection<String>): List<String> =
    files.filter { it.endsWith(".html") && '/' in it && !framePage.matches(it) }
        .map { it.substringBefore('/') }
        .distinct()
        .sorted()

/**
 * Checks that an API reference of several modules documents each of them.
 *
 * @param reference the folder or the jar that holds the reference.
 * @param modules the modules' names, which are the names of their folders in it.
 * @throws GradleException naming the modules it holds no page of.
 */
fun requireReferenceOf(reference: File, modules: List<String>) {
    val missing = modules - documentedFolders(filesIn(reference)).toSet()
    if (missing.isNotEmpty()) throw GradleException("The API reference $reference holds no page of $missing.")
}

/**
 * Checks that a folded sources jar holds as many Kotlin files as the modules it is folded from.
 *
 * @param sourcesJar the jar.
 * @param sources the number of Kotlin source files those modules have.
 * @throws GradleException stating both numbers when they differ.
 */
fun requireFoldedSources(sourcesJar: File, sources: Int) {
    val folded = filesIn(sourcesJar).count { it.endsWith(".kt") }
    if (folded != sources) {
        throw GradleException("$sourcesJar holds $folded Kotlin files; the modules it is folded from have $sources.")
    }
}
