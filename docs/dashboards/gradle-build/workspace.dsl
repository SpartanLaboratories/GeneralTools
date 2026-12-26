// gradle-build — the Gradle build: C4 model as code (Structurizr DSL). Source of truth for the structure shown on docs/dashboards/gradle-build/index.html.
// As-is at GeneralTools feat/issue-21-module-split 1a04a3f (2026-12-26): three modules, GeneralTools-core, GeneralTools-desktop and the umbrella GeneralTools, under the unpublished root GeneralTools-build, configured by five convention plugins in the included build build-logic; Gradle 9.0.0, the Kotlin Gradle plugin 2.4.21, vanniktech maven-publish 0.37.0, Dokka 2.3.0 and the foojay toolchain resolver 1.0.0. Seven parts are built; one is planned and drawn dashed. Code is authoritative on any conflict.
workspace "GeneralTools" "A Kotlin Multiplatform library of generic helpers, built, tested and published as six components by one Gradle build." {

    !identifiers hierarchical

    model {
        maintainer = person "Maintainer" "Builds and tests with the Gradle wrapper, accepts an intended API change with updateKotlinAbi, rehearses a release into the rehearsal repository, and uploads a release by hand."
        actions = softwareSystem "GitHub Actions" "Runs Build.yml on every push: one job on ubuntu-latest with Temurin 17, which runs ./gradlew build and publishes nothing; and release.yml, which hands the three modules to the organization's release workflow." "External"
        central = softwareSystem "Maven Central" "Serves the library's dependencies and, through the Central Portal, receives the bundle publishToMavenCentral uploads." "External"
        portal = softwareSystem "Gradle Plugin Portal" "Serves the foojay plugin at the settings file's literal version, and is the second repository build-logic resolves its plugin dependencies from, after Maven Central." "External"
        foojay = softwareSystem "foojay toolchain service" "Finds a JDK 17 download for the toolchain when no installed JDK matches." "External"
        nodejs = softwareSystem "Node.js and Yarn downloads" "nodejs.org serves Node.js and GitHub releases serve Yarn, fetched by kotlinNodeJsSetup and kotlinYarnSetup when missing." "External"
        npm = softwareSystem "npm registry" "registry.yarnpkg.com serves the 85 packages of the Mocha test tooling that kotlin-js-store/yarn.lock pins." "External"

        generaltools = softwareSystem "GeneralTools" "A Kotlin Multiplatform library of generic helpers: Color, 2D geometry and small helpers in common code for the JVM, JS and Wasm/JS, with file, URL and desktop helpers on the JVM only." {
            failureSeam = container "Failure and logging seam" "The internal KLogger.failure helper: one WARN line on the calling file's logger and a Result.failure; the common code's kotlin-logging loggers." "Kotlin Multiplatform · common code" "Internal"
            valueCore = container "Geometry value core" "TwoDoubles, Point and Dimensions with their equality contract, the subclassing opt-in and the import-gated arithmetic." "Kotlin Multiplatform · common code"
            boxModel = container "Box model" "AxisAlignedBox in three storage forms: Rectangle, ImmutableRectangle and CenteredBox." "Kotlin Multiplatform · common code"
            queries = container "Geometry queries" "Vector algebra on Point, Segment, Ray and the intersection tests." "Kotlin Multiplatform · common code"
            colorValue = container "Color" "The validated RGBA value type with its transforms and codecs." "Kotlin Multiplatform · common code"
            misc = container "Misc helpers" "String, list, timing and Result helpers in common code; asURL, read and Logger.time on the JVM, on the facade MiscKt." "Kotlin Multiplatform · common code and jvmMain"
            desktopEdge = container "Desktop edge" "Screenshots, the browser and image files through AWT, ImageIO and commons-io, on the facade UserActionsKt." "Kotlin/JVM · GeneralTools-desktop"
            testSuite = container "Test suite" "The tests by named test set: the core's commonTest on the JVM, JS and Wasm/JS and its jvmTest on the JVM only, the desktop module's test." "kotlin-test · JUnit Platform · Mocha" "Internal"

            gradleBuild = container "Gradle build" "Builds, tests, checks and publishes the library as three modules released together: the wrapper, the settings, the version catalog, the included build build-logic with its five convention plugins, the root's and each module's own build script, the listing of what they publish, the committed Yarn lock, CI and the release workflow." "Gradle 9.0.0 · Kotlin Gradle plugin 2.4.21 · vanniktech 0.37.0 · Dokka 2.3.0" "Internal" {
                // ---- built ----
                targets = component "Target and compatibility configuration" "The conventions generaltools.kotlin-multiplatform-library, generaltools.kotlin-jvm-library and generaltools.test-sets, each module's build.gradle.kts and Build.yml: the floors (language and API 2.2 and kotlin-stdlib 2.2.0, both from the catalog's kotlin-floor; the Java floor GeneralToolsBuild.JAVA_FLOOR, 17), jvmToolchain(17), the core's jvm, js and wasmJs targets with TargetJvmVersion 17 declared on jvm, the desktop module on the JVM, the dependencies of each source set at the catalog's versions, the JUnit Platform, the -PtestLevel filter on every test task, and CI on Temurin 17." "convention plugins · Gradle Kotlin DSL · GitHub Actions workflow" "Internal"
                apiProof = component "API proof harness" "explicitApi() and abiValidation(), set by both library conventions: checkKotlinAbi, in check, compares the public API of every target with the dumps under each library module's api/: the core's JVM dump (327 lines) and klib dump (js and wasmJs, 388 lines), the desktop module's JVM dump (10 lines); updateKotlinAbi rewrites them; .gitattributes keeps them LF." "Kotlin Gradle plugin ABI validation · committed dumps" "Internal"
                catalog = component "Version catalog" "gradle/libs.versions.toml: ten versions (Kotlin 2.4.21, the Kotlin floor 2.2.0, vanniktech 0.37.0, Dokka 2.3.0, kotlin-logging 8.0.7, slf4j 2.0.16, logback 1.5.13, commons-io 2.4, JUnit 5.14.5, MockK 1.14.13), nine library entries and four plugin aliases; the module scripts read it through the generated libs accessors, the conventions through the Catalog helper, and build-logic's build script turns the plugin aliases into its dependencies. The foojay resolver's version stays a literal in settings.gradle.kts." "Gradle version catalog · TOML" "Internal"
                buildLogic = component "Build logic" "build-logic/, an included build under pluginManagement: the conventions generaltools.published-library, generaltools.kotlin-multiplatform-library, generaltools.kotlin-jvm-library, generaltools.test-sets and generaltools.release-set; the plain Kotlin of com.spartanlabs.generaltools.build (GeneralToolsBuild, Catalog, TestLevels.kt, Rehearsal.kt, ReleaseSet.kt, Archives.kt, ComponentSet.kt); 69 tests in twelve classes, with a test task for each test set." "Gradle included build · precompiled script plugins" "Internal"
                apiReference = component "API reference jars" "Dokka 2.3.0 in V2 mode, applied by the publishing convention with failOnWarning on every Dokka publication: the javadoc jar of each of the six components, the umbrella's with the pages of both modules, and the root's own reference of both; the last two fail without a page of each module." "Dokka 2" "Internal"
                releaseSet = component "Publication proof and release set" "The three modules reach Maven Central in one upload or not at all; the rehearsal repository, build/rehearsal-repo, takes the signed set without an upload; verifyComponentSet compares it with gradle/component-set.txt, and every upload waits for it." "release-set and publishing conventions · Gradle tasks" "Internal"
                moduleLayout = component "Module layout and published shape" "GeneralTools-core (jvm, js, wasmJs), GeneralTools-desktop (Kotlin/JVM) and the source-less GeneralTools umbrella, six components at one version; the constraint that keeps one copy of the classes, the Automatic-Module-Name entries, and the root project named GeneralTools-build." "Gradle modules · settings" "Internal"
                // ---- planned, not built (drawn dashed and faded; only Planned is dashed) ----
                javaFloor = component "Java floor" "Planned: Java 17 as the oldest release every JVM artifact runs on, set apart from the toolchain by the build framework's plugins, with verifyJavaFloor in check; the foojay resolver gone." "constant · Gradle task" "Internal,Planned"
            }
        }

        // ---- as built ----
        maintainer -> generaltools.gradleBuild.targets "Runs ./gradlew build, or one test task with -PtestLevel"
        maintainer -> generaltools.gradleBuild.apiProof "Runs updateKotlinAbi after an intended API change and commits the dumps"
        maintainer -> generaltools.gradleBuild.moduleLayout "Adds a module, or moves code between modules"
        maintainer -> generaltools.gradleBuild.releaseSet "Runs verifyComponentSet: a signed rehearsal compared with the listing, uploading nothing"
        actions -> generaltools.gradleBuild.targets "Runs Build.yml: ./gradlew build on every push, on Temurin 17"
        actions -> generaltools.gradleBuild.releaseSet "Runs release.yml: the organization's release workflow over the three modules"
        generaltools.gradleBuild.targets -> generaltools.gradleBuild.apiProof "Hands the compiled output of every target to checkKotlinAbi, in check"
        generaltools.gradleBuild.targets -> central "Resolves the dependencies of each source set"
        generaltools.gradleBuild.targets -> foojay "Resolves a JDK 17 when none is installed"
        generaltools.gradleBuild.targets -> nodejs "Downloads Node.js and Yarn for the web test tasks"
        generaltools.gradleBuild.targets -> npm "Installs the Mocha test tooling the Yarn lock pins"
        generaltools.gradleBuild -> portal "Resolves the foojay resolver at a literal version, and build-logic's plugin dependencies where Maven Central has none"
        generaltools.gradleBuild -> central "Uploads one signed bundle of all three modules: publishToMavenCentral, upload only"
        generaltools.gradleBuild.targets -> generaltools.failureSeam "Declares kotlin-logging 8.0.7: implementation, in the core's commonMain and in the desktop module"
        generaltools.gradleBuild.targets -> generaltools.misc "Declares slf4j-api 2.0.16: api, the core's jvmMain, for Logger.time"
        generaltools.gradleBuild.targets -> generaltools.desktopEdge "Declares commons-io 2.4: implementation, in the desktop module"
        generaltools.gradleBuild.targets -> generaltools.testSuite "Runs its classes on every target; -PtestLevel selects its sets"
        generaltools.gradleBuild.targets -> generaltools.gradleBuild.catalog "Reads every dependency version: the module scripts through the libs accessors, the conventions through the Catalog helper; kotlin-floor sets the language and API pin and the kotlin-stdlib requirement"
        generaltools.gradleBuild.buildLogic -> generaltools.gradleBuild.targets "Holds its shared settings in the two library conventions and the test-set convention, which the modules apply"
        generaltools.gradleBuild.buildLogic -> generaltools.gradleBuild.catalog "Imports it as libs: the conventions read it through the Catalog helper, the build script turns its four plugin aliases into dependencies"
        generaltools.gradleBuild.buildLogic -> generaltools.gradleBuild.apiProof "Sets explicitApi() and abiValidation() in both library conventions"
        generaltools.gradleBuild.buildLogic -> generaltools.gradleBuild.apiReference "Applies Dokka with failOnWarning and names its publication task as the javadoc jars' source"
        generaltools.gradleBuild.buildLogic -> generaltools.gradleBuild.releaseSet "Defines the rehearsal repository, ties the three uploads together and compares the rehearsal with the listing"
        generaltools.gradleBuild.buildLogic -> central "Resolves its plugin dependencies, then JUnit 5 and MockK for its own tests"
        generaltools.gradleBuild.apiReference -> central "Ships Dokka's pages in every javadoc jar of an upload"

        generaltools.gradleBuild.moduleLayout -> generaltools.gradleBuild.apiProof "Gives each library module its own dumps"
        generaltools.gradleBuild.moduleLayout -> generaltools.desktopEdge "Builds UserActions.kt in GeneralTools-desktop"
        generaltools.gradleBuild.moduleLayout -> generaltools.gradleBuild.buildLogic "Applies a library convention in the core and the desktop module, the publishing one in the umbrella, the release set's in the root"
        generaltools.gradleBuild.moduleLayout -> generaltools.gradleBuild.apiReference "Folds both modules' reference into the umbrella's javadoc jar and the root's own"
        generaltools.gradleBuild.moduleLayout -> generaltools.gradleBuild.releaseSet "Names the three modules the release set holds"

        // ---- planned (dashed: one end is Planned) ----
        generaltools.gradleBuild.javaFloor -> generaltools.gradleBuild.targets "Will replace jvmToolchain(17) and the foojay resolver with a floor of its own and verifyJavaFloor"
    }

    views {
        systemContext generaltools "Context" "GeneralTools, its maintainer, CI and the services the build reaches." {
            include *
            autoLayout lr
        }
        container generaltools "Containers" "The library's systems and the Gradle build that compiles, tests and publishes them." {
            include *
            autoLayout lr
        }
        component generaltools.gradleBuild "Components" "The Gradle build as built at 1a04a3f: seven parts built, one planned." {
            include *
            autoLayout tb
        }
        dynamic generaltools.gradleBuild "Build" "./gradlew build on the three modules, as built." {
            maintainer -> generaltools.gradleBuild.targets "./gradlew build: configure, compile jvm, js and wasmJs"
            generaltools.gradleBuild.buildLogic -> generaltools.gradleBuild.targets "configure: build-logic is built first; the modules apply its conventions"
            generaltools.gradleBuild.targets -> generaltools.gradleBuild.catalog "configure: the plugins and dependencies at the catalog's versions"
            generaltools.gradleBuild.targets -> nodejs "kotlinNodeJsSetup, kotlinYarnSetup: Node.js and Yarn when missing"
            generaltools.gradleBuild.targets -> npm "kotlinNpmInstall, then the Yarn lock compared"
            generaltools.gradleBuild.targets -> generaltools.testSuite "jvmTest, jsNodeTest, wasmJsNodeTest, and the desktop module's test"
            generaltools.gradleBuild.targets -> generaltools.gradleBuild.apiProof "checkKotlinAbi on the compiled output, in check"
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
