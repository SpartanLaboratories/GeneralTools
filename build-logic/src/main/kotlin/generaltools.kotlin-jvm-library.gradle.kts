//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.generaltools.build.GeneralToolsBuild
import com.spartanlabs.generaltools.build.catalog
import com.spartanlabs.generaltools.build.languageFloor
//endregion

//region 2. Intended Function
import com.vanniktech.maven.publish.JavadocJar
import com.vanniktech.maven.publish.KotlinJvm
import com.vanniktech.maven.publish.SourcesJar
import org.jetbrains.kotlin.gradle.dsl.abi.ExperimentalAbiValidation
//endregion

// The convention of a Kotlin/JVM library that publishes to Maven Central: the pins, the API proof, the shared
// dependencies and the platform's publication. A module adds only its own dependencies, coordinates and POM text.

plugins {
    // configure(...) below needs the Kotlin plugin applied; the plugins block applies it before the body runs.
    id("org.jetbrains.kotlin.jvm")
    id("generaltools.published-library")
    id("generaltools.test-sets")
}

kotlin {
    // Also the class-file target and the org.gradle.jvm.version the module publishes.
    jvmToolchain(GeneralToolsBuild.JAVA_FLOOR)
    // Strict explicit API: a declaration is public only on purpose. The test source set is not subject to it.
    explicitApi()

    compilerOptions {
        val languageFloor = project.catalog.languageFloor
        languageVersion.set(languageFloor)
        apiVersion.set(languageFloor)
    }

    // The Kotlin plugin's own check of the public API. It is experimental in this version, hence the opt-in.
    @OptIn(ExperimentalAbiValidation::class)
    abiValidation()
}

dependencies {
    // The plugin adds the compiler's own stdlib unless the module declares one, and a consumer at the floor cannot read it.
    api(project.catalog.library("kotlin-stdlib-floor"))
    testImplementation(kotlin("test"))
    // Logback is only needed to actually see log output while running the tests.
    testImplementation(project.catalog.library("logback-classic"))
}

tasks.withType<Test>().configureEach { useJUnitPlatform() }   // tests run on the JUnit 5 platform

mavenPublishing {
    configure(
        KotlinJvm(
            javadocJar = JavadocJar.Dokka(GeneralToolsBuild.DOKKA_PUBLICATION_TASK),
            sourcesJar = SourcesJar.Sources(),
        ),
    )
}
