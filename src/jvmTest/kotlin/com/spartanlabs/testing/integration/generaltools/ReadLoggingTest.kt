package com.spartanlabs.testing.integration.generaltools

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.generaltools.read
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.io.FileNotFoundException
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import ch.qos.logback.classic.Level
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
//endregion

/**
 * Level 3 (Integration) coverage for the logging of `read` through the real kotlin-logging -> slf4j -> logback
 * path: a read logs the path and then the line count, both at DEBUG on the `com.spartanlabs.generaltools.Misc`
 * logger, the name `read` logged under in 2.x. The path is logged before the file is opened.
 */
class ReadLoggingTest {
    private val miscLogger = "com.spartanlabs.generaltools.Misc"

    @Test
    fun `read logs the path and then the line count at DEBUG on the Misc logger`() {
        val file = File.createTempFile("misc-logging-test", ".txt").apply { deleteOnExit() }
        file.writeText("line one\nline two\nline three")
        LogCapture.attach(miscLogger).use { capture ->
            read(file.absolutePath)
            assertEquals(listOf(Level.DEBUG, Level.DEBUG), capture.events.map { it.level })
            assertEquals(listOf(miscLogger, miscLogger), capture.events.map { it.loggerName })
            assertEquals(
                listOf(
                    "Reading file at path '${file.absolutePath}'",
                    "Read 3 line(s) from '${file.absolutePath}'",
                ),
                capture.events.map { it.formattedMessage },
            )
        }
    }

    @Test
    fun `read logs only the path of a file that cannot be opened`() {
        val missing = File.createTempFile("misc-logging-test", ".txt").apply { delete() }
        LogCapture.attach(miscLogger).use { capture ->
            assertFailsWith<FileNotFoundException> { read(missing.absolutePath) }
            val event = capture.events.single()
            assertEquals(Level.DEBUG, event.level)
            assertEquals(miscLogger, event.loggerName)
            assertEquals("Reading file at path '${missing.absolutePath}'", event.formattedMessage)
        }
    }
}
