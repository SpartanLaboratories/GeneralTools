//region 3. Utility / Catch-all
// 3.3 Third party
import org.gradle.api.provider.Provider
import org.gradle.plugin.use.PluginDependency
//endregion

// The build's shared configuration: the generaltools.* convention plugins and their helpers in
// com.spartanlabs.generaltools.build. The root settings.gradle.kts includes this build under pluginManagement, so it is
// built before the main build's scripts compile. The main build's `check` runs its tests by test set.

plugins {
    `kotlin-dsl`
}

/**
 * The marker artifact of a catalog plugin alias: the dependency that puts the plugin on the conventions' classpath.
 *
 * @return the marker's coordinates, as `group:name:version`.
 */
fun Provider<PluginDependency>.marker(): Provider<String> =
    map { "${it.pluginId}:${it.pluginId}.gradle.plugin:${it.version.requiredVersion}" }

dependencies {
    // The plugins the conventions apply, at the version the catalog holds.
    implementation(libs.plugins.kotlin.jvm.marker())
    implementation(libs.plugins.kotlin.multiplatform.marker())
    implementation(libs.plugins.vanniktech.maven.publish.marker())
    implementation(libs.plugins.dokka.marker())

    // The tests of the build's own logic: JUnit 5, aligned by its BOM, and MockK for their mocks.
    testImplementation(platform(libs.junit.bom))
    testImplementation(libs.junit.jupiter)
    testImplementation(libs.mockk)
    testRuntimeOnly(libs.junit.platform.launcher)   // Gradle 9 no longer supplies the launcher
}

tasks.test { useJUnitPlatform() }

//region The test sets
// A test task for each named test set, `<set>Test`, runs the tests of that set alone: the main build's `check` runs
// those of the sets -PtestLevel selects, and `test` runs every set. The seven names are those of `testLevels` in
// TestLevels.kt, written here again because a build script cannot read its own build's sources; a set missing here
// fails every run that selects it.
// A set with no tests passes, as it does on the module's test tasks.
listOf("gating", "component", "integration", "deterministic", "e2e", "nonfunctional", "uat").forEach { set ->
    tasks.register<Test>("${set}Test") {
        group = "verification"
        description = "Runs build-logic's tests in the $set set."
        testClassesDirs = sourceSets.test.get().output.classesDirs
        classpath = sourceSets.test.get().runtimeClasspath
        useJUnitPlatform()
        filter {
            includeTestsMatching("com.spartanlabs.testing.$set.*")
            isFailOnNoMatchingTests = false
        }
    }
}
//endregion
