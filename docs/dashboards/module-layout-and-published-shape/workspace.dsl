// module-layout-and-published-shape — C4 model as code (Structurizr DSL). Source of truth for the structure shown on the board beside it.
// As-is at GeneralTools feat/issue-21-module-split 1a04a3f (2026-12-26): three modules, six components at version 3.0.0, unreleased. One part is planned and drawn dashed. Code is authoritative on any conflict.
workspace "GeneralTools" "A Kotlin Multiplatform library of generic helpers, published as six components of three modules." {

    !identifiers hierarchical

    model {
        gradleConsumer = person "Gradle consumer" "A build for the JVM, JS or Wasm/JS that declares one of the coordinates; Gradle reads the module files."
        mavenConsumer = person "Maven consumer" "A JVM build that declares one of the coordinates; Maven reads the POMs alone."

        generaltools = softwareSystem "GeneralTools" "A Kotlin Multiplatform library of generic helpers in a core and a desktop module, published together with an umbrella over both." {
            failureSeam = container "Failure and logging seam" "The internal KLogger.failure helper and the library's loggers." "Kotlin Multiplatform · commonMain · internal" "Internal"
            valueCore = container "Geometry value core" "TwoDoubles, Point and Dimensions with their equality contract and arithmetic." "Kotlin Multiplatform · commonMain"
            boxModel = container "Box model" "AxisAlignedBox in three storage forms." "Kotlin Multiplatform · commonMain"
            queries = container "Geometry queries" "Vector algebra on Point, Segment, Ray and the intersection tests." "Kotlin Multiplatform · commonMain"
            colorValue = container "Color" "The validated RGBA value type with its transforms and codecs." "Kotlin Multiplatform · commonMain"
            misc = container "Misc helpers" "The small helpers on the facade MiscKt." "Kotlin Multiplatform · commonMain and jvmMain"
            desktopEdge = container "Desktop edge" "Screenshots, the browser and image files, on the facade UserActionsKt." "Kotlin/JVM · GeneralTools-desktop"
            gradleBuild = container "Gradle build" "Builds, tests, checks and publishes the three modules; compares what they publish with gradle/component-set.txt." "Gradle 9.0.0 · Kotlin Gradle plugin 2.4.21" "Internal"
            moduleLayout = container "Module layout and published shape" "Which code ships in which artifact, and what a consumer's build resolves: a core, a desktop module and a source-less umbrella over both, at one version." "Gradle modules · settings · 3.0.0" "Internal" {
                // ---- the modules ----
                core = component "Core module" "GeneralTools-core: the library's common code for jvm, js and wasmJs, and MiscJvm.kt for the JVM." "Kotlin Multiplatform module" "Internal"
                desktop = component "Desktop module" "GeneralTools-desktop: UserActions.kt, with the core in its API." "Kotlin/JVM module" "Internal"
                umbrella = component "Umbrella module" "GeneralTools: no source; both modules in its API, and their sources and references folded into its two jars." "java-library module" "Internal"
                rootProject = component "Root project" "GeneralTools-build: the settings that include the modules, the one group and version, no publication." "settings.gradle.kts · gradle.properties" "Internal"
                // ---- the components they publish ----
                coreRoot = component "GeneralTools-core" "The coordinate a Gradle build declares: names the variant of each platform; no class of its own." "published component" "Public"
                coreJvm = component "GeneralTools-core-jvm" "The core's JVM jar, Java 17, slf4j-api in its API; constrains GeneralTools to its own version." "published component · jar" "Public"
                coreJs = component "GeneralTools-core-js" "The core's JS library." "published component · klib" "Public"
                coreWasm = component "GeneralTools-core-wasm-js" "The core's Wasm/JS library." "published component · klib" "Public"
                desktopJar = component "GeneralTools-desktop" "The desktop jar, Java 17; the core in its API, commons-io and kotlin-logging at run time; the same constraint." "published component · jar" "Public"
                umbrellaComponent = component "GeneralTools" "An empty jar that brings both modules, for the JVM alone: the coordinate 2.x consumers have." "published component" "Public"
                // ---- planned, not built (drawn dashed and faded; only Planned is dashed) ----
                corePom = component "The core's POM for plain Maven" "Planned: one compile dependency, on GeneralTools-core-jvm, in the POM of GeneralTools-core." "published POM" "Public,Planned"
            }
        }
        central = softwareSystem "Maven Central" "Will serve the six components; serves GeneralTools 2.2.0, one jar, today." "External"

        gradleConsumer -> generaltools.moduleLayout.umbrellaComponent "Declares it for the whole library on the JVM"
        gradleConsumer -> generaltools.moduleLayout.coreRoot "Declares it in common code, on the web, or on the JVM without desktop functions"
        gradleConsumer -> generaltools.moduleLayout.desktopJar "Declares it in a desktop program"
        mavenConsumer -> generaltools.moduleLayout.umbrellaComponent "Declares it for the whole library"
        mavenConsumer -> generaltools.moduleLayout.coreJvm "Declares it for the core alone"
        generaltools.moduleLayout.rootProject -> generaltools.moduleLayout.core "Includes it and gives it the group and the version"
        generaltools.moduleLayout.rootProject -> generaltools.moduleLayout.desktop "Includes it and gives it the group and the version"
        generaltools.moduleLayout.rootProject -> generaltools.moduleLayout.umbrella "Includes it and gives it the group and the version"
        generaltools.moduleLayout.desktop -> generaltools.moduleLayout.core "Has it in its API"
        generaltools.moduleLayout.umbrella -> generaltools.moduleLayout.core "Has it in its API; folds its sources and reference"
        generaltools.moduleLayout.umbrella -> generaltools.moduleLayout.desktop "Has it in its API; folds its sources and reference"
        generaltools.moduleLayout.core -> generaltools.moduleLayout.coreRoot "Publishes"
        generaltools.moduleLayout.core -> generaltools.moduleLayout.coreJvm "Publishes"
        generaltools.moduleLayout.core -> generaltools.moduleLayout.coreJs "Publishes"
        generaltools.moduleLayout.core -> generaltools.moduleLayout.coreWasm "Publishes"
        generaltools.moduleLayout.desktop -> generaltools.moduleLayout.desktopJar "Publishes"
        generaltools.moduleLayout.umbrella -> generaltools.moduleLayout.umbrellaComponent "Publishes"
        generaltools.moduleLayout.coreRoot -> generaltools.moduleLayout.coreJvm "Names it as the JVM variant"
        generaltools.moduleLayout.coreRoot -> generaltools.moduleLayout.coreJs "Names it as the JS variant"
        generaltools.moduleLayout.coreRoot -> generaltools.moduleLayout.coreWasm "Names it as the Wasm/JS variant"
        generaltools.moduleLayout.desktopJar -> generaltools.moduleLayout.coreRoot "Depends on it in the module file; on GeneralTools-core-jvm in the POM"
        generaltools.moduleLayout.umbrellaComponent -> generaltools.moduleLayout.coreRoot "Depends on it"
        generaltools.moduleLayout.umbrellaComponent -> generaltools.moduleLayout.desktopJar "Depends on it"
        generaltools.moduleLayout.coreJvm -> generaltools.moduleLayout.umbrellaComponent "Constrains it to the same version, so no 2.x copy of the classes stays"
        generaltools.moduleLayout.core -> generaltools.failureSeam "Holds its file"
        generaltools.moduleLayout.core -> generaltools.valueCore "Holds its files"
        generaltools.moduleLayout.core -> generaltools.boxModel "Holds its files"
        generaltools.moduleLayout.core -> generaltools.queries "Holds its files"
        generaltools.moduleLayout.core -> generaltools.colorValue "Holds its file"
        generaltools.moduleLayout.core -> generaltools.misc "Holds both its files"
        generaltools.moduleLayout.desktop -> generaltools.desktopEdge "Holds its file"
        generaltools.gradleBuild -> generaltools.moduleLayout "Configures each module and compares what it publishes with the listing"
        generaltools.gradleBuild -> central "Will upload the six components as one deployment"
        // ---- planned (dashed: one end is Planned) ----
        generaltools.moduleLayout.corePom -> generaltools.moduleLayout.coreJvm "Will name it for Maven"
    }

    views {
        systemContext generaltools "Context" "GeneralTools and the builds that declare it." {
            include *
            autoLayout lr
        }
        container generaltools "Containers" "Which module holds which system, and the build that publishes them." {
            include *
            autoLayout lr
        }
        component generaltools.moduleLayout "Components" "The module layout and published shape as built at 1a04a3f: four projects, six components, one planned POM." {
            include *
            autoLayout tb
        }
        dynamic generaltools.moduleLayout "WholeLibrary" "A JVM build that declares the umbrella, as built." {
            gradleConsumer -> generaltools.moduleLayout.umbrellaComponent "GeneralTools:3.0.0"
            generaltools.moduleLayout.umbrellaComponent -> generaltools.moduleLayout.coreRoot "the core"
            generaltools.moduleLayout.coreRoot -> generaltools.moduleLayout.coreJvm "its JVM variant"
            generaltools.moduleLayout.umbrellaComponent -> generaltools.moduleLayout.desktopJar "the desktop module"
            autoLayout lr
        }
        styles {
            element "Person"          { shape person  background #08427b color #ffffff }
            element "Software System" { background #1168bd color #ffffff }
            element "External"        { background #999999 color #ffffff }
            element "Container"       { background #438dd5 color #ffffff }
            element "Component"       { background #85bbf0 color #000000 }
            element "Internal"        { background #c6dcf5 color #000000 }
            element "Standalone"      { background #eeeeee color #000000 border dotted }
            element "Planned"         { background #ffffff color #666666 border dashed opacity 60 }
        }
    }
}
