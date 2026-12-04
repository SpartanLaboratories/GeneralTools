package com.spartanlabs.testing.integration.generaltools

import ch.qos.logback.classic.Level
import com.spartanlabs.generaltools.asURL
import java.net.MalformedURLException
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith

/**
 * Level 3 (Integration) coverage for the logging of `asURL` through the real kotlin-logging -> slf4j -> logback
 * path: each call logs one DEBUG line with the text it was given on the `com.spartanlabs.generaltools.Misc` logger,
 * the name `asURL` logged under in 2.x, before it parses the text.
 */
class AsUrlLoggingTest {
    private val miscLogger = "com.spartanlabs.generaltools.Misc"

    @Test
    fun `asURL logs the text it parses at DEBUG on the Misc logger`() {
        LogCapture.attach(miscLogger).use { capture ->
            "https://www.example.com".asURL()
            val event = capture.events.single()
            assertEquals(Level.DEBUG, event.level)
            assertEquals(miscLogger, event.loggerName)
            assertEquals("Parsing 'https://www.example.com' as a URL", event.formattedMessage)
        }
    }

    @Test
    fun `asURL logs the text before it rejects an invalid URL`() {
        LogCapture.attach(miscLogger).use { capture ->
            assertFailsWith<MalformedURLException> { "not a valid url".asURL() }
            val event = capture.events.single()
            assertEquals(Level.DEBUG, event.level)
            assertEquals(miscLogger, event.loggerName)
            assertEquals("Parsing 'not a valid url' as a URL", event.formattedMessage)
        }
    }
}
