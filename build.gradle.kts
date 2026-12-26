//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.generaltools.build.GeneralToolsBuild
import com.spartanlabs.generaltools.build.requireReferenceOf
//endregion

//region 2. Intended Function
import org.jetbrains.dokka.gradle.tasks.DokkaGeneratePublicationTask
//endregion

// The aggregator of the build: it publishes nothing. It holds what the modules have in common only as a set, their one
// API reference and their release together.

plugins {
    id("generaltools.release-set")
    // Not applied here: Dokka finds a module's Kotlin sources only with the Kotlin plugins on this script's classpath.
    alias(libs.plugins.kotlin.multiplatform) apply false
    alias(libs.plugins.kotlin.jvm) apply false
    alias(libs.plugins.dokka)
}

repositories {
    mavenCentral()   // Dokka's own artifacts
}

//region API reference of every module
dependencies {
    dokka(project(":GeneralTools-core"))
    dokka(project(":GeneralTools-desktop"))
}

dokka {
    moduleName.set("GeneralTools")
    dokkaPublications.configureEach {
        failOnWarning.set(true)
    }
}

tasks.named<DokkaGeneratePublicationTask>(GeneralToolsBuild.DOKKA_PUBLICATION_TASK) {
    val reference = outputDirectory
    doLast { requireReferenceOf(reference.get().asFile, listOf("GeneralTools-core", "GeneralTools-desktop")) }
}
//endregion
