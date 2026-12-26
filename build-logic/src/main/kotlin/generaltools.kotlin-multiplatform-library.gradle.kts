//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.generaltools.build.GeneralToolsBuild
import com.spartanlabs.generaltools.build.catalog
import com.spartanlabs.generaltools.build.languageFloor
//endregion

//region 2. Intended Function
import com.vanniktech.maven.publish.JavadocJar
import com.vanniktech.maven.publish.KotlinMultiplatform
import com.vanniktech.maven.publish.SourcesJar
import org.jetbrains.kotlin.gradle.ExperimentalWasmDsl
import org.jetbrains.kotlin.gradle.dsl.JvmTarget
import org.jetbrains.kotlin.gradle.dsl.abi.ExperimentalAbiValidation
//endregion

//region 3. Utility / Catch-all
// 3.3 Third party
import org.gradle.api.attributes.java.TargetJvmVersion
import org.gradle.api.tasks.testing.Test
//endregion

// The convention of a Kotlin Multiplatform library that publishes to Maven Central: the targets, the pins, the API proof,
// the shared dependencies and the platform's publication. A module adds only its own dependencies, coordinates and POM text.

plugins {
    // configure(...) below needs the Kotlin plugin applied; the plugins block applies it before the body runs.
    // java-library cannot be applied beside it (an error on Gradle 8.7 and later).
    id("org.jetbrains.kotlin.multiplatform")
    id("generaltools.published-library")
    id("generaltools.test-sets")
}

//region Compatibility floors
// One catalog version, kotlin-floor, is both the language/API pin (its major.minor) and common code's kotlin-stdlib requirement.
val languageFloor = project.catalog.languageFloor
val jvmFloor = GeneralToolsBuild.JAVA_FLOOR
//endregion

kotlin {
    jvmToolchain(jvmFloor)
    // Strict explicit API: a declaration is public only on purpose. Test source sets are not subject to it.
    explicitApi()

    //region Pins
    // Metadata and API checks follow the floor on every target. The js/wasmJs ABI version follows the compiler instead
    // (the catalog's kotlin version), so web consumers need that version's major.minor or newer; coreLibrariesVersion is
    // NOT lowered because the web compilers reject an older stdlib klib.
    compilerOptions {
        languageVersion.set(languageFloor)
        apiVersion.set(languageFloor)
    }
    //endregion

    //region Targets
    jvm {
        compilerOptions { jvmTarget.set(JvmTarget.fromTarget(jvmFloor.toString())) }
        // A multiplatform JVM publication declares no org.gradle.jvm.version; declare it so a JVM 11 consumer
        // fails at resolution rather than with UnsupportedClassVersionError.
        attributes { attribute(TargetJvmVersion.TARGET_JVM_VERSION_ATTRIBUTE, jvmFloor) }
    }
    // A web target names its output after the artifact. The plugin's default would put the root project's name before it.
    js {
        outputModuleName.set(project.name)
        nodejs()
    }
    // The Kotlin plugin still marks its Wasm targets experimental, hence the opt-in.
    @OptIn(ExperimentalWasmDsl::class)
    wasmJs {
        outputModuleName.set(project.name)
        nodejs()
    }
    //endregion

    //region API proof
    // The Kotlin plugin's own check of the public API. It is experimental in this version, hence the opt-in.
    @OptIn(ExperimentalAbiValidation::class)
    abiValidation()
    //endregion

    //region Dependencies by source set
    sourceSets {
        // The web targets take the compiler's stdlib, which their compilers require (see Pins); common code keeps the
        // floor's.
        val webStdlib = "org.jetbrains.kotlin:kotlin-stdlib:$coreLibrariesVersion"

        val commonMain by getting { dependencies { api(project.catalog.library("kotlin-stdlib-floor")) } }
        val jsMain by getting { dependencies { api(webStdlib) } }
        val wasmJsMain by getting { dependencies { api(webStdlib) } }
        val commonTest by getting { dependencies { implementation(kotlin("test")) } }
        val jvmTest by getting {
            // Logback is only needed to actually see log output while running the JVM tests.
            dependencies { implementation(project.catalog.library("logback-classic")) }
        }
    }
    //endregion
}

tasks.withType<Test>().configureEach { useJUnitPlatform() }   // JVM tests run on the JUnit 5 platform

mavenPublishing {
    configure(
        KotlinMultiplatform(
            javadocJar = JavadocJar.Dokka(GeneralToolsBuild.DOKKA_PUBLICATION_TASK),
            sourcesJar = SourcesJar.Sources(),
        ),
    )
}
