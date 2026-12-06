// gradle-build — the Gradle build: C4 model as code (Structurizr DSL). Source of truth for the structure shown on docs/dashboards/gradle-build/index.html.
// As-is at GeneralTools feat/issue-25-convention-plugins 3eb549b (2026-12-06): one Kotlin Multiplatform module at the repository root, configured by three convention plugins in the included build build-logic; Gradle 9.0.0, the Kotlin Gradle plugin 2.4.21, vanniktech maven-publish 0.37.0, Dokka 2.3.0 and the foojay toolchain resolver 1.0.0. Six parts are built; two are planned and drawn dashed. Code is authoritative on any conflict.
workspace "GeneralTools" "A Kotlin Multiplatform library of generic helpers, built, tested and published as one artifact by one Gradle build." {

    !identifiers hierarchical

    model {
        maintainer = person "Maintainer" "Builds and tests with the Gradle wrapper, accepts an intended API change with updateKotlinAbi, rehearses a release into the rehearsal repository, and uploads a release by hand."
        actions = softwareSystem "GitHub Actions" "Runs Build.yml on every push: one job on ubuntu-latest with Temurin 17, which runs ./gradlew build and publishes nothing." "External"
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
            desktopEdge = container "Desktop edge" "Screenshots, the browser and image files through AWT, ImageIO and commons-io, on the facade UserActionsKt." "Kotlin/JVM · jvmMain"
            testSuite = container "Test suite" "The tests by named test set: commonTest on the JVM, JS and Wasm/JS, jvmTest on the JVM only." "kotlin-test · JUnit Platform · Mocha" "Internal"

            gradleBuild = container "Gradle build" "Builds, tests, checks and publishes the library as one Kotlin Multiplatform module: the wrapper, the settings, the version catalog, the included build build-logic with its three convention plugins, the module's own build script, the committed Yarn lock, and CI." "Gradle 9.0.0 · Kotlin Gradle plugin 2.4.21 · vanniktech 0.37.0 · Dokka 2.3.0" "Internal" {
                // ---- built ----
                targets = component "Target and compatibility configuration" "The conventions generaltools.kotlin-multiplatform-library and generaltools.test-sets, the module's build.gradle.kts and Build.yml: the floors (language and API 2.2 and kotlin-stdlib 2.2.0, both from the catalog's kotlin-floor; the Java floor GeneralToolsBuild.JAVA_FLOOR, 17), jvmToolchain(17), the jvm, js and wasmJs targets with TargetJvmVersion 17 declared on jvm, the dependencies of each source set at the catalog's versions, the JUnit Platform, the -PtestLevel filter on every test task, and CI on Temurin 17." "convention plugins · Gradle Kotlin DSL · GitHub Actions workflow" "Internal"
                apiProof = component "API proof harness" "explicitApi() and abiValidation(), set by the multiplatform-library convention: checkKotlinAbi, in check, compares the public API of every target with api/GeneralTools.api (JVM, 337 lines) and api/GeneralTools.klib.api (js and wasmJs, 388 lines); updateKotlinAbi rewrites both; .gitattributes keeps them LF." "Kotlin Gradle plugin ABI validation · committed dumps" "Internal"
                catalog = component "Version catalog" "gradle/libs.versions.toml: ten versions (Kotlin 2.4.21, the Kotlin floor 2.2.0, vanniktech 0.37.0, Dokka 2.3.0, kotlin-logging 8.0.7, slf4j 2.0.16, logback 1.5.13, commons-io 2.4, JUnit 5.14.5, MockK 1.14.13), nine library entries and three plugin aliases; the module script reads it through the generated libs accessors, the conventions through the Catalog helper, and build-logic's build script turns the plugin aliases into its dependencies. The foojay resolver's version stays a literal in settings.gradle.kts." "Gradle version catalog · TOML" "Internal"
                buildLogic = component "Build logic" "build-logic/, an included build under pluginManagement: the conventions generaltools.published-library, generaltools.kotlin-multiplatform-library and generaltools.test-sets; the plain Kotlin of com.spartanlabs.generaltools.build (GeneralToolsBuild, Catalog, TestLevels.kt, Rehearsal.kt); 29 tests in six classes, with a test task for each test set." "Gradle included build · precompiled script plugins" "Internal"
                apiReference = component "API reference jars" "Dokka 2.3.0 in V2 mode, applied by the publishing convention with failOnWarning on every Dokka publication; the multiplatform-library convention makes dokkaGeneratePublicationHtml the source of the javadoc jar of each of the four publications." "Dokka 2" "Internal"
                releaseSet = component "Publication proof and release set" "The rehearsal repository: the file repository rehearsal at the root project's build/rehearsal-repo, defined by the publishing convention; deleteRehearsalRepository, one task on the root project, empties it before every task that publishes to it, so publishAllPublicationsToRehearsalRepository publishes the signed set there and uploads nothing." "publishing convention · Gradle tasks" "Internal"
                // ---- planned, not built (drawn dashed and faded; only Planned is dashed) ----
                javaFloor = component "Java floor" "Planned: GeneralToolsBuild.JAVA_FLOOR driving jvmTarget, -Xjdk-release and the published attribute, with verifyJavaFloor in check; no toolchain requested, the foojay resolver gone." "constant · Gradle task" "Internal,Planned"
                moduleLayout = component "Module layout and published shape" "Planned: GeneralTools-core, GeneralTools-desktop and the source-less GeneralTools umbrella at one version; the rewritten root POM, the dependency constraint, the Automatic-Module-Name entries; the root project renamed GeneralTools-build." "Gradle modules · settings" "Internal,Planned"
            }
        }

        // ---- as built ----
        maintainer -> generaltools.gradleBuild.targets "Runs ./gradlew build, or one test task with -PtestLevel"
        maintainer -> generaltools.gradleBuild.apiProof "Runs updateKotlinAbi after an intended API change and commits the dumps"
        maintainer -> generaltools.gradleBuild.releaseSet "Runs publishAllPublicationsToRehearsalRepository: a signed rehearsal that uploads nothing"
        actions -> generaltools.gradleBuild.targets "Runs Build.yml: ./gradlew build on every push, on Temurin 17"
        generaltools.gradleBuild.targets -> generaltools.gradleBuild.apiProof "Hands the compiled output of every target to checkKotlinAbi, in check"
        generaltools.gradleBuild.targets -> central "Resolves the dependencies of each source set"
        generaltools.gradleBuild.targets -> foojay "Resolves a JDK 17 when none is installed"
        generaltools.gradleBuild.targets -> nodejs "Downloads Node.js and Yarn for the web test tasks"
        generaltools.gradleBuild.targets -> npm "Installs the Mocha test tooling the Yarn lock pins"
        generaltools.gradleBuild -> portal "Resolves the foojay resolver at a literal version, and build-logic's plugin dependencies where Maven Central has none"
        generaltools.gradleBuild -> central "Uploads one signed bundle: publishToMavenCentral, upload only"
        generaltools.gradleBuild.targets -> generaltools.failureSeam "Declares kotlin-logging 8.0.7: implementation, commonMain"
        generaltools.gradleBuild.targets -> generaltools.misc "Declares slf4j-api 2.0.16: api, jvmMain, for Logger.time"
        generaltools.gradleBuild.targets -> generaltools.desktopEdge "Declares commons-io 2.4: implementation, jvmMain"
        generaltools.gradleBuild.targets -> generaltools.testSuite "Runs its classes on every target; -PtestLevel selects its sets"
        generaltools.gradleBuild.targets -> generaltools.gradleBuild.catalog "Reads every dependency version: the module script through the libs accessors, the conventions through the Catalog helper; kotlin-floor sets the language and API pin and the kotlin-stdlib requirement"
        generaltools.gradleBuild.buildLogic -> generaltools.gradleBuild.targets "Holds its shared settings in the multiplatform-library and test-set conventions, which the module applies"
        generaltools.gradleBuild.buildLogic -> generaltools.gradleBuild.catalog "Imports it as libs: the conventions read it through the Catalog helper, the build script turns its three plugin aliases into dependencies"
        generaltools.gradleBuild.buildLogic -> generaltools.gradleBuild.apiProof "Sets explicitApi() and abiValidation() in the multiplatform-library convention"
        generaltools.gradleBuild.buildLogic -> generaltools.gradleBuild.apiReference "Applies Dokka with failOnWarning and names its publication task as the javadoc jars' source"
        generaltools.gradleBuild.buildLogic -> generaltools.gradleBuild.releaseSet "Defines the rehearsal repository and registers its one cleanup task"
        generaltools.gradleBuild.buildLogic -> central "Resolves its plugin dependencies, then JUnit 5 and MockK for its own tests"
        generaltools.gradleBuild.apiReference -> central "Ships Dokka's pages in every javadoc jar of an upload"

        // ---- planned (dashed: one end is Planned) ----
        generaltools.gradleBuild.javaFloor -> generaltools.gradleBuild.targets "Will replace jvmToolchain(17) and the foojay resolver with jvmTarget, -Xjdk-release and verifyJavaFloor"
        generaltools.gradleBuild.moduleLayout -> generaltools.gradleBuild.apiProof "Will give each library module its own dumps"
        generaltools.gradleBuild.moduleLayout -> generaltools.desktopEdge "Will build UserActions.kt in GeneralTools-desktop"
        generaltools.gradleBuild.moduleLayout -> generaltools.gradleBuild.buildLogic "Will add the JVM-library convention and make the root an unpublished aggregator"
        generaltools.gradleBuild.moduleLayout -> generaltools.gradleBuild.apiReference "Will add the umbrella's javadoc jar, the root's Dokka aggregate of both modules and two page-count checks"
        generaltools.gradleBuild.moduleLayout -> generaltools.gradleBuild.releaseSet "Will add the release set, uploaded as one deployment of six components, and the component-set assertion over the rehearsal"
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
        component generaltools.gradleBuild "Components" "The Gradle build as built at 3eb549b: six parts built, two planned." {
            include *
            autoLayout tb
        }
        dynamic generaltools.gradleBuild "Build" "./gradlew build on the one module, as built." {
            maintainer -> generaltools.gradleBuild.targets "./gradlew build: configure, compile jvm, js and wasmJs"
            generaltools.gradleBuild.buildLogic -> generaltools.gradleBuild.targets "configure: build-logic is built first; the module applies its conventions"
            generaltools.gradleBuild.targets -> generaltools.gradleBuild.catalog "configure: the plugins and dependencies at the catalog's versions"
            generaltools.gradleBuild.targets -> nodejs "kotlinNodeJsSetup, kotlinYarnSetup: Node.js and Yarn when missing"
            generaltools.gradleBuild.targets -> npm "kotlinNpmInstall, then the Yarn lock compared"
            generaltools.gradleBuild.targets -> generaltools.testSuite "jvmTest, jsNodeTest, wasmJsNodeTest"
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
