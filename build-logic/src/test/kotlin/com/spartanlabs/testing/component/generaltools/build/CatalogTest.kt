package com.spartanlabs.testing.component.generaltools.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.generaltools.build.Catalog
import com.spartanlabs.generaltools.build.catalog
import com.spartanlabs.generaltools.build.languageFloor
//endregion

//region 2. Intended Function
import org.jetbrains.kotlin.gradle.dsl.KotlinVersion
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Optional
// 3.3 Third party
import org.gradle.api.GradleException
import org.gradle.api.Project
import org.gradle.api.artifacts.MinimalExternalModuleDependency
import org.gradle.api.artifacts.VersionCatalog
import org.gradle.api.artifacts.VersionCatalogsExtension
import org.gradle.api.artifacts.VersionConstraint
import org.gradle.api.provider.Provider
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import io.mockk.every
import io.mockk.mockk
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertSame
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.assertThrows
//endregion

/**
 * Component-set coverage of [Catalog], [catalog] and [languageFloor], with Gradle's catalog types mocked: a lookup that
 * hits returns the catalog's own entry, one that misses fails with the text that names what is missing and the catalog
 * file, and the language floor follows the pinned Kotlin floor.
 */
class CatalogTest {
    private val kotlinFloor = mockk<VersionConstraint> { every { requiredVersion } returns "2.2.0" }

    private fun projectWith(catalogs: VersionCatalogsExtension): Project =
        mockk { every { extensions.getByType(VersionCatalogsExtension::class.java) } returns catalogs }

    @Test
    fun `a version that the catalog holds is its required version`() {
        val libs = mockk<VersionCatalog> { every { findVersion("kotlin-floor") } returns Optional.of(kotlinFloor) }

        assertEquals("2.2.0", Catalog(libs).version("kotlin-floor"))
    }

    @Test
    fun `a version that the catalog lacks fails naming the alias and the file`() {
        val libs = mockk<VersionCatalog> { every { findVersion("nope") } returns Optional.empty() }

        val failure = assertThrows<GradleException> { Catalog(libs).version("nope") }
        assertEquals(
            "The version catalog `libs` has no version `nope`; add it to gradle/libs.versions.toml.",
            failure.message,
        )
    }

    @Test
    fun `the language floor is the major and minor version of kotlin-floor`() {
        val libs = mockk<VersionCatalog> { every { findVersion("kotlin-floor") } returns Optional.of(kotlinFloor) }

        assertEquals(KotlinVersion.KOTLIN_2_2, Catalog(libs).languageFloor)
    }

    @Test
    fun `a kotlin-floor of a version that the Kotlin plugin does not know fails`() {
        val unknown = mockk<VersionConstraint> { every { requiredVersion } returns "9.9.0" }
        val libs = mockk<VersionCatalog> { every { findVersion("kotlin-floor") } returns Optional.of(unknown) }

        assertThrows<IllegalArgumentException> { Catalog(libs).languageFloor }
    }

    @Test
    fun `a library that the catalog holds is the catalog's own provider`() {
        val logback = mockk<Provider<MinimalExternalModuleDependency>>()
        val libs = mockk<VersionCatalog> { every { findLibrary("logback-classic") } returns Optional.of(logback) }

        assertSame(logback, Catalog(libs).library("logback-classic"))
    }

    @Test
    fun `a library that the catalog lacks fails naming the alias and the file`() {
        val libs = mockk<VersionCatalog> { every { findLibrary("nope") } returns Optional.empty() }

        val failure = assertThrows<GradleException> { Catalog(libs).library("nope") }
        assertEquals(
            "The version catalog `libs` has no library `nope`; add it to gradle/libs.versions.toml.",
            failure.message,
        )
    }

    @Test
    fun `a project's catalog is the version catalog libs`() {
        val libs = mockk<VersionCatalog> { every { findVersion("kotlin-floor") } returns Optional.of(kotlinFloor) }
        val catalogs = mockk<VersionCatalogsExtension> { every { find("libs") } returns Optional.of(libs) }

        assertEquals("2.2.0", projectWith(catalogs).catalog.version("kotlin-floor"))
    }

    @Test
    fun `a project without the catalog libs fails naming it and the file`() {
        val catalogs = mockk<VersionCatalogsExtension> { every { find("libs") } returns Optional.empty() }

        val failure = assertThrows<GradleException> { projectWith(catalogs).catalog }
        assertEquals(
            "The build has no version catalog `libs`; the conventions read gradle/libs.versions.toml through it.",
            failure.message,
        )
    }
}
