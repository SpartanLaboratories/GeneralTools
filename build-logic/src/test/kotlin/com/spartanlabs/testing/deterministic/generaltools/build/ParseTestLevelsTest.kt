package com.spartanlabs.testing.deterministic.generaltools.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.generaltools.build.parseTestLevels
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertInstanceOf
import org.junit.jupiter.api.Test
//endregion

/**
 * Deterministic-set coverage of [parseTestLevels], the parsing of `-PtestLevel`: the same text always selects the same
 * sets in the same order, and an unknown set is the failure.
 */
class ParseTestLevelsTest {
    private val known = listOf("gating", "component", "deterministic")

    @Test
    fun `null input selects no set`() {
        assertEquals(emptyList<String>(), parseTestLevels(null, known).getOrNull())
    }

    @Test
    fun `empty and blank input select no set`() {
        listOf("", " ", " , ,", ",").forEach { raw ->
            assertEquals(emptyList<String>(), parseTestLevels(raw, known).getOrNull(), "for '$raw'")
        }
    }

    @Test
    fun `blank entries between known sets are ignored`() {
        assertEquals(listOf("gating", "component"), parseTestLevels("gating,,component, ,", known).getOrNull())
    }

    @Test
    fun `duplicates are dropped and the first occurrence's order is kept`() {
        assertEquals(
            listOf("component", "gating"),
            parseTestLevels("component,gating,component,gating", known).getOrNull(),
        )
    }

    @Test
    fun `known sets mixed with blanks, duplicates and padding are trimmed, deduplicated and kept in order`() {
        assertEquals(
            listOf("deterministic", "gating", "component"),
            parseTestLevels(" deterministic , ,gating,deterministic,, component ,gating", known).getOrNull(),
        )
    }

    @Test
    fun `an unknown set is the failure, with a message naming it and the known sets`() {
        val failure = assertInstanceOf(
            IllegalArgumentException::class.java,
            parseTestLevels("gating,nope", known).exceptionOrNull(),
        )
        assertEquals(
            "Unknown -PtestLevel [nope]; expected a comma-separated subset of [gating, component, deterministic]",
            failure.message,
        )
    }

    @Test
    fun `two unknown sets are both named in the message, in the order given`() {
        val failure = assertInstanceOf(
            IllegalArgumentException::class.java,
            parseTestLevels("nope,gating,other", known).exceptionOrNull(),
        )
        assertEquals(
            "Unknown -PtestLevel [nope, other]; expected a comma-separated subset of [gating, component, deterministic]",
            failure.message,
        )
    }

    @Test
    fun `an unknown set that repeats is named once`() {
        val failure = assertInstanceOf(
            IllegalArgumentException::class.java,
            parseTestLevels("nope,nope", known).exceptionOrNull(),
        )
        assertEquals(
            "Unknown -PtestLevel [nope]; expected a comma-separated subset of [gating, component, deterministic]",
            failure.message,
        )
    }

    @Test
    fun `a set named in another case is unknown`() {
        val failure = assertInstanceOf(
            IllegalArgumentException::class.java,
            parseTestLevels("Deterministic", known).exceptionOrNull(),
        )
        assertEquals(
            "Unknown -PtestLevel [Deterministic]; expected a comma-separated subset of [gating, component, deterministic]",
            failure.message,
        )
    }

    @Test
    fun `a padded unknown set is named trimmed`() {
        val failure = assertInstanceOf(
            IllegalArgumentException::class.java,
            parseTestLevels(" nope ", known).exceptionOrNull(),
        )
        assertEquals(
            "Unknown -PtestLevel [nope]; expected a comma-separated subset of [gating, component, deterministic]",
            failure.message,
        )
    }
}
