// GeneralTools — C4 model as code (Structurizr DSL): the repository's systems and how they interact. Source of truth for docs/dashboards/index.html.
// As-is at GeneralTools feat/issue-21-module-split 1a04a3f (2026-12-26): three modules, GeneralTools-core for the jvm, js and wasmJs targets, GeneralTools-desktop for the JVM and the umbrella GeneralTools over both, published as six components at one version, 3.0.0 unreleased (Maven Central's latest 2.2.0); the Gradle build (Gradle 9.0.0, the Kotlin Gradle plugin 2.4.21, Dokka 2.3.0) with its seven built parts, its shared configuration in the included build build-logic. Code is authoritative on any conflict.
// The Gradle build's one planned part is tagged Planned and drawn dashed; it is not built. The build's own pieces (the wrapper, the settings, the modules' coordinates, the Yarn lock) are the container itself, not components.
workspace "GeneralTools" "A Kotlin Multiplatform library of generic helpers, built, tested and published as three modules by one Gradle build." {

    !identifiers hierarchical

    model {
        consumer   = person "Consumer" "A Kotlin project on the JVM, JS or Wasm/JS that depends on GeneralTools, GeneralTools-core or GeneralTools-desktop, under io.github.spartanlaboratories."
        maintainer = person "Maintainer" "Builds and tests with the Gradle wrapper, accepts an intended API change with updateKotlinAbi, rehearses a release into the rehearsal repository, compared with its listing, and uploads a release by hand."
        actions  = softwareSystem "GitHub Actions" "Runs Build.yml on every push: one job on ubuntu-latest with Temurin 17, which runs ./gradlew build and publishes nothing. Runs release.yml, the organization's release workflow over the three modules." "External"
        central  = softwareSystem "Maven Central" "Serves the library's dependencies and, through the Central Portal, receives the bundle publishToMavenCentral uploads; its latest GeneralTools is 2.2.0." "External"
        nodejs   = softwareSystem "Node.js and Yarn downloads" "Node.js and Yarn, fetched by the Kotlin Gradle plugin when missing, run the js and wasmJs tests." "External"
        klogging = softwareSystem "kotlin-logging" "io.github.oshai:kotlin-logging 8.0.7, the multiplatform logging facade the common code logs through; an implementation dependency." "External"
        backend  = softwareSystem "Logging backend" "The consumer's slf4j binding on the JVM; the console at one global level on JS and Wasm/JS." "External"
        logback  = softwareSystem "logback" "logback-classic 1.5.13, the slf4j backend on the JVM test classpath only." "External"
        awt      = softwareSystem "AWT desktop" "java.awt: Robot captures the screen, Toolkit gives its size, Desktop hands a page to the default browser." "External"
        browser  = softwareSystem "Default browser" "The system's default browser, outside the JVM." "External"
        files    = softwareSystem "File system" "The local files read reads, images are written to and files are copied between." "External"

        generaltools = softwareSystem "GeneralTools" "A Kotlin Multiplatform library of generic helpers: Color, 2D geometry and small string, list and timing utilities in common code for the JVM, JS and Wasm/JS, with file and URL helpers in its JVM sources and desktop automation in a module of its own, published together with an umbrella over both by one Gradle build." {
            // ---- the library: six systems in GeneralTools-core, the desktop edge in GeneralTools-desktop ----
            failureSeam = container "Failure and logging seam" "The internal KLogger.failure helper: one WARN line on the calling file's logger and a Result.failure carrying an IllegalArgumentException; every file's kotlin-logging logger under its 2.x name." "Kotlin Multiplatform · commonMain · internal" "Internal"
            valueCore   = container "Geometry value core" "TwoDoubles, Point and Dimensions with their equality contract, subclassing behind an opt-in marker, and the import-gated arithmetic operators." "Kotlin Multiplatform · commonMain · 3.0.0"
            boxModel    = container "Box model" "AxisAlignedBox with its primitive accessors and operator contains, in three storage forms: Rectangle, ImmutableRectangle and CenteredBox." "Kotlin Multiplatform · commonMain · 3.0.0"
            queries     = container "Geometry queries" "Vector algebra on Point, Segment, Ray and the segment and ray intersection tests against segments and boxes." "Kotlin Multiplatform · commonMain · 3.0.0"
            colorValue  = container "Color" "The validated RGBA value type with its transforms, the clamping factory Color.of and its codecs." "Kotlin Multiplatform · commonMain · 3.0.0"
            misc        = container "Misc helpers" "String, list, timing and Result helpers in common code; asURL, read and Logger.time on the JVM; one JVM facade, MiscKt." "Kotlin Multiplatform · commonMain and jvmMain · 3.0.0"
            desktopEdge = container "Desktop edge" "Screenshots, the browser and image files through AWT, ImageIO and commons-io, on the facade UserActionsKt." "Kotlin/JVM · GeneralTools-desktop · 3.0.0"

            // ---- inside the repository only ----
            testSuite   = container "Test suite" "The tests by named test set: the core's commonTest on the JVM, JS and Wasm/JS and its jvmTest on the JVM only, the desktop module's test; 49 classes." "kotlin-test · JUnit Platform · Mocha" "Internal"
            gradleBuild = container "Gradle build" "Builds, tests, checks and publishes the library as three modules released together: the wrapper, the settings, the version catalog, the included build build-logic with its five convention plugins, the root's and each module's own build script, the listing of what they publish, the committed Yarn lock, CI and the release workflow." "Gradle 9.0.0 · Kotlin Gradle plugin 2.4.21 · vanniktech 0.37.0 · Dokka 2.3.0" "Internal" {
                // ---- built ----
                targets  = component "Target and compatibility configuration" "The two library conventions and the test-set convention, with each module's own dependencies in its script: the core for jvm, js and wasmJs, the desktop module for the JVM, language and API 2.2 with kotlin-stdlib 2.2.0 from the catalog's one Kotlin floor, jvmToolchain(17), the -PtestLevel filter on every test task, and CI on Temurin 17." "convention plugins · Gradle Kotlin DSL · GitHub Actions workflow" "Internal"
                apiProof = component "API proof harness" "explicitApi() and abiValidation(), set by both library conventions: checkKotlinAbi, in check, compares the public API of every target with the dumps under each library module's api/: the core's JVM dump (327 lines) and klib dump (js and wasmJs, 388 lines), the desktop module's JVM dump (10 lines); updateKotlinAbi rewrites them; .gitattributes keeps them LF." "Kotlin Gradle plugin ABI validation · committed dumps" "Internal"
                catalog      = component "Version catalog" "gradle/libs.versions.toml: the version of every dependency and plugin the build declares, written once; the module scripts read it through the generated libs accessors, the conventions through one helper; the foojay resolver's stays a literal in the settings." "Gradle version catalog · TOML" "Internal"
                buildLogic = component "Build logic" "build-logic/, an included build under pluginManagement: the conventions generaltools.published-library, generaltools.kotlin-multiplatform-library, generaltools.kotlin-jvm-library, generaltools.test-sets and generaltools.release-set; the plain Kotlin of com.spartanlabs.generaltools.build (GeneralToolsBuild, Catalog, TestLevels.kt, Rehearsal.kt, ReleaseSet.kt, Archives.kt, ComponentSet.kt); 69 tests in twelve classes, with a test task for each test set." "Gradle included build · precompiled script plugins" "Internal"
                apiReference = component "API reference jars" "Dokka 2.3.0 in V2 mode, applied by the publishing convention with failOnWarning on every Dokka publication: the javadoc jar of each of the six components, the umbrella's with the pages of both modules, and the root's own reference of both; the last two fail without a page of each module." "Dokka 2" "Internal"
                releaseSet = component "Publication proof and release set" "The three modules reach Maven Central in one upload or not at all; the rehearsal repository, build/rehearsal-repo, takes the signed set without an upload; verifyComponentSet compares it with gradle/component-set.txt, and every upload waits for it." "release-set and publishing conventions · Gradle tasks" "Internal"
                moduleLayout = component "Module layout and published shape" "GeneralTools-core (jvm, js, wasmJs), GeneralTools-desktop (Kotlin/JVM) and the source-less GeneralTools umbrella, six components at one version; the constraint that keeps one copy of the classes, the Automatic-Module-Name entries, and the root project named GeneralTools-build." "Gradle modules · settings" "Internal"
                // ---- planned, not built (drawn dashed and faded; only Planned is dashed) ----
                javaFloor = component "Java floor" "Planned: Java 17 as the oldest release every JVM artifact runs on, set apart from the toolchain by the build framework's plugins, with verifyJavaFloor in check; the foojay resolver gone." "constant · Gradle task" "Internal,Planned"
            }
        }

        // ---- as built: the consumer ----
        consumer -> generaltools.valueCore "Holds, moves, compares and divides points and sizes"
        consumer -> generaltools.boxModel "Builds boxes, tests points against them, hands them out"
        consumer -> generaltools.queries "Measures vectors; tests segments and rays against segments and boxes"
        consumer -> generaltools.colorValue "Builds, transforms and encodes colours"
        consumer -> generaltools.misc "Calls the helpers on MiscKt"
        consumer -> generaltools.desktopEdge "Captures, opens and saves, on the JVM"
        consumer -> central "Resolves the component it declares; Gradle selects the variant of its target"
        consumer -> backend "Configures levels and sinks"

        // ---- as built: between the library's systems ----
        generaltools.queries -> generaltools.valueCore "Vector algebra on Point; Segment and Ray hold Points"
        generaltools.queries -> generaltools.boxModel "The box tests read the six primitive accessors and operator contains"
        generaltools.queries -> generaltools.failureSeam "Reports every failure: ten sites in five functions"
        generaltools.boxModel -> generaltools.valueCore "Built on Point and Dimensions; ImmutableRectangle reuses the equality helpers"
        generaltools.valueCore -> generaltools.failureSeam "divideBy and distanceFrom report their failures through it"
        generaltools.misc -> generaltools.failureSeam "Misc.kt and MiscJvm.kt obtain their logger under the seam's convention"

        // ---- as built: what the library reaches outside ----
        generaltools.failureSeam -> klogging "warn { } on the calling file's KLogger"
        klogging -> backend "JVM: slf4j under the logger name; JS and Wasm/JS: the console"
        generaltools.misc -> backend "Logger.time logs on the caller's slf4j Logger"
        generaltools.misc -> files "read reads the whole file"
        generaltools.desktopEdge -> awt "Robot captures the screen; Desktop.browse opens a page"
        awt -> browser "Opens the page"
        generaltools.desktopEdge -> files "Writes PNGs with ImageIO; copies files with commons-io"
        generaltools.desktopEdge -> generaltools.failureSeam "UserActions.kt obtains its logger under the seam's convention"

        // ---- as built: the tests ----
        generaltools.testSuite -> generaltools.failureSeam "Tests failure() in isolation"
        generaltools.testSuite -> generaltools.valueCore "Tests TwoDoubles, Point, Dimensions and the arithmetic"
        generaltools.testSuite -> generaltools.boxModel "Tests the box forms and their accessors"
        generaltools.testSuite -> generaltools.queries "Tests the vector algebra, Segment, Ray, the intersection tests and their WARN lines"
        generaltools.testSuite -> generaltools.colorValue "Tests Color"
        generaltools.testSuite -> generaltools.misc "Tests the common and JVM helpers and pins their log lines"
        generaltools.testSuite -> generaltools.desktopEdge "Tests UserActions on real files and the real screen, and pins its log lines"
        generaltools.testSuite -> logback "Captures the library's log events at the slf4j backend on the JVM"

        // ---- as built: the build ----
        maintainer -> generaltools.gradleBuild.targets "Runs ./gradlew build, or one test task with -PtestLevel"
        maintainer -> generaltools.gradleBuild.apiProof "Runs updateKotlinAbi after an intended API change and commits the dumps"
        maintainer -> generaltools.gradleBuild.releaseSet "Runs verifyComponentSet: a signed rehearsal compared with the listing, uploading nothing"
        actions -> generaltools.gradleBuild.targets "Runs Build.yml: ./gradlew build on every push, on Temurin 17"
        actions -> generaltools.gradleBuild.releaseSet "Runs release.yml: the organization's release workflow over the three modules"
        generaltools.gradleBuild.targets -> generaltools.gradleBuild.apiProof "Hands the compiled output of every target to checkKotlinAbi, in check"
        generaltools.gradleBuild.targets -> central "Resolves the dependencies of each source set"
        generaltools.gradleBuild.targets -> nodejs "Downloads Node.js and Yarn for the web test tasks"
        generaltools.gradleBuild.targets -> generaltools.failureSeam "Declares kotlin-logging 8.0.7: implementation, in the core's commonMain and in the desktop module"
        generaltools.gradleBuild.targets -> generaltools.misc "Declares slf4j-api 2.0.16: api, the core's jvmMain, for Logger.time"
        generaltools.gradleBuild.targets -> generaltools.desktopEdge "Declares commons-io 2.4: implementation, in the desktop module"
        generaltools.gradleBuild.targets -> generaltools.testSuite "Runs its classes on every target; -PtestLevel selects its sets"
        generaltools.gradleBuild.targets -> generaltools.gradleBuild.catalog "Reads every dependency version: the module scripts through the libs accessors, the conventions through one helper"
        generaltools.gradleBuild.buildLogic -> generaltools.gradleBuild.targets "Holds its shared settings in the two library conventions and the test-set convention, which the modules apply"
        generaltools.gradleBuild.buildLogic -> generaltools.gradleBuild.catalog "Imports it as libs and turns its plugin aliases into dependencies"
        generaltools.gradleBuild.buildLogic -> generaltools.gradleBuild.apiReference "Applies Dokka with failOnWarning and names its task as the javadoc jars' source"
        generaltools.gradleBuild.buildLogic -> generaltools.gradleBuild.releaseSet "Defines the rehearsal repository, ties the three uploads together and compares the rehearsal with the listing"
        generaltools.gradleBuild.apiReference -> central "Ships Dokka's pages in every javadoc jar of an upload"
        generaltools.gradleBuild -> central "Uploads one signed bundle of all three modules: publishToMavenCentral, upload only"

        // ---- as built: what the module layout places and shapes ----
        generaltools.gradleBuild.moduleLayout -> generaltools.failureSeam "Places Failure.kt in GeneralTools-core"
        generaltools.gradleBuild.moduleLayout -> generaltools.valueCore "Places its files in GeneralTools-core"
        generaltools.gradleBuild.moduleLayout -> generaltools.boxModel "Places its files in GeneralTools-core"
        generaltools.gradleBuild.moduleLayout -> generaltools.queries "Places its files in GeneralTools-core"
        generaltools.gradleBuild.moduleLayout -> generaltools.colorValue "Places Color.kt in GeneralTools-core"
        generaltools.gradleBuild.moduleLayout -> generaltools.misc "Places both files in GeneralTools-core"
        generaltools.gradleBuild.moduleLayout -> generaltools.desktopEdge "Builds UserActions.kt in GeneralTools-desktop"
        generaltools.gradleBuild.moduleLayout -> generaltools.gradleBuild.apiProof "Gives each library module its own dumps"
        generaltools.gradleBuild.moduleLayout -> generaltools.gradleBuild.buildLogic "Applies a library convention in the core and the desktop module, the publishing one in the umbrella, the release set's in the root"
        generaltools.gradleBuild.moduleLayout -> generaltools.gradleBuild.apiReference "Folds both modules' reference into the umbrella's javadoc jar and the root's own"
        generaltools.gradleBuild.moduleLayout -> generaltools.gradleBuild.releaseSet "Names the three modules the release set holds"

        // ---- planned (dashed: one end is Planned) ----
        generaltools.gradleBuild.javaFloor -> generaltools.gradleBuild.targets "Will replace jvmToolchain(17) and the foojay resolver with a floor of its own and verifyJavaFloor"
    }

    views {
        systemContext generaltools "Context" "GeneralTools, who uses and builds it, and what it reaches." {
            include *
            autoLayout lr
        }
        container generaltools "Containers" "The library's seven systems, the test suite and the Gradle build that compiles, tests and publishes them." {
            include *
            autoLayout lr
        }
        component generaltools.gradleBuild "Build" "The Gradle build as built at 1a04a3f: seven parts built, one planned (dashed)." {
            include *
            autoLayout tb
        }
        dynamic generaltools "BoxQuery" "segmentIntersectsBox on a box with a negative width, as built: four systems and the logging backend." {
            consumer -> generaltools.queries "segmentIntersectsBox(s, box)"
            generaltools.queries -> generaltools.boxModel "boxProblem reads width and height"
            generaltools.queries -> generaltools.failureSeam "log.failure with Box size must be non-negative and its detail"
            generaltools.failureSeam -> klogging "warn { } on com.spartanlabs.geometry.Intersections"
            klogging -> backend "One WARN line, no throwable"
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
