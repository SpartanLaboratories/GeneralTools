package com.spartanlabs.testing.deterministic.generaltools.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.generaltools.build.GeneralToolsBuild
import com.spartanlabs.generaltools.build.requireWholeUpload
//endregion

//region 3. Utility / Catch-all
// 3.3 Third party
import org.gradle.api.GradleException
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import org.junit.jupiter.api.Assertions.assertDoesNotThrow
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.assertThrows
//endregion

/**
 * Deterministic-set coverage of [requireWholeUpload]: the same arguments always pass, or always fail with the same
 * text, which names what the upload would lack.
 */
class RequireWholeUploadTest {
    private fun registration(module: String) = ":$module:prepareMavenCentralPublishing"
    private fun staging(module: String) = ":$module:publishAllPublicationsToMavenCentralRepository"

    private val wholeUpload = GeneralToolsBuild.RELEASE_SET.flatMap { listOf(registration(it), staging(it)) }

    private fun refusal(
        scheduled: List<String>,
        excluded: List<String> = emptyList(),
        rebuildsDependencies: Boolean = true,
    ): String? =
        assertThrows<GradleException> { requireWholeUpload(scheduled, excluded, rebuildsDependencies) }.message

    private fun lacking(vararg modules: String): String =
        "This invocation uploads to Maven Central without the task that stages every publication of " +
            "${modules.toList()}. The modules are released together: run publishToMavenCentral on any one of them."

    @Test
    fun `an invocation that registers no module passes, whatever it leaves out`() {
        listOf(
            emptyList(),
            listOf(":GeneralTools-core:check", ":verifyComponentSet"),
            listOf(":GeneralTools-core:publishAllPublicationsToRehearsalRepository"),
        ).forEach { scheduled ->
            assertDoesNotThrow(
                { requireWholeUpload(scheduled, listOf("jvmTest"), rebuildsDependencies = false) },
                "for $scheduled",
            )
        }
    }

    @Test
    fun `an upload that stages every module and leaves nothing out passes`() {
        assertDoesNotThrow { requireWholeUpload(wholeUpload, emptyList(), rebuildsDependencies = true) }
    }

    @Test
    fun `an upload of one module is refused with the names of the others, in the set's order`() {
        val scheduled = listOf(registration("GeneralTools"), staging("GeneralTools"))

        assertEquals(lacking("GeneralTools-core", "GeneralTools-desktop"), refusal(scheduled))
    }

    @Test
    fun `a module registered by a single publication is refused as missing`() {
        val scheduled = wholeUpload - staging("GeneralTools-core") +
            ":GeneralTools-core:publishJvmPublicationToMavenCentralRepository"

        assertEquals(lacking("GeneralTools-core"), refusal(scheduled))
    }

    @Test
    fun `an upload that leaves a task out is refused with the name of the task`() {
        val publication = ":GeneralTools-core:publishJvmPublicationToMavenCentralRepository"

        assertEquals(
            "This invocation uploads to Maven Central and leaves out [$publication]. A release holds all that its " +
                "modules publish: run it without --exclude-task.",
            refusal(wholeUpload, excluded = listOf(publication)),
        )
    }

    @Test
    fun `an upload that does not rebuild what the modules take from one another is refused`() {
        assertEquals(
            "This invocation uploads to Maven Central without rebuilding what its modules take from one another. A " +
                "release is built from its sources: run it without --no-rebuild.",
            refusal(wholeUpload, rebuildsDependencies = false),
        )
    }
}
