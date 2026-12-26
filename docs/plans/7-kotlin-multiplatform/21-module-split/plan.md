# Plan: split the library into a core module, a desktop module and an umbrella

- **Covers:** [SpartanLaboratories/GeneralTools#21](https://github.com/SpartanLaboratories/GeneralTools/issues/21),
  *"Split the multiplatform build into a core module and a module per device family before 3.0.0 ships"*, a sub-issue of
  the tracking issue [SpartanLaboratories/GeneralTools#7](https://github.com/SpartanLaboratories/GeneralTools/issues/7),
  *"Make GeneralTools Kotlin Multiplatform (Color and geometry usable from common code)"*.
- **Architecture:** [`../architecture.md`](../architecture.md), unit 5, `module-split`
  ([section 11.2](../architecture.md#112-remaining-units-and-landing-order), row 5); the systems
  [S11](../architecture.md#s11-version-catalog), [S12](../architecture.md#s12-build-logic),
  [S13](../architecture.md#s13-java-floor), [S14](../architecture.md#s14-module-layout-and-published-shape),
  [S15](../architecture.md#s15-api-reference-jars) and
  [S16](../architecture.md#s16-publication-proof-and-release-set); sections
  [7.1](../architecture.md#71-published-artifacts-and-what-a-consumer-resolves),
  [7.3](../architecture.md#73-build-structure) and [11.3](../architecture.md#113-break-ledger-and-proof).
- **Branch:** `feat/issue-21-module-split`, cut from the integration branch `feat/issue-7-kotlin-multiplatform`, which
  it lands into by its own pull request (not `master`).
- **What this plans:** the one module becomes three, `GeneralTools-core`, `GeneralTools-desktop` and the umbrella
  `GeneralTools`, with the build conventions they need, one upload for all of them, a written list of what they publish
  that every upload is compared with first, and the proof that the library is the same as before.
- **Status:** planning only.
- **Version:** none moves. The branch carries the unreleased `3.0.0`, and the CHANGELOG entries go in the section of the
  branch's unreleased work.
- **Baseline:** `feat/issue-7-kotlin-multiplatform` at `56d93e9`.

## Requirements

1. **Three modules,** each in a folder and a Gradle project named after its artifact: `GeneralTools-core` (Kotlin
   Multiplatform: everything in `commonMain`, and `MiscJvm.kt` in `jvmMain`), `GeneralTools-desktop` (Kotlin/JVM:
   `UserActions.kt`) and `GeneralTools`, an umbrella without sources. Six components are published at `3.0.0`:
   `GeneralTools`, `GeneralTools-core`, `GeneralTools-core-jvm`, `GeneralTools-core-js`, `GeneralTools-core-wasm-js` and
   `GeneralTools-desktop`.
2. **A 2.x consumer keeps its one dependency line:** `io.github.spartanlaboratories:GeneralTools` brings every class it
   had. A web build or common code declares `GeneralTools-core`.
3. **The library does not change:** no declaration, package, class or behaviour. The two JVM dumps together are today's
   dump, and the class files together are today's.
4. **One copy of the classes:** a Gradle build that still asks for `GeneralTools` 2.x beside a new artifact gets one
   copy of every class.
5. **Whole releases:** the three modules reach Maven Central in one upload or not at all, and what they publish is
   compared with a written list before any upload.
6. **Jars:** every component keeps its API reference jar and its sources jar; the umbrella's hold both modules'.
7. **Not part of this change:** the Java floor's own setting and guard, and the root POM for plain Maven, which come
   with `build-framework`.

## Current state

- One Gradle project, `GeneralTools`, is both the root and the library. Its main code is 19 Kotlin files, 17 in
  `src/commonMain` and 2 in `src/jvmMain`; its test files are 38 in `src/commonTest` and 15 in `src/jvmTest`, the
  logback configuration among them. Those 72 files below `src/`, the two API dumps and the build script are the 75 files
  that move.
- `src/jvmMain/kotlin/generaltools/` holds two files. `MiscJvm.kt` (`asURL`, `read`, `Logger.time`) is general JVM code,
  with slf4j-api in its API and kotlin-logging inside. `UserActions.kt` is the desktop code: seven public functions for
  screenshots, the browser and image files, on AWT and `java.awt.Robot`. It uses commons-io and kotlin-logging and **no
  declaration of the common code**, and nothing in the common code or in `MiscJvm.kt` uses it.
- `jvmTest` runs 406 tests, 15 of them in `UserActionsTest` and `UserActionsLoggingTest` and 391 elsewhere; `jsNodeTest`
  and `wasmJsNodeTest` run 354 each; `build-logic` has 29 tests in 6 classes.
- `build-logic` has three conventions: `generaltools.kotlin-multiplatform-library`, `generaltools.published-library` and
  `generaltools.test-sets`. The version catalog has no alias for the Kotlin/JVM plugin.
- `.gitattributes` matches `api/*.api` at the root only.
- `.github/workflows/Build.yml` runs `./gradlew build`, which is `check` and `assemble` on every project, so CI needs no
  change for more projects.
- The baseline publishes four components (`GeneralTools`, `GeneralTools-jvm`, `GeneralTools-js`,
  `GeneralTools-wasm-js`). The `-jvm` jar holds the code of both JVM files.

### Facts the design rests on

| Fact | Source |
|---|---|
| The publishing plugin derives the artifact id of a Kotlin target from the project's name: in the target's default id, `<project>-jvm`, it puts the module's artifact id in the place of that name. So each module's artifact id equals its project name. | vanniktech maven-publish 0.37.0, sources; [`published-shape-after-the-split.md`](../research/published-shape-after-the-split.md) |
| In every module the publishing plugin registers `prepareMavenCentralPublishing` (which adds the module to one shared build service), one `publish<Publication>PublicationToMavenCentralRepository` for each publication, `publishAllPublicationsToMavenCentralRepository`, `publishToMavenCentral` and `publishAndReleaseToMavenCentral`. Every task that stages a publication depends on its module's registration. At the end of the build the service uploads what was staged of every module that registered, as one deployment, and uploads nothing when a task has failed. | the same sources |
| Two options of Gradle take tasks out of an invocation and run what depends on them. `--exclude-task` takes out the task it names: an upload without one publication's staging task, or without a module's registration, lacks that publication or that module. `--no-rebuild` takes out what one project needs built of another: the umbrella's sources and javadoc jars can be folded from what an earlier build left of the two modules. No task fails with either. No other option takes tasks out of an invocation that goes on: `--dry-run` runs none, so nothing is uploaded, and with `--continue` nothing is uploaded once a task has failed. | Gradle 9.0.0, the sources of its options and dry runs; the publishing plugin's sources |
| A project that `ProjectBuilder` makes for a test has no version catalog, includes no other build and is handed no task graph. A test can put all three in place, so it can apply every convention and see `whenReady` run: the catalog as the extension `versionCatalogs`, and the other two through types that are internal to Gradle, such as `GradleInternal` and `TaskExecutionGraphInternal`. | Gradle 9.0.0, its sources |
| Gradle fails an archive task that would write two files to one path, unless the task sets a strategy for duplicates. | Gradle 9.0.0 |
| Dokka finds a module's Kotlin sources in the root's aggregate only when the Kotlin Gradle plugins are on the root script's plugin classpath. Without them it renders its chrome pages only, with a configuration-time warning that `failOnWarning` does not see. Hence the two Kotlin plugins with `apply false` at the root. | [`build-logic-and-version-catalog.md`](../research/build-logic-and-version-catalog.md); Dokka 2.3.0 |
| Gradle's `java-library` plugin gives the umbrella's variants no Kotlin platform attribute. Without it, a Kotlin/JS consumer of `GeneralTools` is refused at the core and desktop modules behind it, with an error that names neither the umbrella nor the way out. | Gradle 9.0.0; design [section 7.1](../architecture.md#71-published-artifacts-and-what-a-consumer-resolves) |
| The Kotlin/JVM plugin adds the compiler's own `kotlin-stdlib` (2.4.21) in API scope unless the module declares one; a Kotlin 2.2.0 consumer cannot read 2.4.21. | Kotlin Gradle plugin 2.4.21; design section 3.4 |
| By default the Kotlin plugin names a web target's output `<root project's name>-<project name>`. `outputModuleName` sets it. | Kotlin Gradle plugin 2.4.21 |

## Assumptions

| # | Assumption | If false |
|---|---|---|
| 1 | The published listing holds with real signatures as it does without: every file but a signature has a `.asc` beside it. The rehearsal on the maintainer's machine signs, and the listing's signed form is covered by a test. | `verifyComponentSet` fails and names the unsigned files with `, not signed`. The wiring of signing is wrong, not the listing. |
| 2 | CI's Linux with Temurin 17 builds and tests the three modules as Windows does with Gradle 9.0.0 on JDK 23. | CI fails on the push, and its log names the fault. `verifyComponentSet` does not run in CI. |
| 3 | The Central Portal accepts the five new artifact ids under the namespace, which is verified for the group. | Nothing is uploaded by this change; the `release` unit finds out. |
| 4 | A consumer compiles against the split artifacts as against the single jar. The proof shows what Gradle resolves; compiling with each supported Kotlin version and with Maven is the smoke matrix of `release` (design assumptions A3 and A20). | The constraint or the platform attribute is corrected there, and the listing with it. |

## Non-goals

- The Java floor's own setting and guard (`-Xjdk-release`, `verifyJavaFloor`; #23), the root POM for plain Maven (#17),
  the POM's repository address (#40), the annotation from `markers-core`, the Gradle wrapper, and the toolchain and its
  resolver: `build-framework`. `jvmToolchain(17)` and the resolver stay as they are.
- What a plain Maven build that declares `GeneralTools-core` alone resolves until then: one jar without a class. Such a
  build has to declare `GeneralTools-core-jvm`. Nothing is released from the integration branch in that state.
- Source changes: no KDoc, import, log line or test body changes in a file that moves. The open issues of `UserActions`
  (#14, #28, #34, #35), the import grouping of existing files (#22) and the multiplatform `SupportedExtension` stay
  where they are.
- `-android` and `-web` modules: no code exists for them.
- A test that keeps slf4j's `LoggerFactory` out of the main classes: `built-units-review`.
- The README's Releasing section, beyond what the organization's workflows are given and the steps from a computer:
  `release`. The API reference in CI and the project site: #19.
- A TestKit harness that builds sample projects with the conventions: the published listing and the comparison with the
  single module are the proof of the published shape.

## Design

### The layout

The finished repository, down to the files this change adds or moves:

```text
settings.gradle.kts                        the root project is GeneralTools-build; includes the three modules
build.gradle.kts                           new: the aggregator
.gitattributes
gradle/
  libs.versions.toml
  component-set.txt                        new: what the modules publish, one fact a line
GeneralTools-core/
  build.gradle.kts                         the library's former script
  api/
    GeneralTools-core.api
    GeneralTools-core.klib.api
  src/
    commonMain/   commonTest/              moved
    jvmMain/      jvmTest/                 moved, less UserActions and its two tests
GeneralTools-desktop/
  build.gradle.kts                         new
  api/GeneralTools-desktop.api             new
  src/main/kotlin/generaltools/
    UserActions.kt                         moved
  src/test/kotlin/com/spartanlabs/testing/integration/generaltools/
    UserActionsTest.kt                     moved
    UserActionsLoggingTest.kt              moved
    LogCapture.kt                          new: a copy of the core's
  src/test/resources/
    logback-test.xml                       new: a copy of the core's
GeneralTools/
  build.gradle.kts                         new: the umbrella
build-logic/src/main/kotlin/
  generaltools.kotlin-jvm-library.gradle.kts   new
  generaltools.release-set.gradle.kts          new
  com/spartanlabs/generaltools/build/
    ReleaseSet.kt                          new
    Archives.kt                            new
    ComponentSet.kt                        new
build-logic/src/test/kotlin/com/spartanlabs/testing/
  deterministic/generaltools/build/
    DocumentedFoldersTest.kt               new
    RequireWholeUploadTest.kt              new
  integration/generaltools/build/
    ArchivesTest.kt                        new
    ComponentSetTest.kt                    new
    LibraryConventionsTest.kt              new
    ReleaseSetWiringTest.kt                new
```

**Names.** A module's folder, project and artifact id are one name. The root project is `GeneralTools-build`: a
composite build replaces `io.github.spartanlaboratories:GeneralTools` by the project of that name, and there must be one
such project, the umbrella.

**Packages do not change.** `com.spartanlabs.generaltools` spans both jars, `MiscKt` in the core's and `UserActionsKt`
in the desktop's. A class path allows that; a Java module path does not.

### What a consumer resolves

| Declared | Gradle JVM build | Gradle web build | Maven build, between this change and `build-framework` |
|---|---|---|---|
| `GeneralTools` | the umbrella's empty jar, the core's JVM jar, the desktop jar, kotlin-stdlib 2.2.0, slf4j-api; at run time also kotlin-logging-jvm 8.0.7 and commons-io | refused: `No matching variant of io.github.spartanlaboratories:GeneralTools:3.0.0` | the same jars, and the class-less jar of the core's root, which does no harm |
| `GeneralTools-core` | the core's JVM jar, kotlin-stdlib 2.2.0, slf4j-api | the `js` or `wasmJs` klib with its stdlib | the class-less root jar alone |
| `GeneralTools-desktop` | the core's JVM jar, the desktop jar, kotlin-stdlib 2.2.0, slf4j-api | refused in the same way | the core's JVM jar and the desktop jar, because the desktop's POM names `GeneralTools-core-jvm` |

A build that holds `GeneralTools:2.2.0` beside `GeneralTools-core` or `GeneralTools-desktop`:

- **Gradle** selects the 3.0.0 umbrella through the constraint that both modules publish, and holds one copy of each
  class.
- **Maven** does not apply a constraint that stands in a dependency's `dependencyManagement`, and keeps the 2.2.0 jar.
  Beside `GeneralTools-desktop` or `GeneralTools-core-jvm` that is two copies of the classes. The README's migration
  notes say how such a build gets one.

### What applies and reads what

```mermaid
flowchart LR
  ROOT["root project<br/>GeneralTools-build"]
  CORE["GeneralTools-core"]
  DESK["GeneralTools-desktop"]
  UMB["GeneralTools<br/>java-library"]

  subgraph bl["build-logic"]
    RS["generaltools.release-set"]
    KMP["generaltools.kotlin-multiplatform-library"]
    JVM["generaltools.kotlin-jvm-library"]
    PUB["generaltools.published-library"]
    TST["generaltools.test-sets"]
  end

  ROOT -- applies --> RS
  CORE -- applies --> KMP
  DESK -- applies --> JVM
  UMB -- applies --> PUB
  KMP -- applies --> PUB
  KMP -- applies --> TST
  JVM -- applies --> PUB
  JVM -- applies --> TST
  DESK -- "api" --> CORE
  UMB -- "api" --> CORE
  UMB -- "api" --> DESK
  ROOT -. "aggregates the documentation of" .-> CORE
  ROOT -. "aggregates the documentation of" .-> DESK
```

| Convention or script | Applies | Is for | Reads |
|---|---|---|---|
| `generaltools.published-library` | Dokka, the publishing plugin | every published module: signing, the POM, `failOnWarning`, the rehearsal repository and, new, the upload with the rest of the release set, after the comparison with the listing | `uploadWithReleaseSet`, `GeneralToolsBuild` |
| `generaltools.kotlin-multiplatform-library` | Kotlin Multiplatform, `published-library`, `test-sets` | the core; new: the web output names | `Catalog.languageFloor`, `kotlin-stdlib-floor`, `logback-classic`, `JAVA_FLOOR`, `DOKKA_PUBLICATION_TASK` |
| `generaltools.kotlin-jvm-library` (new) | Kotlin/JVM, `published-library`, `test-sets` | the desktop module, in the least form it needs: toolchain 17, strict explicit API, the language and API floor, the ABI dump, kotlin-stdlib at the floor in API scope, kotlin-test and logback for the tests, JUnit 5, the platform's publication | the same |
| `generaltools.release-set` (new) | nothing | the root only: the upload guard and `verifyComponentSet` | `RELEASE_SET`, `COMPONENT_SET_TASK`, `requireWholeUpload`, `requireComponentSet`, the rehearsal directory |
| root `build.gradle.kts` | `release-set`, Dokka; the two Kotlin plugins with `apply false` | the aggregator | `requireReferenceOf`, `DOKKA_PUBLICATION_TASK` |
| `GeneralTools/build.gradle.kts` | `java-library`, `published-library` | the umbrella | `JAVA_FLOOR`, `DOKKA_PUBLICATION_TASK`, `requireFoldedSources`, `requireReferenceOf` |

`Catalog.languageFloor` derives the language and API version from the catalog's `kotlin-floor`; two conventions read it
now, so the derivation stands in one place. `RELEASE_SET` names the three modules once.

Two orders matter:

- A library convention calls the publishing plugin's `configure(...)` in its body, after its `plugins` block has applied
  the Kotlin plugin, which that call needs.
- The umbrella's script calls `configure(JavaLibrary(...))` before it names `sourcesJar` or `dokkaJavadocJar`, because
  that call registers them.

### What stands here and what the build framework replaces

| Piece | Here | At `build-framework` |
|---|---|---|
| Three modules, the umbrella, the constraint, `Automatic-Module-Name` | yes, in the modules' own scripts | stays the library's own |
| JVM-library convention | yes, in its least form: the desktop module needs one the day it exists | replaced by the framework's plugin |
| Multiplatform and publishing conventions, test sets | as they are, plus the web output names and the release set's upload | replaced |
| Kotlin and Java pins in one place (`languageFloor`, `JAVA_FLOOR`) | yes | the framework's consumer floor |
| Toolchain and its resolver | unchanged | settled there |
| `-Xjdk-release`, `verifyJavaFloor` | no | arrives (#23) |
| Root POM for plain Maven | no | arrives (#17) |
| Root aggregator, Dokka aggregate and its page check | yes | stays |
| The umbrella's folded jars and their two checks | yes | stays, refitted |
| Release set, upload guard, component listing and its task | yes, in a root convention of their own, so that they outlive the module conventions | stays, refitted |

### One upload of the whole set

`uploadWithReleaseSet()` makes each module's `publishToMavenCentral` and `publishAndReleaseToMavenCentral` depend on the
other modules' `publishAllPublicationsToMavenCentralRepository`. Each staging task brings its module's
`prepareMavenCentralPublishing`, so every module is registered and the build's end uploads all of them. The dependency
is on the other modules' staging tasks and never on their upload tasks, so no task waits for itself.

It also makes each module's `prepareMavenCentralPublishing` depend on the root's `verifyComponentSet`. So an upload
rehearses all three modules and compares them with [the listing](#the-component-listing) before it stages anything, and
when the two differ the build fails and nothing is uploaded.

```mermaid
flowchart LR
  ASK["publishToMavenCentral<br/>of any one module"]
  OWN["its own staging task"]
  OTHER["the staging task<br/>of each other module"]
  REG["each module's<br/>prepareMavenCentralPublishing"]
  SET["the root's<br/>verifyComponentSet"]
  REH["each module's publication<br/>to the rehearsal repository"]

  ASK --> OWN
  ASK --> OTHER
  OWN --> REG
  OTHER --> REG
  REG --> SET
  SET --> REH
```

An arrow reads "depends on".

- **A module left out of the set.** A module that applies the publishing convention and is not in `RELEASE_SET` fails
  its configuration.
- **A partial upload.** The root's convention looks at the task graph before the first task runs, and refuses an
  invocation that would upload a part of the set: a module's staging task called alone, or the lifecycle task `publish`,
  which would stage everything to every repository. Refusing `publish` is wanted; the rehearsal and
  `publishToMavenLocal` do not pass through it. The failure names the missing modules.
- **An upload that leaves tasks out.** The same guard refuses an upload with `--exclude-task`, whatever the task, and
  names it, and an upload with `--no-rebuild`. Gradle would run the rest of either without a failure. The first could
  lack a publication, a module or the comparison; the second could fold the umbrella's jars from what an earlier build
  left of the two modules. No other option takes a task out of an upload that then goes through
  ([Facts the design rests on](#facts-the-design-rests-on)). When Gradle reuses a configuration cache entry that the same
  command stored without `--no-rebuild`, the guard does not run, and need not: the entry holds the tasks of the full
  build, and the option changes nothing.
- **Everything else.** An invocation that registers no module for Maven Central is not affected. The organization's
  publish workflow makes such a one: it uploads the files that `publishToMavenLocal` made of the modules it was given. On
  that route the set is whole when the workflow is given all three, and compared with the listing when
  `verifyComponentSet` is run before it ([Interfaces with sibling units](#interfaces-with-sibling-units), `release`).

### The umbrella

`GeneralTools` applies `java-library` and has nothing to compile. `api` on both modules is all a consumer gets from it.

- **Attributes.** The toolchain's release gives its two variants `org.gradle.jvm.version` 17, and its script gives them
  the Kotlin platform attribute `jvm`.
- **Sources jar.** Folded from the archives the two modules publish (the core's JVM and common sources, the desktop's),
  without their `META-INF`. Gradle fails the task by default when two files would have one path in the jar, so the script
  sets no strategy for duplicates. The jar's action then compares its number of Kotlin files with the number in the
  modules' source folders, 19.
- **Javadoc jar.** Dokka's aggregate of both modules; it must hold a page of each.
- **When the checks run.** `assemble` builds the sources jar, as Gradle wires it, so CI's `./gradlew build` counts its
  files. The script makes `check` build it too, so that `check` on its own counts them as well. The javadoc jar is built
  by a rehearsal or an upload.

### The aggregator

The root publishes nothing. It holds Dokka's aggregate of both modules, with `failOnWarning` and a check that the output
holds pages of both, and it applies the release-set convention.

### The component listing

`gradle/component-set.txt` states what is published, one fact a line, each opening with the component's name.
`verifyComponentSet` publishes every module to the rehearsal repository and compares the two, in either direction. The
order of the lines is free, and each stands once: a repeated line fails too.

| Line, after `<component>: ` | States |
|---|---|
| `file <suffix>`, with `, not signed` where no `.asc` lies beside it | a published file, named without `<component>-<version>` |
| `jar with classes`, `jar without a class` | what the main jar holds |
| `jar with Automatic-Module-Name <name>` | the manifest entry |
| `javadoc jar documents <folder>` or `... nothing` | the top folders of the javadoc jar that hold pages of declarations |
| `variant <usage> <platform>`, with `for Java <n>` | a variant of the module file that is not documentation |
| `variant ... is in <coordinate>` | where the variant's files are published |
| `variant ... depends on <coordinate>`, `variant ... constrains <coordinate>` | its dependencies and constraints |
| `pom depends on <coordinate>, <scope>`, `pom manages <coordinate>` | the POM's dependencies and `dependencyManagement` |
| `also at version <version>` | a second version of the component in the repository |

The task stands outside `check`, because publishing signs and CI has no signing key
([What cannot be automated](#what-cannot-be-automated)); an upload runs it by itself
([One upload of the whole set](#one-upload-of-the-whole-set)). The listing is written by hand from the design's
[section 11.3](../architecture.md#113-break-ledger-and-proof) and reviewed line by line; it is never generated from the
output it checks. It names no line that only `build-framework` brings. It names Kotlin 2.4.21 for the web artifacts'
stdlib, so a compiler bump edits it.

### Failure paths, mutability and visibility

Each failure here is a fault of the build's configuration, of its invocation or of what it built, and the caller is
Gradle, so each throws and none returns a `Result` (R-29).

| Signature | Failure | Where it lands |
|---|---|---|
| `requireReferenceOf(reference: File, modules: List<String>)` (public) | `GradleException`: `The API reference <reference> holds no page of [<modules>].` | not caught: the root's Dokka task or the umbrella's javadoc jar fails |
| `requireFoldedSources(sourcesJar: File, sources: Int)` (public) | `GradleException`: `<jar> holds <n> Kotlin files; the modules it is folded from have <m>.` | not caught: the umbrella's `sourcesJar` fails |
| `requireComponentSet(repository: File, listing: File, group: String, version: String)` (`internal`) | `GradleException`: `<repository> does not hold the components of <listing>:`, then one line each, `  missing: <line>`, `  not in the listing: <line>` or `  more than once in the listing: <line>`. A listing that cannot be read throws the reader's own exception. | not caught: `verifyComponentSet` fails, and an upload with it |
| `componentSet(repository: File, group: String, version: String): List<String>` (`internal`) | none of its own: the list is empty when the repository holds nothing of the group. A POM or module file that does not parse throws the parser's exception. | as above |
| `filesIn(container: File): List<String>` (`internal`) | none of its own: a path that is neither a folder nor a zip archive throws from `ZipFile` | the task that called it fails |
| `documentedFolders(files: Collection<String>): List<String>` (`internal`, pure) | none | n/a |
| `Project.uploadWithReleaseSet()` (`internal`) | a project outside the set: `GradleException`: `<path> publishes and is not in the release set [...]; add it to GeneralToolsBuild.` | not caught: the project's configuration fails |
| `requireWholeUpload(scheduled: Collection<String>, excluded: Collection<String>, rebuildsDependencies: Boolean)` (`internal`, pure) | `GradleException`: `This invocation uploads to Maven Central and leaves out [...]. A release holds all that its modules publish: run it without --exclude-task.`, `This invocation uploads to Maven Central without rebuilding what its modules take from one another. A release is built from its sources: run it without --no-rebuild.`, or `This invocation uploads to Maven Central without the task that stages every publication of [...]. The modules are released together: run publishToMavenCentral on any one of them.` | not caught: the build stops before its first task |
| `Catalog.languageFloor: KotlinVersion` (`internal`) | `GradleException` where the catalog has no `kotlin-floor`; `IllegalArgumentException` where the Kotlin plugin knows no such version | not caught: configuration fails |
| `GeneralToolsBuild.RELEASE_SET: List<String>`, `GeneralToolsBuild.COMPONENT_SET_TASK: String` (public) | none | n/a |

`requireReferenceOf` and `requireFoldedSources` are public because a script outside `build-logic`, compiled as another
Kotlin module, calls them. `GeneralToolsBuild` is public for the same reason, and the two values are members of it. The
rest is `internal`. All state is configuration-time and immutable (`val`, read-only `List`); a task action holds values
and never the script, so the configuration cache can store it; there is no concurrency beyond Gradle's own.

### Openness and stability tier

Nothing in the library's public API changes tier. The new public surface is the artifact names: once released, moving a
class between the modules or renaming an artifact is a breaking change
([section 9.1](../architecture.md#91-openness-by-surface)). The module names are the seam for later device families
(`GeneralTools-android`, `GeneralTools-web`): each is a new module that depends on the core in API scope and joins
`RELEASE_SET` and the listing. `build-logic` is internal tooling.

### Logging

The change adds no log event: a failed check is an exception with its text. The line `Test levels selected: [...]` is
printed once for each library module, so twice. The desktop module's tests read log events, so they need logback at
TRACE for `com.spartanlabs` and a `LogCapture` of their own, both copies of the core's: each module's tests stand alone,
and a shared test-fixtures module for about 40 lines would be a fourth project that has to be kept out of the release
set.

### Stages

| id | name | brief | kind | steps |
|---|---|---|---|---|
| `before-state` | The state before the split | What the one module builds, tests and publishes is kept outside the repository, to compare the three modules with | check | build: Build, test and publish to the rehearsal repository; keep: Keep the published files, the test results and the dumps |
| `moves` | The file moves | Every file that only moves stands in its module's folder with its content unchanged | work | desktop: Move the user actions and their two tests; core: Move everything else, the dumps and the build script; renames: Read that all of them are pure renames |
| `build-logic` | The build's conventions | The build can make a plain Kotlin/JVM library, and uploads its modules only together, once what they publish matches a written list | work | catalog: Add the Kotlin/JVM plugin to the catalog; helpers: Add the release set, the jar checks and the component listing's reader; conventions: Add two conventions and extend two; tests: Test the helpers and the wiring; own-tests: Run the build's own tests |
| `modules` | The three modules | The core, the desktop module and the umbrella build, each with its own dependencies, jars and API dump | work | settings: Name the root project and include the modules; core: Give the core its own coordinates and constraint; desktop: Add the desktop module and its test support; dumps: Divide the API dump between the two modules; umbrella: Add the umbrella and its folded jars; root: Make the root script the aggregator; listing: List what the modules publish; attributes: Keep the dumps' line endings |
| `proof` | The proof | The same classes, tests and declarations as before, in six components that are published and uploaded together | check | full-build: Build, test and publish all three modules; api-dumps: Compare the API dumps; publications: Compare the published metadata; jars: Compare the classes and sources; tests: Compare the tests that ran; uploads: Read what an upload would hold; levels: Select two test sets on the desktop module and count the tests that run; resolve: Read what a consumer gets; probes: Break three wirings and one declaration and read the failures; change-set: Read the change set |

From the end of `moves` to the end of `modules` the main build is incomplete and builds nothing of the library;
`build-logic` is checked on its own in between, with `./gradlew :build-logic:test`. `README.md` and `CHANGELOG.md` are
written from [Documentation impact](#documentation-impact) after the proof, with the as-built record; they are part of
the same change.

## File-by-file changes

Every new Kotlin file and script groups its imports as `policy/documentation/commenting.md` sets out, in the form the
repository's newer files use (`//region 1. Organization Internal`, then `// 1.1 Spartan Laboratories`, and so on); an
import added to an existing file goes into its group there, and the grouping of the library's sources is not touched.
Each file is shown once, in its final form. The stage `before-state` comes first and changes no file; its commands are
[before the split](#before-the-split-build-keep) in the proof.

### The moves

#### `desktop`, `core`, `renames`: move the files

From the repository root:

```sh
T=src/test/kotlin/com/spartanlabs/testing/integration/generaltools
mkdir -p GeneralTools-core/api GeneralTools-desktop/src/main/kotlin/generaltools "GeneralTools-desktop/$T"
git mv src/jvmMain/kotlin/generaltools/UserActions.kt GeneralTools-desktop/src/main/kotlin/generaltools/
git mv src/jvmTest/kotlin/com/spartanlabs/testing/integration/generaltools/UserActionsTest.kt \
       src/jvmTest/kotlin/com/spartanlabs/testing/integration/generaltools/UserActionsLoggingTest.kt "GeneralTools-desktop/$T/"
git mv src GeneralTools-core/src
git mv api/GeneralTools.api GeneralTools-core/api/GeneralTools-core.api
git mv api/GeneralTools.klib.api GeneralTools-core/api/GeneralTools-core.klib.api
git mv build.gradle.kts GeneralTools-core/build.gradle.kts
if [ -d api ]; then rmdir api; fi
git diff --cached -M --name-status | cut -f1 | sort | uniq -c          # 75 R100
```

The order matters: the user actions leave `src/` first, then `src/` moves whole. The first four commands are `desktop`
(with the folders it needs), the next five are `core`, and the last line is `renames`: it reads `75 R100`, so no file
changed its content. `git mv` stages the renames; nothing else in this plan stages or commits anything.

| From | Files | To |
|---|---|---|
| `src/jvmMain/.../UserActions.kt` | 1 | `GeneralTools-desktop/src/main/kotlin/generaltools/` |
| `UserActionsTest.kt`, `UserActionsLoggingTest.kt` of `src/jvmTest` | 2 | `GeneralTools-desktop/src/test/kotlin/com/spartanlabs/testing/integration/generaltools/` |
| `src/commonMain` | 17 | `GeneralTools-core/src/commonMain` |
| `src/commonTest` | 38 | `GeneralTools-core/src/commonTest` |
| `src/jvmMain`, the rest (`MiscJvm.kt`) | 1 | `GeneralTools-core/src/jvmMain` |
| `src/jvmTest`, the rest | 13 | `GeneralTools-core/src/jvmTest` |
| the two dumps in `api/` | 2 | `GeneralTools-core/api/`, renamed after the module |
| `build.gradle.kts` | 1 | `GeneralTools-core/build.gradle.kts` |

Once the edits are in the same commit as the moves, Git follows 74 of the 75. The build script is the exception, because
a new `build.gradle.kts` stands at the root.

### `build-logic`

#### `catalog`: the Kotlin/JVM plugin

##### `gradle/libs.versions.toml`

The alias shares the `kotlin` version with the multiplatform plugin.

```diff
@@ -11,8 +11,7 @@
 junit = "5.14.5"
 kotlin = "2.4.21"
-# The Kotlin floor, as major.minor.patch. The oldest consumers, Kotlin 2.2.0 (MyGameTools) and Kotlin 2.1.20
-# (MyGameClient through gametools), can read language and API 2.2. The floor's major.minor is the language and API
-# pin, and the whole version is the kotlin-stdlib requirement that common code publishes (the web targets also require
-# the compiler's own stdlib).
+# The Kotlin floor, as major.minor.patch: the oldest compiler a JVM consumer builds with. Its major.minor is the language
+# and API pin, and the whole version is the kotlin-stdlib requirement that every module publishes (the web targets also
+# require the compiler's own stdlib).
 kotlin-floor = "2.2.0"
 # The organization's one kotlin-logging version: exact, never a range.
@@ -38,4 +37,5 @@
 [plugins]
 dokka = { id = "org.jetbrains.dokka", version.ref = "dokka" }
+kotlin-jvm = { id = "org.jetbrains.kotlin.jvm", version.ref = "kotlin" }
 kotlin-multiplatform = { id = "org.jetbrains.kotlin.multiplatform", version.ref = "kotlin" }
 vanniktech-maven-publish = { id = "com.vanniktech.maven.publish", version.ref = "vanniktech-maven-publish" }
```

##### `build-logic/build.gradle.kts`

The plugin's marker joins the conventions' classpath. MockK serves tests of the integration set as well as of the
component set, so its comment names neither.

```diff
@@ -5,5 +5,5 @@
 //endregion
 
-// The build's shared configuration: the three generaltools.* convention plugins and their helpers in
+// The build's shared configuration: the generaltools.* convention plugins and their helpers in
 // com.spartanlabs.generaltools.build. The root settings.gradle.kts includes this build under pluginManagement, so it is
 // built before the main build's scripts compile. The main build's `check` runs its tests by test set.
@@ -19,9 +19,10 @@
 dependencies {
     // The plugins the conventions apply, at the version the catalog holds.
+    implementation(libs.plugins.kotlin.jvm.marker())
     implementation(libs.plugins.kotlin.multiplatform.marker())
     implementation(libs.plugins.vanniktech.maven.publish.marker())
     implementation(libs.plugins.dokka.marker())
 
-    // The tests of the build's own logic: JUnit 5, aligned by its BOM, and MockK for the mocks of the component tests.
+    // The tests of the build's own logic: JUnit 5, aligned by its BOM, and MockK for their mocks.
     testImplementation(platform(libs.junit.bom))
     testImplementation(libs.junit.jupiter)
```

#### `helpers`: the release set, the jar checks and the listing's reader

All in `build-logic/src/main/kotlin/com/spartanlabs/generaltools/build/`.

##### `GeneralToolsBuild.kt`

`RELEASE_SET` and `COMPONENT_SET_TASK` join the shared values. The set is a `val`, since a list cannot be a `const`.

```diff
@@ -2,8 +2,14 @@
 
 /**
- * The values the build's conventions share, written once: compile-time constants that the conventions and module
- * scripts can read. Internal tooling: not part of the library's API.
+ * The values the build's conventions share, written once: constants that the conventions and module scripts can read.
+ * Internal tooling: not part of the library's API.
  */
 object GeneralToolsBuild {
+    /**
+     * The release set: the modules that reach Maven Central together, in one upload. Each is a project name, which is
+     * also the module's artifact id. Every module that applies the publishing convention is listed. Immutable.
+     */
+    val RELEASE_SET: List<String> = listOf("GeneralTools-core", "GeneralTools-desktop", "GeneralTools")
+
     /**
      * The oldest Java release every JVM artifact runs on: the class-file target of the `jvm` target and its published
@@ -23,3 +29,6 @@
     /** The one task of a build that empties the rehearsal repository. */
     const val REHEARSAL_CLEANUP_TASK: String = "deleteRehearsalRepository"
+
+    /** The root project's task that compares what the modules publish with their listing. Every upload waits for it. */
+    const val COMPONENT_SET_TASK: String = "verifyComponentSet"
 }
```

##### `Catalog.kt`

`languageFloor` moves here from the multiplatform convention, so that both library conventions read one derivation.

```diff
@@ -1,4 +1,8 @@
 package com.spartanlabs.generaltools.build
 
+//region 2. Intended Function
+import org.jetbrains.kotlin.gradle.dsl.KotlinVersion
+//endregion
+
 //region 3. Utility / Catch-all
 // 3.3 Third party
@@ -58,4 +62,14 @@
     }
 
+/**
+ * The language and API version every module compiles with: the `major.minor` of the catalog version `kotlin-floor`, whose
+ * whole value is the `kotlin-stdlib` the modules require.
+ *
+ * @throws GradleException when the catalog has no version `kotlin-floor`.
+ * @throws IllegalArgumentException when the applied Kotlin Gradle plugin knows no such language version.
+ */
+internal val Catalog.languageFloor: KotlinVersion
+    get() = KotlinVersion.fromVersion(version("kotlin-floor").substringBeforeLast('.'))
+
 private fun noCatalog(): GradleException =
     GradleException("The build has no version catalog `$CATALOG_NAME`; the conventions read $CATALOG_FILE through it.")
```

##### `ReleaseSet.kt` (new)

The wiring of one upload behind the comparison with the listing, and the guard, which reads nothing but the tasks' paths
and the two options that take tasks out.

```kotlin
package com.spartanlabs.generaltools.build

//region 3. Utility / Catch-all
// 3.3 Third party
import org.gradle.api.GradleException
import org.gradle.api.Project
//endregion

// Tasks the publishing plugin registers on every module that publishes to Maven Central. A module takes part in the
// upload at the end of the build when its registration task ran, which every one of its staging tasks depends on.
private const val REGISTRATION_TASK = "prepareMavenCentralPublishing"
private const val STAGING_TASK = "publishAllPublicationsToMavenCentralRepository"
private val uploadTasks = listOf("publishToMavenCentral", "publishAndReleaseToMavenCentral")

/**
 * Makes each task that uploads this module stage the other modules of [GeneralToolsBuild.RELEASE_SET] too, which
 * registers them for the same upload. It depends on their staging tasks and never on their upload tasks: those depend
 * on this module's staging task in turn, so no task waits on itself.
 *
 * This module is registered, and so staged, only once the root project's [GeneralToolsBuild.COMPONENT_SET_TASK] has
 * found that the modules publish what their listing states.
 *
 * @throws GradleException when this module is not in the release set: it would be left out of every upload that is asked
 * of another module.
 */
internal fun Project.uploadWithReleaseSet() {
    val releaseSet = GeneralToolsBuild.RELEASE_SET
    if (name !in releaseSet) {
        throw GradleException("$path publishes and is not in the release set $releaseSet; add it to GeneralToolsBuild.")
    }
    val others = releaseSet.filterNot { it == name }.map { ":$it:$STAGING_TASK" }
    uploadTasks.forEach { task -> tasks.named(task) { dependsOn(others) } }
    tasks.named(REGISTRATION_TASK) { dependsOn(":${GeneralToolsBuild.COMPONENT_SET_TASK}") }
}

/**
 * Checks that an invocation uploads all of [GeneralToolsBuild.RELEASE_SET], built from its sources, or nothing.
 *
 * The upload holds what was staged of each module that was registered. So an invocation that registers a module has to
 * run the task that stages every publication of each module, and to leave no task out. Gradle runs what depends on a
 * missing task without it, and nothing fails: with `--exclude-task` one publication's staging, a module's registration
 * or the comparison with the listing would be missing, and with `--no-rebuild` the umbrella's jars would be made of
 * what an earlier build left of the other modules.
 *
 * Pure: the same arguments always pass, or fail with the same text.
 *
 * @param scheduled the paths of the tasks the invocation runs.
 * @param excluded the tasks it leaves out with `--exclude-task`, as it names them.
 * @param rebuildsDependencies whether it builds what its projects take from one another; `--no-rebuild` turns that off.
 * @throws GradleException when an invocation that registers a module leaves a task out, rebuilds no dependencies, or
 * lacks a module's staging task; the message names those tasks, the option, or those modules in the set's order.
 */
internal fun requireWholeUpload(
    scheduled: Collection<String>,
    excluded: Collection<String>,
    rebuildsDependencies: Boolean,
) {
    val paths = scheduled.toSet()
    if (paths.none { it.endsWith(":$REGISTRATION_TASK") }) return
    if (excluded.isNotEmpty()) {
        throw GradleException(
            "This invocation uploads to Maven Central and leaves out $excluded. A release holds all that its modules " +
                "publish: run it without --exclude-task.",
        )
    }
    if (!rebuildsDependencies) {
        throw GradleException(
            "This invocation uploads to Maven Central without rebuilding what its modules take from one another. A " +
                "release is built from its sources: run it without --no-rebuild.",
        )
    }
    val missing = GeneralToolsBuild.RELEASE_SET.filterNot { ":$it:$STAGING_TASK" in paths }
    if (missing.isNotEmpty()) {
        throw GradleException(
            "This invocation uploads to Maven Central without the task that stages every publication of $missing. The " +
                "modules are released together: run publishToMavenCentral on any one of them.",
        )
    }
}
```

##### `Archives.kt` (new)

The checks on folders and jars. A page of a declaration is told from the pages Dokka writes whether or not it found
anything.

```kotlin
package com.spartanlabs.generaltools.build

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.util.zip.ZipFile
// 3.3 Third party
import org.gradle.api.GradleException
//endregion

// Dokka writes these pages at the top of a reference, and at the top of each module's folder in a reference of several
// modules, whether or not it found anything to document.
//language=RegExp
private val framePage = Regex("""([^/]+/)?(index|navigation)\.html""")

/**
 * The files of a folder or an archive.
 *
 * @param container the folder, or the jar.
 * @return the files' paths relative to it, separated by `/`, in no particular order; folders are not among them.
 */
internal fun filesIn(container: File): List<String> =
    if (container.isDirectory) {
        container.walkTopDown().filter(File::isFile).map { it.relativeTo(container).invariantSeparatorsPath }.toList()
    } else {
        ZipFile(container).use { zip ->
            zip.entries().asSequence().filterNot { it.isDirectory }.map { it.name }.toList()
        }
    }

/**
 * The folders at the top of an API reference that hold pages of documented declarations.
 *
 * Pure: the same files always give the same folders.
 *
 * @param files the paths of the reference's files, separated by `/`.
 * @return the folders' names, sorted: one per module in a reference of several modules.
 */
internal fun documentedFolders(files: Collection<String>): List<String> =
    files.filter { it.endsWith(".html") && '/' in it && !framePage.matches(it) }
        .map { it.substringBefore('/') }
        .distinct()
        .sorted()

/**
 * Checks that an API reference of several modules documents each of them.
 *
 * @param reference the folder or the jar that holds the reference.
 * @param modules the modules' names, which are the names of their folders in it.
 * @throws GradleException naming the modules it holds no page of.
 */
fun requireReferenceOf(reference: File, modules: List<String>) {
    val missing = modules - documentedFolders(filesIn(reference)).toSet()
    if (missing.isNotEmpty()) throw GradleException("The API reference $reference holds no page of $missing.")
}

/**
 * Checks that a folded sources jar holds as many Kotlin files as the modules it is folded from.
 *
 * @param sourcesJar the jar.
 * @param sources the number of Kotlin source files those modules have.
 * @throws GradleException stating both numbers when they differ.
 */
fun requireFoldedSources(sourcesJar: File, sources: Int) {
    val folded = filesIn(sourcesJar).count { it.endsWith(".kt") }
    if (folded != sources) {
        throw GradleException("$sourcesJar holds $folded Kotlin files; the modules it is folded from have $sources.")
    }
}
```

##### `ComponentSet.kt` (new)

Reads a repository in Maven layout into the lines of the listing, and compares. The module files are read with Groovy's
`JsonSlurper` and the POMs with the JDK's XML parser, so `build-logic` gains no dependency. A version equal to the
build's is written `<version>`, and a POM dependency without a scope has Maven's default, `compile`.

```kotlin
package com.spartanlabs.generaltools.build

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.util.jar.JarFile
import javax.xml.parsers.DocumentBuilderFactory
import org.w3c.dom.Element
// 3.3 Third party
import groovy.json.JsonSlurper
import org.gradle.api.GradleException
//endregion

// What a repository holds beside a published file: its checksums, and its signature, which the file's own line reports.
//language=RegExp
private val besideAFile = Regex(""".+\.(md5|sha1|sha256|sha512|asc)""")

/**
 * Checks that a repository holds exactly the published components that a listing states.
 *
 * @param repository the folder of a repository in Maven layout.
 * @param listing the file with the expected lines of [componentSet]; blank lines and lines that open with `#` are not
 * part of them.
 * @param group the group id of the components.
 * @param version their version.
 * @throws GradleException with every line that is missing, every line the listing does not hold, and every line it holds
 * more than once.
 */
internal fun requireComponentSet(repository: File, listing: File, group: String, version: String) {
    val expected = listing.readLines().filterNot { it.isBlank() || it.startsWith('#') }
    val actual = componentSet(repository, group, version)
    val differences = (expected - actual.toSet()).map { "  missing: $it" } +
        (actual - expected.toSet()).map { "  not in the listing: $it" } +
        expected.groupBy { it }.filterValues { it.size > 1 }.keys.map { "  more than once in the listing: $it" }
    if (differences.isNotEmpty()) {
        throw GradleException(
            "$repository does not hold the components of $listing:\n" + differences.joinToString("\n"),
        )
    }
}

/**
 * The published components of one group at one version, as text: one fact a line, each opening with the component's name.
 * The facts are a component's files and whether each is signed; whether its jar holds classes, and the jar's
 * `Automatic-Module-Name`; the folders its javadoc jar documents; the Java version, dependencies and constraints of each
 * variant in its Gradle module file; and the dependencies of its POM.
 *
 * @param repository the folder of a repository in Maven layout.
 * @param group the group id.
 * @param version the version; the lines write it as `<version>`.
 * @return the lines, by component and then in alphabetical order; empty when the repository holds nothing of [group].
 */
internal fun componentSet(repository: File, group: String, version: String): List<String> =
    File(repository, group.replace('.', '/')).listFiles(File::isDirectory).orEmpty().sortedBy { it.name }
        .flatMap { folder -> PublishedComponent(folder, version).facts().sorted().map { "${folder.name}: $it" } }

/** The component published in [artifactFolder] at [version]. Reads its files when [facts] is called. */
private class PublishedComponent(private val artifactFolder: File, private val version: String) {
    private val folder = File(artifactFolder, version)
    private val filePrefix = "${artifactFolder.name}-$version"

    fun facts(): List<String> = otherVersions() + files() + jar() + reference() + variants() + pom()

    private fun file(suffix: String): File? = File(folder, filePrefix + suffix).takeIf(File::isFile)

    private fun otherVersions(): List<String> =
        artifactFolder.listFiles(File::isDirectory).orEmpty().filter { it.name != version }
            .map { "also at version ${it.name}" }

    private fun files(): List<String> =
        folder.listFiles(File::isFile).orEmpty().filterNot { besideAFile.matches(it.name) }.map { file ->
            val signed = File(folder, "${file.name}.asc").isFile
            "file ${file.name.removePrefix(filePrefix)}${if (signed) "" else ", not signed"}"
        }

    private fun jar(): List<String> {
        val jar = file(".jar") ?: return emptyList()
        val classes = filesIn(jar).any { it.endsWith(".class") }
        val moduleName = JarFile(jar).use { it.manifest?.mainAttributes?.getValue("Automatic-Module-Name") }
        return listOfNotNull(
            if (classes) "jar with classes" else "jar without a class",
            moduleName?.let { "jar with Automatic-Module-Name $it" },
        )
    }

    private fun reference(): List<String> {
        val jar = file("-javadoc.jar") ?: return emptyList()
        return documentedFolders(filesIn(jar)).ifEmpty { listOf("nothing") }.map { "javadoc jar documents $it" }
    }

    private fun variants(): List<String> {
        val module = file(".module") ?: return emptyList()
        return (JsonSlurper().parse(module) as Map<*, *>).maps("variants")
            .filterNot { it.map("attributes")["org.gradle.category"] == "documentation" }
            .flatMap(::variant)
    }

    private fun variant(variant: Map<*, *>): List<String> {
        val attributes = variant.map("attributes")
        val name = listOfNotNull(attributes["org.gradle.usage"], attributes["org.jetbrains.kotlin.platform.type"])
            .joinToString(" ")
        val java = attributes["org.gradle.jvm.version"]
        val elsewhere = variant.map("available-at")
        return listOf(if (java == null) "variant $name" else "variant $name for Java $java") +
            listOf(elsewhere).filter { it.isNotEmpty() }.map { "variant $name is in ${gav(it, it["version"])}" } +
            variant.maps("dependencies").map { "variant $name depends on ${gav(it, requirement(it))}" } +
            variant.maps("dependencyConstraints").map { "variant $name constrains ${gav(it, requirement(it))}" }
    }

    // A version stated in any other way than Gradle's `require` prints whole, so a `strictly` cannot pass for one.
    private fun requirement(dependency: Map<*, *>): Any? =
        dependency.map("version").let { if (it.keys == setOf("requires")) it["requires"] else it }

    private fun gav(module: Map<*, *>, moduleVersion: Any?): String =
        gav(module["group"], module["module"], moduleVersion)

    private fun gav(group: Any?, name: Any?, moduleVersion: Any?): String =
        "$group:$name:${if (moduleVersion == version) "<version>" else moduleVersion}"

    private fun pom(): List<String> {
        val pom = file(".pom") ?: return emptyList()
        val project = DocumentBuilderFactory.newInstance().newDocumentBuilder().parse(pom).documentElement
        return project.children("dependencies", "dependency")
            .map { "pom depends on ${gav(it)}, ${it.text("scope") ?: "compile"}" } +   // Maven's own default
            project.children("dependencyManagement", "dependencies", "dependency").map { "pom manages ${gav(it)}" }
    }

    private fun gav(dependency: Element): String =
        gav(dependency.text("groupId"), dependency.text("artifactId"), dependency.text("version"))
}

private fun Map<*, *>.map(key: String): Map<*, *> = this[key] as? Map<*, *> ?: emptyMap<Any, Any>()

private fun Map<*, *>.maps(key: String): List<Map<*, *>> = (this[key] as? List<*>).orEmpty().map { it as Map<*, *> }

/** The elements reached from this one by [path], one element name per level. */
private fun Element.children(vararg path: String): List<Element> =
    path.fold(listOf(this)) { parents, name ->
        parents.flatMap { parent ->
            (0 until parent.childNodes.length).map(parent.childNodes::item).filterIsInstance<Element>()
                .filter { it.tagName == name }
        }
    }

private fun Element.text(name: String): String? = children(name).firstOrNull()?.textContent?.trim()
```

#### `conventions`: two new and two extended

All in `build-logic/src/main/kotlin/`.

##### `generaltools.published-library.gradle.kts`

Every published module now joins the release set's upload.

```diff
@@ -4,4 +4,5 @@
 import com.spartanlabs.generaltools.build.rehearsalDirectory
 import com.spartanlabs.generaltools.build.sharedRehearsalCleanup
+import com.spartanlabs.generaltools.build.uploadWithReleaseSet
 //endregion
 
@@ -11,7 +12,8 @@
 //endregion
 
-// The publishing convention: the publishing plugin, signing, the POM metadata every published component shares, Dokka and
-// the rehearsal repository. It is platform-neutral: it applies no Kotlin or Java plugin, and each library convention
-// states its own platform and javadoc jar with configure(...), because that call needs the platform's plugin applied first.
+// The publishing convention: the publishing plugin, signing, the POM metadata every published component shares, the upload
+// together with the rest of the release set, Dokka and the rehearsal repository. It is platform-neutral: it applies no
+// Kotlin or Java plugin, and each library convention states its own platform and javadoc jar with configure(...), because
+// that call needs the platform's plugin applied first.
 
 plugins {
@@ -61,4 +63,7 @@
 }
 
+// The modules are released together: an upload asked of this one holds the others too.
+uploadWithReleaseSet()
+
 //region Rehearsal repository
 // A file repository under the root project's build directory: a rehearsal publishes the signed set to it, in Maven
```

##### `generaltools.kotlin-multiplatform-library.gradle.kts`

It reads the shared language floor, and names each web target's output after the artifact.

```diff
@@ -3,4 +3,5 @@
 import com.spartanlabs.generaltools.build.GeneralToolsBuild
 import com.spartanlabs.generaltools.build.catalog
+import com.spartanlabs.generaltools.build.languageFloor
 //endregion
 
@@ -11,5 +12,4 @@
 import org.jetbrains.kotlin.gradle.ExperimentalWasmDsl
 import org.jetbrains.kotlin.gradle.dsl.JvmTarget
-import org.jetbrains.kotlin.gradle.dsl.KotlinVersion
 import org.jetbrains.kotlin.gradle.dsl.abi.ExperimentalAbiValidation
 //endregion
@@ -34,5 +34,5 @@
 //region Compatibility floors
 // One catalog version, kotlin-floor, is both the language/API pin (its major.minor) and common code's kotlin-stdlib requirement.
-val languageFloor = KotlinVersion.fromVersion(project.catalog.version("kotlin-floor").substringBeforeLast('.'))
+val languageFloor = project.catalog.languageFloor
 val jvmFloor = GeneralToolsBuild.JAVA_FLOOR
 //endregion
@@ -60,7 +60,14 @@
         attributes { attribute(TargetJvmVersion.TARGET_JVM_VERSION_ATTRIBUTE, jvmFloor) }
     }
-    js { nodejs() }
+    // A web target names its output after the artifact. The plugin's default would put the root project's name before it.
+    js {
+        outputModuleName.set(project.name)
+        nodejs()
+    }
     @OptIn(ExperimentalWasmDsl::class)
-    wasmJs { nodejs() }
+    wasmJs {
+        outputModuleName.set(project.name)
+        nodejs()
+    }
     //endregion
 
```

##### `generaltools.kotlin-jvm-library.gradle.kts` (new)

The declared `kotlin-stdlib` is what keeps the compiler's own out of the published dependencies. `jvmToolchain` sets the
class-file target and the published `org.gradle.jvm.version` of a Kotlin/JVM module, so nothing more states the floor.

`LibraryConventionsTest` holds what the `kotlin` block sets and that `check` runs the build's own tests, for this
convention and for the same settings of the multiplatform one. The listing holds the standard library and the jars.

```kotlin
//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.generaltools.build.GeneralToolsBuild
import com.spartanlabs.generaltools.build.catalog
import com.spartanlabs.generaltools.build.languageFloor
//endregion

//region 2. Intended Function
import com.vanniktech.maven.publish.JavadocJar
import com.vanniktech.maven.publish.KotlinJvm
import com.vanniktech.maven.publish.SourcesJar
import org.jetbrains.kotlin.gradle.dsl.abi.ExperimentalAbiValidation
//endregion

// The convention of a Kotlin/JVM library that publishes to Maven Central: the pins, the API proof, the shared
// dependencies and the platform's publication. A module adds only its own dependencies, coordinates and POM text.

plugins {
    // configure(...) below needs the Kotlin plugin applied; the plugins block applies it before the body runs.
    id("org.jetbrains.kotlin.jvm")
    id("generaltools.published-library")
    id("generaltools.test-sets")
}

kotlin {
    // Also the class-file target and the org.gradle.jvm.version the module publishes.
    jvmToolchain(GeneralToolsBuild.JAVA_FLOOR)
    // Strict explicit API: a declaration is public only on purpose. The test source set is not subject to it.
    explicitApi()

    compilerOptions {
        val languageFloor = project.catalog.languageFloor
        languageVersion.set(languageFloor)
        apiVersion.set(languageFloor)
    }

    @OptIn(ExperimentalAbiValidation::class)
    abiValidation()
}

dependencies {
    // The plugin adds the compiler's own stdlib unless the module declares one, and a consumer at the floor cannot read it.
    api(project.catalog.library("kotlin-stdlib-floor"))
    testImplementation(kotlin("test"))
    // Logback is only needed to actually see log output while running the tests.
    testImplementation(project.catalog.library("logback-classic"))
}

tasks.withType<Test>().configureEach { useJUnitPlatform() }   // tests run on the JUnit 5 platform

mavenPublishing {
    configure(
        KotlinJvm(
            javadocJar = JavadocJar.Dokka(GeneralToolsBuild.DOKKA_PUBLICATION_TASK),
            sourcesJar = SourcesJar.Sources(),
        ),
    )
}
```

##### `generaltools.release-set.gradle.kts` (new)

`whenReady` runs once the invocation's tasks are known and before the first of them, and hands the guard their paths, the
names that `--exclude-task` gives, and whether dependencies are rebuilt. From the configuration cache Gradle reuses only
the tasks of an invocation that the guard let pass. `verifyComponentSet` depends on each module's publication to the
rehearsal repository by path, and its action holds only values.

```kotlin
//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.generaltools.build.GeneralToolsBuild
import com.spartanlabs.generaltools.build.rehearsalDirectory
import com.spartanlabs.generaltools.build.requireComponentSet
import com.spartanlabs.generaltools.build.requireWholeUpload
//endregion

// The release-set convention, for the root project: the modules reach Maven Central together or not at all, and only once
// a rehearsal of their publication matches the listing of what they publish.

//region Whole uploads only
// Runs when the tasks of an invocation are known and before the first of them: one that uploads a part of the set, such
// as one module's staging task called by its own name, stops here.
gradle.taskGraph.whenReady {
    requireWholeUpload(
        scheduled = allTasks.map { it.path },
        excluded = gradle.startParameter.excludedTaskNames,
        rebuildsDependencies = gradle.startParameter.isBuildProjectDependencies,
    )
}
//endregion

//region Component set
tasks.register(GeneralToolsBuild.COMPONENT_SET_TASK) {
    group = "verification"
    description = "Publishes every module to the rehearsal repository and compares it with gradle/component-set.txt."
    dependsOn(GeneralToolsBuild.RELEASE_SET.map { ":$it:publishAllPublicationsToRehearsalRepository" })
    // The action holds values of its own, not the script, which the configuration cache could not store.
    val repository = rehearsalDirectory
    val listing = layout.projectDirectory.file("gradle/component-set.txt").asFile
    val publishedGroup = project.group.toString()
    val publishedVersion = project.version.toString()
    doLast { requireComponentSet(repository.get().asFile, listing, publishedGroup, publishedVersion) }
}
//endregion
```

#### `tests`: the helpers and the wiring

All below `build-logic/src/test/kotlin/com/spartanlabs/testing/`.

##### `component/generaltools/build/CatalogTest.kt`

Two tests more, for the language floor and for one that the Kotlin plugin does not know.

```diff
@@ -5,4 +5,9 @@
 import com.spartanlabs.generaltools.build.Catalog
 import com.spartanlabs.generaltools.build.catalog
+import com.spartanlabs.generaltools.build.languageFloor
+//endregion
+
+//region 2. Intended Function
+import org.jetbrains.kotlin.gradle.dsl.KotlinVersion
 //endregion
 
@@ -31,6 +36,7 @@
 
 /**
- * Component-set coverage of [Catalog] and [catalog], with Gradle's catalog types mocked: a lookup that hits returns the
- * catalog's own entry, and one that misses fails with the text that names what is missing and the catalog file.
+ * Component-set coverage of [Catalog], [catalog] and [languageFloor], with Gradle's catalog types mocked: a lookup that
+ * hits returns the catalog's own entry, one that misses fails with the text that names what is missing and the catalog
+ * file, and the language floor follows the pinned Kotlin floor.
  */
 class CatalogTest {
@@ -58,4 +64,19 @@
     }
 
+    @Test
+    fun `the language floor is the major and minor version of kotlin-floor`() {
+        val libs = mockk<VersionCatalog> { every { findVersion("kotlin-floor") } returns Optional.of(kotlinFloor) }
+
+        assertEquals(KotlinVersion.KOTLIN_2_2, Catalog(libs).languageFloor)
+    }
+
+    @Test
+    fun `a kotlin-floor of a version that the Kotlin plugin does not know fails`() {
+        val unknown = mockk<VersionConstraint> { every { requiredVersion } returns "9.9.0" }
+        val libs = mockk<VersionCatalog> { every { findVersion("kotlin-floor") } returns Optional.of(unknown) }
+
+        assertThrows<IllegalArgumentException> { Catalog(libs).languageFloor }
+    }
+
     @Test
     fun `a library that the catalog holds is the catalog's own provider`() {
```

##### `deterministic/generaltools/build/DocumentedFoldersTest.kt` (new)

```kotlin
package com.spartanlabs.testing.deterministic.generaltools.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.generaltools.build.documentedFolders
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Test
//endregion

/** Deterministic-set coverage of [documentedFolders]: the same file paths always give the same folders. */
class DocumentedFoldersTest {
    @Test
    fun `the pages at the top and those of a module without declarations document nothing`() {
        val files = listOf("index.html", "navigation.html", "search.html", "core/index.html", "core/navigation.html")

        assertEquals(emptyList<String>(), documentedFolders(files))
    }

    @Test
    fun `the folders with a page of a declaration are documented, each once and in alphabetical order`() {
        val files = listOf(
            "index.html", "desktop/index.html", "desktop/generaltools/screenshot.html",
            "core/index.html", "core/geometry/index.html", "core/geometry/-point/index.html",
        )

        assertEquals(listOf("core", "desktop"), documentedFolders(files))
    }

    @Test
    fun `scripts, styles and images are no pages`() {
        val files = listOf("scripts/main.js", "styles/style.css", "images/logo.svg")

        assertEquals(emptyList<String>(), documentedFolders(files))
    }
}
```

##### `deterministic/generaltools/build/RequireWholeUploadTest.kt` (new)

```kotlin
package com.spartanlabs.testing.deterministic.generaltools.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.generaltools.build.GeneralToolsBuild
import com.spartanlabs.generaltools.build.requireWholeUpload
//endregion

//region 3. Utility / Catch-all
// 3.3 Third party
import org.gradle.api.GradleException
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import org.junit.jupiter.api.Assertions.assertDoesNotThrow
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.assertThrows
//endregion

/**
 * Deterministic-set coverage of [requireWholeUpload]: the same arguments always pass, or always fail with the same
 * text, which names what the upload would lack.
 */
class RequireWholeUploadTest {
    private fun registration(module: String) = ":$module:prepareMavenCentralPublishing"
    private fun staging(module: String) = ":$module:publishAllPublicationsToMavenCentralRepository"

    private val wholeUpload = GeneralToolsBuild.RELEASE_SET.flatMap { listOf(registration(it), staging(it)) }

    private fun refusal(
        scheduled: List<String>,
        excluded: List<String> = emptyList(),
        rebuildsDependencies: Boolean = true,
    ): String? =
        assertThrows<GradleException> { requireWholeUpload(scheduled, excluded, rebuildsDependencies) }.message

    private fun lacking(vararg modules: String): String =
        "This invocation uploads to Maven Central without the task that stages every publication of " +
            "${modules.toList()}. The modules are released together: run publishToMavenCentral on any one of them."

    @Test
    fun `an invocation that registers no module passes, whatever it leaves out`() {
        listOf(
            emptyList(),
            listOf(":GeneralTools-core:check", ":verifyComponentSet"),
            listOf(":GeneralTools-core:publishAllPublicationsToRehearsalRepository"),
        ).forEach { scheduled ->
            assertDoesNotThrow(
                { requireWholeUpload(scheduled, listOf("jvmTest"), rebuildsDependencies = false) },
                "for $scheduled",
            )
        }
    }

    @Test
    fun `an upload that stages every module and leaves nothing out passes`() {
        assertDoesNotThrow { requireWholeUpload(wholeUpload, emptyList(), rebuildsDependencies = true) }
    }

    @Test
    fun `an upload of one module is refused with the names of the others, in the set's order`() {
        val scheduled = listOf(registration("GeneralTools"), staging("GeneralTools"))

        assertEquals(lacking("GeneralTools-core", "GeneralTools-desktop"), refusal(scheduled))
    }

    @Test
    fun `a module registered by a single publication is refused as missing`() {
        val scheduled = wholeUpload - staging("GeneralTools-core") +
            ":GeneralTools-core:publishJvmPublicationToMavenCentralRepository"

        assertEquals(lacking("GeneralTools-core"), refusal(scheduled))
    }

    @Test
    fun `an upload that leaves a task out is refused with the name of the task`() {
        val publication = ":GeneralTools-core:publishJvmPublicationToMavenCentralRepository"

        assertEquals(
            "This invocation uploads to Maven Central and leaves out [$publication]. A release holds all that its " +
                "modules publish: run it without --exclude-task.",
            refusal(wholeUpload, excluded = listOf(publication)),
        )
    }

    @Test
    fun `an upload that does not rebuild what the modules take from one another is refused`() {
        assertEquals(
            "This invocation uploads to Maven Central without rebuilding what its modules take from one another. A " +
                "release is built from its sources: run it without --no-rebuild.",
            refusal(wholeUpload, rebuildsDependencies = false),
        )
    }
}
```

##### `integration/generaltools/build/ArchivesTest.kt` (new)

Writes real folders and jars.

```kotlin
package com.spartanlabs.testing.integration.generaltools.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.generaltools.build.requireFoldedSources
import com.spartanlabs.generaltools.build.requireReferenceOf
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.io.IOException
import java.util.zip.ZipEntry
import java.util.zip.ZipOutputStream
// 3.3 Third party
import org.gradle.api.GradleException
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import org.junit.jupiter.api.Assertions.assertDoesNotThrow
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.assertThrows
import org.junit.jupiter.api.io.TempDir
//endregion

/**
 * Integration-set coverage of [requireReferenceOf] and [requireFoldedSources] on folders and jars written to a temporary
 * directory: complete content passes, content that lacks a module's part fails naming what is wrong, and a path that is
 * neither a folder nor an archive fails as it is read.
 */
class ArchivesTest {
    @TempDir
    lateinit var directory: File

    private fun jar(vararg entries: String): File = File(directory, "probe.jar").also { file ->
        ZipOutputStream(file.outputStream()).use { zip ->
            entries.forEach { zip.putNextEntry(ZipEntry(it)); zip.closeEntry() }
        }
    }

    private fun folder(vararg files: String): File = File(directory, "html").also { folder ->
        files.forEach { path -> File(folder, path).apply { parentFile.mkdirs() }.writeText("") }
    }

    @Test
    fun `a reference with pages of every module passes, as a folder and as a jar`() {
        val files = arrayOf("index.html", "core/index.html", "core/a/b.html", "desktop/index.html", "desktop/a/c.html")

        assertDoesNotThrow { requireReferenceOf(folder(*files), listOf("core", "desktop")) }
        assertDoesNotThrow { requireReferenceOf(jar(*files), listOf("core", "desktop")) }
    }

    @Test
    fun `a reference without a page of one module fails naming it`() {
        val reference = folder("index.html", "core/index.html", "core/a/b.html", "desktop/index.html")

        val failure = assertThrows<GradleException> { requireReferenceOf(reference, listOf("core", "desktop")) }
        assertEquals("The API reference $reference holds no page of [desktop].", failure.message)
    }

    @Test
    fun `a sources jar with as many Kotlin files as its modules passes`() {
        val sources = jar("META-INF/MANIFEST.MF", "commonMain/", "commonMain/A.kt", "jvmMain/B.kt", "generaltools/C.kt")

        assertDoesNotThrow { requireFoldedSources(sources, 3) }
    }

    @Test
    fun `a sources jar with a file too few or too many fails with both numbers`() {
        val sources = jar("commonMain/A.kt", "generaltools/C.kt")

        listOf(3, 1).forEach { expected ->
            val failure = assertThrows<GradleException> { requireFoldedSources(sources, expected) }
            assertEquals("$sources holds 2 Kotlin files; the modules it is folded from have $expected.", failure.message)
        }
    }

    @Test
    fun `a path that is neither a folder nor an archive fails with the reader's own exception`() {
        val text = File(directory, "notes.txt").apply { writeText("text") }

        listOf(text, File(directory, "absent.jar")).forEach { path ->
            assertThrows<IOException>("for $path") { requireFoldedSources(path, 0) }
        }
    }
}
```

##### `integration/generaltools/build/ComponentSetTest.kt` (new)

Writes a repository of one component, with its POM, module file, jars, signatures and checksums.

```kotlin
package com.spartanlabs.testing.integration.generaltools.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.generaltools.build.componentSet
import com.spartanlabs.generaltools.build.requireComponentSet
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.io.IOException
import java.util.jar.Attributes
import java.util.jar.JarEntry
import java.util.jar.JarOutputStream
import java.util.jar.Manifest
import org.xml.sax.SAXException
// 3.3 Third party
import groovy.json.JsonException
import org.gradle.api.GradleException
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import org.junit.jupiter.api.Assertions.assertDoesNotThrow
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.BeforeEach
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.assertThrows
import org.junit.jupiter.api.io.TempDir
//endregion

/**
 * Integration-set coverage of [componentSet] and [requireComponentSet] on a repository of one component, written to a
 * temporary directory: each published fact is a line, and each defect is a line that is missing or a line too many.
 */
class ComponentSetTest {
    @TempDir
    lateinit var directory: File

    private lateinit var repository: File
    private lateinit var component: File

    private val complete = listOf(
        "tool: file -javadoc.jar",
        "tool: file .jar",
        "tool: file .module",
        "tool: file .pom",
        "tool: jar with Automatic-Module-Name probe.tool",
        "tool: jar with classes",
        "tool: javadoc jar documents tool",
        "tool: pom depends on probe:base:<version>, compile",
        "tool: pom depends on probe:log:<version>, runtime",
        "tool: pom manages probe:all:<version>",
        "tool: variant java-api jvm constrains probe:all:<version>",
        "tool: variant java-api jvm depends on probe:base:<version>",
        "tool: variant java-api jvm for Java 17",
        "tool: variant kotlin-api js",
        "tool: variant kotlin-api js is in probe:tool-js:<version>",
    )

    @BeforeEach
    fun publish() {
        repository = File(directory, "repository")
        component = File(repository, "org/probe/tool/1.0").apply { mkdirs() }
        jar("tool-1.0.jar", "probe.tool", "probe/Tool.class")
        jar("tool-1.0-javadoc.jar", null, "index.html", "tool/index.html", "tool/probe/index.html")
        write("tool-1.0.module", MODULE)
        write("tool-1.0.pom", POM)
        component.listFiles().orEmpty().forEach { File(component, "${it.name}.asc").writeText("signature") }
        component.listFiles().orEmpty().forEach { File(component, "${it.name}.sha1").writeText("checksum") }
        File(repository, "org/probe/tool/maven-metadata.xml").writeText("")
    }

    private fun write(name: String, text: String) = File(component, name).writeText(text)

    private fun jar(name: String, moduleName: String?, vararg entries: String) {
        val manifest = Manifest().apply {
            mainAttributes[Attributes.Name.MANIFEST_VERSION] = "1.0"
            moduleName?.let { mainAttributes.putValue("Automatic-Module-Name", it) }
        }
        JarOutputStream(File(component, name).outputStream(), manifest).use { jar ->
            entries.forEach { jar.putNextEntry(JarEntry(it)); jar.closeEntry() }
        }
    }

    private fun listing(vararg lines: String): File =
        File(directory, "listing.txt").apply { writeText(lines.joinToString("\n")) }

    private fun lines(): List<String> = componentSet(repository, "org.probe", "1.0")

    private fun refusal(listing: File): String? =
        assertThrows<GradleException> { requireComponentSet(repository, listing, "org.probe", "1.0") }.message

    @Test
    fun `a complete component is one line per fact`() {
        assertEquals(complete, lines())
    }

    @Test
    fun `a repository without the group holds nothing`() {
        assertEquals(emptyList<String>(), componentSet(repository, "org.other", "1.0"))
    }

    @Test
    fun `a file without a signature says so`() {
        File(component, "tool-1.0.module.asc").delete()

        assertEquals(listOf("tool: file .module, not signed"), lines() - complete.toSet())
    }

    @Test
    fun `a jar without a class or a module name, and a javadoc jar without pages, say so`() {
        jar("tool-1.0.jar", null)
        jar("tool-1.0-javadoc.jar", null, "index.html", "navigation.html")

        assertEquals(
            listOf("tool: jar without a class", "tool: javadoc jar documents nothing"),
            lines() - complete.toSet(),
        )
        assertEquals(
            listOf(
                "tool: jar with Automatic-Module-Name probe.tool",
                "tool: jar with classes",
                "tool: javadoc jar documents tool",
            ),
            complete - lines().toSet(),
        )
    }

    @Test
    fun `a constraint that is no plain requirement prints whole`() {
        val constraint = """"module":"all","version":{"requires""""
        write("tool-1.0.module", MODULE.replace(constraint, constraint.replace("requires", "strictly")))

        assertEquals(
            listOf("tool: variant java-api jvm constrains probe:all:{strictly=1.0}"),
            lines() - complete.toSet(),
        )
    }

    @Test
    fun `a POM dependency without a scope is a compile one`() {
        write("tool-1.0.pom", POM.replace("<scope>compile</scope>", ""))

        assertEquals(complete, lines())
    }

    @Test
    fun `a POM or a module file that does not parse fails with the parser's own exception`() {
        write("tool-1.0.pom", "<project>")
        assertThrows<SAXException> { lines() }

        write("tool-1.0.pom", POM)
        write("tool-1.0.module", "{")
        assertThrows<JsonException> { lines() }
    }

    @Test
    fun `components follow one another by name`() {
        listOf("bag", "Zip").forEach { name ->   // a capital sorts first here and last in what Windows lists
            File(repository, "org/probe/$name/1.0").mkdirs()
            File(repository, "org/probe/$name/1.0/$name-1.0.pom").writeText("<project/>")
        }

        assertEquals(listOf("Zip: file .pom, not signed", "bag: file .pom, not signed") + complete, lines())
    }

    @Test
    fun `another version of a component is a line of its own`() {
        File(repository, "org/probe/tool/0.9").mkdirs()

        assertEquals(listOf("tool: also at version 0.9"), lines() - complete.toSet())
    }

    @Test
    fun `a repository that matches the listing passes, comments and blank lines aside`() {
        val listing = listing("# The probe's component.", "", *complete.toTypedArray())

        assertDoesNotThrow { requireComponentSet(repository, listing, "org.probe", "1.0") }
    }

    @Test
    fun `a repository that differs from the listing fails with each line that is missing or too many`() {
        File(repository, "org/probe/extra/1.0").mkdirs()
        File(repository, "org/probe/extra/1.0/extra-1.0.pom").writeText("<project/>")
        val listing = listing(*complete.toTypedArray(), "tool: file -sources.jar")

        assertEquals(
            """
            $repository does not hold the components of $listing:
              missing: tool: file -sources.jar
              not in the listing: extra: file .pom, not signed
            """.trimIndent(),
            refusal(listing),
        )
    }

    @Test
    fun `a listing that holds a line twice fails with that line`() {
        val listing = listing(*complete.toTypedArray(), "tool: file .jar")

        assertEquals(
            """
            $repository does not hold the components of $listing:
              more than once in the listing: tool: file .jar
            """.trimIndent(),
            refusal(listing),
        )
    }

    @Test
    fun `a listing that cannot be read fails with the reader's own exception`() {
        val absent = File(directory, "absent.txt")

        assertThrows<IOException> { requireComponentSet(repository, absent, "org.probe", "1.0") }
    }

    private companion object {
        //language=JSON
        val MODULE = """
            {"variants":[
              {"attributes":{"org.gradle.usage":"java-api","org.gradle.jvm.version":17,
                             "org.jetbrains.kotlin.platform.type":"jvm"},
               "dependencies":[{"group":"probe","module":"base","version":{"requires":"1.0"}}],
               "dependencyConstraints":[{"group":"probe","module":"all","version":{"requires":"1.0"}}]},
              {"attributes":{"org.gradle.usage":"kotlin-api","org.jetbrains.kotlin.platform.type":"js"},
               "available-at":{"group":"probe","module":"tool-js","version":"1.0"}},
              {"attributes":{"org.gradle.category":"documentation","org.gradle.usage":"java-runtime"}}
            ]}
        """.trimIndent()
        //language=XML
        val POM = """
            <project>
              <dependencyManagement><dependencies>
                <dependency><groupId>probe</groupId><artifactId>all</artifactId><version>1.0</version></dependency>
              </dependencies></dependencyManagement>
              <dependencies>
                <dependency><groupId>probe</groupId><artifactId>base</artifactId><version>1.0</version>
                  <scope>compile</scope></dependency>
                <dependency><groupId>probe</groupId><artifactId>log</artifactId><version>1.0</version>
                  <scope>runtime</scope></dependency>
              </dependencies>
            </project>
        """.trimIndent()
    }
}
```

##### `integration/generaltools/build/LibraryConventionsTest.kt` (new)

The two library conventions applied by their ids to `ProjectBuilder` projects, with a mocked version catalog and a mocked
`build-logic` in the build around them. The catalog's language floor is one that neither this build nor its compiler has,
so a module shows it only when the convention reads it.

```kotlin
package com.spartanlabs.testing.integration.generaltools.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.generaltools.build.GeneralToolsBuild
//endregion

//region 2. Intended Function
import org.jetbrains.kotlin.gradle.dsl.ExplicitApiMode
import org.jetbrains.kotlin.gradle.dsl.HasConfigurableKotlinCompilerOptions
import org.jetbrains.kotlin.gradle.dsl.KotlinMultiplatformExtension
import org.jetbrains.kotlin.gradle.dsl.KotlinProjectExtension
import org.jetbrains.kotlin.gradle.dsl.KotlinVersion
import org.jetbrains.kotlin.gradle.targets.js.dsl.KotlinJsTargetDsl
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.util.Optional
// 3.3 Third party
import org.gradle.api.Project
import org.gradle.api.artifacts.MinimalExternalModuleDependency
import org.gradle.api.artifacts.VersionCatalog
import org.gradle.api.artifacts.VersionCatalogsExtension
import org.gradle.api.artifacts.VersionConstraint
import org.gradle.api.internal.GradleInternal
import org.gradle.api.plugins.JavaPluginExtension
import org.gradle.api.tasks.TaskReference
import org.gradle.internal.composite.IncludedBuildInternal
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import io.mockk.every
import io.mockk.mockk
import org.gradle.testfixtures.ProjectBuilder
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.BeforeEach
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.io.TempDir
//endregion

/**
 * Integration-set coverage of what the two library conventions set for the modules that apply them: the language floor
 * and the Java floor, the strict explicit API and the check of the API dump, the build's own tests as a part of
 * `check`, and the name of a web target's output.
 *
 * Each convention is applied by its id to a [ProjectBuilder] project named after its module. Mocks stand in for what it
 * takes from the build around it: the version catalog and the included `build-logic`. The second goes in through
 * [GradleInternal] and [IncludedBuildInternal], which are not Gradle's API: a new version of it can change them.
 */
class LibraryConventionsTest {
    @TempDir
    lateinit var directory: File

    private val ownTests = mockk<TaskReference>()
    private lateinit var core: Project
    private lateinit var desktop: Project

    @BeforeEach
    fun applyConventions() {
        val root = ProjectBuilder.builder().withProjectDir(directory).withName("root").build()
        val buildLogic = mockk<IncludedBuildInternal> {
            every { name } returns "build-logic"
            every { task(":test") } returns ownTests
        }
        (root.gradle as GradleInternal).setIncludedBuilds(listOf(buildLogic))

        core = root.module("GeneralTools-core", "generaltools.kotlin-multiplatform-library")
        desktop = root.module("GeneralTools-desktop", "generaltools.kotlin-jvm-library")
    }

    private fun Project.module(name: String, convention: String): Project {
        val module =
            ProjectBuilder.builder().withParent(this).withName(name).withProjectDir(File(directory, name)).build()
        module.extensions.add(VersionCatalogsExtension::class.java, "versionCatalogs", module.catalogs())
        module.pluginManager.apply(convention)
        return module
    }

    // The language floor is neither this build's nor its compiler's version, so a module that has it took it from here.
    private fun Project.catalogs(): VersionCatalogsExtension {
        val floor = mockk<VersionConstraint> { every { requiredVersion } returns "2.3.0" }
        val library = provider { mockk<MinimalExternalModuleDependency>() }
        val libs = mockk<VersionCatalog> {
            every { findVersion("kotlin-floor") } returns Optional.of(floor)
            every { findLibrary(any()) } returns Optional.of(library)
        }
        return mockk { every { find("libs") } returns Optional.of(libs) }
    }

    @Test
    fun `a library is built at both floors, with a strict explicit API and a checked API dump`() {
        listOf(core, desktop).forEach { module ->
            val kotlin = module.extensions.getByType(KotlinProjectExtension::class.java)
            val options = (kotlin as HasConfigurableKotlinCompilerOptions<*>).compilerOptions
            val java = module.extensions.getByType(JavaPluginExtension::class.java).toolchain.languageVersion

            assertEquals(KotlinVersion.KOTLIN_2_3, options.languageVersion.orNull, "language of ${module.name}")
            assertEquals(KotlinVersion.KOTLIN_2_3, options.apiVersion.orNull, "API of ${module.name}")
            assertEquals(GeneralToolsBuild.JAVA_FLOOR, java.orNull?.asInt(), "Java of ${module.name}")
            assertEquals(ExplicitApiMode.Strict, kotlin.explicitApi, "explicit API of ${module.name}")
            assertTrue("checkKotlinAbi" in module.tasks.names, "API dump of ${module.name}")
        }
    }

    @Test
    fun `the check of a library runs the build's own tests`() {
        listOf(core, desktop).forEach { module ->
            assertTrue(ownTests in module.tasks.getByName("check").dependsOn, "of ${module.name}")
        }
    }

    @Test
    fun `a web target names its output after the module`() {
        val targets = core.extensions.getByType(KotlinMultiplatformExtension::class.java).targets

        assertEquals(
            mapOf("js" to "GeneralTools-core", "wasmJs" to "GeneralTools-core"),
            targets.withType(KotlinJsTargetDsl::class.java).associate { it.name to it.outputModuleName.get() },
        )
    }
}
```

##### `integration/generaltools/build/ReleaseSetWiringTest.kt` (new)

The conventions applied by their ids to `ProjectBuilder` projects named after the three modules. The comparison is run as
the task's own action, on a repository and a listing below the root's folder. The guard's hook runs when the test hands
the root's task graph a plan that holds the modules' own tasks.

```kotlin
package com.spartanlabs.testing.integration.generaltools.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.generaltools.build.GeneralToolsBuild
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
// 3.3 Third party
import org.gradle.api.GradleException
import org.gradle.api.Project
import org.gradle.api.Task
import org.gradle.api.publish.PublishingExtension
import org.gradle.api.publish.maven.MavenPublication
import org.gradle.execution.plan.FinalizedExecutionPlan
import org.gradle.execution.plan.QueryableExecutionPlan
import org.gradle.execution.taskgraph.TaskExecutionGraphInternal
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import io.mockk.every
import io.mockk.mockk
import org.gradle.testfixtures.ProjectBuilder
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.BeforeEach
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.assertThrows
import org.junit.jupiter.api.io.TempDir
//endregion

/**
 * Integration-set coverage of the release set's wiring, with the conventions applied by their ids to a
 * [ProjectBuilder] root and to one child project per module of the set: an upload asked of any module stages every
 * module, and stages none before the root's component-set task has passed; that task publishes every module to the
 * rehearsal repository and compares what it then holds with the listing; and an upload of less than the whole set, or
 * one without a rebuild, stops before its first task.
 */
class ReleaseSetWiringTest {
    @TempDir
    lateinit var directory: File

    private lateinit var root: Project
    private lateinit var modules: List<Project>

    @BeforeEach
    fun buildProjects() {
        root = ProjectBuilder.builder().withProjectDir(directory).withName("root").build()
        root.pluginManager.apply("generaltools.release-set")
        modules = GeneralToolsBuild.RELEASE_SET.map(::child)
        modules.forEach { it.pluginManager.apply("generaltools.published-library") }
    }

    private fun child(name: String): Project =
        ProjectBuilder.builder().withParent(root).withName(name).withProjectDir(File(directory, name)).build()

    private fun Project.dependenciesOf(taskName: String): Set<Task> {
        val task = tasks.getByName(taskName)
        return task.taskDependencies.getDependencies(task)
    }

    private fun stagingTasks(): Set<Task> =
        modules.map { it.tasks.getByName("publishAllPublicationsToMavenCentralRepository") }.toSet()

    /**
     * The message that stops an invocation of [scheduled]. Gradle hands an invocation's tasks over in types of its own,
     * [TaskExecutionGraphInternal] and the plans it takes, which are not its API: a new version of it can change them.
     */
    private fun refusal(scheduled: Set<Task>): String {
        val contents = mockk<QueryableExecutionPlan> { every { tasks } returns scheduled }
        val plan = mockk<FinalizedExecutionPlan> { every { getContents() } returns contents }
        val graph = root.gradle.taskGraph as TaskExecutionGraphInternal
        return assertThrows<GradleException> { graph.populate(plan) }.message.orEmpty()
    }

    private fun wholeUpload(): Set<Task> =
        stagingTasks() + modules.map { it.tasks.getByName("prepareMavenCentralPublishing") }

    @Test
    fun `an upload asked of any module stages every module and waits on no other upload`() {
        modules.forEach { module ->
            val upload = module.dependenciesOf("publishToMavenCentral")
            assertEquals(stagingTasks(), upload, "of ${module.name}")

            val release = module.dependenciesOf("publishAndReleaseToMavenCentral")
            val automatic = module.tasks.getByName("enableAutomaticMavenCentralPublishing")
            assertEquals(stagingTasks() + automatic, release, "of ${module.name}")
        }
    }

    @Test
    fun `a publishing module outside the release set is rejected`() {
        val stranger = child("stranger")

        val failure = assertThrows<Exception> { stranger.pluginManager.apply("generaltools.published-library") }
        assertTrue(
            generateSequence<Throwable>(failure) { it.cause }.any { ":stranger publishes" in it.message.orEmpty() },
            failure.stackTraceToString(),
        )
    }

    @Test
    fun `no publication is staged and no module registered before the component-set task has passed`() {
        modules.forEach { module ->
            module.extensions.configure(PublishingExtension::class.java) {
                publications.create("probe", MavenPublication::class.java)
            }
            val staging = module.dependenciesOf("publishProbePublicationToMavenCentralRepository")
            assertTrue(module.tasks.getByName("prepareMavenCentralPublishing") in staging, "of ${module.name}")

            val registration = module.dependenciesOf("prepareMavenCentralPublishing")
            assertEquals(setOf(root.tasks.getByName("verifyComponentSet")), registration, "of ${module.name}")
        }
    }

    @Test
    fun `the component-set task publishes every module to the rehearsal repository first`() {
        val rehearsal = modules.map { it.tasks.getByName("publishAllPublicationsToRehearsalRepository") }.toSet()
        assertEquals(rehearsal, root.dependenciesOf("verifyComponentSet"))
    }

    @Test
    fun `the component-set task compares the rehearsal repository with the listing`() {
        root.group = "org.probe"
        root.version = "1.0"
        val repository = File(root.layout.buildDirectory.get().asFile, GeneralToolsBuild.REHEARSAL_DIRECTORY)
        val component = File(repository, "org/probe/tool/1.0").apply { mkdirs() }
        File(component, "tool-1.0.pom").writeText("<project/>")
        val listing = File(directory, "gradle/component-set.txt").apply { parentFile.mkdirs() }
        listing.writeText("tool: file .jar")

        val task = root.tasks.getByName("verifyComponentSet")
        val failure = assertThrows<GradleException> { task.actions.forEach { it.execute(task) } }
        assertEquals(
            """
            $repository does not hold the components of $listing:
              missing: tool: file .jar
              not in the listing: tool: file .pom, not signed
            """.trimIndent(),
            failure.message,
        )
    }

    @Test
    fun `an upload of one module stops before its first task`() {
        val umbrella = modules.last()
        val scheduled = wholeUpload().filter { it.project == umbrella }.toSet()

        assertTrue("[GeneralTools-core, GeneralTools-desktop]" in refusal(scheduled))
    }

    @Test
    fun `an upload with --exclude-task stops before its first task`() {
        root.gradle.startParameter.setExcludedTaskNames(listOf("jvmTest"))

        assertTrue("leaves out [jvmTest]" in refusal(wholeUpload()))
    }

    @Test
    fun `an upload with --no-rebuild stops before its first task`() {
        root.gradle.startParameter.setBuildProjectDependencies(false)

        assertTrue("without rebuilding" in refusal(wholeUpload()))
    }
}
```

##### `integration/generaltools/build/RehearsalWiringTest.kt`

The publishing convention refuses a project outside the release set, so the test's projects take the modules' names. An
upload now empties the rehearsal repository too, on its way through the comparison, so the class's KDoc and one test's
name say what a staging task itself depends on.

```diff
@@ -31,6 +31,6 @@
  * Integration-set coverage of the publishing convention's rehearsal repository, with the convention applied by its id
  * to two child projects of a [ProjectBuilder] root, each with one Maven publication: the repository is the root
- * project's rehearsal directory, and the shared cleanup runs ahead of every task that publishes to it and of no task
- * that publishes to Maven Central.
+ * project's rehearsal directory, and every task that publishes to it depends on the shared cleanup, while no task that
+ * publishes to Maven Central does so itself.
  */
 class RehearsalWiringTest {
@@ -45,6 +45,6 @@
     fun buildProjects() {
         root = ProjectBuilder.builder().withProjectDir(directory).withName("root").build()
-        core = publishedChild("core")
-        desktop = publishedChild("desktop")
+        core = publishedChild("GeneralTools-core")
+        desktop = publishedChild("GeneralTools-desktop")
     }
 
@@ -91,5 +91,5 @@
 
     @Test
-    fun `a task that publishes to Maven Central does not run the cleanup`() {
+    fun `a task that publishes to Maven Central does not itself depend on the cleanup`() {
         assertFalse(cleanup() in core.dependenciesOf("publishProbePublicationToMavenCentralRepository"))
     }
@@ -98,5 +98,5 @@
     fun `a root project that applies the convention itself publishes to its own rehearsal directory, after the cleanup`() {
         val single = published(
-            ProjectBuilder.builder().withProjectDir(File(directory, "single")).withName("single").build(),
+            ProjectBuilder.builder().withProjectDir(File(directory, "single")).withName("GeneralTools").build(),
         )
         val expected = File(single.layout.buildDirectory.get().asFile, GeneralToolsBuild.REHEARSAL_DIRECTORY)
```

#### `own-tests`: run the build's own tests

```sh
./gradlew :build-logic:test
```

69 tests in 12 classes pass. No project of the main build has a build script at this point, and the task needs none.

### The modules

#### `settings`: the root project's name and the modules

##### `settings.gradle.kts`

```diff
@@ -7,3 +7,7 @@
     id("org.gradle.toolchains.foojay-resolver-convention") version "1.0.0"
 }
-rootProject.name = "GeneralTools"
\ No newline at end of file
+// Not GeneralTools, which is the umbrella's name: a composite build replaces io.github.spartanlaboratories:GeneralTools
+// by the project of that name, and there must be one.
+rootProject.name = "GeneralTools-build"
+
+include("GeneralTools-core", "GeneralTools-desktop", "GeneralTools")
```

#### `core`: the core's own script

##### `GeneralTools-core/build.gradle.kts`

The library's former script, less commons-io, with the core's coordinates, its constraint and its
`Automatic-Module-Name`. The constraint names the umbrella by a string coordinate, because the umbrella's project
depends on this one and a project dependency back would be a cycle. It is `require`, Gradle's default, never `strictly`.

```diff
@@ -14,5 +14,4 @@
                 // The library only needs the slf4j API - consumers choose their own logging backend.
                 api(libs.slf4j.api)
-                implementation(libs.commons.io)   // Files Utility
             }
         }
@@ -21,11 +20,24 @@
 }
 
+//region One copy of the classes
+// GeneralTools 2.x holds these classes in its own jar. A Gradle build that still asks for it beside this module selects
+// the umbrella of this version instead. A constraint adds no dependency; it names the umbrella by its coordinates,
+// because the umbrella's project depends on this one.
+dependencies {
+    constraints { "jvmMainApi"("$group:GeneralTools:$version") }
+}
+//endregion
+
+tasks.named<Jar>("jvmJar") {
+    manifest { attributes("Automatic-Module-Name" to "com.spartanlabs.generaltools.core") }
+}
+
 mavenPublishing {
-    // The artifactId must equal rootProject.name (settings.gradle.kts): vanniktech rewrites the target artifact ids from it.
-    coordinates(project.group.toString(), "GeneralTools", project.version.toString())
+    // The artifactId must equal the project's name (settings.gradle.kts): vanniktech rewrites the target artifact ids from it.
+    coordinates(project.group.toString(), "GeneralTools-core", project.version.toString())
 
     pom {
-        name.set("General Tools")
-        description.set("A set of generic functions.")
+        name.set("General Tools Core")
+        description.set("The multiplatform core of General Tools: colors, geometry and general helpers.")
     }
 }
```

#### `desktop`: the desktop module and its test support

##### `GeneralTools-desktop/build.gradle.kts` (new)

The core is in API scope, so that a desktop program declares this module alone, and so that the slf4j API that
kotlin-logging needs at run time arrives from the one module that declares it.

```kotlin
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
```

##### `LogCapture.kt` and `logback-test.xml` (new)

`GeneralTools-desktop/src/test/kotlin/com/spartanlabs/testing/integration/generaltools/LogCapture.kt` and
`GeneralTools-desktop/src/test/resources/logback-test.xml` are byte-equal to the core's, the package line included,
since the desktop's tests stand in the same package:

```sh
T=src/test/kotlin/com/spartanlabs/testing/integration/generaltools
mkdir -p GeneralTools-desktop/src/test/resources
cp GeneralTools-core/src/jvmTest/kotlin/com/spartanlabs/testing/integration/generaltools/LogCapture.kt "GeneralTools-desktop/$T/"
cp GeneralTools-core/src/jvmTest/resources/logback-test.xml GeneralTools-desktop/src/test/resources/
```

#### `dumps`: divide the API dump

The block of `UserActionsKt` moves from the core's JVM dump into the desktop's, and the klib dump takes the library's
new unique name. A script does it, not a text editor: every dump ends with an empty line, `checkKotlinAbi` fails without
it (it prints `<<<ABI has changed>>>` and one added empty line), and a code block on a page cannot show it. From the
repository root:

```sh
core=GeneralTools-core/api/GeneralTools-core.api desktop=GeneralTools-desktop/api/GeneralTools-desktop.api
mkdir -p GeneralTools-desktop/api
sed -n '/\/UserActionsKt {$/,/^$/p' "$core" > "$desktop"
sed -i '/\/UserActionsKt {$/,/^$/d' "$core"
sed -i 's|:GeneralTools>$|:GeneralTools-core>|' GeneralTools-core/api/GeneralTools-core.klib.api
```

`updateKotlinAbi` is not run: it would write whatever the code says, and the point is that the code says what it said
before. `checkKotlinAbi`, part of the full build, compares the divided dumps with the code.

What the script leaves, to read it against:

##### `GeneralTools-core/api/GeneralTools-core.api`

```diff
@@ -73,14 +73,4 @@
 }
 
-public final class com/spartanlabs/generaltools/UserActionsKt {
-	public static final fun cropImage (Ljava/awt/image/BufferedImage;IIII)Ljava/awt/image/BufferedImage;
-	public static final fun openInBrowser (Ljava/lang/String;)V
-	public static final fun saveTo (Ljava/io/File;Ljava/lang/String;)V
-	public static final fun screenshotArea (IIII)Ljava/awt/image/BufferedImage;
-	public static final fun screenshotBrowser (Ljava/lang/String;)Ljava/awt/image/BufferedImage;
-	public static final fun screenshotFull ()Ljava/awt/image/BufferedImage;
-	public static final fun to (Ljava/awt/image/BufferedImage;Ljava/lang/String;)Ljava/io/File;
-}
-
 public abstract interface class com/spartanlabs/geometry/AxisAlignedBox {
 	public fun contains (Lcom/spartanlabs/geometry/Point;)Z
```

##### `GeneralTools-desktop/api/GeneralTools-desktop.api` (new)

```text
public final class com/spartanlabs/generaltools/UserActionsKt {
	public static final fun cropImage (Ljava/awt/image/BufferedImage;IIII)Ljava/awt/image/BufferedImage;
	public static final fun openInBrowser (Ljava/lang/String;)V
	public static final fun saveTo (Ljava/io/File;Ljava/lang/String;)V
	public static final fun screenshotArea (IIII)Ljava/awt/image/BufferedImage;
	public static final fun screenshotBrowser (Ljava/lang/String;)Ljava/awt/image/BufferedImage;
	public static final fun screenshotFull ()Ljava/awt/image/BufferedImage;
	public static final fun to (Ljava/awt/image/BufferedImage;Ljava/lang/String;)Ljava/io/File;
}
```

##### `GeneralTools-core/api/GeneralTools-core.klib.api`

```diff
@@ -6,5 +6,5 @@
 // - Show declarations: true
 
-// Library unique name: <io.github.spartanlaboratories:GeneralTools>
+// Library unique name: <io.github.spartanlaboratories:GeneralTools-core>
 open annotation class com.spartanlabs.generaltools/ExperimentalForInheritanceGeneralToolsApi : kotlin/Annotation { // com.spartanlabs.generaltools/ExperimentalForInheritanceGeneralToolsApi|null[0]
     constructor <init>() // com.spartanlabs.generaltools/ExperimentalForInheritanceGeneralToolsApi.<init>|<init>(){}[0]
```

#### `umbrella`: the module without sources

##### `GeneralTools/build.gradle.kts` (new)

`moduleSources` resolves to the sources archives the two modules publish, by their variants' configuration names:
`jvmSourcesElements` of the multiplatform core, `sourcesElements` of the desktop module. The count the jar is compared
with comes from the source folders, not from those archives.

```kotlin
//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.generaltools.build.GeneralToolsBuild
import com.spartanlabs.generaltools.build.requireFoldedSources
import com.spartanlabs.generaltools.build.requireReferenceOf
//endregion

//region 2. Intended Function
import com.vanniktech.maven.publish.JavaLibrary
import com.vanniktech.maven.publish.JavadocJar
import com.vanniktech.maven.publish.SourcesJar
import org.jetbrains.kotlin.gradle.plugin.KotlinPlatformType
//endregion

//region 3. Utility / Catch-all
// 3.3 Third party
import org.gradle.jvm.tasks.Jar
//endregion

// The umbrella: no source of its own. It brings every module a JVM consumer uses, on the one dependency line that a 2.x
// consumer already has, and its sources and javadoc jars are folded from theirs.

plugins {
    `java-library`
    id("generaltools.published-library")
}

java {
    // Nothing compiles here; the toolchain's release is the org.gradle.jvm.version its variants publish.
    toolchain { languageVersion.set(JavaLanguageVersion.of(GeneralToolsBuild.JAVA_FLOOR)) }
}

// JVM only, stated the way a Kotlin/JVM module states it: a web build that asks for the umbrella is refused here, and not
// at one of the modules behind it.
listOf(configurations.apiElements, configurations.runtimeElements).forEach { variant ->
    variant { attributes { attribute(KotlinPlatformType.attribute, KotlinPlatformType.jvm) } }
}

/** The sources jars of the modules, each the archive the module itself publishes. */
val moduleSources: Configuration = configurations.create("moduleSources") {
    isCanBeConsumed = false
    isTransitive = false
}

dependencies {
    api(project(":GeneralTools-core"))
    api(project(":GeneralTools-desktop"))

    moduleSources(project(path = ":GeneralTools-core", configuration = "jvmSourcesElements"))
    moduleSources(project(path = ":GeneralTools-desktop", configuration = "sourcesElements"))

    dokka(project(":GeneralTools-core"))
    dokka(project(":GeneralTools-desktop"))
}

mavenPublishing {
    configure(
        JavaLibrary(
            javadocJar = JavadocJar.Dokka(GeneralToolsBuild.DOKKA_PUBLICATION_TASK),
            sourcesJar = SourcesJar.Sources(),
        ),
    )
    coordinates(project.group.toString(), "GeneralTools", project.version.toString())

    pom {
        name.set("General Tools")
        description.set("A set of generic functions.")
    }
}

dokka {
    moduleName.set("GeneralTools")
}

//region Folded jars
// Below mavenPublishing, whose configure(...) registers both tasks.
tasks.named<Jar>("sourcesJar") {
    dependsOn(moduleSources)   // the closure below resolves the jars and does not carry the tasks that build them
    from({ moduleSources.map { zipTree(it) } }) { exclude("META-INF/**") }

    val sources = files(
        fileTree(rootDir.resolve("GeneralTools-core/src")) { include("commonMain/kotlin/**/*.kt", "jvmMain/kotlin/**/*.kt") },
        fileTree(rootDir.resolve("GeneralTools-desktop/src")) { include("main/kotlin/**/*.kt") },
    )
    inputs.files(sources).withPropertyName("moduleSourceFiles").withPathSensitivity(PathSensitivity.RELATIVE)
    val jar = archiveFile
    doLast { requireFoldedSources(jar.get().asFile, sources.files.size) }
}

tasks.check { dependsOn("sourcesJar") }

tasks.named<Jar>("dokkaJavadocJar") {
    val jar = archiveFile
    doLast { requireReferenceOf(jar.get().asFile, listOf("GeneralTools-core", "GeneralTools-desktop")) }
}
//endregion
```

#### `root`: the aggregator

##### `build.gradle.kts` (a new file at the root)

```kotlin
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
```

#### `listing`: what the modules publish

##### `gradle/component-set.txt` (new)

The expected state, line by line; [the component listing](#the-component-listing) says what each form states.

```text
# What the modules publish together, one fact a line. `./gradlew verifyComponentSet` publishes them to the rehearsal
# repository and fails unless it holds exactly these lines. <version> stands for the version of the build, and every
# file is signed. A line changes here only with a change to what consumers get.

GeneralTools: file -javadoc.jar
GeneralTools: file -sources.jar
GeneralTools: file .jar
GeneralTools: file .module
GeneralTools: file .pom
GeneralTools: jar without a class
GeneralTools: javadoc jar documents GeneralTools-core
GeneralTools: javadoc jar documents GeneralTools-desktop
GeneralTools: pom depends on io.github.spartanlaboratories:GeneralTools-core:<version>, compile
GeneralTools: pom depends on io.github.spartanlaboratories:GeneralTools-desktop:<version>, compile
GeneralTools: variant java-api jvm depends on io.github.spartanlaboratories:GeneralTools-core:<version>
GeneralTools: variant java-api jvm depends on io.github.spartanlaboratories:GeneralTools-desktop:<version>
GeneralTools: variant java-api jvm for Java 17
GeneralTools: variant java-runtime jvm depends on io.github.spartanlaboratories:GeneralTools-core:<version>
GeneralTools: variant java-runtime jvm depends on io.github.spartanlaboratories:GeneralTools-desktop:<version>
GeneralTools: variant java-runtime jvm for Java 17

GeneralTools-core: file -javadoc.jar
GeneralTools-core: file -kotlin-tooling-metadata.json
GeneralTools-core: file -sources.jar
GeneralTools-core: file .jar
GeneralTools-core: file .module
GeneralTools-core: file .pom
GeneralTools-core: jar without a class
GeneralTools-core: javadoc jar documents -general-tools-core
GeneralTools-core: pom depends on org.jetbrains.kotlin:kotlin-stdlib:2.2.0, runtime
GeneralTools-core: variant java-api jvm for Java 17
GeneralTools-core: variant java-api jvm is in io.github.spartanlaboratories:GeneralTools-core-jvm:<version>
GeneralTools-core: variant java-runtime jvm for Java 17
GeneralTools-core: variant java-runtime jvm is in io.github.spartanlaboratories:GeneralTools-core-jvm:<version>
GeneralTools-core: variant kotlin-api js
GeneralTools-core: variant kotlin-api js is in io.github.spartanlaboratories:GeneralTools-core-js:<version>
GeneralTools-core: variant kotlin-api wasm
GeneralTools-core: variant kotlin-api wasm is in io.github.spartanlaboratories:GeneralTools-core-wasm-js:<version>
GeneralTools-core: variant kotlin-metadata common
GeneralTools-core: variant kotlin-metadata common depends on org.jetbrains.kotlin:kotlin-stdlib:2.2.0
GeneralTools-core: variant kotlin-runtime js
GeneralTools-core: variant kotlin-runtime js is in io.github.spartanlaboratories:GeneralTools-core-js:<version>
GeneralTools-core: variant kotlin-runtime wasm
GeneralTools-core: variant kotlin-runtime wasm is in io.github.spartanlaboratories:GeneralTools-core-wasm-js:<version>

GeneralTools-core-js: file -javadoc.jar
GeneralTools-core-js: file -sources.jar
GeneralTools-core-js: file .klib
GeneralTools-core-js: file .module
GeneralTools-core-js: file .pom
GeneralTools-core-js: javadoc jar documents -general-tools-core
GeneralTools-core-js: pom depends on io.github.oshai:kotlin-logging-js:8.0.7, runtime
GeneralTools-core-js: pom depends on org.jetbrains.kotlin:kotlin-dom-api-compat:2.4.21, compile
GeneralTools-core-js: pom depends on org.jetbrains.kotlin:kotlin-stdlib-js:2.4.21, compile
GeneralTools-core-js: variant kotlin-api js
GeneralTools-core-js: variant kotlin-api js depends on org.jetbrains.kotlin:kotlin-dom-api-compat:2.4.21
GeneralTools-core-js: variant kotlin-api js depends on org.jetbrains.kotlin:kotlin-stdlib:2.2.0
GeneralTools-core-js: variant kotlin-api js depends on org.jetbrains.kotlin:kotlin-stdlib:2.4.21
GeneralTools-core-js: variant kotlin-runtime js
GeneralTools-core-js: variant kotlin-runtime js depends on io.github.oshai:kotlin-logging:8.0.7
GeneralTools-core-js: variant kotlin-runtime js depends on org.jetbrains.kotlin:kotlin-dom-api-compat:2.4.21
GeneralTools-core-js: variant kotlin-runtime js depends on org.jetbrains.kotlin:kotlin-stdlib:2.2.0
GeneralTools-core-js: variant kotlin-runtime js depends on org.jetbrains.kotlin:kotlin-stdlib:2.4.21

GeneralTools-core-jvm: file -javadoc.jar
GeneralTools-core-jvm: file -sources.jar
GeneralTools-core-jvm: file .jar
GeneralTools-core-jvm: file .module
GeneralTools-core-jvm: file .pom
GeneralTools-core-jvm: jar with Automatic-Module-Name com.spartanlabs.generaltools.core
GeneralTools-core-jvm: jar with classes
GeneralTools-core-jvm: javadoc jar documents -general-tools-core
GeneralTools-core-jvm: pom depends on io.github.oshai:kotlin-logging-jvm:8.0.7, runtime
GeneralTools-core-jvm: pom depends on org.jetbrains.kotlin:kotlin-stdlib:2.2.0, compile
GeneralTools-core-jvm: pom depends on org.slf4j:slf4j-api:2.0.16, compile
GeneralTools-core-jvm: pom manages io.github.spartanlaboratories:GeneralTools:<version>
GeneralTools-core-jvm: variant java-api jvm constrains io.github.spartanlaboratories:GeneralTools:<version>
GeneralTools-core-jvm: variant java-api jvm depends on org.jetbrains.kotlin:kotlin-stdlib:2.2.0
GeneralTools-core-jvm: variant java-api jvm depends on org.slf4j:slf4j-api:2.0.16
GeneralTools-core-jvm: variant java-api jvm for Java 17
GeneralTools-core-jvm: variant java-runtime jvm constrains io.github.spartanlaboratories:GeneralTools:<version>
GeneralTools-core-jvm: variant java-runtime jvm depends on io.github.oshai:kotlin-logging:8.0.7
GeneralTools-core-jvm: variant java-runtime jvm depends on org.jetbrains.kotlin:kotlin-stdlib:2.2.0
GeneralTools-core-jvm: variant java-runtime jvm depends on org.slf4j:slf4j-api:2.0.16
GeneralTools-core-jvm: variant java-runtime jvm for Java 17

GeneralTools-core-wasm-js: file -javadoc.jar
GeneralTools-core-wasm-js: file -sources.jar
GeneralTools-core-wasm-js: file .klib
GeneralTools-core-wasm-js: file .module
GeneralTools-core-wasm-js: file .pom
GeneralTools-core-wasm-js: javadoc jar documents -general-tools-core
GeneralTools-core-wasm-js: pom depends on io.github.oshai:kotlin-logging-wasm-js:8.0.7, runtime
GeneralTools-core-wasm-js: pom depends on org.jetbrains.kotlin:kotlin-stdlib-wasm-js:2.4.21, compile
GeneralTools-core-wasm-js: variant kotlin-api wasm
GeneralTools-core-wasm-js: variant kotlin-api wasm depends on org.jetbrains.kotlin:kotlin-stdlib:2.2.0
GeneralTools-core-wasm-js: variant kotlin-api wasm depends on org.jetbrains.kotlin:kotlin-stdlib:2.4.21
GeneralTools-core-wasm-js: variant kotlin-runtime wasm
GeneralTools-core-wasm-js: variant kotlin-runtime wasm depends on io.github.oshai:kotlin-logging:8.0.7
GeneralTools-core-wasm-js: variant kotlin-runtime wasm depends on org.jetbrains.kotlin:kotlin-stdlib:2.2.0
GeneralTools-core-wasm-js: variant kotlin-runtime wasm depends on org.jetbrains.kotlin:kotlin-stdlib:2.4.21

GeneralTools-desktop: file -javadoc.jar
GeneralTools-desktop: file -sources.jar
GeneralTools-desktop: file .jar
GeneralTools-desktop: file .module
GeneralTools-desktop: file .pom
GeneralTools-desktop: jar with Automatic-Module-Name com.spartanlabs.generaltools.desktop
GeneralTools-desktop: jar with classes
GeneralTools-desktop: javadoc jar documents -general-tools-desktop
GeneralTools-desktop: pom depends on io.github.oshai:kotlin-logging-jvm:8.0.7, runtime
GeneralTools-desktop: pom depends on io.github.spartanlaboratories:GeneralTools-core-jvm:<version>, compile
GeneralTools-desktop: pom depends on org.apache.directory.studio:org.apache.commons.io:2.4, runtime
GeneralTools-desktop: pom depends on org.jetbrains.kotlin:kotlin-stdlib:2.2.0, compile
GeneralTools-desktop: pom manages io.github.spartanlaboratories:GeneralTools:<version>
GeneralTools-desktop: variant java-api jvm constrains io.github.spartanlaboratories:GeneralTools:<version>
GeneralTools-desktop: variant java-api jvm depends on io.github.spartanlaboratories:GeneralTools-core:<version>
GeneralTools-desktop: variant java-api jvm depends on org.jetbrains.kotlin:kotlin-stdlib:2.2.0
GeneralTools-desktop: variant java-api jvm for Java 17
GeneralTools-desktop: variant java-runtime jvm constrains io.github.spartanlaboratories:GeneralTools:<version>
GeneralTools-desktop: variant java-runtime jvm depends on io.github.oshai:kotlin-logging:8.0.7
GeneralTools-desktop: variant java-runtime jvm depends on io.github.spartanlaboratories:GeneralTools-core:<version>
GeneralTools-desktop: variant java-runtime jvm depends on org.apache.directory.studio:org.apache.commons.io:2.4
GeneralTools-desktop: variant java-runtime jvm depends on org.jetbrains.kotlin:kotlin-stdlib:2.2.0
GeneralTools-desktop: variant java-runtime jvm for Java 17
```

#### `attributes`: the dumps' line endings

##### `.gitattributes`

The pattern follows the dumps into the modules' folders, and the comment states what the rule is for.

```diff
@@ -1,4 +1,5 @@
-# Reference files compared byte-for-byte by the build (checkKotlinAbi) stay LF whatever core.autocrlf is.
-api/*.api text eol=lf
+# ABI dumps stay LF whatever core.autocrlf is, so git diff stays clean after updateKotlinAbi. checkKotlinAbi compares
+# lines, so CRLF alone cannot fail it.
+**/api/*.api text eol=lf
 # The stored Yarn lock stays LF whichever system wrote it; the build's lock check ignores line endings.
 kotlin-js-store/**/yarn.lock text eol=lf
```

## Documentation impact

Four levels, by [R-11](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/README.md):

- **Level 1, inline documentation.**
  - *API contracts:* every new declaration of `build-logic` (`RELEASE_SET`, `COMPONENT_SET_TASK`,
    `uploadWithReleaseSet`, `requireWholeUpload`, `filesIn`, `documentedFolders`, `requireReferenceOf`,
    `requireFoldedSources`, `requireComponentSet`, `componentSet`, `Catalog.languageFloor`) carries KDoc, as the
    files above show, and so does the umbrella's `moduleSources`. Each new test class carries KDoc that names its set and
    what it covers.
  - *In-editor navigation:* the import grouping and `//region` markers of the new files and scripts, and the
    `//language=` hints on the regular expressions and on the test's JSON and XML.
  - *Comments that explain a non-obvious line:* the constraint, the declared stdlib, the root's `apply false` plugins,
    the umbrella's platform attribute and its `dependsOn`, the web output names, the guard's `whenReady` and the task
    action that holds values.
  - *System integration:* `uploadWithReleaseSet` and `verifyComponentSet` say what they make a build depend on.
  - No file that moves has its documentation changed, and the KDoc of the library names no artifact.
- **Level 2, the API reference.** It now covers both modules, in the root's aggregate and in the umbrella's javadoc jar.
- **Level 3.** `README.md`, `CHANGELOG.md` and this plan.
- **Level 4.** The state boards below `docs/dashboards/` name each source file by its path and source set, so the moves
  put the boards of all nine systems out of date, not the build's alone. They are generated from the code as it lands and
  are never edited by hand.

### README

The README changes with this work (R-135), since the artifacts, the modules and the way to build them change. It says:

- which artifact to declare: `GeneralTools` for a JVM build, `GeneralTools-core` for common code and the web, and for a
  program that wants the core alone `GeneralTools-core`, or `GeneralTools-core-jvm` with Maven;
- the compilers 3.0.0 asks of a consumer, Kotlin 2.2 on the JVM and 2.5 for the web: the release's floors, which the web
  klibs meet once `build-framework` has moved the compiler;
- which module holds what, how to build and test three modules, and the listing task;
- what a release through the organization's workflows needs: the coordinates of all six artifacts for both of them, the
  modules and the Java version of `release.yml` for the publish, and a run of the listing task before the publish, since
  neither workflow makes that comparison;
- for a publish from a computer, that the listing task runs before the upload and the upload runs it again, that an
  upload names any one module, holds all three and is refused with `--exclude-task`, that `--no-rebuild` never puts in what an earlier build left, and that dropping
  a deployment names one module (`:GeneralTools:dropMavenCentralDeployment`);
- the changed and new migration rows.

The change is shown against the README that the branch holds since it took `master` in. Its Releasing section already
describes the organization's workflows, for one module.

````diff
@@ -5,9 +5,9 @@
 on the JVM only, file and URL helpers and AWT-based user-action automation.
 
-| Target | Artifact | You need |
+| Target | Depend on | You need |
 |---|---|---|
-| JVM | `GeneralTools-jvm` | Java 17 or newer; build with Kotlin 2.1 or newer |
-| JS (tested on Node) | `GeneralTools-js` | Kotlin 2.4 or newer |
-| Wasm/JS | `GeneralTools-wasm-js` | Kotlin 2.4 or newer; Kotlin/Wasm is Beta, so its klib compatibility guarantees are not final |
+| JVM | `GeneralTools`; or `GeneralTools-core`, which leaves out `UserActions` | Java 17 or newer; build with Kotlin 2.2 or newer |
+| JS (tested on Node) | `GeneralTools-core` | Kotlin 2.5 or newer |
+| Wasm/JS | `GeneralTools-core` | Kotlin 2.5 or newer; Kotlin/Wasm is Beta, so its klib compatibility guarantees are not final |
 
 `read`, `asURL`, the slf4j `Logger.time` extension and `UserActions` exist on the JVM only. Upgrading from 2.x:
@@ -19,36 +19,51 @@
 ## Maven coordinates
 
-Published to Maven Central as `io.github.spartanlaboratories:GeneralTools:3.0.0`. The coordinate `GeneralTools`
-is the Gradle module-metadata root; each target has its own artifact:
+Published to Maven Central under `io.github.spartanlaboratories`, every artifact at the same version, `3.0.0`:
 
 | Artifact | Contents |
 |---|---|
-| `GeneralTools` | Gradle module metadata that selects the variant of your target; contains no classes |
-| `GeneralTools-jvm` | the JVM jar |
-| `GeneralTools-js` | the JS klib |
-| `GeneralTools-wasm-js` | the Wasm/JS klib |
+| `GeneralTools` | the whole library for a JVM build: no classes of its own, it brings `GeneralTools-core` and `GeneralTools-desktop` |
+| `GeneralTools-core` | Gradle module metadata that selects the core's variant for your target; contains no classes |
+| `GeneralTools-core-jvm` | the core's JVM jar |
+| `GeneralTools-core-js` | the core's JS klib |
+| `GeneralTools-core-wasm-js` | the core's Wasm/JS klib |
+| `GeneralTools-desktop` | the desktop module's JVM jar; it brings `GeneralTools-core` |
 
-Gradle (Kotlin DSL), in a JVM or a Multiplatform project; Gradle selects the variant:
+Gradle (Kotlin DSL), in a JVM project:
 
 ```kotlin
 dependencies {
-    implementation("io.github.spartanlaboratories:GeneralTools:3.0.0")   // in commonMain.dependencies of a multiplatform project
+    implementation("io.github.spartanlaboratories:GeneralTools:3.0.0")
 }
 ```
 
-Maven does not read Gradle module metadata, so depend on the JVM artifact:
+In a Multiplatform project, common code depends on the core, and Gradle selects the variant of each target.
+`GeneralTools` and `GeneralTools-desktop` are for the JVM: declare them in a JVM source set, since Gradle finds no
+variant of them for JS or Wasm.
+
+```kotlin
+commonMain.dependencies {
+    implementation("io.github.spartanlaboratories:GeneralTools-core:3.0.0")
+}
+```
+
+Maven:
 
 ```xml
 <dependency>
     <groupId>io.github.spartanlaboratories</groupId>
-    <artifactId>GeneralTools-jvm</artifactId>
+    <artifactId>GeneralTools</artifactId>
     <version>3.0.0</version>
 </dependency>
 ```
 
+Maven does not read Gradle module metadata, so a Maven build that wants the core alone depends on
+`GeneralTools-core-jvm`.
+
 ## Modules
 
-Everything below is common code, available on the `jvm`, `js` and `wasmJs` targets, except the items marked
-**JVM only**, which exist only in the `jvm` variant (`GeneralTools-jvm`).
+The library is two modules. `GeneralTools-core` holds everything below but `UserActions`: common code, available on
+the `jvm`, `js` and `wasmJs` targets, except the items marked **JVM only**, which exist only in its `jvm` variant.
+`GeneralTools-desktop`, for the JVM on a desktop, holds `UserActions`.
 
 - **`com.spartanlabs.generaltools`**
@@ -56,5 +71,5 @@
     `trimIfLongerThan`, `evaluateList` and `capitalizeEveryWord` are common; **JVM only:** `asURL`, `read` and the
     slf4j `Logger.time` extension.
-  - `UserActions` — AWT screenshot capture and input automation. **JVM only.**
+  - `UserActions` — AWT screenshot capture and input automation. **JVM only**, in `GeneralTools-desktop`.
   - `Color` — immutable RGBA value type: transforms plus hex / packed-int codecs.
   - `ExperimentalForInheritanceGeneralToolsApi` — opt-in marker for subclassing `TwoDoubles`.
@@ -79,21 +94,23 @@
 
 ```sh
-./gradlew build                 # compile and test every target, and check the public API dump
-./gradlew jvmTest               # JVM tests (JUnit 5 platform)
-./gradlew jsNodeTest            # JS tests on Node
-./gradlew wasmJsNodeTest        # Wasm/JS tests on Node
-./gradlew allTests              # all three targets, one report
-./gradlew checkKotlinAbi        # compare the public API with the dumps in api/ (part of check)
-./gradlew updateKotlinAbi       # rewrite the dumps after an intended API change; commit the diff
-./gradlew :build-logic:test     # the build's own tests, every level (part of check)
+./gradlew build                        # compile and test every module on every target, and check the public API dumps
+./gradlew jvmTest                      # the core's JVM tests (JUnit 5 platform)
+./gradlew jsNodeTest                   # the core's JS tests on Node
+./gradlew wasmJsNodeTest               # the core's Wasm/JS tests on Node
+./gradlew allTests                     # the core on all three targets, one report
+./gradlew :GeneralTools-desktop:test   # the desktop module's tests (JUnit 5 platform)
+./gradlew checkKotlinAbi               # compare the public API with the dumps in each module's api/ (part of check)
+./gradlew updateKotlinAbi              # rewrite the dumps after an intended API change; commit the diff
+./gradlew :build-logic:test            # the build's own tests, every level (part of check)
 ```
 
 Tests live in `com.spartanlabs.testing.<level>.<package>`, one folder per level: `gating`, `component`,
 `integration`, `deterministic`, `e2e`, `nonfunctional`, `uat`. `-PtestLevel=<level>[,<level>]` runs only the
-named levels on every target; an unknown level fails the build, and left unset every level runs.
+named levels, in every module and on every target; an unknown level fails the build, and left unset every level runs.
 
 ```sh
 ./gradlew check -PtestLevel=gating,component
-./gradlew jvmTest -PtestLevel=integration     # a JVM-only level: skip the web test tasks, which still start Node
+# integration is a JVM-only level: name the JVM test tasks, because the web ones would still start Node
+./gradlew jvmTest :GeneralTools-desktop:test -PtestLevel=integration
 ```
 
@@ -104,23 +121,34 @@
 commit `kotlin-js-store/`.
 
-The configuration that a module shares lives in convention plugins in the included `build-logic` build:
-`generaltools.kotlin-multiplatform-library` (targets, pins, strict explicit API, the API dump check, test dependencies),
-`generaltools.published-library` (signing, the POM metadata, Dokka and the rehearsal repository) and
-`generaltools.test-sets` (`-PtestLevel`).
-`build.gradle.kts` holds only what is the library's own: its dependencies, its coordinates, and its POM name and
-description. The group and the version are in `gradle.properties`. `build-logic` has tests of its own, under the same
+The library is built as three Gradle modules, each in the folder of its artifact's name: `GeneralTools-core`,
+`GeneralTools-desktop` and the umbrella `GeneralTools`, which has no sources. The configuration they share lives in
+convention plugins in the included `build-logic` build: `generaltools.kotlin-multiplatform-library` (targets, pins,
+strict explicit API, the API dump check, test dependencies), `generaltools.kotlin-jvm-library` (the same for a module
+that is only for the JVM), `generaltools.published-library` (signing, the POM metadata, the upload together with the
+other modules, Dokka and the rehearsal repository), `generaltools.test-sets` (`-PtestLevel`) and, for the root project,
+`generaltools.release-set` (no upload of a part of the library, and the check of what is published that an upload runs
+first).
+The `build.gradle.kts` of the core and of the desktop module holds only what is its own: its dependencies, its
+coordinates, its Java module name, and its POM name and description. The umbrella's also makes the sources and javadoc
+jars that cover both modules. The group and the version are in `gradle.properties`, and the modules that are released
+together are listed in `GeneralToolsBuild.kt` in `build-logic`. `build-logic` has tests of its own, under the same
 `com.spartanlabs.testing.<level>` packages: `./gradlew :build-logic:test` runs them all,
 `./gradlew :build-logic:<level>Test` runs one level's, and `check` and `build` run those of the levels that
 `-PtestLevel` names, or all of them when it is unset.
 
-Each component's javadoc jar holds the API reference that Dokka generates from the KDoc. `dokkaGeneratePublicationHtml`
-writes it to `build/dokka/html`, and a KDoc warning, a broken link among them, fails it; `check` does not run it. The
-rehearsal task empties `build/rehearsal-repo` and writes every component to it in Maven layout, signed, so a release can be
-rehearsed with no upload; it needs the signing properties named under Releasing. Name it in full, because `publish` also
-publishes to Maven Central.
+Each component's javadoc jar holds the API reference that Dokka generates from the KDoc, the umbrella's that of both
+modules. `dokkaGeneratePublicationHtml` writes the reference of both modules to `build/dokka/html`, and a KDoc
+warning, a broken link among them, fails it; `check` does not run it. The rehearsal task empties
+`build/rehearsal-repo` and writes every component to it in Maven layout, signed, so a release can be rehearsed with no
+upload; it needs the signing properties named under Releasing. Name it in full: `publish` would also upload to Maven
+Central, and the build refuses it. `verifyComponentSet` runs the rehearsal and compares what it wrote with
+`gradle/component-set.txt`, which lists the files, jars, variants and dependencies that the modules publish. A change to
+what a consumer gets is a change to that list. `publishToMavenCentral` runs it first, and uploads nothing when the two
+differ. The organization's workflows do not run it, so it is run by hand before a release ([Releasing](#releasing)).
 
 ```sh
 ./gradlew dokkaGeneratePublicationHtml                  # the API reference, in build/dokka/html
 ./gradlew publishAllPublicationsToRehearsalRepository   # the signed set in build/rehearsal-repo; uploads nothing
+./gradlew verifyComponentSet                            # the same, and then compare it with gradle/component-set.txt
 ```
 
@@ -128,17 +156,24 @@
 states `public`, and every public function or property whose type would be inferred states its type. Test source
 sets are not subject to it. A missing modifier or type fails `compileKotlinJvm` (and the web compilations once they
-hold code).
+hold code) in the core, and `compileKotlin` in the desktop module.
 
 ## Releasing
 
 Set `version` in `gradle.properties` and merge it. Started on `master` with the merge commit and the coordinates, the
-`Release` workflow rehearses the release: it builds and tests that commit and checks the files that would go to Maven
-Central.
+`Release` workflow rehearses the release: it builds and tests the three modules at that commit and checks the files that
+would go to Maven Central. Give it the coordinates of all six artifacts under [Maven coordinates](#maven-coordinates),
+each as `io.github.spartanlaboratories:<artifact>:X.Y.Z`, with a space between them: a missing artifact is reported only
+when it is named.
+
+Neither this workflow nor the publish compares the files with `gradle/component-set.txt`: both build without a signing
+key, and the list asks for signatures. So run `./gradlew verifyComponentSet` on the same commit before the publish, on a
+computer that has the signing properties below.
 
 The publish is the workflow
 [Publish a library](https://github.com/SpartanLaboratories/.github/actions/workflows/library-publish.yml) of the
-organization's `.github` repository, which holds the secrets. A maintainer starts it, and it cannot be undone. After it,
-the `Release` workflow, started again with `releases`, makes the tag `X.Y.Z` and its GitHub release, whose notes are the
-migration notes below.
+organization's `.github` repository, which holds the secrets. It is given the same commit and coordinates, and the
+`modules` and `java-version` that `.github/workflows/release.yml` states. A maintainer starts it, and it cannot be
+undone. After it, the `Release` workflow, started again with `releases`, makes the tag `X.Y.Z` and its GitHub release,
+whose notes are the migration notes below.
 
 To publish from a computer instead, follow the steps below, in which the upload and the release are separate. Put the
@@ -147,11 +182,16 @@
 A key in memory does as well, as `signingInMemoryKey` and `signingInMemoryKeyPassword` in place of the last three.
 
-1. Set `version` in `gradle.properties`, merge to `master`, and run `./gradlew check` (every level, every target).
-2. `./gradlew publishToMavenCentral` uploads one bundle to the Central Portal and stops; it logs the deployment id.
-   Do not use `publishAndReleaseToMavenCentral`: it publishes as soon as validation passes.
+1. Set `version` in `gradle.properties`, merge to `master`, and run `./gradlew check verifyComponentSet` (every level,
+   every target, and what the modules publish against `gradle/component-set.txt`).
+2. `./gradlew publishToMavenCentral` runs `verifyComponentSet` once more, then uploads one bundle, which holds every
+   module, to the Central Portal and stops; it logs the deployment id. The build refuses it with `--exclude-task`, which
+   could leave a part of the release out. With `--no-rebuild` it never uploads what an earlier build left: it is refused,
+   or, when Gradle reuses its configuration cache, builds everything all the same. Do not use
+   `publishAndReleaseToMavenCentral`: it publishes as soon as validation passes.
 3. In the Portal, wait for the deployment to be `VALIDATED`, then build a throwaway consumer against the staged
    bundle through the Portal's download endpoint (Sonatype, "Manually Testing a Deployment Bundle").
-4. Press Publish in the Portal (or drop a bad bundle: `./gradlew dropMavenCentralDeployment --deployment-id=<id>`).
-   The artifacts appear on Maven Central 10 to 30 minutes later; resolve them once from plain `mavenCentral()`.
+4. Press Publish in the Portal (or drop a bad bundle:
+   `./gradlew :GeneralTools:dropMavenCentralDeployment --deployment-id=<id>`). The artifacts appear on Maven Central 10
+   to 30 minutes later; resolve them once from plain `mavenCentral()`.
 5. Tag the merge commit on `master` `X.Y.Z` and create a matching GitHub release; its notes are the migration notes below.
 
@@ -325,12 +365,14 @@
 ## 3.0.0 migration notes
 
-3.0.0 is a major release. The library is now Kotlin Multiplatform, and the breaking changes listed here are clean
-breaks: there is no deprecation cycle. Find your symptom in the first column.
+3.0.0 is a major release. The library is now Kotlin Multiplatform, in a core and a desktop module, and the breaking
+changes listed here are clean breaks: there is no deprecation cycle. Find your symptom in the first column.
 
 | Symptom | Cause | Fix |
 |---|---|---|
-| A Maven build resolves `GeneralTools:3.0.0` but every `com.spartanlabs` import is unresolved | `GeneralTools` is now the multiplatform root: it holds Gradle module metadata and no classes, and Maven does not read it | Depend on `io.github.spartanlaboratories:GeneralTools-jvm:3.0.0`. Gradle builds need no change. |
-| A Kotlin/JS or Kotlin/Wasm build reports an incompatible klib ABI version for GeneralTools | The `js` and `wasm-js` klibs are built by Kotlin 2.4 and carry its ABI version; `languageVersion` cannot lower it | Build with Kotlin 2.4 or newer. Kotlin/Wasm is Beta, so its klib compatibility guarantees are not final. |
-| A JVM build reports that GeneralTools `was compiled with an incompatible version of Kotlin` (actual metadata version 2.2.0) | The JVM variant is compiled with language and API version 2.2 and requires `kotlin-stdlib` 2.2.0 | Build with Kotlin 2.1 or newer. |
+| A Maven build resolves `GeneralTools-core:3.0.0` but every `com.spartanlabs` import is unresolved | `GeneralTools-core` is the multiplatform root: it holds Gradle module metadata and no classes, and Maven does not read it | Keep the dependency on `io.github.spartanlaboratories:GeneralTools`, which brings every class to a Maven build as to a Gradle one; for the core alone, depend on `GeneralTools-core-jvm`. |
+| A Maven build has the `com.spartanlabs` classes twice, and calls end in `NoSuchMethodError` or `NoClassDefFoundError`, or run 2.x code | A library built on GeneralTools 2.x brings `GeneralTools:2.2.0`, whose jar holds the classes, beside `GeneralTools-desktop:3.0.0` or `GeneralTools-core-jvm:3.0.0`. Gradle takes the 3.0.0 `GeneralTools` instead of it; Maven does not read the metadata that says so | Declare `io.github.spartanlaboratories:GeneralTools:3.0.0` yourself, which takes the place of 2.2.0, or exclude `GeneralTools` from the library that brings it, with an `<exclusion>`. Code compiled against 2.x still meets the other breaks of this table. |
+| On the Java module path, the modules `com.spartanlabs.generaltools.core` and `com.spartanlabs.generaltools.desktop` cannot be resolved together | The core's and the desktop module's jar both hold the package `com.spartanlabs.generaltools`, which the module system refuses | Put the desktop jar on the class path, or use the core alone. |
+| A Kotlin/JS or Kotlin/Wasm build reports an incompatible klib ABI version for GeneralTools | The `js` and `wasm-js` klibs are built by Kotlin 2.5 and carry its ABI version; `languageVersion` cannot lower it | Build with Kotlin 2.5 or newer. Kotlin/Wasm is Beta, so its klib compatibility guarantees are not final. |
+| A JVM build reports that GeneralTools, or a library it brings, `was compiled with an incompatible version of Kotlin` | The JVM jars are compiled with language and API version 2.2, for consumers on Kotlin 2.2 and later | Build with Kotlin 2.2 or newer. |
 | `kotlin-logging: initializing... active logger factory: Slf4jLoggerFactory` printed once on stdout | kotlin-logging 8 prints a startup line the first time any GeneralTools code that holds a logger runs | Start the JVM with `-Dkotlin-logging.logStartupMessage=false`, or set `KOTLIN_LOGGING_STARTUP_MESSAGE=false` (JS: the same name in `process.env`). |
 | New WARN lines when a geometry call returns a failed `Result`; alert or log-scrape rules written for the 2.x WARN text stop matching | Each expected failure now logs one WARN line through a shared helper: `<message>: <function>: <values>`, under the unchanged logger names. | Match on logger name and level rather than text; silence `com.spartanlabs.geometry` in your backend if the volume is a problem. Exception messages are byte-identical to 2.x. |
````

### CHANGELOG

The section of unreleased work is headed `[Unmerged: #7]`, the form the organization uses while work stands on a
tracking issue's branch, so the heading changes and this change's entries join the others.

```diff
@@ -5,5 +5,5 @@
 The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
 
-## [Unreleased]
+## [Unmerged: #7]
 
 ### Added
@@ -12,7 +12,15 @@
   generating it fails on a KDoc warning. `publishAllPublicationsToRehearsalRepository` writes the signed set to
   `build/rehearsal-repo` for a rehearsal that uploads nothing (Issue #25).
+- `verifyComponentSet` publishes the modules to the rehearsal repository and compares them with
+  `gradle/component-set.txt`, the list of what they publish. `publishToMavenCentral` runs it first, and uploads every
+  module or is refused (Issue #21).
 
 ### Changed
 
+- The library is published as a core and a desktop module in place of one artifact. `GeneralTools-core` holds the common
+  code, for the JVM, JS and Wasm/JS, and the JVM helpers `read`, `asURL` and `Logger.time`; `GeneralTools-desktop`
+  holds `UserActions`, for the JVM. `GeneralTools` stays the one dependency of a JVM build: it holds no classes and
+  brings both. Common code and web builds depend on `GeneralTools-core`. No package, class or function changes; the
+  [migration notes](README.md#300-migration-notes) cover Maven and the Java module path (Issue #21).
 - kotlin-logging is 8.0.7, the organization's one kotlin-logging version, in place of 8.0.4. It stays an internal
   dependency that consumers get at run time only, and no public API changes (Issue #26).
```

## Test plan

### Tests

Paths are below `build-logic/src/test/kotlin/com/spartanlabs/testing/`, packages below `com.spartanlabs.testing`, unless
a row gives the whole path.

| Set | Package | Path | Behaviours |
|---|---|---|---|
| component | `component.generaltools.build` | `component/generaltools/build/CatalogTest.kt` (changed) | adds: the language floor is the major and minor version of `kotlin-floor`; a version that the Kotlin plugin does not know fails |
| deterministic | `deterministic.generaltools.build` | `deterministic/generaltools/build/DocumentedFoldersTest.kt` (new) | the pages at the top and those of a module without declarations document nothing; the folders with a page of a declaration are listed, each once and in alphabetical order; scripts, styles and images are no pages |
| deterministic | `deterministic.generaltools.build` | `deterministic/generaltools/build/RequireWholeUploadTest.kt` (new) | an invocation that registers no module passes, whatever it leaves out; an upload that stages every module and leaves nothing out passes; an upload of one module is refused with the names of the others, in the set's order; a module registered by a single publication is refused as missing; an upload that leaves a task out is refused with the name of the task, and one that does not rebuild what the modules take from one another with the option |
| integration | `integration.generaltools.build` | `integration/generaltools/build/ArchivesTest.kt` (new) | a reference with pages of every module passes, as a folder and as a jar; one without a module's page fails naming it; a sources jar with as many Kotlin files as its modules passes; one with a file too few or too many fails with both numbers; a path that is neither a folder nor an archive fails with the reader's exception |
| integration | `integration.generaltools.build` | `integration/generaltools/build/ComponentSetTest.kt` (new) | a complete component is one line per fact, and components follow one another by name; a repository without the group holds nothing; a missing signature, a jar without a class or module name, a javadoc jar without pages, a constraint that is no plain requirement and a second version each change the lines; a POM dependency is listed with the scope its POM gives it, and as a compile one without; a POM or module file that does not parse fails with the parser's exception; a matching listing passes, comments and blank lines aside; a differing one fails with each line missing or too many, and one that holds a line twice with that line; a listing that cannot be read fails with the reader's exception |
| integration | `integration.generaltools.build` | `integration/generaltools/build/LibraryConventionsTest.kt` (new) | a library is built at the language floor of the catalog and at the Java floor, with a strict explicit API and a checked API dump; its `check` runs the build's own tests; a web target names its output after the module |
| integration | `integration.generaltools.build` | `integration/generaltools/build/ReleaseSetWiringTest.kt` (new) | an upload asked of any module stages every module and waits on no other upload; a publishing module outside the set is rejected; no publication is staged and no module registered before `verifyComponentSet` has passed; `verifyComponentSet` publishes every module to the rehearsal repository first, and compares the repository with the listing; an upload of one module, one with `--exclude-task` and one with `--no-rebuild` stop before their first task |
| integration | `integration.generaltools.build` | `integration/generaltools/build/RehearsalWiringTest.kt` (changed) | its four behaviours as before, on projects named after the modules |
| integration | `integration.generaltools` | `GeneralTools-desktop/src/test/kotlin/com/spartanlabs/testing/integration/generaltools/UserActionsTest.kt` (moved) | cropping returns the requested size; an image saves as a PNG; a file saves to a `.png` copy; the two screen captures have the requested size |
| integration | `integration.generaltools` | `GeneralTools-desktop/src/test/kotlin/com/spartanlabs/testing/integration/generaltools/UserActionsLoggingTest.kt` (moved) | each public function logs its line on the `UserActions` logger, ahead of the failure where the input is bad, with a display or without one |

`build-logic` has 69 tests in 12 classes afterwards.

**Red before green.** The new tests name declarations and a convention that do not exist at the baseline, so they cannot
compile or apply there. Each check on the jars, on the listing and on an upload has a test that sees it fail. A test
fails when the guard loses its hook or one of the three values the hook hands it, and when a convention loses a setting
that `LibraryConventionsTest` reads. `probes` breaks the three wirings of the jar and page checks and one declaration's
visibility on purpose, and reads the failures.

### Which suites run, and why

- Every module's sources, test wiring or classpath moves, so every suite is exercised by the change. The full build runs
  each once, and `before-state` runs each once at the baseline, to give `tests` what it compares with.
- `own-tests` runs `build-logic`'s tests while the main build is incomplete; the full build finds them up to date.
- Nothing else runs a test, except `levels`, which runs the desktop module's test task twice: with a set that holds none
  of its tests, and with the one that holds all 15.
- **The check before landing** is `./gradlew build`, with the proof's script after the full build: the build runs every
  suite, and the script reads what no suite can.

### What cannot be automated

- The signed rehearsal, and with it `verifyComponentSet`, in CI. Publishing signs, and CI has no signing key, so both run
  on the maintainer's machine. The `Release` workflow's rehearsal signs nothing and compares nothing with the listing.
  The task only looks for a signature beside each file, and the publishing plugin, vanniktech 0.37.0, takes a key in
  memory (`signingInMemoryKey`), so a throwaway key made for the run may do. Nobody has tried it, and it is left to
  `release` ([Sequencing & follow-ups](#sequencing--follow-ups)).
- The wiring of the three jar and page checks. It stands in the scripts of the root and the umbrella, which run only in a
  build of the repository: the tests of `build-logic` apply conventions, and a harness that runs builds is no part of
  this change ([Non-goals](#non-goals)). The proof breaks each wiring once (`probes`).
- The upload itself: nothing short of a release shows the Portal take the deployment.
- The published shape against the single module is a procedure, [the proof](#the-proof), since it needs the state before
  the change.
- What a consumer's compiler makes of the artifacts is the smoke matrix of `release`.

### The proof

- Run every command from the repository root, in one checkout on one machine, in Git Bash, with the JDK's `javap` on the
  path.
- `S` is an empty directory outside the repository, set once and used by every script.
- The publications are signed, so the signing properties have to be in `~/.gradle/gradle.properties`. Never print that
  file or any credential file.
- **Never run** `publish`, `publishToMavenLocal`, `publishToMavenCentral`, `publishAndReleaseToMavenCentral` or any task
  with `MavenCentral` in its name without `--dry-run`, nor `updateKotlinAbi`. The script's `dry` function is the only
  place where such a task is named; it always passes `--dry-run`, and credentials that are not real.

#### Before the split: `build`, `keep`

Before any file moves, with the source tree the baseline's (`git diff --stat 56d93e9 -- . ':!docs'` prints nothing).
About 40 seconds; it prints `exit 0`. The first line prints `56d93e9`, or a later commit that adds only documents.

```sh
git rev-parse --short HEAD                                    # 56d93e9
mkdir -p "$S/before"
./gradlew build publishAllPublicationsToRehearsalRepository --parallel --console=plain > "$S/before.log" 2>&1; echo "exit $?"
cp -r build/rehearsal-repo build/test-results api "$S/before/"
rm -rf build
```

The last line clears the root's build directory, so nothing built before the split is read after it.

#### The full build: `full-build`

After the last edit of `modules`. About a minute from clean.

```sh
RUN="build dokkaGeneratePublicationHtml verifyComponentSet --configuration-cache --console=plain"
./gradlew $RUN --dry-run > "$S/graph.log" 2>&1; echo "exit $?, $(grep -c MavenCentral "$S/graph.log") upload tasks"
./gradlew $RUN --parallel > "$S/after.log" 2>&1; echo "exit $?, $(grep -F 'Configuration cache entry' "$S/after.log")"
rm -rf "${S:?}/after" && mkdir "$S/after" && cp -r build/rehearsal-repo "$S/after/"
for m in GeneralTools-core GeneralTools-desktop build-logic; do mkdir -p "$S/after/$m" && cp -r "$m/build/test-results" "$S/after/$m/"; done
```

The dry run comes first, because it shows that the real build holds no upload: it prints `exit 0, 0 upload tasks`. With
any other number, stop there. The real build prints `exit 0, Configuration cache entry reused.`, since the dry run has
stored the entry. It builds and tests every module, compares the dumps with the code, folds and counts the umbrella's
sources, makes the API reference, and publishes to the rehearsal repository and compares it with the listing. The last
two lines keep the published files and the test results, in place of those of an earlier run.

#### The checks

Save the script below as `$S/proof.sh` and the two files of the resolution build as `$S/resolve/settings.gradle.kts` and
`$S/resolve/build.gradle.kts`, all with LF line endings, after `mkdir -p "$S/resolve/module-files" "$S/resolve/poms"`.
Then:

```sh
S=$S bash "$S/proof.sh"
```

It takes about a minute, fetches from Maven Central, and prints nine lines, each `ok`. The script has three lanes side
by side: the readings of files without Gradle; the Gradle builds in the checkout, one after the other; and the two
Gradle builds in a copy of the tree, one after the other. So at most two Gradle builds run at once, never two in one
build directory, and the script waits for processes and never for a time. The expected texts are part of the script: a
check passes only when it saw exactly that.

```sh
#!/usr/bin/env bash
# The checks of the split, after the full run. From the repository root:  S=<scratch> bash "$S/proof.sh"
# Each check writes what it saw to $S/<check>.txt, and the end of the script holds what it must have seen.
: "${S:?name the scratch directory}"
export LC_ALL=C
V=3.0.0
B=$S/before/rehearsal-repo/io/github/spartanlaboratories
A=$S/after/rehearsal-repo/io/github/spartanlaboratories
BASELINE=56d93e9

#region Files: no Gradle, about two seconds
api_dumps() {
  diff <(sort "$S/before/api/GeneralTools.api") <(sort GeneralTools-core/api/GeneralTools-core.api GeneralTools-desktop/api/GeneralTools-desktop.api)
  diff "$S/before/api/GeneralTools.klib.api" GeneralTools-core/api/GeneralTools-core.klib.api
  grep -oE ':[A-Za-z-]+:checkKotlinAbi' "$S/after.log" | sort
}
published() { tr -d '\r' < "$1" | sed -E 's/GeneralTools-core/GeneralTools/g; /"(size|sha512|sha256|sha1|md5)": /d'; }
publications() {
  for c in '' -jvm -js -wasm-js; do for x in pom module; do
    echo "GeneralTools-core$c.$x"
    diff <(published "$B/GeneralTools$c/$V/GeneralTools$c-$V.$x") <(published "$A/GeneralTools-core$c/$V/GeneralTools-core$c-$V.$x") \
      | grep '^[<>]'
  done; done
}
entries() { local end=$1; shift; for jar in "$@"; do unzip -Z1 "$jar" | grep "$end\$"; done | sort; }
# The Kotlin version each class of a jar states, with the number of classes that state it.
metadata() { javap -v -cp "$1" $(unzip -Z1 "$1" | sed -n 's/\.class$//p') | grep -o 'mv=\[[0-9,]*\]' | sort | uniq -c | sed 's/^ *//'; }
jars() {
  local old=$B/GeneralTools-jvm/$V/GeneralTools-jvm-$V core=$A/GeneralTools-core-jvm/$V/GeneralTools-core-jvm-$V
  local desktop=$A/GeneralTools-desktop/$V/GeneralTools-desktop-$V
  echo classes; diff <(entries '\.class' "$old.jar") <(entries '\.class' "$core.jar" "$desktop.jar")
  echo sources; diff <(entries '\.kt' "$old-sources.jar") <(entries '\.kt' "$core-sources.jar" "$desktop-sources.jar") | grep '^[<>]'
  echo metadata; metadata "$core.jar"; metadata "$desktop.jar"
}
suites() { cat "$@" | grep -o '<testsuite [^>]*' | sed -E 's/ (timestamp|hostname|time)="[^"]*"//g' | sort; }
tests() {
  local old=$S/before/test-results core=$S/after/GeneralTools-core/test-results desktop=$S/after/GeneralTools-desktop/test-results
  diff <(suites "$old"/jvmTest/*.xml) <(suites "$core"/jvmTest/*.xml "$desktop"/test/*.xml)
  for t in jsNodeTest wasmJsNodeTest; do diff <(suites "$old/$t"/*.xml) <(suites "$core/$t"/*.xml); done
  suites "$S"/after/build-logic/test-results/test/*.xml | sed -E 's/.*name="[^"]*\.([A-Za-z]+)" tests="([0-9]+)" skipped="0" failures="0" errors="0".*/\1 \2/'
}
# By name and content, so that it reads the same whether or not the moves are committed.
change_set() {
  local documents='^(docs/|README\.md|CHANGELOG\.md)'
  git ls-tree -r "$BASELINE" | sed -E 's/^[0-9]+ blob ([0-9a-f]+)\t(.*)/\2\t\1/' | grep -vE "$documents" > "$S/files-before"
  git ls-files --cached --others --exclude-standard | grep -vE "$documents" | sort -u \
    | while read -r file; do if [ -f "$file" ]; then echo "$file"; fi; done > "$S/names"
  git hash-object --stdin-paths < "$S/names" | paste "$S/names" - > "$S/files-after"
  awk -F'\t' '
    FNR == 1 { pass++ }
    pass == 1 { before[$1] = $2; next }
    pass == 2 { after[$1] = $2; next }
    FNR == 1 { for (file in before) if (!(file in after)) gone[before[file]] = file }
    $1 in before { if (before[$1] != $2) print "M " $1; next }
    $2 in gone { delete gone[$2]; moved++; next }
    { print "A " $1 }
    END { for (content in gone) print "D " gone[content]; print moved + 0 " files moved unchanged" }
  ' "$S/files-before" "$S/files-after" "$S/files-after" | sort
}
#endregion

#region Gradle in the checkout, one run after the other, about fifty seconds
# Every one of these is a dry run, and the credentials it is given are not real ones.
dry() { ./gradlew "$@" --dry-run --no-configuration-cache --console=plain -PmavenCentralUsername=none -PmavenCentralPassword=none 2>&1; }
uploads() {
  local m t
  for m in GeneralTools-core GeneralTools-desktop GeneralTools; do
    dry ":$m:publishToMavenCentral" > "$S/uploads-$m.log"
    echo "$m: $(grep -m1 -oE ':(verifyComponentSet|[A-Za-z-]+:prepareMavenCentralPublishing) ' "$S/uploads-$m.log" | tr -d ' ') first," \
      "$(grep -c ':prepareMavenCentralPublishing ' "$S/uploads-$m.log") modules registered," \
      "$(grep -cE ':publish[A-Za-z]+PublicationToMavenCentralRepository ' "$S/uploads-$m.log") publications staged," \
      "uploaded by $(grep -oE ':[A-Za-z-]+:publish(AndRelease)?ToMavenCentral ' "$S/uploads-$m.log" | tr -d ' ')"
  done
  for t in publish :GeneralTools-core:publishAllPublicationsToMavenCentralRepository \
    ':GeneralTools:publishToMavenCentral -x :GeneralTools-core:publishJvmPublicationToMavenCentralRepository' \
    ':GeneralTools:publishToMavenCentral --no-rebuild'; do
    echo "$t: $(dry $t | grep -oE '(without the task that stages every publication of|leaves out) \[[^]]*\]|without rebuilding')"
  done
}
levels() {
  local level
  for level in component integration; do
    ./gradlew :GeneralTools-desktop:test -PtestLevel=$level --console=plain > "$S/levels-$level.log" 2>&1
    echo "$level: exit $?, $(cat GeneralTools-desktop/build/test-results/test/*.xml 2> /dev/null | grep -c '<testcase ') tests"
  done
}
resolve() { ./gradlew -p "$S/resolve" show --quiet --no-configuration-cache --console=plain 2>&1; }
#endregion

#region Gradle in a copy of the tree with three wirings and one declaration broken, about forty seconds
probes() {
  rm -rf "$S/probe" && mkdir "$S/probe"
  git ls-files -z --cached --others --exclude-standard -- . ':!docs' | tar --null -T - -cf - | tar -C "$S/probe" -xf -
  sed -i '/^    dokka(project(":GeneralTools-desktop"))/d' "$S/probe/build.gradle.kts"
  sed -i '/^    dokka(project(":GeneralTools-core"))/d; /^    moduleSources(.*GeneralTools-desktop/d' "$S/probe/GeneralTools/build.gradle.kts"
  (cd "$S/probe" && ./gradlew dokkaGeneratePublicationHtml :GeneralTools:sourcesJar :GeneralTools:dokkaJavadocJar \
    :GeneralTools-core:compileKotlinJvm --continue --parallel --console=plain) 2>&1 | grep -oE '[^\\/]+ holds .*' | sort -u
  sed -i 's/^public fun cropImage/fun cropImage/' "$S/probe/GeneralTools-desktop/src/main/kotlin/generaltools/UserActions.kt"
  (cd "$S/probe" && ./gradlew :GeneralTools-desktop:compileKotlin --console=plain) 2>&1 | grep -o 'Visibility must be specified.*'
}
#endregion

run() { "$1" | tr -d '\r' > "$S/${1//_/-}.txt"; }
{ for c in api_dumps publications jars tests change_set; do run $c; done; } &
{ for c in uploads levels resolve; do run $c; done; } &
run probes &
wait

#region What each check must have seen
expect() { if diff - "$S/$1.txt" > "$S/$1.diff"; then echo "ok      $1"; else echo "FAILED  $1, see $S/$1.diff"; fi; }
# The one line that differs is the library's unique name. The build compared each module's dump with its code.
expect api-dumps <<'END'
8c8
< // Library unique name: <io.github.spartanlaboratories:GeneralTools>
---
> // Library unique name: <io.github.spartanlaboratories:GeneralTools-core>
:GeneralTools-core:checkKotlinAbi
:GeneralTools-desktop:checkKotlinAbi
END
# Core against the single module, its artifact name aside: text, the constraint added, commons-io gone from the JVM.
expect publications <<'END'
GeneralTools-core.pom
<   <name>General Tools</name>
<   <description>A set of generic functions.</description>
>   <name>General Tools Core</name>
>   <description>The multiplatform core of General Tools: colors, geometry and general helpers.</description>
GeneralTools-core.module
GeneralTools-core-jvm.pom
<   <name>General Tools</name>
<   <description>A set of generic functions.</description>
>   <name>General Tools Core</name>
>   <description>The multiplatform core of General Tools: colors, geometry and general helpers.</description>
>   <dependencyManagement>
>     <dependencies>
>       <dependency>
>         <groupId>io.github.spartanlaboratories</groupId>
>         <artifactId>GeneralTools</artifactId>
>         <version>3.0.0</version>
>       </dependency>
>     </dependencies>
>   </dependencyManagement>
<     </dependency>
<     <dependency>
<       <groupId>org.apache.directory.studio</groupId>
<       <artifactId>org.apache.commons.io</artifactId>
<       <version>2.4</version>
<       <scope>runtime</scope>
GeneralTools-core-jvm.module
>       "dependencyConstraints": [
>         {
>           "group": "io.github.spartanlaboratories",
>           "module": "GeneralTools",
>           "version": {
>             "requires": "3.0.0"
>           }
>         }
>       ],
<           "group": "org.apache.directory.studio",
<           "module": "org.apache.commons.io",
<           "version": {
<             "requires": "2.4"
<           }
<         },
<         {
>           }
>         }
>       ],
>       "dependencyConstraints": [
>         {
>           "group": "io.github.spartanlaboratories",
>           "module": "GeneralTools",
>           "version": {
>             "requires": "3.0.0"
GeneralTools-core-js.pom
<   <name>General Tools</name>
<   <description>A set of generic functions.</description>
>   <name>General Tools Core</name>
>   <description>The multiplatform core of General Tools: colors, geometry and general helpers.</description>
GeneralTools-core-js.module
GeneralTools-core-wasm-js.pom
<   <name>General Tools</name>
<   <description>A set of generic functions.</description>
>   <name>General Tools Core</name>
>   <description>The multiplatform core of General Tools: colors, geometry and general helpers.</description>
GeneralTools-core-wasm-js.module
END
# The same classes; one source file under its new folder; every class at the language floor.
expect jars <<'END'
classes
sources
> generaltools/UserActions.kt
< jvmMain/generaltools/UserActions.kt
metadata
31 mv=[2,2,0]
1 mv=[2,2,0]
END
# The library's test classes and counts are those of before, so only build-logic's are listed.
expect tests <<'END'
CatalogTest 8
BuildLogicTestTasksTest 3
DocumentedFoldersTest 3
ParseTestLevelsTest 10
RequireWholeUploadTest 6
ArchivesTest 5
ComponentSetTest 13
LibraryConventionsTest 3
RehearsalWiringTest 4
ReleaseSetWiringTest 8
SharedRehearsalCleanupTest 5
TestSetPackagesTest 1
END
expect change-set <<'END'
72 files moved unchanged
A GeneralTools-core/api/GeneralTools-core.api
A GeneralTools-core/api/GeneralTools-core.klib.api
A GeneralTools-core/build.gradle.kts
A GeneralTools-desktop/api/GeneralTools-desktop.api
A GeneralTools-desktop/build.gradle.kts
A GeneralTools-desktop/src/test/kotlin/com/spartanlabs/testing/integration/generaltools/LogCapture.kt
A GeneralTools-desktop/src/test/resources/logback-test.xml
A GeneralTools/build.gradle.kts
A build-logic/src/main/kotlin/com/spartanlabs/generaltools/build/Archives.kt
A build-logic/src/main/kotlin/com/spartanlabs/generaltools/build/ComponentSet.kt
A build-logic/src/main/kotlin/com/spartanlabs/generaltools/build/ReleaseSet.kt
A build-logic/src/main/kotlin/generaltools.kotlin-jvm-library.gradle.kts
A build-logic/src/main/kotlin/generaltools.release-set.gradle.kts
A build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/generaltools/build/DocumentedFoldersTest.kt
A build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/generaltools/build/RequireWholeUploadTest.kt
A build-logic/src/test/kotlin/com/spartanlabs/testing/integration/generaltools/build/ArchivesTest.kt
A build-logic/src/test/kotlin/com/spartanlabs/testing/integration/generaltools/build/ComponentSetTest.kt
A build-logic/src/test/kotlin/com/spartanlabs/testing/integration/generaltools/build/LibraryConventionsTest.kt
A build-logic/src/test/kotlin/com/spartanlabs/testing/integration/generaltools/build/ReleaseSetWiringTest.kt
A gradle/component-set.txt
D api/GeneralTools.api
D api/GeneralTools.klib.api
M .gitattributes
M build-logic/build.gradle.kts
M build-logic/src/main/kotlin/com/spartanlabs/generaltools/build/Catalog.kt
M build-logic/src/main/kotlin/com/spartanlabs/generaltools/build/GeneralToolsBuild.kt
M build-logic/src/main/kotlin/generaltools.kotlin-multiplatform-library.gradle.kts
M build-logic/src/main/kotlin/generaltools.published-library.gradle.kts
M build-logic/src/test/kotlin/com/spartanlabs/testing/component/generaltools/build/CatalogTest.kt
M build-logic/src/test/kotlin/com/spartanlabs/testing/integration/generaltools/build/RehearsalWiringTest.kt
M build.gradle.kts
M gradle/libs.versions.toml
M settings.gradle.kts
END
expect uploads <<'END'
GeneralTools-core: :verifyComponentSet first, 3 modules registered, 6 publications staged, uploaded by :GeneralTools-core:publishToMavenCentral
GeneralTools-desktop: :verifyComponentSet first, 3 modules registered, 6 publications staged, uploaded by :GeneralTools-desktop:publishToMavenCentral
GeneralTools: :verifyComponentSet first, 3 modules registered, 6 publications staged, uploaded by :GeneralTools:publishToMavenCentral
publish: without the task that stages every publication of [GeneralTools-core, GeneralTools-desktop, GeneralTools]
:GeneralTools-core:publishAllPublicationsToMavenCentralRepository: without the task that stages every publication of [GeneralTools-desktop, GeneralTools]
:GeneralTools:publishToMavenCentral -x :GeneralTools-core:publishJvmPublicationToMavenCentralRepository: leaves out [:GeneralTools-core:publishJvmPublicationToMavenCentralRepository]
:GeneralTools:publishToMavenCentral --no-rebuild: without rebuilding
END
# No desktop test is a component test, and none is needed; all 15 are integration tests.
expect levels <<'END'
component: exit 0, 0 tests
integration: exit 0, 15 tests
END
expect resolve <<'END'
module-files, compile GeneralTools:3.0.0: GeneralTools-3.0.0.jar GeneralTools-core-jvm-3.0.0.jar GeneralTools-desktop-3.0.0.jar annotations-13.0.jar kotlin-stdlib-2.2.0.jar slf4j-api-2.0.16.jar
module-files, compile GeneralTools-core:3.0.0: GeneralTools-core-jvm-3.0.0.jar annotations-13.0.jar kotlin-stdlib-2.2.0.jar slf4j-api-2.0.16.jar
module-files, compile GeneralTools-desktop:3.0.0: GeneralTools-core-jvm-3.0.0.jar GeneralTools-desktop-3.0.0.jar annotations-13.0.jar kotlin-stdlib-2.2.0.jar slf4j-api-2.0.16.jar
module-files, compile GeneralTools:2.2.0 + GeneralTools-core:3.0.0: GeneralTools-3.0.0.jar GeneralTools-core-jvm-3.0.0.jar GeneralTools-desktop-3.0.0.jar annotations-13.0.jar kotlin-stdlib-2.2.0.jar slf4j-api-2.0.16.jar
module-files, compile GeneralTools:2.2.0 + GeneralTools-desktop:3.0.0: GeneralTools-3.0.0.jar GeneralTools-core-jvm-3.0.0.jar GeneralTools-desktop-3.0.0.jar annotations-13.0.jar kotlin-stdlib-2.2.0.jar slf4j-api-2.0.16.jar
module-files, run GeneralTools:3.0.0: GeneralTools-3.0.0.jar GeneralTools-core-jvm-3.0.0.jar GeneralTools-desktop-3.0.0.jar annotations-13.0.jar commons-io-2.4.jar kotlin-logging-jvm-8.0.7.jar kotlin-stdlib-2.2.0.jar org.apache.commons.io-2.4.jar slf4j-api-2.0.16.jar
module-files, compile for js GeneralTools:3.0.0: No matching variant of io.github.spartanlaboratories:GeneralTools:3.0.0
module-files, compile for js GeneralTools-core:3.0.0: GeneralTools-core-js-3.0.0.klib kotlin-dom-api-compat-2.4.21.klib kotlin-stdlib-js-2.4.21.klib
module-files, compile for js GeneralTools-desktop:3.0.0: No matching variant of io.github.spartanlaboratories:GeneralTools-desktop:3.0.0
poms, compile GeneralTools:3.0.0: GeneralTools-3.0.0.jar GeneralTools-core-3.0.0.jar GeneralTools-core-jvm-3.0.0.jar GeneralTools-desktop-3.0.0.jar annotations-13.0.jar kotlin-stdlib-2.2.0.jar slf4j-api-2.0.16.jar
poms, compile GeneralTools-core:3.0.0: GeneralTools-core-3.0.0.jar
poms, compile GeneralTools-desktop:3.0.0: GeneralTools-core-jvm-3.0.0.jar GeneralTools-desktop-3.0.0.jar annotations-13.0.jar kotlin-stdlib-2.2.0.jar slf4j-api-2.0.16.jar
poms, compile GeneralTools:2.2.0 + GeneralTools-core:3.0.0: GeneralTools-2.2.0.jar GeneralTools-core-3.0.0.jar annotations-13.0.jar kotlin-stdlib-2.2.0.jar slf4j-api-2.0.16.jar
poms, compile GeneralTools:2.2.0 + GeneralTools-desktop:3.0.0: GeneralTools-2.2.0.jar GeneralTools-core-jvm-3.0.0.jar GeneralTools-desktop-3.0.0.jar annotations-13.0.jar kotlin-stdlib-2.2.0.jar slf4j-api-2.0.16.jar
poms, run GeneralTools:3.0.0: GeneralTools-3.0.0.jar GeneralTools-core-3.0.0.jar GeneralTools-core-jvm-3.0.0.jar GeneralTools-desktop-3.0.0.jar annotations-13.0.jar commons-io-2.4.jar kotlin-logging-jvm-8.0.7.jar kotlin-stdlib-2.2.0.jar org.apache.commons.io-2.4.jar slf4j-api-2.0.16.jar
END
expect probes <<'END'
GeneralTools-3.0.0-javadoc.jar holds no page of [GeneralTools-core].
GeneralTools-3.0.0-sources.jar holds 18 Kotlin files; the modules it is folded from have 19.
html holds no page of [GeneralTools-desktop].
Visibility must be specified in explicit API mode.
END
#endregion
```

`$S/resolve/settings.gradle.kts`:

```kotlin
rootProject.name = "resolve"

include("module-files", "poms")
```

`$S/resolve/build.gradle.kts`:

```kotlin
// What a build gets for each coordinate of the set: read from the Gradle module files, and from the POMs alone, as Maven
// reads them. The set is the rehearsal's, in the folder beside this one; everything else comes from Maven Central.
subprojects {
    apply(plugin = "java-base")
    val pomsAlone = name == "poms"
    repositories {
        maven {
            url = uri(rootDir.resolve("../after/rehearsal-repo"))
            if (pomsAlone) metadataSources { mavenPom(); ignoreGradleMetadataRedirection() }
        }
        mavenCentral { if (pomsAlone) metadataSources { mavenPom(); ignoreGradleMetadataRedirection() } }
    }

    /** A classpath of [usage] on [platform] for the declared [coordinates] of the group. */
    fun classpath(usage: String, platform: String, vararg coordinates: String): Configuration =
        configurations.detachedConfiguration(*coordinates.map { dependencies.create("io.github.spartanlaboratories:$it") }.toTypedArray())
            .attributes {
                attribute(Usage.USAGE_ATTRIBUTE, objects.named(Usage::class.java, usage))
                attribute(Category.CATEGORY_ATTRIBUTE, objects.named(Category::class.java, Category.LIBRARY))
                attribute(Attribute.of("org.jetbrains.kotlin.platform.type", String::class.java), platform)
            }

    val declared = listOf(
        listOf("GeneralTools:3.0.0"),
        listOf("GeneralTools-core:3.0.0"),
        listOf("GeneralTools-desktop:3.0.0"),
        listOf("GeneralTools:2.2.0", "GeneralTools-core:3.0.0"),
        listOf("GeneralTools:2.2.0", "GeneralTools-desktop:3.0.0"),
    )
    tasks.register("show") {
        val reader = project.name
        val classpaths = buildList {
            declared.forEach { add("compile ${it.joinToString(" + ")}" to classpath("java-api", "jvm", *it.toTypedArray())) }
            declared.take(1).forEach { add("run ${it.single()}" to classpath("java-runtime", "jvm", it.single())) }
            if (!pomsAlone) declared.take(3).forEach { add("compile for js ${it.single()}" to classpath("kotlin-api", "js", it.single())) }
        }
        doLast {
            classpaths.forEach { (request, classpath) ->
                val found = classpath.incoming.artifactView { isLenient = true }.artifacts
                val refusals = found.failures.map { generateSequence(it) { failure -> failure.cause }.last().message.orEmpty().substringBefore(" was found") }
                println("$reader, $request: " + (refusals.ifEmpty { found.artifacts.map { it.file.name }.sorted() }).joinToString(" "))
            }
        }
    }
}
```

| Check | What it shows | Settles |
|---|---|---|
| `full-build` | the three modules build and test, the dumps match the code, both page checks and the source count pass, and the publications match the listing | requirements 1, 5 and 6; design assumptions A8, A17, A18, A19, A21 |
| `api-dumps` | the two JVM dumps together are the old dump, line for line when sorted; the klib dump differs in the unique name alone; the full build compared both modules' dumps with their code | requirement 3 |
| `publications` | what the core's metadata changes against the single module's | requirements 3 and 4; A8, A19 |
| `jars` | the classes of the two JVM jars are the old jar's, and the sources are the same files; the Kotlin metadata of every class is of version 2.2.0, the language floor | requirement 3; the language pin of both library conventions |
| `tests` | the same library tests, class by class, with none skipped or failed (391 on the core's JVM and 15 on the desktop module, 354 on each web target), and the build's own 69 | requirement 3 |
| `uploads` | an upload asked of any module runs the comparison first, then registers three modules, stages six publications and uploads once; `publish`, a lone staging task, an upload that leaves a publication out and one with `--no-rebuild` are refused | requirement 5; A28 |
| `levels` | on the desktop module a selected test set runs its tests and no other: none for `component`, which passes, and all 15 for `integration` | the test-set selection on the new module |
| `resolve` | what Gradle and a POM-only reader get for each coordinate, alone and beside 2.2.0, and on `js` | requirements 2 and 4; A17, A18, A19 |
| `probes` | each of the three checks on the jars and pages fails when its wiring is broken, and a declaration of the desktop module that lacks its visibility does not compile | requirement 6; the strict explicit API of the JVM-library convention |
| `change-set` | the files changed, added and removed, and no other | requirement 3 |

The `publications` check prints diff lines, which read as follows. Against the single module, with the artifact's name
put aside, the root, `js` and `wasmJs` POMs of the core differ in name and description alone and their module files in
nothing. The JVM POM and module file gain the constraint (`dependencyManagement` in the POM) and lose commons-io, which
is the desktop module's now. The size and digest lines of the module files are left out of the comparison, since the
artifacts are built from sources at new paths and the one JVM jar is divided.

A failing check is reported with its diff, which is in `$S/<check>.diff`; no expected text is edited to make it pass.

## Risks & edge cases

| Risk | What guards it |
|---|---|
| The two modules share packages, so one file name could occur in both and one source would be lost in the folded jar. | Gradle fails a jar that would hold two files at one path, and the jar's Kotlin files are counted against the source folders. |
| A module added later is left out of the release. | A publishing project outside `RELEASE_SET` fails its configuration, and the listing has to name what it publishes. |
| An upload holds a part of the set, such as an umbrella without the modules it depends on, for good. | The upload tasks stage every module. Before the first task the guard refuses an upload that lacks the task which stages all of a module's publications (`publish`, or a staging task called alone), and an upload with `--exclude-task`. The organization's publish workflow, which uploads files and runs no upload task, is given the three modules and the six coordinates, and fails when it did not make one of them. |
| An upload holds what an earlier build left of a module, such as old sources in the umbrella's jar, for good. | The guard refuses an upload with `--no-rebuild`, the one option that takes what a module needs of another as it stands. With a reused configuration cache entry the option has no effect, and everything is built. |
| An upload holds something that the listing does not state, such as a wrong dependency, for good. | Every upload runs `verifyComponentSet` before it stages anything. The organization's workflow does not, so the release runs the task before it. |
| The publishing plugin renames a task that the release set names, and the guard no longer sees an upload. | `uploadWithReleaseSet` asks for the plugin's tasks by name: without the registration or an upload task every module fails its configuration, and without the staging task an upload stops before its first task. `ReleaseSetWiringTest` reads the order of the plugin's own tasks. |
| The constraint and the umbrella's own project: a project dependency from the core back to the umbrella would be a cycle. | The constraint is a string coordinate with the one project version; the listing names it. |
| A consumer on the Java module path cannot resolve the core and desktop jars together, since they share a package. | Nothing in the build. The class path or one of the two modules; the README's migration notes say so. |
| A Maven build that mixes `GeneralTools:2.2.0` with a new artifact can hold two copies of the classes. | The README's migration notes: declare `GeneralTools:3.0.0`, or exclude `GeneralTools` from the library that brings 2.2.0. |
| The root's aggregate renders empty, without a failure, if a Kotlin plugin leaves the root's `plugins` block. | The page check of the root's Dokka task. |
| The klib's unique name and the web output name follow the artifact, `GeneralTools-core`, so the JS file name a bundler sees changes. | Intended; no web artifact is released yet. The klib dump holds the unique name, and `LibraryConventionsTest` the output name. |
| `core.autocrlf` rewrites a dump in its new folder. | The `.gitattributes` pattern `**/api/*.api`. |
| A compiler bump changes the web artifacts' stdlib. | `verifyComponentSet` fails until the listing names the new version. |
| A new version of Gradle changes a type that is internal to it and that `ReleaseSetWiringTest` or `LibraryConventionsTest` uses. | The tests then fail in the change that updates the wrapper, which adapts them. No convention and no helper uses such a type. |
| Gradle's configuration cache cannot store a task action that holds the script. | The listing's task action holds values, and the full build's entry is stored and reused without a problem. |
| An empty `api/` folder stays at the root after the moves. | The last commands of `moves` remove it. |
| Every module has `dropMavenCentralDeployment`, so the unqualified name runs it three times over one deployment. | Name one module, `:GeneralTools:dropMavenCentralDeployment`. |
| `master` has its own newer `README.md` and `.github/workflows/`. | The two meet when the branch takes `master` in; the README's Releasing section is where both sides change. |

Cross-repository impact: none now, since nothing is released. A 2.x consumer's one line stays good
([What a consumer resolves](#what-a-consumer-resolves)).

## Version control

- **Branch:** `feat/issue-21-module-split`. Its pull request targets the integration branch
  `feat/issue-7-kotlin-multiplatform`, not `master`.
- **What lands together:** the moves, the build's conventions, the modules, the listing, `README.md` and `CHANGELOG.md`,
  as `feat:`, since the tree does not build without all of them. The breaks are 3.0.0's and its migration notes hold
  them, so no footer repeats them. If the moves are committed on their own, as `refactor:`, that commit does not build,
  and it is what keeps the build script's history.
- **The planning documents** are `docs:`. They are this folder's documents and the design's revision for the order of the
  remaining units (`../architecture.md`, `../impact.md`, `../superseded/architecture-2026-12-25.md`).
- **No version moves.**
- **Closing the issue.** A pull request into a branch other than the default branch closes no issue through its
  keywords, so #21 is closed by hand.
- **Not part of the code's commit:** the board files (`docs/plans/board.*`, `docs/plans/index.html`, and each
  `dashboard.html`, `plan.js` and `plan.json` below `docs/plans/7-kotlin-multiplatform/`), which are generated and never
  edited by hand. Everything in `$S` stays outside the repository.

## Interfaces with sibling units

- **From `convention-plugins` (#25), as built.** The shared cleanup of the rehearsal repository, one task for all three
  modules; the rehearsal directory; `DOKKA_PUBLICATION_TASK`, which the umbrella and the root now read; the publishing
  convention's platform neutrality, which lets the umbrella apply it; and the test-set convention, which the JVM-library
  convention applies as the multiplatform one does. This change adds the upload with the release set to the publishing
  convention, the web output names and the shared language floor to the multiplatform one, `RELEASE_SET` to
  `GeneralToolsBuild`, and two conventions beside the three.
- **From `version-catalog` (#24).** The alias `kotlin-jvm` joins the catalog; `kotlin-floor` now also drives the desktop
  module.
- **From `jvm-logging` (#20).** The desktop module's `LogCapture`, `logback-test.xml` and run-time kotlin-logging. The
  two logger names do not change with the move.
- **From `kotlin-logging-version` (#26).** kotlin-logging 8.0.7 stays in the run-time variants alone, now of
  `GeneralTools-core-jvm` and of `GeneralTools-desktop` (design assumption A8, for both).
- **To `build-framework` (#41, with #23, #17 and #40),** what it can rely on and has to keep:
  - the module and project names;
  - `RELEASE_SET`, `uploadWithReleaseSet` and the root's release-set convention. They know the publishing plugin's tasks
    by name (`prepareMavenCentralPublishing`, `publishAllPublicationsToMavenCentralRepository` and the two upload tasks),
    and the names stand in `ReleaseSet.kt` alone. Every upload waits for `verifyComponentSet` through the first of them;
  - the listing, which it edits for its compiler's stdlib, the root POM and `markers-core`;
  - the umbrella's own `configure(JavaLibrary(...))`, since the framework's publishing plugin takes only modules with a
    Kotlin plugin;
  - the framework's umbrella checks read `src/main/kotlin` alone, while the core's sources stand in `src/commonMain` and
    `src/jvmMain`;
  - of `build-logic`'s test classes, those of a convention or helper it replaces go with it, and the others stay.
- **To `built-units-review` (#30).** `build-logic`'s 69 tests are in its audit, and so are the two copies of
  `LogCapture`. No test keeps slf4j's `LoggerFactory` out of the main classes.
- **To `release` (#31).** `verifyComponentSet`, which every upload task of this build runs first and the organization's
  workflows do not, so the release runs it before them; one upload from any module;
  `./gradlew :GeneralTools:dropMavenCentralDeployment --deployment-id=<id>`, naming one module, since every module has
  that task; and a Maven smoke project on `GeneralTools-core` alone. The organization's workflows, which rehearse and
  publish a release, are given the three modules, `:GeneralTools-core :GeneralTools-desktop :GeneralTools`, and the six
  coordinates, because with no module named they ask the root project for `publishToMavenLocal`, a task it does not have.

## Sequencing & follow-ups

**Order:** `before-state`, `moves`, `build-logic`, `modules`, `proof`; then the README, the CHANGELOG and the as-built
record. `before-state` cannot be taken later: it needs the baseline's build.

**Follow-ups, outside this change:**

- A guard that keeps slf4j's `LoggerFactory` out of the main classes without depending on the file layout:
  `built-units-review`.
- `master`'s release workflow, `.github/workflows/release.yml`, names no module, so after this change it fails on the root
  project. On a pull request it starts only for the root `build.gradle.kts` and for itself. It has to name the three
  modules, and to start for what they publish. This is done, since the branch has taken `master` in:
  [as built](final-implementation.md#21-the-release-workflow-names-the-three-modules). What a release has to give the
  workflows stays with `release` ([Sibling units](consequences.md#sibling-units)).
- `verifyComponentSet` in CI, with a throwaway signing key made for the run: `release`, which comes after
  `build-framework` has settled how the build signs.
- The Java floor's setting and guard, the root POM for plain Maven and `markers-core`'s annotation: `build-framework`.

## Considerations

None that needs an answer before the work.
