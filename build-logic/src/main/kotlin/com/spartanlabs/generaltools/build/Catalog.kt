package com.spartanlabs.generaltools.build

//region 2. Intended Function
import org.jetbrains.kotlin.gradle.dsl.KotlinVersion
//endregion

//region 3. Utility / Catch-all
// 3.3 Third party
import org.gradle.api.GradleException
import org.gradle.api.Project
import org.gradle.api.artifacts.MinimalExternalModuleDependency
import org.gradle.api.artifacts.VersionCatalog
import org.gradle.api.artifacts.VersionCatalogsExtension
import org.gradle.api.provider.Provider
//endregion

private const val CATALOG_NAME = "libs"
private const val CATALOG_FILE = "gradle/libs.versions.toml"

/**
 * The version catalog `libs`, looked up by alias; a lookup that misses fails naming the alias it missed.
 *
 * Internal tooling: not part of the library's API.
 *
 * @param delegate the catalog the lookups read.
 */
internal class Catalog(private val delegate: VersionCatalog) {

    /**
     * The version the catalog holds under [alias].
     *
     * @param alias the name of an entry of the catalog's `[versions]` table.
     * @return the required version of [alias].
     * @throws GradleException when the catalog has no such version; the message names the alias and the catalog file.
     */
    fun version(alias: String): String =
        delegate.findVersion(alias).orElseThrow { missing("version", alias) }.requiredVersion

    /**
     * The library the catalog holds under [alias], with its version.
     *
     * @param alias the name of an entry of the catalog's `[libraries]` table.
     * @return the library [alias] with its version, ready to pass to a dependency declaration.
     * @throws GradleException when the catalog has no such library; the message names the alias and the catalog file.
     */
    fun library(alias: String): Provider<MinimalExternalModuleDependency> =
        delegate.findLibrary(alias).orElseThrow { missing("library", alias) }

    private fun missing(kind: String, alias: String): GradleException =
        GradleException("The version catalog `$CATALOG_NAME` has no $kind `$alias`; add it to $CATALOG_FILE.")
}

/**
 * The project's version catalog `libs`, the one the module scripts read through the generated accessors.
 *
 * @throws GradleException when the project has no catalog named `libs`: a build-configuration error.
 */
internal val Project.catalog: Catalog
    get() {
        val catalogs = extensions.getByType(VersionCatalogsExtension::class.java)
        return Catalog(catalogs.find(CATALOG_NAME).orElseThrow { noCatalog() })
    }

/**
 * The language and API version every module compiles with: the `major.minor` of the catalog version `kotlin-floor`, whose
 * whole value is the `kotlin-stdlib` the modules require.
 *
 * @throws GradleException when the catalog has no version `kotlin-floor`.
 * @throws IllegalArgumentException when the applied Kotlin Gradle plugin knows no such language version.
 */
internal val Catalog.languageFloor: KotlinVersion
    get() = KotlinVersion.fromVersion(version("kotlin-floor").substringBeforeLast('.'))

private fun noCatalog(): GradleException =
    GradleException("The build has no version catalog `$CATALOG_NAME`; the conventions read $CATALOG_FILE through it.")
