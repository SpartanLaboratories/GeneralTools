//region 3. Utility / Catch-all
// 3.3 Third party
import org.gradle.api.provider.Provider
import org.gradle.plugin.use.PluginDependency
//endregion

plugins {
    `kotlin-dsl`
}

/** The marker artifact of a catalog plugin alias: the dependency that puts the plugin on the conventions' classpath. */
fun Provider<PluginDependency>.marker(): Provider<String> =
    map { "${it.pluginId}:${it.pluginId}.gradle.plugin:${it.version.requiredVersion}" }

dependencies {
    // The plugins the conventions apply, at the version the catalog holds.
    implementation(libs.plugins.kotlin.multiplatform.marker())
    implementation(libs.plugins.vanniktech.maven.publish.marker())
    implementation(libs.plugins.dokka.marker())

    // The tests of the build's own logic: JUnit 5, aligned by its BOM.
    testImplementation(platform(libs.junit.bom))
    testImplementation(libs.junit.jupiter)
    testRuntimeOnly(libs.junit.platform.launcher)   // Gradle 9 no longer supplies the launcher
}

tasks.test { useJUnitPlatform() }
