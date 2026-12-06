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
                implementation(libs.commons.io)   // Files Utility
            }
        }
    }
    //endregion
}

mavenPublishing {
    // The artifactId must equal rootProject.name (settings.gradle.kts): vanniktech rewrites the target artifact ids from it.
    coordinates(project.group.toString(), "GeneralTools", project.version.toString())

    pom {
        name.set("General Tools")
        description.set("A set of generic functions.")
    }
}
