package com.spartanlabs.testing.integration.generaltools.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.generaltools.build.componentSet
import com.spartanlabs.generaltools.build.requireComponentSet
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.io.IOException
import java.util.jar.Attributes
import java.util.jar.JarEntry
import java.util.jar.JarOutputStream
import java.util.jar.Manifest
import org.xml.sax.SAXException
// 3.3 Third party
import groovy.json.JsonException
import org.gradle.api.GradleException
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import org.junit.jupiter.api.Assertions.assertDoesNotThrow
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.BeforeEach
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.assertThrows
import org.junit.jupiter.api.io.TempDir
//endregion

/**
 * Integration-set coverage of [componentSet] and [requireComponentSet] on a repository of one component, written to a
 * temporary directory: each published fact is a line, and each defect is a line that is missing or a line too many.
 */
class ComponentSetTest {
    //region The probe repository
    @TempDir
    lateinit var directory: File

    private lateinit var repository: File
    private lateinit var component: File

    private val complete = listOf(
        "tool: file -javadoc.jar",
        "tool: file .jar",
        "tool: file .module",
        "tool: file .pom",
        "tool: jar with Automatic-Module-Name probe.tool",
        "tool: jar with classes",
        "tool: javadoc jar documents tool",
        "tool: pom depends on probe:base:<version>, compile",
        "tool: pom depends on probe:log:<version>, runtime",
        "tool: pom manages probe:all:<version>",
        "tool: variant java-api jvm constrains probe:all:<version>",
        "tool: variant java-api jvm depends on probe:base:<version>",
        "tool: variant java-api jvm for Java 17",
        "tool: variant kotlin-api js",
        "tool: variant kotlin-api js is in probe:tool-js:<version>",
    )

    @BeforeEach
    fun publish() {
        repository = File(directory, "repository")
        component = File(repository, "org/probe/tool/1.0").apply { mkdirs() }
        jar("tool-1.0.jar", "probe.tool", "probe/Tool.class")
        jar("tool-1.0-javadoc.jar", null, "index.html", "tool/index.html", "tool/probe/index.html")
        write("tool-1.0.module", MODULE)
        write("tool-1.0.pom", POM)
        component.listFiles().orEmpty().forEach { File(component, "${it.name}.asc").writeText("signature") }
        component.listFiles().orEmpty().forEach { File(component, "${it.name}.sha1").writeText("checksum") }
        File(repository, "org/probe/tool/maven-metadata.xml").writeText("")
    }

    private fun write(name: String, text: String) = File(component, name).writeText(text)

    private fun jar(name: String, moduleName: String?, vararg entries: String) {
        val manifest = Manifest().apply {
            mainAttributes[Attributes.Name.MANIFEST_VERSION] = "1.0"
            moduleName?.let { mainAttributes.putValue("Automatic-Module-Name", it) }
        }
        JarOutputStream(File(component, name).outputStream(), manifest).use { jar ->
            entries.forEach { jar.putNextEntry(JarEntry(it)); jar.closeEntry() }
        }
    }

    private fun listing(vararg lines: String): File =
        File(directory, "listing.txt").apply { writeText(lines.joinToString("\n")) }

    private fun lines(): List<String> = componentSet(repository, "org.probe", "1.0")

    private fun refusal(listing: File): String? =
        assertThrows<GradleException> { requireComponentSet(repository, listing, "org.probe", "1.0") }.message
    //endregion

    //region The lines of a component
    @Test
    fun `a complete component is one line per fact`() {
        assertEquals(complete, lines())
    }

    @Test
    fun `a repository without the group holds nothing`() {
        assertEquals(emptyList<String>(), componentSet(repository, "org.other", "1.0"))
    }

    @Test
    fun `a file without a signature says so`() {
        File(component, "tool-1.0.module.asc").delete()

        assertEquals(listOf("tool: file .module, not signed"), lines() - complete.toSet())
    }

    @Test
    fun `a jar without a class or a module name, and a javadoc jar without pages, say so`() {
        jar("tool-1.0.jar", null)
        jar("tool-1.0-javadoc.jar", null, "index.html", "navigation.html")

        assertEquals(
            listOf("tool: jar without a class", "tool: javadoc jar documents nothing"),
            lines() - complete.toSet(),
        )
        assertEquals(
            listOf(
                "tool: jar with Automatic-Module-Name probe.tool",
                "tool: jar with classes",
                "tool: javadoc jar documents tool",
            ),
            complete - lines().toSet(),
        )
    }

