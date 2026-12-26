// The core: colors, geometry and general helpers, as common code for the JVM, JS and Wasm/JS, with a few functions for
// the JVM alone. A web build, common code and a JVM program without desktop functions declare it; the desktop module
// and the umbrella bring it in their API.

plugins {
    id("generaltools.kotlin-multiplatform-library")
}

kotlin {
    //region Dependencies by source set
    sourceSets {
        val commonMain by getting {
            // Runtime-only on the JVM variant; kotlin-logging's jvm artifact does not bring slf4j - jvmMain's api(libs.slf4j.api) supplies it.
            dependencies { implementation(libs.kotlin.logging) }   // internal use only, never api
        }
        val jvmMain by getting {
            dependencies {
                // The library only needs the slf4j API - consumers choose their own logging backend.
                api(libs.slf4j.api)
            }
        }
    }
    //endregion
}

//region One copy of the classes
// GeneralTools 2.x holds these classes in its own jar. A Gradle build that still asks for it beside this module selects
// the umbrella of this version instead. A constraint adds no dependency; it names the umbrella by its coordinates,
// because the umbrella's project depends on this one.
dependencies {
    constraints { "jvmMainApi"("$group:GeneralTools:$version") }
}
//endregion

tasks.named<Jar>("jvmJar") {
    manifest { attributes("Automatic-Module-Name" to "com.spartanlabs.generaltools.core") }
}

mavenPublishing {
    // The artifactId must equal the project's name (settings.gradle.kts): vanniktech rewrites the target artifact ids from it.
    coordinates(project.group.toString(), "GeneralTools-core", project.version.toString())

    pom {
        name.set("General Tools Core")
        description.set("The multiplatform core of General Tools: colors, geometry and general helpers.")
    }
}
