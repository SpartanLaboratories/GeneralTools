pluginManagement {
    // The shared build configuration. The build keeps its directory name, build-logic: the test-set convention names it.
    includeBuild("build-logic")
}
plugins {
    // The one plugin version kept outside the version catalog: a settings file cannot use a catalog's plugins.
    id("org.gradle.toolchains.foojay-resolver-convention") version "1.0.0"
}
// Not GeneralTools, which is the umbrella's name: a composite build replaces io.github.spartanlaboratories:GeneralTools
// by the project of that name, and there must be one.
rootProject.name = "GeneralTools-build"

include("GeneralTools-core", "GeneralTools-desktop", "GeneralTools")
