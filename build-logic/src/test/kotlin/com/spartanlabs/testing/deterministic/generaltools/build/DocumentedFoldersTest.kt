package com.spartanlabs.testing.deterministic.generaltools.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.generaltools.build.documentedFolders
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Test
//endregion

/** Deterministic-set coverage of [documentedFolders]: the same file paths always give the same folders. */
class DocumentedFoldersTest {
    @Test
    fun `the pages at the top and those of a module without declarations document nothing`() {
        val files = listOf("index.html", "navigation.html", "search.html", "core/index.html", "core/navigation.html")

        assertEquals(emptyList<String>(), documentedFolders(files))
    }

    @Test
    fun `the folders with a page of a declaration are documented, each once and in alphabetical order`() {
        val files = listOf(
            "index.html", "desktop/index.html", "desktop/generaltools/screenshot.html",
            "core/index.html", "core/geometry/index.html", "core/geometry/-point/index.html",
        )

        assertEquals(listOf("core", "desktop"), documentedFolders(files))
    }

    @Test
    fun `scripts, styles and images are no pages`() {
        val files = listOf("scripts/main.js", "styles/style.css", "images/logo.svg")

        assertEquals(emptyList<String>(), documentedFolders(files))
    }
}