    @Test
    fun `a constraint that is no plain requirement prints whole`() {
        val constraint = """"module":"all","version":{"requires""""
        write("tool-1.0.module", MODULE.replace(constraint, constraint.replace("requires", "strictly")))

        assertEquals(
            listOf("tool: variant java-api jvm constrains probe:all:{strictly=1.0}"),
            lines() - complete.toSet(),
        )
    }

    @Test
    fun `a POM dependency without a scope is a compile one`() {
        write("tool-1.0.pom", POM.replace("<scope>compile</scope>", ""))

        assertEquals(complete, lines())
    }

    @Test
    fun `a POM or a module file that does not parse fails with the parser's own exception`() {
        write("tool-1.0.pom", "<project>")
        assertThrows<SAXException> { lines() }

        write("tool-1.0.pom", POM)
        write("tool-1.0.module", "{")
        assertThrows<JsonException> { lines() }
    }

    @Test
    fun `components follow one another by name`() {
        listOf("bag", "Zip").forEach { name ->   // a capital sorts first here and last in what Windows lists
            File(repository, "org/probe/$name/1.0").mkdirs()
            File(repository, "org/probe/$name/1.0/$name-1.0.pom").writeText("<project/>")
        }

        assertEquals(listOf("Zip: file .pom, not signed", "bag: file .pom, not signed") + complete, lines())
    }

    @Test
    fun `another version of a component is a line of its own`() {
        File(repository, "org/probe/tool/0.9").mkdirs()

        assertEquals(listOf("tool: also at version 0.9"), lines() - complete.toSet())
    }
    //endregion

    //region Comparison with the listing
    @Test
    fun `a repository that matches the listing passes, comments and blank lines aside`() {
        val listing = listing("# The probe's component.", "", *complete.toTypedArray())

        assertDoesNotThrow { requireComponentSet(repository, listing, "org.probe", "1.0") }
    }

    @Test
    fun `a repository that differs from the listing fails with each line that is missing or too many`() {
        File(repository, "org/probe/extra/1.0").mkdirs()
        File(repository, "org/probe/extra/1.0/extra-1.0.pom").writeText("<project/>")
        val listing = listing(*complete.toTypedArray(), "tool: file -sources.jar")

        assertEquals(
            """
            $repository does not hold the components of $listing:
              missing: tool: file -sources.jar
              not in the listing: extra: file .pom, not signed
            """.trimIndent(),
            refusal(listing),
        )
    }

    @Test
    fun `a listing that holds a line twice fails with that line`() {
        val listing = listing(*complete.toTypedArray(), "tool: file .jar")

        assertEquals(
            """
            $repository does not hold the components of $listing:
              more than once in the listing: tool: file .jar
            """.trimIndent(),
            refusal(listing),
        )
    }

    @Test
    fun `a listing that cannot be read fails with the reader's own exception`() {
        val absent = File(directory, "absent.txt")

        assertThrows<IOException> { requireComponentSet(repository, absent, "org.probe", "1.0") }
    }
    //endregion

    //region The probe's module file and POM
    private companion object {
        // @formatter:off
        //language=JSON
        val MODULE = """
            {"variants":[
              {"attributes":{"org.gradle.usage":"java-api","org.gradle.jvm.version":17,
                             "org.jetbrains.kotlin.platform.type":"jvm"},
               "dependencies":[{"group":"probe","module":"base","version":{"requires":"1.0"}}],
               "dependencyConstraints":[{"group":"probe","module":"all","version":{"requires":"1.0"}}]},
              {"attributes":{"org.gradle.usage":"kotlin-api","org.jetbrains.kotlin.platform.type":"js"},
               "available-at":{"group":"probe","module":"tool-js","version":"1.0"}},
              {"attributes":{"org.gradle.category":"documentation","org.gradle.usage":"java-runtime"}}
            ]}
        """.trimIndent()
        //language=XML
        val POM = """
            <project>
              <dependencyManagement><dependencies>
                <dependency><groupId>probe</groupId><artifactId>all</artifactId><version>1.0</version></dependency>
              </dependencies></dependencyManagement>
              <dependencies>
                <dependency><groupId>probe</groupId><artifactId>base</artifactId><version>1.0</version>
                  <scope>compile</scope></dependency>
                <dependency><groupId>probe</groupId><artifactId>log</artifactId><version>1.0</version>
                  <scope>runtime</scope></dependency>
              </dependencies>
            </project>
        """.trimIndent()
        // @formatter:on
    }
    //endregion
}
