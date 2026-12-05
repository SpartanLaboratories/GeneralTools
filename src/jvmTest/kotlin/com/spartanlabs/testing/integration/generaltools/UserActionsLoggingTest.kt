package com.spartanlabs.testing.integration.generaltools

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.generaltools.cropImage
import com.spartanlabs.generaltools.openInBrowser
import com.spartanlabs.generaltools.saveTo
import com.spartanlabs.generaltools.screenshotArea
import com.spartanlabs.generaltools.screenshotBrowser
import com.spartanlabs.generaltools.screenshotFull
import com.spartanlabs.generaltools.to
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.awt.image.BufferedImage
import java.io.File
import java.io.FileNotFoundException
import java.io.IOException
import java.nio.file.Files
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import ch.qos.logback.classic.Level
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFails
import kotlin.test.assertFailsWith
//endregion

/**
 * Level 3 (Integration) coverage for the logging of the `UserActions` functions through the real kotlin-logging ->
 * slf4j -> logback path: each logs its line or lines on the `com.spartanlabs.generaltools.UserActions` logger, the
 * name they logged under in 2.x, before the operation that can fail.
 *
 * No test opens a browser, moves the mouse or presses a key. The functions that drive the screen or the browser are
 * given input that fails after the log line, with a display or without one; `screenshotFull`, which takes no input,
 * takes only the full-screen capture that `UserActionsTest` already takes, and fails on its first AWT call without a
 * display. Every test passes on a machine with a display and on one without.
 */
class UserActionsLoggingTest {
    private val userActionsLogger = "com.spartanlabs.generaltools.UserActions"
    private val invalidAddress = "not a valid url"

    private fun sampleImage(): BufferedImage = BufferedImage(20, 20, BufferedImage.TYPE_INT_ARGB)

    private fun tempBasePath(prefix: String): String =
        File.createTempFile(prefix, "").apply { deleteOnExit() }.absolutePath

    /** Asserts [capture] holds exactly the [expected] events, in order, all on the UserActions logger. */
    private fun assertEvents(capture: LogCapture, vararg expected: Pair<Level, String>) {
        assertEquals(expected.map { it.first }, capture.events.map { it.level })
        assertEquals(List(expected.size) { userActionsLogger }, capture.events.map { it.loggerName })
        assertEquals(expected.map { it.second }, capture.events.map { it.formattedMessage })
    }

    @Test
    fun `cropImage logs the crop rectangle at DEBUG on the UserActions logger`() {
        LogCapture.attach(userActionsLogger).use { capture ->
            cropImage(sampleImage(), 5, 6, 7, 8)
            assertEvents(capture, Level.DEBUG to "Cropping image to x=5, y=6, width=7, height=8")
        }
    }

    @Test
    fun `cropImage logs the crop rectangle before it rejects an empty one`() {
        LogCapture.attach(userActionsLogger).use { capture ->
            assertFailsWith<IllegalArgumentException> { cropImage(sampleImage(), 3, 4, 0, 5) }
            assertEvents(capture, Level.DEBUG to "Cropping image to x=3, y=4, width=0, height=5")
        }
    }

    @Test
    fun `BufferedImage to logs the png path at DEBUG on the UserActions logger`() {
        val path = tempBasePath("user-actions-logging-test")
        LogCapture.attach(userActionsLogger).use { capture ->
            val saved = sampleImage() to path
            try {
                assertEvents(capture, Level.DEBUG to "Saving image to '$path.png'")
            } finally {
                saved.delete()
            }
        }
    }

    @Test
    fun `BufferedImage to logs the png path before it fails to write into a directory that does not exist`() {
        val missingDirectory = Files.createTempDirectory("user-actions-logging-missing").toFile().apply { delete() }
        val path = File(missingDirectory, "image").path
        LogCapture.attach(userActionsLogger).use { capture ->
            assertFailsWith<IOException> { sampleImage() to path }
            assertEvents(capture, Level.DEBUG to "Saving image to '$path.png'")
        }
    }

    @Test
    fun `File saveTo logs the source path and the png destination at DEBUG on the UserActions logger`() {
        val source = sampleImage() to tempBasePath("user-actions-logging-source")
        val destinationPath = tempBasePath("user-actions-logging-dest")
        try {
            LogCapture.attach(userActionsLogger).use { capture ->
                source saveTo destinationPath
                assertEvents(capture, Level.DEBUG to "Copying file '${source.path}' to '$destinationPath.png'")
            }
        } finally {
            source.delete()
            File("$destinationPath.png").delete()
        }
    }

    @Test
    fun `File saveTo logs the source path and the destination before it fails on a missing source`() {
        val missingSource = File.createTempFile("user-actions-logging-source", ".png").apply { delete() }
        val destinationPath = tempBasePath("user-actions-logging-dest")
        LogCapture.attach(userActionsLogger).use { capture ->
            assertFailsWith<FileNotFoundException> { missingSource saveTo destinationPath }
            assertEvents(capture, Level.DEBUG to "Copying file '${missingSource.path}' to '$destinationPath.png'")
        }
    }

    @Test
    fun `openInBrowser logs the address at DEBUG before it fails on an invalid URL`() {
        LogCapture.attach(userActionsLogger).use { capture ->
            // MalformedURLException with a display, HeadlessException without one; the browser is never reached.
            assertFails { openInBrowser(invalidAddress) }
            assertEvents(capture, Level.DEBUG to "Opening browser at address 'not a valid url'")
        }
    }

    @Test
    fun `screenshotBrowser logs at INFO and then the browser line before it fails on an invalid URL`() {
        LogCapture.attach(userActionsLogger).use { capture ->
            // Fails in openInBrowser, before the pause and before any capture.
            assertFails { screenshotBrowser(invalidAddress) }
            assertEvents(
                capture,
                Level.INFO to "Screenshotting browser at address 'not a valid url'",
                Level.DEBUG to "Opening browser at address 'not a valid url'",
            )
        }
    }

    @Test
    fun `screenshotArea logs the area at DEBUG before it rejects an empty one`() {
        LogCapture.attach(userActionsLogger).use { capture ->
            // IllegalArgumentException with a display, AWTException without one; nothing is captured either way.
            assertFails { screenshotArea(3, 4, 0, 5) }
            assertEvents(capture, Level.DEBUG to "Taking screenshot of area x=3, y=4, width=0, height=5")
        }
    }

    @Test
    fun `screenshotFull logs at DEBUG with a display or without one`() {
        LogCapture.attach(userActionsLogger).use { capture ->
            // The full-screen capture UserActionsTest takes with a display, a HeadlessException without one: the line
            // comes first either way, so the outcome is not asserted here.
            runCatching { screenshotFull() }
            assertEvents(capture, Level.DEBUG to "Taking full screen screenshot")
        }
    }
}
