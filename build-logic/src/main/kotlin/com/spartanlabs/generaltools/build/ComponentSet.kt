package com.spartanlabs.generaltools.build

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.util.jar.JarFile
import javax.xml.parsers.DocumentBuilderFactory
import org.w3c.dom.Element
// 3.3 Third party
import groovy.json.JsonSlurper
import org.gradle.api.GradleException
//endregion

// What a repository holds beside a published file: its checksums, and its signature, which the file's own line reports.
//language=RegExp
private val besideAFile = Regex(""".+\.(md5|sha1|sha256|sha512|asc)""")

//region Comparison with the listing

/**
 * Checks that a repository holds exactly the published components that a listing states. Reads both in the calling
 * thread.
 *
 * @param repository the folder of a repository in Maven layout.
 * @param listing the file with the expected lines of [componentSet]; blank lines and lines that open with `#` are not
 * part of them.
 * @param group the group id of the components.
 * @param version their version.
 * @throws GradleException with every line that is missing, every line the listing does not hold, and every line it holds
 * more than once.
 * @throws java.io.IOException when the listing, a POM or a jar cannot be read.
 * @throws org.xml.sax.SAXException when a POM does not parse.
 * @throws groovy.json.JsonException when a Gradle module file cannot be read or does not parse.
 */
internal fun requireComponentSet(repository: File, listing: File, group: String, version: String) {
    val expected = listing.readLines().filterNot { it.isBlank() || it.startsWith('#') }
    val actual = componentSet(repository, group, version)
    val differences = (expected - actual.toSet()).map { "  missing: $it" } +
        (actual - expected.toSet()).map { "  not in the listing: $it" } +
        expected.groupBy { it }.filterValues { it.size > 1 }.keys.map { "  more than once in the listing: $it" }
    if (differences.isNotEmpty()) {
        throw GradleException(
            "$repository does not hold the components of $listing:\n" + differences.joinToString("\n"),
        )
    }
}

//endregion

//region The published components

/**
 * The published components of one group at one version, as text: one fact a line, each opening with the component's name.
 * The facts are the other versions of a component that the repository holds; its files and whether each is signed;
 * whether its jar holds classes, and the jar's `Automatic-Module-Name`; the folders its javadoc jar documents; each
 * variant in its Gradle module file that is not documentation, with its Java version, dependencies and constraints, and
 * with the coordinate it is published under when that is another one; and the dependencies its POM declares and those
 * it manages.
 *
 * Reads the repository in the calling thread.
 *
 * @param repository the folder of a repository in Maven layout.
 * @param group the group id.
 * @param version the version; the lines write it as `<version>`.
 * @return the lines, by component and then by their text, both in the order of the character codes, so that a capital
 * comes before every small letter; empty when the repository holds nothing of [group].
 * @throws java.io.IOException when a POM or a jar cannot be read.
 * @throws org.xml.sax.SAXException when a POM does not parse.
 * @throws groovy.json.JsonException when a Gradle module file cannot be read or does not parse.
 */
internal fun componentSet(repository: File, group: String, version: String): List<String> =
    File(repository, group.replace('.', '/')).listFiles(File::isDirectory).orEmpty().sortedBy { it.name }
        .flatMap { folder -> PublishedComponent(folder, version).facts().sorted().map { "${folder.name}: $it" } }

/** The component published in [artifactFolder] at [version]. Reads its files when [facts] is called. */
private class PublishedComponent(private val artifactFolder: File, private val version: String) {
    private val folder = File(artifactFolder, version)
    private val filePrefix = "${artifactFolder.name}-$version"

    fun facts(): List<String> = otherVersions() + files() + jar() + reference() + variants() + pom()

    private fun file(suffix: String): File? = File(folder, filePrefix + suffix).takeIf(File::isFile)

    private fun otherVersions(): List<String> =
        artifactFolder.listFiles(File::isDirectory).orEmpty().filter { it.name != version }
            .map { "also at version ${it.name}" }

    private fun files(): List<String> =
        folder.listFiles(File::isFile).orEmpty().filterNot { besideAFile.matches(it.name) }.map { file ->
            val signed = File(folder, "${file.name}.asc").isFile
            "file ${file.name.removePrefix(filePrefix)}${if (signed) "" else ", not signed"}"
        }

