// The desktop module: screenshots, the browser and image files, on AWT and so for the JVM alone. A desktop program
// declares it and gets the core with it; the umbrella brings both.

plugins {
    id("generaltools.kotlin-jvm-library")
}

dependencies {
    // In the API, so that a desktop program declares this module alone. It also brings the slf4j API that
    // kotlin-logging needs at run time.
    api(project(":GeneralTools-core"))
    implementation(libs.kotlin.logging)   // internal use only, never api
    implementation(libs.commons.io)   // Files Utility

    // One copy of the classes: the same constraint, for the same reason, as in GeneralTools-core/build.gradle.kts.
    constraints { api("$group:GeneralTools:$version") }
}

tasks.jar {
    manifest { attributes("Automatic-Module-Name" to "com.spartanlabs.generaltools.desktop") }
}

mavenPublishing {
    coordinates(project.group.toString(), "GeneralTools-desktop", project.version.toString())

    pom {
        name.set("General Tools Desktop")
        description.set("The desktop functions of General Tools: screenshots, the browser and image files.")
    }
}
