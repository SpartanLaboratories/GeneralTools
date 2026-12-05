package com.spartanlabs.testing.integration.generaltools

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.generaltools.asURL
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.net.MalformedURLException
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