    private fun jar(): List<String> {
        val jar = file(".jar") ?: return emptyList()
        val classes = filesIn(jar).any { it.endsWith(".class") }
        val moduleName = JarFile(jar).use { it.manifest?.mainAttributes?.getValue("Automatic-Module-Name") }
        return listOfNotNull(
            if (classes) "jar with classes" else "jar without a class",
            moduleName?.let { "jar with Automatic-Module-Name $it" },
        )
    }

    private fun reference(): List<String> {
        val jar = file("-javadoc.jar") ?: return emptyList()
        // A reference without a page of a declaration gets a line too: no line at all would leave it unsaid.
        return documentedFolders(filesIn(jar)).ifEmpty { listOf("nothing") }.map { "javadoc jar documents $it" }
    }

    private fun variants(): List<String> {
        val module = file(".module") ?: return emptyList()
        // Without the documentation variants: the jars they publish have their lines as files, and their usage, which
        // is that of a runtime variant, would print each as one.
        return (JsonSlurper().parse(module) as Map<*, *>).maps("variants")
            .filterNot { it.map("attributes")["org.gradle.category"] == "documentation" }
            .flatMap(::variant)
    }

    private fun variant(variant: Map<*, *>): List<String> {
        val attributes = variant.map("attributes")
        val name = listOfNotNull(attributes["org.gradle.usage"], attributes["org.jetbrains.kotlin.platform.type"])
            .joinToString(" ")
        val java = attributes["org.gradle.jvm.version"]
        // The other component that holds the variant's files, as a multiplatform root component names for each target.
        val elsewhere = variant.map("available-at")
        return listOf(if (java == null) "variant $name" else "variant $name for Java $java") +
            listOf(elsewhere).filter { it.isNotEmpty() }.map { "variant $name is in ${gav(it, it["version"])}" } +
            variant.maps("dependencies").map { "variant $name depends on ${gav(it, requirement(it))}" } +
            variant.maps("dependencyConstraints").map { "variant $name constrains ${gav(it, requirement(it))}" }
    }

    // A version stated in any other way than Gradle's `require` prints whole, so a `strictly` cannot pass for one.
    private fun requirement(dependency: Map<*, *>): Any? =
        dependency.map("version").let { if (it.keys == setOf("requires")) it["requires"] else it }

    private fun gav(module: Map<*, *>, moduleVersion: Any?): String =
        gav(module["group"], module["module"], moduleVersion)

    private fun gav(group: Any?, name: Any?, moduleVersion: Any?): String =
        "$group:$name:${if (moduleVersion == version) "<version>" else moduleVersion}"

    private fun pom(): List<String> {
        val pom = file(".pom") ?: return emptyList()
        val project = DocumentBuilderFactory.newInstance().newDocumentBuilder().parse(pom).documentElement
        return project.children("dependencies", "dependency")
            .map { "pom depends on ${gav(it)}, ${it.text("scope") ?: "compile"}" } +   // Maven's own default
            project.children("dependencyManagement", "dependencies", "dependency").map { "pom manages ${gav(it)}" }
    }

    private fun gav(dependency: Element): String =
        gav(dependency.text("groupId"), dependency.text("artifactId"), dependency.text("version"))
}

//endregion

//region Reading JSON and XML

private fun Map<*, *>.map(key: String): Map<*, *> = this[key] as? Map<*, *> ?: emptyMap<Any, Any>()

private fun Map<*, *>.maps(key: String): List<Map<*, *>> = (this[key] as? List<*>).orEmpty().map { it as Map<*, *> }

/** The elements reached from this one by [path], one element name per level. */
private fun Element.children(vararg path: String): List<Element> =
    path.fold(listOf(this)) { parents, name ->
        parents.flatMap { parent ->
            (0 until parent.childNodes.length).map(parent.childNodes::item).filterIsInstance<Element>()
                .filter { it.tagName == name }
        }
    }

private fun Element.text(name: String): String? = children(name).firstOrNull()?.textContent?.trim()

//endregion
