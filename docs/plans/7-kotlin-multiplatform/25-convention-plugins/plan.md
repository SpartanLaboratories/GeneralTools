# Plan: keep the shared build configuration in convention plugins

- **Covers:** [SpartanLaboratories/GeneralTools#25](https://github.com/SpartanLaboratories/GeneralTools/issues/25),
  *"Keep the shared build configuration in convention plugins"*, a sub-issue of the tracking issue
  [SpartanLaboratories/GeneralTools#7](https://github.com/SpartanLaboratories/GeneralTools/issues/7),
  *"Make GeneralTools Kotlin Multiplatform (Color and geometry usable from common code)"*.
- **Architecture:** [`../architecture.md`](../architecture.md), unit 4, `convention-plugins`
  ([section 11.2](../architecture.md#112-remaining-units-and-landing-order), row 4); the systems
  [S12](../architecture.md#s12-build-logic), [S15](../architecture.md#s15-api-reference-jars) and
  [S16](../architecture.md#s16-publication-proof-and-release-set) (the rehearsal repository); the tables "Version
  literals" and "The one build script" of [section 8.2](../architecture.md#82-adoption-verdicts); the research
  [`../research/build-logic-and-version-catalog.md`](../research/build-logic-and-version-catalog.md) and this unit's own
  [`research/`](research/README.md).
- **Branch:** `feat/issue-25-convention-plugins`, cut from the integration branch `feat/issue-7-kotlin-multiplatform`, which
  it lands into by its own pull request (not `master`). This plan is committed in the same commit as its first step.
- **What this plans:** three steps in one pull request, one commit each. Step 1 moves the build's shared configuration out
  of `build.gradle.kts` into an included `build-logic` build (three convention plugins and plain Kotlin beside them), makes
  the one module apply it, and moves the group and the version to `gradle.properties`; no published file changes. Step 2
  replaces the four empty javadoc jars with Dokka's output, generated with `failOnWarning`, and defines the rehearsal
  repository; only the four javadoc jars change. Step 3 gives each test set of `build-logic`'s own tests a task of its
  own, so that `check` runs exactly the sets `-PtestLevel` selects, and tests the catalog helper, the rehearsal helpers
  and the rehearsal wiring; nothing published changes.
- **Status:** planning only.
- **Version:** none moves. The branch carries the unreleased `3.0.0`, and the CHANGELOG entries go under `[Unreleased]`.
- **Baseline:** `feat/issue-7-kotlin-multiplatform` at `1f95fd8` (the branch adds only research documents above it). Line
  references are to the build files at that commit.

## Requirements

1. **The conventions.** An included build, `build-logic`, brought in by `pluginManagement { includeBuild("build-logic") }`
   in `settings.gradle.kts`, holds three precompiled script plugins and plain Kotlin beside them:
   - `generaltools.published-library`: the publishing plugin, `publishToMavenCentral()`, `signAllPublications()` and the
     shared POM metadata (URL, inception year, licence, developer, SCM); platform-neutral;
   - `generaltools.kotlin-multiplatform-library`: the Kotlin pins and their derivation, the targets, `explicitApi()`,
     `abiValidation()`, the `kotlin-stdlib` split, the test dependencies, the JUnit Platform, the Java floor's current
     uses, and the platform line `configure(KotlinMultiplatform(...))`;
   - `generaltools.test-sets`: `-PtestLevel`, and the wiring that makes `check` run `build-logic`'s own tests.
2. **The module keeps what is its own.** The root project, still the only project, applies the multiplatform-library
   convention and keeps in its script only kotlin-logging (`commonMain`), slf4j-api and commons-io (`jvmMain`), its
   coordinates, and its POM name and description. The group and the version are in `gradle.properties`.
3. **No published file changes in step 1.** The generated POM and Gradle module file of every publication are byte-identical
   to the baseline's (the module files list the size and digests of every jar and klib, so those are identical too), the
   resolved dependency graph of every configuration is unchanged, `api/` and `kotlin-js-store/` are unchanged, and
   `checkKotlinAbi` passes.
4. **`-PtestLevel` behaves exactly as before.** The same seven sets; the same failure text, thrown as a `GradleException` at
   configuration, the one place the `Result` is unwrapped; the same lifecycle line `Test levels selected: [...]`;
   `filter.isFailOnNoMatchingTests = false`; the include pattern `com.spartanlabs.testing.<set>.*` on every
   `AbstractTestTask`. `jvmTest`, `jsNodeTest` and `wasmJsNodeTest` still run 406, 354 and 354 tests, and
   `-PtestLevel=deterministic,e2e` runs 19, 18 and 18.
5. **The parsing has tests, and `check` runs them by set.** `parseTestLevels(raw: String?, known: List<String>):
   Result<List<String>>` is a plain Kotlin function in `build-logic`, its body moved unchanged from
   `build.gradle.kts:100-106`. A test class in the `deterministic` set holds its rules. `./gradlew build` and CI run
   `build-logic`'s tests with no workflow change, and `./gradlew :build-logic:test` runs them alone. In step 1 the module's
   `check` depends on `build-logic`'s `test` when `-PtestLevel` is unset or selects `deterministic`. From step 3
   `build-logic` has a test task for each of the seven sets, `<set>Test`, beside `test`, which runs every set; `check`
   depends on `test` when `-PtestLevel` is unset and on `<set>Test` for each set it selects, so a selection runs
   `build-logic`'s tests of the selected sets and no others, as it does the library's.
6. **One catalog, read three ways.** The catalog gains `junit`, `junit-bom`, `junit-jupiter` and `junit-platform-launcher`
   (step 1), `dokka` as a version and a plugin alias (step 2), and `mockk` as a version and a library (step 3). The
   conventions read it through its string API behind one helper that names a missing alias; `build-logic`'s build script
   turns the plugin aliases into its dependencies, so each plugin version exists once; the module script keeps the
   generated `libs` accessors.
7. **The API reference (step 2).** The javadoc jar of each of the four publications holds Dokka 2.3.0's output in V2 mode, with
   `failOnWarning` on every Dokka publication, in place of the empty jar. Dokka is not part of `check`, and CI does not run
   it. The as-built KDoc passes `failOnWarning`, or its comment-only corrections land first as their own commit.
8. **The rehearsal repository (step 2).** The publishing convention defines a signed file repository named `rehearsal` under
   the root project's `build/` directory. One shared task empties it at the start of every invocation that publishes to it.
   Nothing is uploaded.
9. **The helpers have tests (step 3).** The catalog helper's lookups, a hit and a miss of each kind with the exact failure
   text, and a project without the catalog `libs`, are component-set tests, with Gradle's catalog types mocked by MockK.
   The rehearsal helpers (one cleanup task on the root project for every project that asks, deleting the rehearsal
   directory and nothing else; a task of another type under its name rejected) and the publishing convention's rehearsal
   wiring (the cleanup ahead of every task that publishes to the rehearsal repository, and of none that publishes to Maven
   Central) are integration-set tests on Gradle's own project model, built by `ProjectBuilder`, with no keyring.
10. **Documents.** The README's Build & test section says where the shared configuration lives, how `build-logic`'s tests
    run and how `-PtestLevel` selects them, and names the Dokka task and the rehearsal task; Releasing step 1 says the
    version is set in `gradle.properties`; `CHANGELOG.md` has an entry under `[Unreleased]` for step 1 and one for step 2,
    and step 3 brings step 1's up to date.
11. **Nothing else.** CI (`.github/workflows/Build.yml`), the Gradle wrapper (9.0.0), the sources and tests of the library
    (save comment-only KDoc corrections, if Dokka reports any), `api/` and `kotlin-js-store/` are untouched.

## Current state

### The one build script

`build.gradle.kts` (154 lines at the baseline) holds, in one file, everything this unit separates:

| Lines | What | After this unit |
|---|---|---|
| `:12-18` | the two plugins, with a comment on `java-library` and `kotlin-dsl` | the module applies `generaltools.kotlin-multiplatform-library`; the Kotlin plugin is applied by that convention, the publishing plugin by `generaltools.published-library` |
| `:20-21` | `group`, `version = "3.0.0"` | `gradle.properties` |
| `:23-25` | `repositories { mavenCentral() }` | `generaltools.published-library` |
| `:27-31` | the floors: `languageFloor` derived from the catalog's `kotlin-floor`, `jvmFloor = 17` | the multiplatform convention; the `17` becomes `GeneralToolsBuild.JAVA_FLOOR` |
| `:33-64` | `kotlin {}`: toolchain, `explicitApi()`, the pins, the three targets, `abiValidation()` | the multiplatform convention |
| `:66-91` | the dependencies by source set | split: the stdlib split and the test dependencies go to the convention; kotlin-logging, slf4j-api and commons-io stay |
| `:95` | `useJUnitPlatform()` on every `Test` | the multiplatform convention |
| `:97-120` | the `-PtestLevel` block, with `parseTestLevels` | `generaltools.test-sets`; the function to plain Kotlin |
| `:122-154` | `mavenPublishing {}` | split: Central upload, signing and the shared POM to the publishing convention; `configure(KotlinMultiplatform(...))` to the multiplatform convention; coordinates, name and description stay |

`settings.gradle.kts` (5 lines) holds the toolchain resolver `1.0.0` at `:3` and `rootProject.name = "GeneralTools"` at `:5`.
`gradle.properties` holds only `kotlin.code.style=official`. The catalog `gradle/libs.versions.toml` (landed by #24) holds the
versions `commons-io`, `kotlin`, `kotlin-floor`, `kotlin-logging`, `logback`, `slf4j` and `vanniktech-maven-publish`; the
libraries `commons-io`, `kotlin-logging`, `kotlin-stdlib-floor`, `logback-classic` and `slf4j-api`; the plugin aliases
`kotlin-multiplatform` and `vanniktech-maven-publish`. Its header comment says the build scripts read it through the
generated `libs` accessors, which stops being the whole truth once the conventions read it through the string API.

The build as it stands, by `git log` on the three files: the multiplatform move (`0f6ddde`), the `-PtestLevel` block
(`8d9a580`), the publication (`5b7ffe7`), the version (`8332f96`), explicit API (`0b37e98`), kotlin-logging (`d178280`,
`91d893f`) and the catalog (`fe0d795`, `5e26326`).

### Facts about the build the plan relies on

- **Test counts at the baseline:** `jvmTest` 406, `jsNodeTest` 354, `wasmJsNodeTest` 354. `src/commonTest` holds 336
  component, 11 deterministic and 7 e2e tests; `src/jvmTest` adds 3 component, 46 integration, 1 deterministic and 2
  nonfunctional. So `-PtestLevel=deterministic,e2e` runs 19, 18 and 18. These are facts of the baseline: no baseline test
  run is planned (R-1025).
- **`build --dry-run` runs no javadoc-jar or sources-jar task.** The empty jars come from `jvmEmptyJavadocJar`,
  `jsEmptyJavadocJar`, `wasmJsEmptyJavadocJar` and `kotlinMultiplatformEmptyJavadocJar` (listed by `./gradlew tasks --all`),
  reached only through publication tasks. With Dokka applied the publishing plugin registers `...DokkaJavadocJar` tasks in
  their place, so step 2 adds no Dokka run to `build` or to CI.
- **The Central tasks exist today** as `publishAllPublicationsToMavenCentralRepository`, `publishToMavenCentral`,
  `publishAndReleaseToMavenCentral` and the per-publication `publish<X>PublicationToMavenCentralRepository`
  (`./gradlew tasks --all`). The lifecycle task `publish` publishes every publication to every repository, Maven Central
  included, and `publishToMavenLocal` writes into `~/.m2`. The proof never runs them.
- **The maintainer's `~/.gradle/gradle.properties`** defines the property names `signing.keyId`, `signing.password`,
  `signing.secretKeyRingFile`, `mavenCentralUsername`, `mavenCentralPassword` and `org.gradle.configuration-cache`, so a
  signed local rehearsal can run under the configuration cache. The file and its values are never printed or copied.
- **`.gitignore`** ignores `build/` at any depth, so `build-logic/build/` and `build/rehearsal-repo/` are covered, and
  re-includes `build/` directories under `src/main/` and `src/test/`, so the package segment `build` of the new sources
  stays tracked (`git check-ignore` reports neither new source path as ignored).
- **Local file names of the four publications** (`ls build/libs`): `GeneralTools-jvm-3.0.0.jar`,
  `GeneralTools-js-3.0.0.klib`, `GeneralTools-wasm-js-3.0.0.klib`, `GeneralTools-metadata-3.0.0.jar`, with `-sources.jar` and
  `-javadoc.jar` beside them.
- **A container-wide action on publish tasks runs before their repository is set.** Inside
  `tasks.withType<PublishToMavenRepository>().configureEach {}`, a task's `repository` is still `null`: the publishing plugin
  sets it in the task's own registration action, which runs after the container-wide ones (observed on Gradle 9.0.0 in a
  throwaway build outside the repository). A task's name is set from the start, so the rehearsal's publish tasks are
  selected by name.
- **`checkSigningConfiguration`** exists in the build today (`./gradlew tasks --all`), with the four
  `sign<Publication>Publication` tasks.

The facts below were observed on Gradle 9.0.0, on JDK 23, in a throwaway build outside the repository that includes a copy
of `build-logic` as step 2 leaves it, with step 3's changes applied:

- **`-PtestLevel` does not filter `build-logic`'s own `test`.** `./gradlew :build-logic:test -PtestLevel=component` runs
  every test of `build-logic`: the property reaches the included build, but nothing there applies the test-set convention.
  So a selection reaches `build-logic`'s tests only through the tasks `check` depends on.
- **A failing task of `build-logic` fails `check`, and a missing one fails the task graph.** When `check` depends on a task
  of `build-logic` that does not exist, the run stops with `Could not determine the dependencies of task ':check'.` and
  `Task with path ':<name>' not found in project ':build-logic'.`
- **`--dry-run` skips the tasks of the root build only.** `./gradlew check --dry-run` marks the module's tasks `SKIPPED`
  and runs the `build-logic` tasks that `check` depends on, so a failing `build-logic` test fails a dry run too.
- **A test task whose filter matches no test passes** when the filter sets `isFailOnNoMatchingTests = false`: a set's
  task with no tests of that set, such as `gatingTest`, passes.
- **`ProjectBuilder` is on `build-logic`'s test classpath** through the Gradle API that `kotlin-dsl` adds; no dependency
  is declared for it. It gives each test's root project a Gradle user home of its own under the project directory, so a
  test reads nothing of `~/.gradle/gradle.properties` and runs as it does in CI, with no keyring.
- **The publishing convention applies by its id under `ProjectBuilder`.** Applied to two child projects of one root, it
  registers one `deleteRehearsalRepository`, on the root, and makes the publish-to-rehearsal task of each child's
  publication depend on it. Where a task of another type holds the name, `sharedRehearsalCleanup` throws
  `InvalidUserDataException`, whose message names the task, and so does a second registration under the name.
- **MockK 1.14.13**, the newest release (Maven Central's `maven-metadata.xml`), compiles and runs against `build-logic`'s
  embedded Kotlin 2.2.0. On JDK 23 the JVM writes to the test's standard error that an agent was loaded dynamically
  (MockK's ByteBuddy agent) and that a future release will disallow it by default; the tests pass.

### Verified outside-world facts this unit rests on

Each is read at its source, in the research this unit cites or at the page linked.

| Fact | Source |
|---|---|
| A `build-logic` included build is Gradle's documented way to share build logic; plugin builds are included in `pluginManagement {}`; an external plugin a convention applies is a dependency of `build-logic`; the generated catalog accessors do not reach precompiled script plugins, so the conventions read the catalog through `VersionCatalogsExtension`; a catalog plugin alias becomes a `build-logic` dependency through the documented marker helper | [`build-logic-and-version-catalog.md`](../research/build-logic-and-version-catalog.md) §3.1-3.3, claims 1-4 |
| Kotlin Gradle plugin 2.4.21 and `kotlin-dsl` (embedded Kotlin 2.2.0) coexist in `build-logic` under Gradle 9.0.0, with the configuration cache | same, §3.8 |
| Dokka 2.3.0 in V2 mode: `V2Enabled` with `noWarn`; `failOnWarning` per Dokka publication; `JavadocJar.Dokka("dokkaGeneratePublicationHtml")` makes one jar task per multiplatform publication, every jar holding the pages of all targets; `configure(KotlinMultiplatform(...))` needs the Kotlin plugin applied at call time | same, §3.4, §3.5, §6.4, claims 9-12 |
| `group` and `version` from `gradle.properties` reach every POM | same, §3.5 |
| The publication comparison needs both sides built at one checkout path, because a klib records absolute source paths | same, §5 item 2, §6.6 |
| A file repository under `build/` gives the full Maven layout with signatures and checksums, needs no credentials and touches no `~/.m2`; signing is required for a version without `-SNAPSHOT`, with the keyring-file properties; the plugin's tests publish the same way | [`kmp-maven-central-publishing.md`](../research/kmp-maven-central-publishing.md) F2, F3, F8, pitfalls 5-7; [`published-shape-after-the-split.md`](../research/published-shape-after-the-split.md) §5 item 10, §6.6 |
| The test-set filter on every `AbstractTestTask` reaches `jvmTest`, `jsNodeTest` and `wasmJsNodeTest` | [`kmp-test-levels-and-names.md`](../research/kmp-test-levels-and-names.md) F3, F6 |
| Gradle 9.0.0 needs an explicit `junit-platform-launcher` runtime dependency for JUnit 5 outside test suites, and fails a test task that discovers no tests; JUnit 5.14.5 is the newest JUnit 5 release, needs Java 8, and its BOM aligns the launcher; `gradle.includedBuild("build-logic").task(":test")` reaches a build included through `pluginManagement`, from a precompiled script plugin, under the configuration cache; `./gradlew :build-logic:test` runs it alone | [`research/build-logic-tests.md`](research/build-logic-tests.md) §3.1-3.4, claims 1-15; [`research/README.md`](research/README.md) verification results |
| Gradle's `Provider` is "not intended for implementation by build script or plugin authors"; a provider comes from `ProviderFactory.provider(Callable)`, `Project.provider(Callable)` or a mapping of another provider | [Gradle 9.0.0 Javadoc, `Provider`](https://docs.gradle.org/9.0.0/javadoc/org/gradle/api/provider/Provider.html) |

## Assumptions

Each is relied on and has not been confirmed in this repository. A false one changes only what is said.

| # | Assumption | If false |
|---|---|---|
| 1 | The as-built KDoc, including the KDoc `jvm-logging` (#20) added, generates no Dokka warning (parent assumption A24). | The comment-only corrections land as their own commit between steps 1 and 2, with the check of [Step 2's proof](#step-2-the-api-reference). A warning that is not a KDoc matter stops step 2: report it. |
| 2 | The web test tasks behave under the test-set convention as under today's script block: `jsNodeTest` and `wasmJsNodeTest` run 354 tests each, and `-PtestLevel` selects on them (parent assumption A25; the research compiled the web targets and did not run their tests). | The convention is corrected until the counts hold; the filter block is the code that moves, so the fault is in how it moved. |
| 3 | Precompiled script plugins see the `internal` declarations of `build-logic`'s main sources: both compile in one Kotlin module. | The declarations that the scripts import (`Project.catalog`, `Project.rehearsalDirectory`, `Project.sharedRehearsalCleanup`, `parseTestLevels`) lose `internal`. Nothing else moves; `build-logic` is not API either way. |
| 4 | The accessors `mavenPublishing {}`, `publishing {}` and `dokka {}` are generated for the convention scripts, because the plugins that contribute them are applied in each script's `plugins {}` block or by a plugin applied there (the research observed `mavenPublishing {}` and `dokka {}`). | A script that lacks one reads it with `extensions.configure<...>("<name>")`. |
| 5 | Dokka finds the Kotlin Gradle plugin when both are loaded from `build-logic`'s classpath into one project, as the root project is here. The research ran Dokka with the Kotlin plugins on a root's classpath and the modules beneath it; the one-project case was not run. | The pages criterion of step 2's proof fails (a module Dokka cannot read renders two chrome pages and only a configuration-time warning, which `failOnWarning` does not catch). Stop and report; the module split adds `apply false` plugins at the root for the same reason. |
| 6 | The rehearsal's file names are `<component>-3.0.0.pom`, `.module`, `.jar` or `.klib`, `-sources.jar`, `-javadoc.jar` and a `.asc` beside each, and Dokka writes a page `<package>/-<class-name>/index.html` for each public class, at the jar's root or under one directory named after the module (check J2 reads either). | The proof's file checks name the form they expect; where the form differs, the implementer reads the real listing and checks the same facts against it. |
| 7 | CI's Linux and Temurin 17 build `build-logic` and run its tests as the maintainer's Windows machine does (Gradle 9.0.0 launched on JDK 23 here); the research ran only the latter. | CI fails on the push; the fault is read from its log. |

## Non-goals

- The Java floor's mechanics (`-Xjdk-release`, `verifyJavaFloor`, removing `jvmToolchain` and the toolchain resolver):
  `java-floor` (#23). This unit moves the constant and the three places that use it, as they are.
- The JVM-library convention, the three modules, the root aggregator, the umbrella, the Dokka aggregate, the page-count
  checks, the release set and the component-set assertion: `module-split` (#21).
- The Dokka job in CI, the project site, the Pages workflow and the branding: [#19](https://github.com/SpartanLaboratories/GeneralTools/issues/19),
  after 3.0.0. Dokka's `reportUndocumented` and source links are not set.
- Regrouping the imports of the existing Kotlin files: [#22](https://github.com/SpartanLaboratories/GeneralTools/issues/22).
  The new Kotlin files follow the organization's grouping from the start.
- Tests that run builds of the convention plugins (a TestKit harness): the publication comparison covers the published
  shape, and step 3's tests cover the helpers and the rehearsal wiring on Gradle's project model, without running a build.
- A guard on `check`'s dependency (WebTools' `gradle.parent == null`): the tests take seconds, a nested build ran them
  correctly, and the guard would skip them silently whenever another build includes this one.
- Moving the toolchain resolver's version into the catalog: a settings file cannot use a catalog's plugins.
- The Releasing section beyond its first step, and the CHANGELOG's `[3.0.0]` section: `release` (#31).

## Design

### The layout

```text
build-logic/
  settings.gradle.kts                      imports ../gradle/libs.versions.toml as `libs`; repositories
  build.gradle.kts                         kotlin-dsl; plugin markers from the catalog; JUnit (and MockK, step 3) for the
                                           tests; (step 3) a test task for each test set
  src/main/kotlin/
    generaltools.published-library.gradle.kts
    generaltools.kotlin-multiplatform-library.gradle.kts
    generaltools.test-sets.gradle.kts
    com/spartanlabs/generaltools/build/
      GeneralToolsBuild.kt                 the shared constants
      Catalog.kt                           the string-API helper that names a missing alias
      TestLevels.kt                        parseTestLevels; (step 3) buildLogicTestTasks
      Rehearsal.kt                         (step 2) the rehearsal directory and its one shared cleanup task
  src/test/kotlin/
    com/spartanlabs/testing/component/generaltools/build/
      CatalogTest.kt                       (step 3)
    com/spartanlabs/testing/integration/generaltools/build/
      SharedRehearsalCleanupTest.kt        (step 3)
      RehearsalWiringTest.kt               (step 3)
    com/spartanlabs/testing/deterministic/generaltools/build/
      ParseTestLevelsTest.kt
      BuildLogicTestTasksTest.kt           (step 3)
```

The three conventions are precompiled script plugins with no `package` declaration, so each plugin's id is its file name less
`.gradle.kts`. The plain Kotlin sits in `com.spartanlabs.generaltools.build`, and each test package mirrors it below
`com.spartanlabs` as `com.spartanlabs.testing.<set>.generaltools.build`, for the set its tests are in.

### What applies and reads what

```mermaid
flowchart LR
  CAT["gradle/libs.versions.toml"]

  subgraph bl["build-logic (included build)"]
    BLB["build.gradle.kts<br/>kotlin-dsl, plugin markers, JUnit, MockK,<br/>a test task for each set"]
    KMP["generaltools.kotlin-multiplatform-library"]
    PUB["generaltools.published-library"]
    TST["generaltools.test-sets"]
    CONST["GeneralToolsBuild<br/>constants"]
    CATH["Catalog<br/>string API, names a missing alias"]
    PARSE["parseTestLevels, buildLogicTestTasks"]
    REH["Rehearsal<br/>directory, shared cleanup task"]
    TEST["the tests of build-logic<br/>component, integration, deterministic"]
  end

  ROOT["root project<br/>build.gradle.kts"]

  ROOT -- applies --> KMP
  KMP -- "applies, in this order" --> PUB
  KMP -- applies --> TST
  KMP -- reads --> CONST
  KMP -- reads --> CATH
  PUB -- reads --> CONST
  PUB -- calls --> REH
  REH -- reads --> CONST
  TST -- calls --> PARSE
  TEST -- exercises --> PARSE
  TEST -- exercises --> CATH
  TEST -- exercises --> REH
  TEST -- "applies by id, exercises" --> PUB
  CATH -- reads --> CAT
  BLB -- "markers for the plugin aliases" --> CAT
  ROOT -- "libs accessors" --> CAT
  TST -. "check depends on the selected sets' test tasks" .-> TEST
```

An arrow reads "applies", "calls", "reads" or "exercises". The dotted arrow is a task dependency across builds. Step 1 draws
the diagram without `Rehearsal`, with `ParseTestLevelsTest` alone exercising `parseTestLevels` and `check` depending on
`build-logic`'s `test`; step 2 adds `Rehearsal`; step 3 adds the rest.

### Composition

| Convention | Applies, in order | Sets | Reads |
|---|---|---|---|
| `generaltools.published-library` | `com.vanniktech.maven.publish`; (step 2) `org.jetbrains.dokka`, applied first | `repositories { mavenCentral() }`; `publishToMavenCentral()`; `signAllPublications()`; the shared POM (URL, inception year, licence, developer, SCM); (step 2) `failOnWarning` on every Dokka publication; the `rehearsal` repository and the dependency of every publish-to-rehearsal task on the shared cleanup task. Applies no Kotlin or Java plugin and states no platform. | (step 2) `GeneralToolsBuild`, `Rehearsal` |
| `generaltools.kotlin-multiplatform-library` | `org.jetbrains.kotlin.multiplatform`, `generaltools.published-library`, `generaltools.test-sets` | the pins, `explicitApi()`, the targets, `abiValidation()`, the stdlib split, the test dependencies, `useJUnitPlatform()` on every `Test`, `configure(KotlinMultiplatform(javadocJar, sourcesJar))` | catalog: `kotlin-floor`, `kotlin-stdlib-floor`, `logback-classic`; `GeneralToolsBuild.JAVA_FLOOR` and (step 2) `DOKKA_PUBLICATION_TASK` |
| `generaltools.test-sets` | `lifecycle-base` | `-PtestLevel` parsing, the lifecycle line and the filter on every `AbstractTestTask`; the dependency of `check` on `build-logic`'s tests: in step 1 on `:build-logic:test` when `-PtestLevel` is unset or selects `deterministic`; from step 3 on `:build-logic:test` when it is unset and on `:build-logic:<set>Test` for each set it selects | `parseTestLevels`; (step 3) `buildLogicTestTasks` |
| the module (`build.gradle.kts`) | `generaltools.kotlin-multiplatform-library` | kotlin-logging, slf4j-api, commons-io; `coordinates(...)`; the POM name and description | `libs` accessors |

The Kotlin plugin is applied before the publishing plugin because `configure(KotlinMultiplatform(...))` checks the Kotlin
plugin at call time, which is also why the call sits in the multiplatform convention and not in the platform-neutral
publishing one.

`repositories { mavenCentral() }` stays in the project, not in the settings: the Kotlin plugin adds project repositories of
its own for its Node.js and Yarn downloads, and under Gradle's default repositories mode a project that declares any
repository ignores the settings' ones. It sits in the publishing convention because every published module applies that
convention, and from step 2 Dokka, applied there, resolves its own tooling from the same repositories.

### The two steps

- **Step 1, the conventions.** The catalog gains the JUnit entries and its header is brought up to date. `build-logic` is
  added with the constants (the Java floor), the catalog helper, the parser, its test class and the three conventions in
  their step-1 form. The module script shrinks to its own lines; the group and the version move to `gradle.properties`;
  `settings.gradle.kts` includes the build. The javadoc jars are still empty (`JavadocJar.Empty()`), so the comparison
  shows no published file differing.
- **Step 2, the API reference.** The catalog gains `dokka`. `gradle.properties` gets Dokka's mode. The publishing convention
  applies Dokka with `failOnWarning` and defines the rehearsal repository; the multiplatform convention names Dokka's
  publication task in `JavadocJar.Dokka(...)`. The order of work is fixed so that the comparison isolates the javadoc jars:
  apply Dokka with the jars still empty, run it, correct any KDoc it reports, take the before-state, then switch the jars and
  add the rehearsal repository.

Step 3 follows them: [the build's own tests](#the-builds-own-tests-step-3).

### The build's own tests (step 3)

Step 3 changes `build-logic`'s tests and how `check` selects them, and nothing published.

- **A task for each set.** `build-logic`'s build script registers a `Test` task for each of the seven sets, `<set>Test`,
  over the test source set's classes and runtime classpath, on the JUnit Platform, filtered to
  `com.spartanlabs.testing.<set>.*`; a set with no tests in `build-logic` passes (`isFailOnNoMatchingTests = false`), as
  it does on the module's test tasks. `test` is unchanged and runs every set. The seven names are written in the build
  script as well as in the test-set convention, because a build script cannot read its own build's main sources; a name
  missing from the build script fails every run that selects it, naming the task it did not find.
- **`check` runs the selected sets.** `buildLogicTestTasks(selected)`, a pure function beside `parseTestLevels`, maps the
  selection that `parseTestLevels` returns to task paths in `build-logic`: `:test` when nothing is selected, else
  `:<set>Test` for each selected set, in order. The test-set convention makes `check` depend on each, in place of step 1's
  one dependency on `:test`, so a selection runs `build-logic`'s tests of the selected sets and no others. Under step 1's
  dependency, `-PtestLevel=deterministic` would run every set of `build-logic`'s tests, and `-PtestLevel=component` none.
- **The helpers' tests**, each in the set its kind of test belongs to:
  - `CatalogTest`, component set: `Catalog` and `Project.catalog` against MockK mocks of `VersionCatalog`,
    `VersionConstraint`, `VersionCatalogsExtension` and `Project`. Every call out of the helper is mocked, and nothing of
    Gradle runs.
  - `SharedRehearsalCleanupTest` and `RehearsalWiringTest`, integration set: `sharedRehearsalCleanup`,
    `rehearsalDirectory` and the publishing convention, applied by its id, on Gradle's own project model: a root project
    and two child projects, built by `ProjectBuilder` in a temporary directory. They read the registered tasks, their
    dependencies and the delete targets; no task runs, nothing is published, and no keyring is read.
  - `BuildLogicTestTasksTest`, deterministic set: the mapping from a selection to tasks.
- **MockK**, the mocking library of the organization's JVM tests, is a test dependency of `build-logic` alone, at the
  catalog's `mockk` version; it reaches no module and no published file. A hand-written fake of `VersionCatalog` is not
  used: its `findLibrary` returns a `Provider`, an interface that Gradle documents as not intended for implementation by
  plugin authors, whose instances come from a project's `ProviderFactory`, which a component test does not have.

### Failure paths, mutability and visibility

R-29: an expected failure returns a `Result`, a programmer error throws; the one place a `Result` is unwrapped is the
test-set convention.

| Signature | Failure | Unwrapped or caught |
|---|---|---|
| `parseTestLevels(raw: String?, known: List<String>): Result<List<String>>` (`internal`, pure, returns an immutable list) | An unknown set is an expected failure of the maintainer's input: `Result.failure(IllegalArgumentException("Unknown -PtestLevel $unknown; expected a comma-separated subset of $known"))`, the text unchanged. Nothing throws. | `generaltools.test-sets`: `.getOrElse { throw GradleException(it.message ?: "Invalid -PtestLevel", it) }`, the one place, at configuration |
| `Catalog.version(alias: String): String`, `Catalog.library(alias: String): Provider<MinimalExternalModuleDependency>` (`internal`, read-only) | A missing alias is a build-configuration error, not an expected failure: it throws a `GradleException` naming the alias and `gradle/libs.versions.toml`. | Not caught: it fails the configuration of the project that applies the convention |
| `Project.catalog: Catalog` (`internal`) | No catalog named `libs` is a build-configuration error: a `GradleException` that names it. | Not caught |
| `Project.sharedRehearsalCleanup(): TaskProvider<Delete>` (`internal`; step 2) | Cannot fail for an expected reason: it registers once or returns the registered provider. A different task type already holding the name throws Gradle's own `InvalidUserDataException`, which names the task: a programmer error. | Not caught |
| `Project.rehearsalDirectory: Provider<Directory>` (`internal`; step 2) | None; lazy. | n/a |
| `object GeneralToolsBuild` (public constants: module scripts compile as another Kotlin module and read them) | None; `const val`s. | n/a |
| `tasks.named("check") { dependsOn(gradle.includedBuild("build-logic").task(":test")) }` (step 1) | An included build not named `build-logic` throws `UnknownDomainObjectException` at configuration: a programmer error, caught by the first run after a rename. | Not caught |
| `buildLogicTestTasks(selected: List<String>): List<String>` (`internal`, pure, returns an immutable list; step 3) | None: it is given the selection `parseTestLevels` has already checked. | n/a |
| `tasks.named("check") { buildLogicTestTasks(selectedTestLevels).forEach { path -> dependsOn(buildLogic.task(path)) } }`, with `val buildLogic = gradle.includedBuild("build-logic")` (step 3, in place of step 1's) | An included build not named `build-logic` throws `UnknownDomainObjectException` when the convention is applied. A selected set with no task in `build-logic`, a name added to the convention's list and not to `build-logic`'s build script, fails the task graph with `Task with path ':<set>Test' not found in project ':build-logic'.` Both are programmer errors, caught by the first run that meets them. | Not caught |

`build-logic` is internal tooling, as [section 9.1](../architecture.md#91-openness-by-surface) says of the convention plugins:
none of it is library API, and no consumer of the published artifacts can reach it. The only declaration that is `public`,
`GeneralToolsBuild`, is public because the module scripts of the module split (a separate Kotlin module) read its constants.
All state is configuration-time and immutable (`val`, `const val`, read-only `List`); there is no concurrency beyond Gradle's
own, and every convention uses `configureEach`, `named` and `register`, never `afterEvaluate` or an eager task API.

### Logging

R-30 for a build: lifecycle events a maintainer needs to read a run, and no log line for a failure that is thrown.

| Event | Level | Where |
|---|---|---|
| `Test levels selected: [<set>, ...]`, when `-PtestLevel` selects at least one set (unchanged text; printed once for each project that applies the test-set convention, which is once now and once per library module after the split) | lifecycle | `generaltools.test-sets` |
| `Rehearsal repository emptied: <directory>`, when the cleanup task runs (step 2) | lifecycle | `Rehearsal.kt` |
| An unknown set, a missing catalog alias, a Dokka warning | not logged here: each is an exception or Dokka's own failure | n/a |

### Stages

| id | name | brief | kind | steps |
|---|---|---|---|---|
| `conventions` | The conventions | The shared build configuration lives in convention plugins in an included build, and the library applies them | work | before-state: Take the before-state; catalog: Add the JUnit entries and the catalog's header; build-logic: Add the included build, its constants, helper, parser and tests; plugins: Write the three conventions; module: Move the module onto them; documents: Update the README and the CHANGELOG |
| `conventions-check` | Conventions proof | The published files, the resolved dependencies and the API dumps are unchanged, and the tests and the test-set selection behave as before | check | literals: Scan for version literals; parser-tests: Run the parser tests and probe them; dependency-graph: Compare the resolved graph; published-files: Compare the generated publication files; api-dumps: Check the API dumps; full-build: Run the build and count the tests; selection: Select test sets; unknown-set: Check the failure text; task-graph: Read the task graph; wiring-probe: Probe the check wiring; configuration-cache: Store and reuse the cache; change-set: Read the change set |
| `api-reference` | The API reference | Each component's javadoc jar holds Dokka's output and a rehearsal repository can hold the signed set | work | dokka-wiring: Add Dokka and its mode; dokka-run: Run Dokka under failOnWarning; kdoc-corrections: Correct the KDoc Dokka reports, if any; before-state: Take the before-state; javadoc-jars: Switch the javadoc jars to Dokka; rehearsal: Define the rehearsal repository; documents: Update the README and the CHANGELOG |
| `api-reference-check` | API reference proof | Only the javadoc jars change, they hold Dokka's pages, and the rehearsal repository holds the signed components | check | warning-probe: Probe failOnWarning; published-files: Compare the generated publication files; dependency-graph: Compare the resolved graph; api-dumps: Check the API dumps; rehearsal-dry-run: Read the rehearsal task graph; rehearsal: Publish to the rehearsal repository and read it; javadoc-jars: Read the javadoc jars; cleanup: Check that the repository is emptied; full-build: Run the build; change-set: Read the change set |
| `build-tests` | The build's own tests | Each test set of the build's own tests has a task of its own that check runs when the set is selected, and the catalog helper, the rehearsal helpers and the rehearsal wiring have tests | work | before-state: Read the tasks check runs today; mockk: Add MockK to the catalog and the tests; set-tasks: Register a test task for each set; binding: Make check run the selected sets' tasks; catalog-tests: Test the catalog helper; rehearsal-tests: Test the rehearsal helpers and wiring; documents: Update the README and the CHANGELOG |
| `build-tests-check` | Build tests proof | Each set's task runs its own tests, each new test fails when the code it covers breaks, check runs exactly the selected sets, and the build still passes | check | set-runs: Run each set's tests and count them; probes: Break each tested helper and read the failure; selection: Read the tasks check runs for each selection; binding-probe: Fail one set's test under two selections; configuration-cache: Store and reuse the cache; full-build: Run the build and count the tests; change-set: Read the change set |

Each check of [the proof](#the-proof) carries its step's id, and the checks run in the order of the table.

## File-by-file changes

Every new Kotlin file groups its imports as `policy/documentation/commenting.md` sets out, in the form the repository's newer
test files use (`//region 1. Organization Internal`, then `// 1.1 Spartan Laboratories`, and so on). The Gradle API counts as
third party (3.3), and the Kotlin Gradle plugin's and the publishing plugin's imports as the file's intended function (2);
the grouping of the existing files is not touched. Section markers in the scripts keep the names the old script gave them.
In a test class, JUnit, MockK and Gradle's test fixture `ProjectBuilder` count as testing (4.3): an import that fits two
groups goes in the first of 1, 4, then 2 or 3.

### Step 1

#### `gradle/libs.versions.toml`

The header says who reads the file; the JUnit entries are added in sorted position.

```diff
-# The version of every dependency and plugin the build uses, written once and read by the build scripts through
-# the generated `libs` accessors. The toolchain resolver's version stays in settings.gradle.kts: a settings file
-# cannot use a catalog's plugins.
+# The version of every dependency and plugin the build uses, written once. Module scripts read it through the
+# generated `libs` accessors. The convention plugins in build-logic read it through the catalog's string API, because a
+# precompiled script plugin cannot use the accessors, and build-logic's build script turns the plugin aliases into its
+# dependencies. The toolchain resolver's version stays in settings.gradle.kts: a settings file cannot use a catalog's
+# plugins.
 
 [versions]
 commons-io = "2.4"
+# The JUnit 5 line that build-logic's own tests run on.
+junit = "5.14.5"
 kotlin = "2.4.21"
```

```diff
 [libraries]
 commons-io = { module = "org.apache.directory.studio:org.apache.commons.io", version.ref = "commons-io" }
+junit-bom = { module = "org.junit:junit-bom", version.ref = "junit" }
+# junit-jupiter and junit-platform-launcher take their version from junit-bom, which build-logic declares as a platform.
+junit-jupiter = { module = "org.junit.jupiter:junit-jupiter" }
+junit-platform-launcher = { module = "org.junit.platform:junit-platform-launcher" }
 kotlin-logging = { module = "io.github.oshai:kotlin-logging", version.ref = "kotlin-logging" }
```

The `[plugins]` table is unchanged in step 1. Its two aliases are now read by `build-logic/build.gradle.kts` and no longer by
the root script.

#### `settings.gradle.kts`

`pluginManagement` must come first. The included build keeps its directory name, `build-logic`, which the test-set
convention's task reference names: no `name =` on `includeBuild`.

```diff
+pluginManagement {
+    // The shared build configuration. The build keeps its directory name, build-logic: the test-set convention names it.
+    includeBuild("build-logic")
+}
 plugins {
     // The one version kept outside the version catalog: a settings file cannot use a catalog's plugins.
     id("org.gradle.toolchains.foojay-resolver-convention") version "1.0.0"
 }
 rootProject.name = "GeneralTools"
```

#### `gradle.properties`

```diff
 kotlin.code.style=official
+
+# The coordinates and the version of every published component.
+group=io.github.spartanlaboratories
+version=3.0.0
```

#### `build-logic/settings.gradle.kts` (new)

An included build does not see the parent's catalog, so it imports the same file as `libs`. The repositories carry the
plugin markers and their transitive dependencies.

```kotlin
// The conventions read the same catalog as the modules: an included build does not see its parent's catalog, so the
// file is imported here as `libs`.
dependencyResolutionManagement {
    repositories {
        mavenCentral()
        gradlePluginPortal()
    }
    versionCatalogs {
        create("libs") {
            from(files("../gradle/libs.versions.toml"))
        }
    }
}

rootProject.name = "build-logic"
```

#### `build-logic/build.gradle.kts` (new)

`kotlin-dsl` is applied here and only here, so it never reaches a module's test classpath. Each plugin a convention applies is
a dependency of this build, put there from the catalog's plugin alias, so no version is written in this file. The launcher
line is needed on Gradle 9.0.0, which no longer supplies it.

```kotlin
//region 3. Utility / Catch-all
// 3.3 Third party
import org.gradle.api.provider.Provider
import org.gradle.plugin.use.PluginDependency
//endregion

plugins {
    `kotlin-dsl`
}

/** The marker artifact of a catalog plugin alias: the dependency that puts the plugin on the conventions' classpath. */
fun Provider<PluginDependency>.marker(): Provider<String> =
    map { "${it.pluginId}:${it.pluginId}.gradle.plugin:${it.version.requiredVersion}" }

dependencies {
    // The plugins the conventions apply, at the version the catalog holds.
    implementation(libs.plugins.kotlin.multiplatform.marker())
    implementation(libs.plugins.vanniktech.maven.publish.marker())

    // The tests of the build's own logic: JUnit 5, aligned by its BOM.
    testImplementation(platform(libs.junit.bom))
    testImplementation(libs.junit.jupiter)
    testRuntimeOnly(libs.junit.platform.launcher)   // Gradle 9 no longer supplies the launcher
}

tasks.test { useJUnitPlatform() }
```

#### `build-logic/src/main/kotlin/com/spartanlabs/generaltools/build/GeneralToolsBuild.kt` (new)

```kotlin
package com.spartanlabs.generaltools.build

/**
 * The values the build's conventions share, written once. Internal tooling: it is not part of the library's API, and it
 * is public only because module scripts, which compile as another Kotlin module, read these constants.
 */
object GeneralToolsBuild {
    /**
     * The oldest Java release every JVM artifact runs on: the class-file target of the `jvm` target and its published
     * `org.gradle.jvm.version`.
     */
    const val JAVA_FLOOR: Int = 17
}
```

#### `build-logic/src/main/kotlin/com/spartanlabs/generaltools/build/Catalog.kt` (new)

```kotlin
package com.spartanlabs.generaltools.build

//region 3. Utility / Catch-all
// 3.3 Third party
import org.gradle.api.GradleException
import org.gradle.api.Project
import org.gradle.api.artifacts.MinimalExternalModuleDependency
import org.gradle.api.artifacts.VersionCatalog
import org.gradle.api.artifacts.VersionCatalogsExtension
import org.gradle.api.provider.Provider
//endregion

private const val CATALOG_NAME = "libs"
private const val CATALOG_FILE = "gradle/libs.versions.toml"

/**
 * The version catalog `libs`, read through Gradle's string API, because a precompiled script plugin cannot use the
 * generated accessors. Each lookup that misses names the alias it missed.
 *
 * Internal tooling: it is not part of the library's API.
 */
internal class Catalog(private val delegate: VersionCatalog) {

    /**
     * @param alias the name of an entry of the catalog's `[versions]` table.
     * @return the required version of [alias].
     * @throws GradleException when the catalog has no such version. A missing alias is a build-configuration error, not
     * an expected failure, so it is thrown at configuration, naming the alias and the catalog file.
     */
    fun version(alias: String): String =
        delegate.findVersion(alias).orElseThrow { missing("version", alias) }.requiredVersion

    /**
     * @param alias the name of an entry of the catalog's `[libraries]` table.
     * @return the library [alias] with its version, ready to pass to a dependency declaration.
     * @throws GradleException when the catalog has no such library, as for [version].
     */
    fun library(alias: String): Provider<MinimalExternalModuleDependency> =
        delegate.findLibrary(alias).orElseThrow { missing("library", alias) }

    private fun missing(kind: String, alias: String): GradleException =
        GradleException("The version catalog `$CATALOG_NAME` has no $kind `$alias`; add it to $CATALOG_FILE.")
}

/**
 * The project's version catalog `libs`, the one the module scripts read through the generated accessors.
 *
 * @throws GradleException when the project has no catalog named `libs`: a build-configuration error.
 */
internal val Project.catalog: Catalog
    get() {
        val catalogs = extensions.getByType(VersionCatalogsExtension::class.java)
        return Catalog(catalogs.find(CATALOG_NAME).orElseThrow { noCatalog() })
    }

private fun noCatalog(): GradleException =
    GradleException("The build has no version catalog `$CATALOG_NAME`; the conventions read $CATALOG_FILE through it.")
```

#### `build-logic/src/main/kotlin/com/spartanlabs/generaltools/build/TestLevels.kt` (new)

The body is the one at `build.gradle.kts:101-106`, unchanged.

```kotlin
package com.spartanlabs.generaltools.build

/**
 * Parses `-PtestLevel`: a comma-separated subset of [known]. Entries are trimmed, blank entries are ignored, and
 * duplicates are dropped with the first occurrence's order kept. An unknown level is the failure.
 *
 * Pure: the same arguments always give the same result.
 *
 * @param raw the property's value, or `null` when it is not set.
 * @param known the names the property may hold, in the order the failure message lists them.
 * @return the requested names, empty when none is requested; or a failure holding an [IllegalArgumentException] that
 * names every requested name that is not in [known]. An unknown name is an expected failure of the caller's input, so it
 * is returned as a [Result], never thrown.
 */
internal fun parseTestLevels(raw: String?, known: List<String>): Result<List<String>> {
    val requested = raw.orEmpty().split(',').map(String::trim).filter(String::isNotEmpty).distinct()
    val unknown = requested.filterNot(known::contains)
    return if (unknown.isEmpty()) Result.success(requested)
    else Result.failure(IllegalArgumentException("Unknown -PtestLevel $unknown; expected a comma-separated subset of $known"))
}
```

#### `build-logic/src/main/kotlin/generaltools.published-library.gradle.kts` (new, step-1 form)

```kotlin
// The publishing convention: the publishing plugin, signing, and the POM metadata every published component shares. It is
// platform-neutral: it applies no Kotlin or Java plugin, and each library convention states its own platform and
// javadoc jar with configure(...), because that call needs the platform's plugin applied first.

plugins {
    id("com.vanniktech.maven.publish")
}

// Declared in the project, not the settings: the Kotlin plugin adds project repositories of its own (Node.js and Yarn),
// and a project that declares any repository ignores the settings' ones.
repositories {
    mavenCentral()
}

mavenPublishing {
    publishToMavenCentral()                     // upload only; releasing is the maintainer's explicit step
    signAllPublications()

    pom {
        inceptionYear.set("2026")
        url.set("https://github.com/SpartanLaboratories/GeneralTools")
        licenses {
            license {
                name.set("The Apache License, Version 2.0")
                url.set("http://www.apache.org/licenses/LICENSE-2.0.txt")
                distribution.set("http://www.apache.org/licenses/LICENSE-2.0.txt")
            }
        }
        developers {
            developer {
                id.set("SpaSinghOut")
                name.set("Spartak Singh")
                url.set("https://github.com/SpaSinghOut")
            }
        }
        scm {
            url.set("https://github.com/SpartanLaboratories/GeneralTools/")
            connection.set("scm:git:git://github.com/SpartanLaboratories/GeneralTools.git")
            developerConnection.set("scm:git:ssh://git@github.com/SpartanLaboratories/GeneralTools.git")
        }
    }
}
```

#### `build-logic/src/main/kotlin/generaltools.test-sets.gradle.kts` (new)

The block moved from `build.gradle.kts:97-120`, with the parser imported and the wiring of `check` added. `lifecycle-base`
is applied so that `check` exists on whatever applies the convention.

```kotlin
//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.generaltools.build.parseTestLevels
//endregion

//region 3. Utility / Catch-all
// 3.3 Third party
import org.gradle.api.tasks.testing.AbstractTestTask
//endregion

// The test-set convention: -PtestLevel selects test sets on every test task, and `check` runs the tests of build-logic.

plugins {
    id("lifecycle-base")   // makes sure `check` exists, whatever applies this convention
}

//region -PtestLevel
val testLevels = listOf("gating", "component", "integration", "deterministic", "e2e", "nonfunctional", "uat")

val selectedTestLevels: List<String> =
    parseTestLevels(providers.gradleProperty("testLevel").orNull, testLevels)
        .getOrElse { throw GradleException(it.message ?: "Invalid -PtestLevel", it) }   // the one place the Result is unwrapped

if (selectedTestLevels.isNotEmpty()) logger.lifecycle("Test levels selected: $selectedTestLevels")

tasks.withType<AbstractTestTask>().configureEach {
    if (selectedTestLevels.isNotEmpty()) {
        filter.isFailOnNoMatchingTests = false   // a level with no tests on a target is a green no-op
        selectedTestLevels.forEach { level -> filter.includeTestsMatching("com.spartanlabs.testing.$level.*") }
    }
}
//endregion

//region The tests of build-logic
// build-logic's own tests are deterministic-set tests, so a run that selects other sets leaves them out, like every other
// test of the set. The included build is named by its directory, build-logic (settings.gradle.kts keeps it unrenamed).
val buildLogicTestSet = "deterministic"

if (selectedTestLevels.isEmpty() || buildLogicTestSet in selectedTestLevels) {
    tasks.named("check") { dependsOn(gradle.includedBuild("build-logic").task(":test")) }
}
//endregion
```

#### `build-logic/src/main/kotlin/generaltools.kotlin-multiplatform-library.gradle.kts` (new, step-1 form)

The old script's content, in the old order, with the module's own dependencies and coordinates left out. Comments keep their
meaning beside the code they describe; the `kotlin-dsl` sentence of the old plugins comment is gone because `kotlin-dsl` is
applied in `build-logic` only.

```kotlin
//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.generaltools.build.GeneralToolsBuild
import com.spartanlabs.generaltools.build.catalog
//endregion

//region 2. Intended Function
import com.vanniktech.maven.publish.JavadocJar
import com.vanniktech.maven.publish.KotlinMultiplatform
import com.vanniktech.maven.publish.SourcesJar
import org.jetbrains.kotlin.gradle.ExperimentalWasmDsl
import org.jetbrains.kotlin.gradle.dsl.JvmTarget
import org.jetbrains.kotlin.gradle.dsl.KotlinVersion
import org.jetbrains.kotlin.gradle.dsl.abi.ExperimentalAbiValidation
//endregion

//region 3. Utility / Catch-all
// 3.3 Third party
import org.gradle.api.attributes.java.TargetJvmVersion
import org.gradle.api.tasks.testing.Test
//endregion

// The convention of a Kotlin Multiplatform library that publishes to Maven Central: the targets, the pins, the API proof,
// the shared dependencies and the platform's publication. A module adds only its own dependencies, coordinates and POM text.

plugins {
    // The Kotlin plugin comes first: the publishing plugin's configure(...) below needs it applied. java-library cannot be
    // applied beside it (an error on Gradle 8.7 and later).
    id("org.jetbrains.kotlin.multiplatform")
    id("generaltools.published-library")
    id("generaltools.test-sets")
}

//region Compatibility floors
// One catalog version, kotlin-floor, is both the language/API pin (its major.minor) and common code's kotlin-stdlib requirement.
val languageFloor = KotlinVersion.fromVersion(project.catalog.version("kotlin-floor").substringBeforeLast('.'))
val jvmFloor = GeneralToolsBuild.JAVA_FLOOR
//endregion

kotlin {
    jvmToolchain(jvmFloor)
    // Strict explicit API: a declaration is public only on purpose, because the library exports to three targets. Test
    // source sets are not subject to it.
    explicitApi()

    //region Pins
    // Metadata and API checks follow the floor on every target. The js/wasmJs ABI version follows the compiler instead
    // (the catalog's kotlin version), so web consumers need that version's major.minor or newer; coreLibrariesVersion is
    // NOT lowered because the web compilers reject an older stdlib klib.
    compilerOptions {
        languageVersion.set(languageFloor)
        apiVersion.set(languageFloor)
    }
    //endregion

    //region Targets
    jvm {
        compilerOptions { jvmTarget.set(JvmTarget.fromTarget(jvmFloor.toString())) }
        // A multiplatform JVM publication declares no org.gradle.jvm.version; declare it so a JVM 11 consumer
        // fails at resolution rather than with UnsupportedClassVersionError.
        attributes { attribute(TargetJvmVersion.TARGET_JVM_VERSION_ATTRIBUTE, jvmFloor) }
    }
    js { nodejs() }
    @OptIn(ExperimentalWasmDsl::class)
    wasmJs { nodejs() }
    //endregion

    //region API proof
    @OptIn(ExperimentalAbiValidation::class)
    abiValidation()
    //endregion

    //region Dependencies by source set
    sourceSets {
        val webStdlib = "org.jetbrains.kotlin:kotlin-stdlib:$coreLibrariesVersion"

        val commonMain by getting { dependencies { api(project.catalog.library("kotlin-stdlib-floor")) } }
        val jsMain by getting { dependencies { api(webStdlib) } }
        val wasmJsMain by getting { dependencies { api(webStdlib) } }
        val commonTest by getting { dependencies { implementation(kotlin("test")) } }
        val jvmTest by getting {
            // Logback is only needed to actually see log output while running the JVM tests.
            dependencies { implementation(project.catalog.library("logback-classic")) }
        }
    }
    //endregion
}

tasks.withType<Test>().configureEach { useJUnitPlatform() }   // JVM tests run on the JUnit 5 platform

mavenPublishing {
    configure(KotlinMultiplatform(javadocJar = JavadocJar.Empty(), sourcesJar = SourcesJar.Sources()))
}
```

Every dependency stays in the configuration it is declared in today (`commonMainApi`, `jsMainApi`, `wasmJsMainApi`,
`commonTestImplementation`, `jvmTestImplementation` here; `commonMainImplementation`, `jvmMainApi`, `jvmMainImplementation`
in the module). The publication comparison catches any reordering.

#### `build.gradle.kts` (after step 1, and unchanged by step 2)

Everything of the 154 lines that is not shown here has moved, as the table of [Current state](#the-one-build-script) says.
The old comment on the `plugins` block is gone: its `java-library` half sits in the convention and its `kotlin-dsl` half no
longer applies. The `coordinates` comment keeps the reason the artifact id is the project name.

```kotlin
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
```

The generated accessors `kotlin {}`, `mavenPublishing {}` and `libs` are available because the plugin applied in `plugins {}`
brings the Kotlin and publishing plugins with it.

#### `build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/generaltools/build/ParseTestLevelsTest.kt` (new)

JUnit 5 with Jupiter's own `Assertions`: `build-logic` is JVM-only, and no `kotlin-test` is added there. Eight tests, one per
rule.

```kotlin
package com.spartanlabs.testing.deterministic.generaltools.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.generaltools.build.parseTestLevels
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertInstanceOf
import org.junit.jupiter.api.Test
//endregion

/**
 * Deterministic-set coverage of [parseTestLevels], the parsing of `-PtestLevel`: the same text always selects the same
 * sets in the same order, and an unknown set is the failure.
 */
class ParseTestLevelsTest {
    private val known = listOf("gating", "component", "deterministic")

    @Test
    fun `null input selects no set`() {
        assertEquals(emptyList<String>(), parseTestLevels(null, known).getOrNull())
    }

    @Test
    fun `empty and blank input select no set`() {
        listOf("", " ", " , ,", ",").forEach { raw ->
            assertEquals(emptyList<String>(), parseTestLevels(raw, known).getOrNull(), "for '$raw'")
        }
    }

    @Test
    fun `blank entries between known sets are ignored`() {
        assertEquals(listOf("gating", "component"), parseTestLevels("gating,,component, ,", known).getOrNull())
    }

    @Test
    fun `duplicates are dropped and the first occurrence's order is kept`() {
        assertEquals(
            listOf("component", "gating"),
            parseTestLevels("component,gating,component,gating", known).getOrNull(),
        )
    }

    @Test
    fun `known sets mixed with blanks, duplicates and padding are trimmed, deduplicated and kept in order`() {
        assertEquals(
            listOf("deterministic", "gating", "component"),
            parseTestLevels(" deterministic , ,gating,deterministic,, component ,gating", known).getOrNull(),
        )
    }

    @Test
    fun `an unknown set is the failure, with a message naming it and the known sets`() {
        val failure = assertInstanceOf(
            IllegalArgumentException::class.java,
            parseTestLevels("gating,nope", known).exceptionOrNull(),
        )
        assertEquals(
            "Unknown -PtestLevel [nope]; expected a comma-separated subset of [gating, component, deterministic]",
            failure.message,
        )
    }

    @Test
    fun `two unknown sets are both named in the message, in the order given`() {
        val failure = assertInstanceOf(
            IllegalArgumentException::class.java,
            parseTestLevels("nope,gating,other", known).exceptionOrNull(),
        )
        assertEquals(
            "Unknown -PtestLevel [nope, other]; expected a comma-separated subset of [gating, component, deterministic]",
            failure.message,
        )
    }

    @Test
    fun `an unknown set that repeats is named once`() {
        val failure = assertInstanceOf(
            IllegalArgumentException::class.java,
            parseTestLevels("nope,nope", known).exceptionOrNull(),
        )
        assertEquals(
            "Unknown -PtestLevel [nope]; expected a comma-separated subset of [gating, component, deterministic]",
            failure.message,
        )
    }
}
```

#### `README.md` and `CHANGELOG.md`

The text is in [Documentation impact](#documentation-impact).

### Step 2

#### `gradle/libs.versions.toml`

```diff
 [versions]
 commons-io = "2.4"
+dokka = "2.3.0"
 # The JUnit 5 line that build-logic's own tests run on.
 junit = "5.14.5"
```

```diff
 [plugins]
+dokka = { id = "org.jetbrains.dokka", version.ref = "dokka" }
 kotlin-multiplatform = { id = "org.jetbrains.kotlin.multiplatform", version.ref = "kotlin" }
```

#### `gradle.properties`

Dokka's V2 mode, stated without the helpers that keep V1 task stubs around; `noWarn` records that the mode is set on purpose.

```diff
 version=3.0.0
+
+# Dokka's plugin mode: the V2 API, without the helpers that keep the V1 tasks around.
+org.jetbrains.dokka.experimental.gradle.pluginMode=V2Enabled
+org.jetbrains.dokka.experimental.gradle.pluginMode.noWarn=true
```

#### `build-logic/build.gradle.kts`

```diff
     implementation(libs.plugins.kotlin.multiplatform.marker())
     implementation(libs.plugins.vanniktech.maven.publish.marker())
+    implementation(libs.plugins.dokka.marker())
```

#### `build-logic/src/main/kotlin/com/spartanlabs/generaltools/build/GeneralToolsBuild.kt`

```diff
 object GeneralToolsBuild {
     /**
      * The oldest Java release every JVM artifact runs on: the class-file target of the `jvm` target and its published
      * `org.gradle.jvm.version`.
      */
     const val JAVA_FLOOR: Int = 17
+
+    /** The Gradle task whose output every javadoc jar holds: Dokka's HTML publication of a module. */
+    const val DOKKA_PUBLICATION_TASK: String = "dokkaGeneratePublicationHtml"
+
+    /** The name of the file repository that a rehearsal publishes to. */
+    const val REHEARSAL_REPOSITORY_NAME: String = "rehearsal"
+
+    /** The rehearsal repository's directory, relative to the root project's build directory. */
+    const val REHEARSAL_DIRECTORY: String = "rehearsal-repo"
+
+    /** The one task of a build that empties the rehearsal repository. */
+    const val REHEARSAL_CLEANUP_TASK: String = "deleteRehearsalRepository"
 }
```

#### `build-logic/src/main/kotlin/com/spartanlabs/generaltools/build/Rehearsal.kt` (new)

The cleanup is one shared task, registered on the root project the first time any project asks for it, and returned unchanged to
every later caller. A task for each project would empty the shared directory while another project's publications were
already in it.

```kotlin
package com.spartanlabs.generaltools.build

//region 3. Utility / Catch-all
// 3.3 Third party
import org.gradle.api.Project
import org.gradle.api.file.Directory
import org.gradle.api.provider.Provider
import org.gradle.api.tasks.Delete
import org.gradle.api.tasks.TaskProvider
import org.gradle.kotlin.dsl.register
//endregion

/**
 * The rehearsal repository's directory: under the root project's build directory, so that every project writes into one
 * tree whichever project applies the publishing convention.
 */
internal val Project.rehearsalDirectory: Provider<Directory>
    get() = rootProject.layout.buildDirectory.dir(GeneralToolsBuild.REHEARSAL_DIRECTORY)

/**
 * The task that empties [rehearsalDirectory], so a rehearsal holds only the publications of its own invocation. It is
 * one task for the whole build, registered on the root project by the first project that asks and returned unchanged to
 * every later one: a task for each project would empty the shared directory while another project's publications were
 * already in it. Running it deletes the directory, and nothing else, and logs one lifecycle line.
 *
 * @return the shared task; a task of another type already holding its name is a programmer error that Gradle rejects.
 */
internal fun Project.sharedRehearsalCleanup(): TaskProvider<Delete> {
    val tasks = rootProject.tasks
    val taskName = GeneralToolsBuild.REHEARSAL_CLEANUP_TASK
    if (taskName in tasks.names) return tasks.named(taskName, Delete::class.java)
    return tasks.register<Delete>(taskName) {
        val repository = rehearsalDirectory.get().asFile
        group = "publishing"
        description = "Empties the rehearsal repository, so that a rehearsal holds only the publications of its own run."
        delete(repository)
        doLast { logger.lifecycle("Rehearsal repository emptied: $repository") }
    }
}
```

#### `build-logic/src/main/kotlin/generaltools.published-library.gradle.kts` (step-2 form)

Dokka is applied by the convention every published module applies, so a module's Dokka publication task exists before its
library convention's `configure(...)` names it. The rehearsal repository is always signed: `signAllPublications()` above
covers its publications too, and a version without `-SNAPSHOT` needs the keyring-file signing properties. The dependency is
added to the publish-to-rehearsal tasks lazily, by task name, so no other task is realized; the name is used because a
task's repository is not yet set when a container-wide action runs
([Facts about the build](#facts-about-the-build-the-plan-relies-on)).

```kotlin
//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.generaltools.build.GeneralToolsBuild
import com.spartanlabs.generaltools.build.rehearsalDirectory
import com.spartanlabs.generaltools.build.sharedRehearsalCleanup
//endregion

//region 3. Utility / Catch-all
// 3.3 Third party
import org.gradle.api.publish.maven.tasks.PublishToMavenRepository
//endregion

// The publishing convention: the publishing plugin, signing, the POM metadata every published component shares, Dokka and
// the rehearsal repository. It is platform-neutral: it applies no Kotlin or Java plugin, and each library convention
// states its own platform and javadoc jar with configure(...), because that call needs the platform's plugin applied first.

plugins {
    id("org.jetbrains.dokka")
    id("com.vanniktech.maven.publish")
}

// Declared in the project, not the settings: the Kotlin plugin adds project repositories of its own (Node.js and Yarn),
// and a project that declares any repository ignores the settings' ones.
repositories {
    mavenCentral()
}

dokka {
    dokkaPublications.configureEach {
        failOnWarning.set(true)   // a broken KDoc link fails the build instead of passing as a warning
    }
}

mavenPublishing {
    publishToMavenCentral()                     // upload only; releasing is the maintainer's explicit step
    signAllPublications()

    pom {
        inceptionYear.set("2026")
        url.set("https://github.com/SpartanLaboratories/GeneralTools")
        licenses {
            license {
                name.set("The Apache License, Version 2.0")
                url.set("http://www.apache.org/licenses/LICENSE-2.0.txt")
                distribution.set("http://www.apache.org/licenses/LICENSE-2.0.txt")
            }
        }
        developers {
            developer {
                id.set("SpaSinghOut")
                name.set("Spartak Singh")
                url.set("https://github.com/SpaSinghOut")
            }
        }
        scm {
            url.set("https://github.com/SpartanLaboratories/GeneralTools/")
            connection.set("scm:git:git://github.com/SpartanLaboratories/GeneralTools.git")
            developerConnection.set("scm:git:ssh://git@github.com/SpartanLaboratories/GeneralTools.git")
        }
    }
}

//region Rehearsal repository
// A file repository under the root project's build directory: a rehearsal publishes the signed set to it, in Maven layout,
// and uploads nothing. One task empties it at the start of every invocation that publishes to it.
publishing {
    repositories {
        maven {
            name = GeneralToolsBuild.REHEARSAL_REPOSITORY_NAME
            url = uri(rehearsalDirectory.get().asFile)
        }
    }
}

val rehearsalCleanup = sharedRehearsalCleanup()

// Picked by name: the publishing plugin sets a task's repository in the task's own registration action, which runs after
// container-wide actions such as this one.
val rehearsalPublishTaskSuffix =
    "To" + GeneralToolsBuild.REHEARSAL_REPOSITORY_NAME.replaceFirstChar { it.uppercaseChar() } + "Repository"

tasks.withType<PublishToMavenRepository>().configureEach {
    if (name.endsWith(rehearsalPublishTaskSuffix)) dependsOn(rehearsalCleanup)
}
//endregion
```

The `repositories {}` and `mavenPublishing {}` blocks are the step-1 file's, byte for byte: step 2 adds the imports, the
header comment's extra words, the Dokka line in `plugins {}`, the `dokka {}` block and the rehearsal region around it. The
suffix reads `ToRehearsalRepository`, which ends the names of the four per-publication tasks
(`publish<Publication>PublicationToRehearsalRepository`); the aggregate `publishAllPublicationsToRehearsalRepository` is not
a `PublishToMavenRepository` and reaches the cleanup through them.

#### `build-logic/src/main/kotlin/generaltools.kotlin-multiplatform-library.gradle.kts`

The javadoc jar becomes Dokka's output, from the constant. The imports already hold what the line needs: `GeneralToolsBuild`
is imported for the Java floor, and `JavadocJar` stays, now used by `JavadocJar.Dokka`.

```diff
 mavenPublishing {
-    configure(KotlinMultiplatform(javadocJar = JavadocJar.Empty(), sourcesJar = SourcesJar.Sources()))
+    configure(
+        KotlinMultiplatform(
+            javadocJar = JavadocJar.Dokka(GeneralToolsBuild.DOKKA_PUBLICATION_TASK),
+            sourcesJar = SourcesJar.Sources(),
+        ),
+    )
 }
```

#### KDoc of the library, only if Dokka reports warnings

If the first Dokka run reports KDoc warnings, each is corrected in place in the source that holds it, and the corrections
are a commit of their own between steps 1 and 2. They are comment-only: no declaration, signature or code line changes, so
both API dumps stay as they are. They add no CHANGELOG entry (R-135: a comment-only change adds none). The first run is
expected to pass (assumption 1), and the files then stay untouched.

#### `README.md` and `CHANGELOG.md`

The text is in [Documentation impact](#documentation-impact).

### Step 3

Step 3 changes `build-logic`'s build script, two of its files, its tests, the catalog, the README and the CHANGELOG. No
library source, test or API dump changes, and no published file.

#### `gradle/libs.versions.toml`

MockK, in sorted position in both tables:

```diff
 logback = "1.5.13"
+# The mocking library of build-logic's component tests.
+mockk = "1.14.13"
 slf4j = "2.0.16"
```

```diff
 logback-classic = { module = "ch.qos.logback:logback-classic", version.ref = "logback" }
+mockk = { module = "io.mockk:mockk", version.ref = "mockk" }
 slf4j-api = { module = "org.slf4j:slf4j-api", version.ref = "slf4j" }
```

#### `build-logic/build.gradle.kts`

MockK joins the test dependencies, and a task for each test set follows `tasks.test`:

```diff
-    // The tests of the build's own logic: JUnit 5, aligned by its BOM.
+    // The tests of the build's own logic: JUnit 5, aligned by its BOM, and MockK for the mocks of the component tests.
     testImplementation(platform(libs.junit.bom))
     testImplementation(libs.junit.jupiter)
+    testImplementation(libs.mockk)
     testRuntimeOnly(libs.junit.platform.launcher)   // Gradle 9 no longer supplies the launcher
 }
 
 tasks.test { useJUnitPlatform() }
+
+//region The test sets
+// A test task for each named test set, `<set>Test`, runs the tests of that set alone: `check` runs those of the sets
+// -PtestLevel selects, and `test` runs every set. The seven names are the test-set convention's, written here again
+// because a build script cannot read its own build's sources; a set missing here fails every run that selects it.
+// A set with no tests passes, as it does on the module's test tasks.
+listOf("gating", "component", "integration", "deterministic", "e2e", "nonfunctional", "uat").forEach { set ->
+    tasks.register<Test>("${set}Test") {
+        group = "verification"
+        description = "Runs build-logic's tests in the $set set."
+        testClassesDirs = sourceSets.test.get().output.classesDirs
+        classpath = sourceSets.test.get().runtimeClasspath
+        useJUnitPlatform()
+        filter {
+            includeTestsMatching("com.spartanlabs.testing.$set.*")
+            isFailOnNoMatchingTests = false
+        }
+    }
+}
+//endregion
```

#### `build-logic/src/main/kotlin/com/spartanlabs/generaltools/build/TestLevels.kt`

`buildLogicTestTasks` follows `parseTestLevels`, after one blank line:

```kotlin
/**
 * The test tasks of `build-logic` that `check` runs for a selection of test sets. `build-logic` registers `<set>Test`
 * for each named set, beside `test`, which runs every set.
 *
 * Pure: the same selection always gives the same tasks.
 *
 * @param selected the selected sets, as [parseTestLevels] returns them: known names without duplicates, empty when none
 * is selected.
 * @return the tasks' paths within `build-logic`: `:test` when [selected] is empty, else `:<set>Test` for each selected
 * set, in the order given.
 */
internal fun buildLogicTestTasks(selected: List<String>): List<String> =
    if (selected.isEmpty()) listOf(":test") else selected.map { ":${it}Test" }
```

#### `build-logic/src/main/kotlin/generaltools.test-sets.gradle.kts`

The import, the header comment, a comment on the list of sets and the region of `build-logic`'s tests change; the rest of
the `-PtestLevel` region does not.

```diff
 //region 1. Organization Internal
 // 1.1 Spartan Laboratories
+import com.spartanlabs.generaltools.build.buildLogicTestTasks
 import com.spartanlabs.generaltools.build.parseTestLevels
 //endregion
```

```diff
-// The test-set convention: -PtestLevel selects test sets on every test task, and `check` runs the tests of build-logic.
+// The test-set convention: -PtestLevel selects test sets on every test task, and `check` runs the tests of build-logic
+// in the selected sets.
```

```diff
 //region -PtestLevel
+// The seven named test sets. build-logic's build script lists them again and registers a test task for each, so a set
+// added here is added there too.
 val testLevels = listOf("gating", "component", "integration", "deterministic", "e2e", "nonfunctional", "uat")
```

```diff
 //region The tests of build-logic
-// build-logic's own tests are deterministic-set tests, so a run that selects other sets leaves them out, like every other
-// test of the set. The included build is named by its directory, build-logic (settings.gradle.kts keeps it unrenamed).
-val buildLogicTestSet = "deterministic"
-
-if (selectedTestLevels.isEmpty() || buildLogicTestSet in selectedTestLevels) {
-    tasks.named("check") { dependsOn(gradle.includedBuild("build-logic").task(":test")) }
-}
+// `check` runs build-logic's tests in the selected sets, through the task that build-logic's build script registers
+// for each set, or in every set through its `test` when none is selected. The included build is named by its
+// directory, build-logic (settings.gradle.kts keeps it unrenamed).
+val buildLogic = gradle.includedBuild("build-logic")
+
+tasks.named("check") {
+    buildLogicTestTasks(selectedTestLevels).forEach { path -> dependsOn(buildLogic.task(path)) }
+}
 //endregion
```

#### `build-logic/src/test/kotlin/com/spartanlabs/testing/component/generaltools/build/CatalogTest.kt` (new)

Six tests, on MockK's strict mocks: a call that a test does not stub fails it, so each test also shows which lookup the
helper makes. The failure texts are asserted whole.

```kotlin
package com.spartanlabs.testing.component.generaltools.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.generaltools.build.Catalog
import com.spartanlabs.generaltools.build.catalog
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Optional
// 3.3 Third party
import org.gradle.api.GradleException
import org.gradle.api.Project
import org.gradle.api.artifacts.MinimalExternalModuleDependency
import org.gradle.api.artifacts.VersionCatalog
import org.gradle.api.artifacts.VersionCatalogsExtension
import org.gradle.api.artifacts.VersionConstraint
import org.gradle.api.provider.Provider
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import io.mockk.every
import io.mockk.mockk
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertSame
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.assertThrows
//endregion

/**
 * Component-set coverage of [Catalog] and [catalog], with Gradle's catalog types mocked: a lookup that hits returns the
 * catalog's own entry, and one that misses fails with the text that names what is missing and the catalog file.
 */
class CatalogTest {
    private val kotlinFloor = mockk<VersionConstraint> { every { requiredVersion } returns "2.2.0" }

    private fun projectWith(catalogs: VersionCatalogsExtension): Project =
        mockk { every { extensions.getByType(VersionCatalogsExtension::class.java) } returns catalogs }

    @Test
    fun `a version that the catalog holds is its required version`() {
        val libs = mockk<VersionCatalog> { every { findVersion("kotlin-floor") } returns Optional.of(kotlinFloor) }

        assertEquals("2.2.0", Catalog(libs).version("kotlin-floor"))
    }

    @Test
    fun `a version that the catalog lacks fails naming the alias and the file`() {
        val libs = mockk<VersionCatalog> { every { findVersion("nope") } returns Optional.empty() }

        val failure = assertThrows<GradleException> { Catalog(libs).version("nope") }
        assertEquals(
            "The version catalog `libs` has no version `nope`; add it to gradle/libs.versions.toml.",
            failure.message,
        )
    }

    @Test
    fun `a library that the catalog holds is the catalog's own provider`() {
        val logback = mockk<Provider<MinimalExternalModuleDependency>>()
        val libs = mockk<VersionCatalog> { every { findLibrary("logback-classic") } returns Optional.of(logback) }

        assertSame(logback, Catalog(libs).library("logback-classic"))
    }

    @Test
    fun `a library that the catalog lacks fails naming the alias and the file`() {
        val libs = mockk<VersionCatalog> { every { findLibrary("nope") } returns Optional.empty() }

        val failure = assertThrows<GradleException> { Catalog(libs).library("nope") }
        assertEquals(
            "The version catalog `libs` has no library `nope`; add it to gradle/libs.versions.toml.",
            failure.message,
        )
    }

    @Test
    fun `a project's catalog is the version catalog libs`() {
        val libs = mockk<VersionCatalog> { every { findVersion("kotlin-floor") } returns Optional.of(kotlinFloor) }
        val catalogs = mockk<VersionCatalogsExtension> { every { find("libs") } returns Optional.of(libs) }

        assertEquals("2.2.0", projectWith(catalogs).catalog.version("kotlin-floor"))
    }

    @Test
    fun `a project without the catalog libs fails naming it and the file`() {
        val catalogs = mockk<VersionCatalogsExtension> { every { find("libs") } returns Optional.empty() }

        val failure = assertThrows<GradleException> { projectWith(catalogs).catalog }
        assertEquals(
            "The build has no version catalog `libs`; the conventions read gradle/libs.versions.toml through it.",
            failure.message,
        )
    }
}
```

#### `build-logic/src/test/kotlin/com/spartanlabs/testing/integration/generaltools/build/SharedRehearsalCleanupTest.kt` (new)

Four tests on a root project with two child projects, the shape of a build with several published modules, each test on
fresh projects in its own temporary directory. They read the registered task and its delete targets; none runs it.

```kotlin
package com.spartanlabs.testing.integration.generaltools.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.generaltools.build.GeneralToolsBuild
import com.spartanlabs.generaltools.build.rehearsalDirectory
import com.spartanlabs.generaltools.build.sharedRehearsalCleanup
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
// 3.3 Third party
import org.gradle.api.DefaultTask
import org.gradle.api.InvalidUserDataException
import org.gradle.api.Project
import org.gradle.api.tasks.Delete
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import org.gradle.testfixtures.ProjectBuilder
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertNull
import org.junit.jupiter.api.Assertions.assertSame
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.BeforeEach
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.assertThrows
import org.junit.jupiter.api.io.TempDir
//endregion

/**
 * Integration-set coverage of [sharedRehearsalCleanup] and [rehearsalDirectory] on Gradle's own project model: a root
 * project with two child projects, the shape of a build with several published modules, built by [ProjectBuilder] in a
 * temporary directory.
 */
class SharedRehearsalCleanupTest {
    @TempDir
    lateinit var directory: File

    private lateinit var root: Project
    private lateinit var core: Project
    private lateinit var desktop: Project

    @BeforeEach
    fun buildProjects() {
        root = ProjectBuilder.builder().withProjectDir(directory).withName("root").build()
        core = child("core")
        desktop = child("desktop")
    }

    private fun child(name: String): Project =
        ProjectBuilder.builder().withParent(root).withName(name).withProjectDir(File(directory, name)).build()

    private fun rootRehearsalDirectory(): File =
        File(root.layout.buildDirectory.get().asFile, GeneralToolsBuild.REHEARSAL_DIRECTORY)

    @Test
    fun `two projects that ask get one task, registered on the root project`() {
        val first = core.sharedRehearsalCleanup()
        val second = desktop.sharedRehearsalCleanup()

        assertSame(first.get(), second.get())
        assertEquals(
            listOf(GeneralToolsBuild.REHEARSAL_CLEANUP_TASK),
            root.tasks.withType(Delete::class.java).names.toList(),
        )
        assertNull(core.tasks.findByName(GeneralToolsBuild.REHEARSAL_CLEANUP_TASK))
        assertNull(desktop.tasks.findByName(GeneralToolsBuild.REHEARSAL_CLEANUP_TASK))
    }

    @Test
    fun `the task deletes the rehearsal directory and nothing else`() {
        assertEquals(setOf(rootRehearsalDirectory()), core.sharedRehearsalCleanup().get().targetFiles.files)
    }

    @Test
    fun `a child project's rehearsal directory is under the root project's build directory`() {
        assertEquals(rootRehearsalDirectory(), core.rehearsalDirectory.get().asFile)
        assertEquals(rootRehearsalDirectory(), desktop.rehearsalDirectory.get().asFile)
    }

    @Test
    fun `a task of another type under the cleanup's name is rejected`() {
        root.tasks.register(GeneralToolsBuild.REHEARSAL_CLEANUP_TASK, DefaultTask::class.java)

        val failure = assertThrows<InvalidUserDataException> { core.sharedRehearsalCleanup() }
        assertTrue(GeneralToolsBuild.REHEARSAL_CLEANUP_TASK in failure.message.orEmpty(), failure.message)
    }
}
```

#### `build-logic/src/test/kotlin/com/spartanlabs/testing/integration/generaltools/build/RehearsalWiringTest.kt` (new)

Three tests. The publishing convention is applied by its id, as a module script applies it, to two child projects, and
each child gets one Maven publication, `probe`, so that the publishing plugin registers that publication's tasks for each
repository. The tests read the tasks' dependencies; none runs a task, and signing is configured but never reached.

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
import org.gradle.api.Project
import org.gradle.api.Task
import org.gradle.api.artifacts.repositories.MavenArtifactRepository
import org.gradle.api.publish.PublishingExtension
import org.gradle.api.publish.maven.MavenPublication
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import org.gradle.testfixtures.ProjectBuilder
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertFalse
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.BeforeEach
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.io.TempDir
//endregion

/**
 * Integration-set coverage of the publishing convention's rehearsal repository, with the convention applied by its id
 * to two child projects of a [ProjectBuilder] root, each with one Maven publication: the repository is the root
 * project's rehearsal directory, and the shared cleanup runs ahead of every task that publishes to it and of no task
 * that publishes to Maven Central.
 */
class RehearsalWiringTest {
    @TempDir
    lateinit var directory: File

    private lateinit var root: Project
    private lateinit var core: Project
    private lateinit var desktop: Project

    @BeforeEach
    fun buildProjects() {
        root = ProjectBuilder.builder().withProjectDir(directory).withName("root").build()
        core = publishedChild("core")
        desktop = publishedChild("desktop")
    }

    private fun publishedChild(name: String): Project {
        val project = ProjectBuilder.builder().withParent(root).withName(name)
            .withProjectDir(File(directory, name)).build()
        project.pluginManager.apply("generaltools.published-library")
        project.extensions.configure(PublishingExtension::class.java) {
            publications.create("probe", MavenPublication::class.java) {
                groupId = "probe"
                artifactId = name
                version = "1"
            }
        }
        return project
    }

    private fun Project.dependenciesOf(taskName: String): Set<Task> {
        val task = tasks.getByName(taskName)
        return task.taskDependencies.getDependencies(task)
    }

    private fun cleanup(): Task = root.tasks.getByName(GeneralToolsBuild.REHEARSAL_CLEANUP_TASK)

    @Test
    fun `the rehearsal repository is the root project's rehearsal directory`() {
        val repository = core.extensions.getByType(PublishingExtension::class.java).repositories
            .getByName(GeneralToolsBuild.REHEARSAL_REPOSITORY_NAME) as MavenArtifactRepository
        val expected = File(root.layout.buildDirectory.get().asFile, GeneralToolsBuild.REHEARSAL_DIRECTORY)

        assertEquals(expected, File(repository.url))
    }

    @Test
    fun `every task that publishes to the rehearsal repository runs the shared cleanup first`() {
        assertTrue(cleanup() in core.dependenciesOf("publishProbePublicationToRehearsalRepository"))
        assertTrue(cleanup() in desktop.dependenciesOf("publishProbePublicationToRehearsalRepository"))
    }

    @Test
    fun `a task that publishes to Maven Central does not run the cleanup`() {
        assertFalse(cleanup() in core.dependenciesOf("publishProbePublicationToMavenCentralRepository"))
    }
}
```

#### `build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/generaltools/build/BuildLogicTestTasksTest.kt` (new)

Three tests:

```kotlin
package com.spartanlabs.testing.deterministic.generaltools.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.generaltools.build.buildLogicTestTasks
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Test
//endregion

/**
 * Deterministic-set coverage of [buildLogicTestTasks]: the same selection always names the same test tasks of
 * build-logic, and no selection names the task that runs every set.
 */
class BuildLogicTestTasksTest {
    @Test
    fun `no selection runs every set through test`() {
        assertEquals(listOf(":test"), buildLogicTestTasks(emptyList()))
    }

    @Test
    fun `each selected set runs its own task, in the order selected`() {
        assertEquals(
            listOf(":integrationTest", ":deterministicTest"),
            buildLogicTestTasks(listOf("integration", "deterministic")),
        )
    }

    @Test
    fun `every named set maps to the task named after it`() {
        val sets = listOf("gating", "component", "integration", "deterministic", "e2e", "nonfunctional", "uat")
        val tasks = listOf(
            ":gatingTest", ":componentTest", ":integrationTest", ":deterministicTest", ":e2eTest", ":nonfunctionalTest",
            ":uatTest",
        )

        assertEquals(tasks, buildLogicTestTasks(sets))
    }
}
```

#### `build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/generaltools/build/ParseTestLevelsTest.kt`

Two tests follow the eight: a set named in another case is unknown, and an unknown set given with padding is named
trimmed.

```diff
             failure.message,
         )
     }
+
+    @Test
+    fun `a set named in another case is unknown`() {
+        val failure = assertInstanceOf(
+            IllegalArgumentException::class.java,
+            parseTestLevels("Deterministic", known).exceptionOrNull(),
+        )
+        assertEquals(
+            "Unknown -PtestLevel [Deterministic]; expected a comma-separated subset of [gating, component, deterministic]",
+            failure.message,
+        )
+    }
+
+    @Test
+    fun `a padded unknown set is named trimmed`() {
+        val failure = assertInstanceOf(
+            IllegalArgumentException::class.java,
+            parseTestLevels(" nope ", known).exceptionOrNull(),
+        )
+        assertEquals(
+            "Unknown -PtestLevel [nope]; expected a comma-separated subset of [gating, component, deterministic]",
+            failure.message,
+        )
+    }
 }
```

#### `README.md` and `CHANGELOG.md`

The text is in [Documentation impact](#documentation-impact).

## Documentation impact

Four levels, by [R-11](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/README.md):

- **Level 1, inline documentation.**
  - *API contracts:* the new `internal` and public declarations of `build-logic` (`GeneralToolsBuild` and its constants,
    `Catalog` and `Project.catalog`, `parseTestLevels`, in step 2 `Project.rehearsalDirectory` and
    `Project.sharedRehearsalCleanup`, and in step 3 `buildLogicTestTasks`) carry KDoc with `@param`, `@return` and
    `@throws` where they apply, as the files above show. Each new test class carries KDoc that names its set and what it
    covers.
  - *In-editor navigation:* the import grouping and the `//region` markers of every new Kotlin file; the section markers of
    the old script survive in the multiplatform convention; step 3 adds `//region The test sets` to `build-logic`'s build
    script.
  - *Comments that explain a non-obvious line:* the launcher line, the Kotlin-plugin-first order, the unrenamed included
    build, the always-signed rehearsal, the lazy dependency by task name, the repositories kept in the project, and (step 3)
    the seven set names written twice; comments that moved keep their meaning beside the code they describe.
  - *System integration:* the cleanup task deletes a directory and orders itself ahead of every publish-to-rehearsal task;
    its KDoc and the repository region's comment say so. From step 3, `check` depends on `build-logic`'s task for each
    selected set; the region of `build-logic`'s tests in the test-set convention and the build script's region of the test
    sets say so, each naming the other side.
  - *The catalog's header and entry comments* say who reads the file, that the two JUnit libraries take their version from
    the BOM, and (step 3) what MockK is for.
- **Level 2, the API reference.** Step 2 makes it: each component's javadoc jar is Dokka's output of the library's KDoc, and
  any KDoc correction Dokka forces improves it.
- **Level 3.** `README.md`, `CHANGELOG.md` and this plan.
- **Level 4.** The state board of the build, `docs/dashboards/gradle-build/`, is generated from the build as it lands, so it
  comes to show `build-logic`, the Dokka javadoc jars and the rehearsal repository; it is never edited by hand.

No change is made to the parent architecture document.

**README currency (R-135).** The change alters how the build is organised and run, so the README is updated in the same
change; it is not optional.

### README, step 1

In Build & test, one line joins the command block, aligned with the others:

```diff
 ./gradlew updateKotlinAbi       # rewrite the dumps after an intended API change; commit the diff
+./gradlew :build-logic:test     # the build's own tests: the parsing of -PtestLevel (part of check)
```

The paragraph about the version catalog says who reads it, and a paragraph on the shared configuration follows it (both wrap
at 120 columns, as the section does):

````diff
-Dependency and plugin versions live in the version catalog, `gradle/libs.versions.toml`, and the build scripts read
-them from it: to move a version or add a dependency, edit the catalog. The one exception is the toolchain
-resolver's plugin version in `settings.gradle.kts`, because a settings file cannot use a catalog's plugins. After a
-Kotlin Gradle plugin bump (the catalog's `kotlin` entry), run `./gradlew kotlinUpgradeYarnLock` and commit
-`kotlin-js-store/`.
+Dependency and plugin versions live in the version catalog, `gradle/libs.versions.toml`, and the build scripts and the
+convention plugins read them from it: to move a version or add a dependency, edit the catalog. The one exception is
+the toolchain resolver's plugin version in `settings.gradle.kts`, because a settings file cannot use a catalog's
+plugins. After a Kotlin Gradle plugin bump (the catalog's `kotlin` entry), run `./gradlew kotlinUpgradeYarnLock` and
+commit `kotlin-js-store/`.
+
+The configuration that a module shares lives in convention plugins in the included `build-logic` build:
+`generaltools.kotlin-multiplatform-library` (targets, pins, strict explicit API, the API dump check, test dependencies),
+`generaltools.published-library` (signing and the POM metadata) and `generaltools.test-sets` (`-PtestLevel`).
+`build.gradle.kts` holds only what is the library's own: its dependencies, its coordinates, and its POM name and
+description. The group and the version are in `gradle.properties`. The parsing of `-PtestLevel` is a plain function in
+`build-logic` with tests of its own, in the `deterministic` set: `./gradlew :build-logic:test` runs them, and so do
+`check` and `build`, unless `-PtestLevel` selects sets that leave out `deterministic`.
````

In Releasing, step 1 names the file where the version now lives, and nothing else in the section changes:

```diff
-1. Set `version` in `build.gradle.kts`, merge to `master`, and run `./gradlew check` (every level, every target).
+1. Set `version` in `gradle.properties`, merge to `master`, and run `./gradlew check` (every level, every target).
```

### README, step 2

The sentence on the paragraph from step 1 grows, and a paragraph with a command block follows it:

```diff
-`generaltools.published-library` (signing and the POM metadata) and `generaltools.test-sets` (`-PtestLevel`).
+`generaltools.published-library` (signing, the POM metadata, Dokka and the rehearsal repository) and
+`generaltools.test-sets` (`-PtestLevel`).
```

````markdown
Each component's javadoc jar holds the API reference that Dokka generates from the KDoc. `dokkaGeneratePublicationHtml`
writes it to `build/dokka/html`, and a KDoc warning, a broken link among them, fails it; `check` does not run it. The
rehearsal task empties `build/rehearsal-repo` and writes every component to it in Maven layout, signed, so a release can be
rehearsed with no upload; it needs the signing properties named under Releasing. Name it in full, because `publish` also
publishes to Maven Central.

```sh
./gradlew dokkaGeneratePublicationHtml                  # the API reference, in build/dokka/html
./gradlew publishAllPublicationsToRehearsalRepository   # the signed set in build/rehearsal-repo; uploads nothing
```
````

### README, step 3

The command-block line and the paragraph's last sentence say how `-PtestLevel` reaches `build-logic`'s tests, in the
section's own word, *level*:

```diff
-./gradlew :build-logic:test     # the build's own tests: the parsing of -PtestLevel (part of check)
+./gradlew :build-logic:test     # the build's own tests, every level (part of check)
```

```diff
 `build.gradle.kts` holds only what is the library's own: its dependencies, its coordinates, and its POM name and
-description. The group and the version are in `gradle.properties`. The parsing of `-PtestLevel` is a plain function in
-`build-logic` with tests of its own, in the `deterministic` set: `./gradlew :build-logic:test` runs them, and so do
-`check` and `build`, unless `-PtestLevel` selects sets that leave out `deterministic`.
+description. The group and the version are in `gradle.properties`. `build-logic` has tests of its own, under the same
+`com.spartanlabs.testing.<level>` packages: `./gradlew :build-logic:test` runs them all,
+`./gradlew :build-logic:<level>Test` runs one level's, and `check` and `build` run those of the levels that
+`-PtestLevel` names, or all of them when it is unset.
```

### CHANGELOG

Step 1 adds a `Changed` bullet after the existing three; step 2 adds an `Added` section above `Changed` (Keep a Changelog
orders `Added` first); step 3 brings step 1's bullet up to date, since the three steps land as one change. Each ends
`(Issue #25)` as the existing entries do.

```markdown
- The build keeps its shared configuration in convention plugins in the included `build-logic` build, and the group and the
  version in `gradle.properties`, in place of one script. `./gradlew build` also runs `build-logic`'s own tests. No
  published file or API dump changes, and `-PtestLevel` selects as before (Issue #25).
```

```markdown
### Added

- Each component's javadoc jar holds the API reference that Dokka generates from the KDoc, in place of an empty jar, and
  generating it fails on a KDoc warning. `publishAllPublicationsToRehearsalRepository` writes the signed set to
  `build/rehearsal-repo` for a rehearsal that uploads nothing (Issue #25).
```

Step 3:

```diff
 - The build keeps its shared configuration in convention plugins in the included `build-logic` build, and the group and the
-  version in `gradle.properties`, in place of one script. `./gradlew build` also runs `build-logic`'s own tests. No
-  published file or API dump changes, and `-PtestLevel` selects as before (Issue #25).
+  version in `gradle.properties`, in place of one script. `./gradlew build` also runs `build-logic`'s own tests, and
+  `-PtestLevel` selects among them by level as it does among the library's, which it selects as before. No published
+  file or API dump changes (Issue #25).
```

## Test plan

### Tests

| Set | Package | Path | Behaviours |
|---|---|---|---|
| deterministic | `com.spartanlabs.testing.deterministic.generaltools.build` | `build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/generaltools/build/ParseTestLevelsTest.kt` | `parseTestLevels`: null input selects no set; empty and blank input select no set; blank entries between known sets are ignored; duplicates are dropped and the first occurrence's order is kept; known sets mixed with blanks, duplicates and padding come out trimmed, deduplicated and in order; an unknown set is an `IllegalArgumentException` whose message is today's exact text; two unknown sets are both named, in the order given; an unknown set that repeats is named once; (step 3) a set named in another case is unknown; (step 3) an unknown set given with padding is named trimmed |
| deterministic (step 3) | `com.spartanlabs.testing.deterministic.generaltools.build` | `build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/generaltools/build/BuildLogicTestTasksTest.kt` | `buildLogicTestTasks`: no selection runs every set through `:test`; each selected set runs its own task, in the order selected; every named set maps to the task named after it |
| component (step 3) | `com.spartanlabs.testing.component.generaltools.build` | `build-logic/src/test/kotlin/com/spartanlabs/testing/component/generaltools/build/CatalogTest.kt` | `Catalog` and `Project.catalog`, on MockK mocks: a version the catalog holds is its required version; a version it lacks fails with the exact text naming the alias and the file; a library it holds is the catalog's own provider; a library it lacks fails with the exact text; a project's catalog is the version catalog `libs`; a project without `libs` fails with the exact text naming it and the file |
| integration (step 3) | `com.spartanlabs.testing.integration.generaltools.build` | `build-logic/src/test/kotlin/com/spartanlabs/testing/integration/generaltools/build/SharedRehearsalCleanupTest.kt` | `sharedRehearsalCleanup` and `rehearsalDirectory`, on `ProjectBuilder` projects: two projects that ask get one task, registered on the root project and on neither child; the task deletes the rehearsal directory and nothing else; a child project's rehearsal directory is under the root project's build directory; a task of another type under the cleanup's name is rejected with `InvalidUserDataException` naming it |
| integration (step 3) | `com.spartanlabs.testing.integration.generaltools.build` | `build-logic/src/test/kotlin/com/spartanlabs/testing/integration/generaltools/build/RehearsalWiringTest.kt` | `generaltools.published-library`, applied by its id to two `ProjectBuilder` child projects: the rehearsal repository is the root project's rehearsal directory; every task that publishes to it, in both children, depends on the shared cleanup; a task that publishes to Maven Central does not |

Step 1 adds eight tests. Step 3 brings `build-logic`'s tests to twenty-six: six component, seven integration and thirteen
deterministic. Nothing is added to the library's test sets: nothing observable in the library changes, so no test of its
behaviour can fail today and pass after, and a harness that runs builds of the conventions is a
[non-goal](#non-goals) (the publication comparison is the proof of the published shape). The red of step 1's tests is read
two ways: before step 1 `:build-logic:test` does not exist (`project 'build-logic' not found`, read in the before-state of
[the proof](#step-1-the-conventions)), and a probe that removes `.distinct()` from the parser fails the three tests that
depend on it (check B). Step 3's tests cover code that already works, so their red is read by probes (check P3): each
breaks the code a test covers and fails that test. The red of the binding is the before-state of
[step 3's proof](#step-3-the-builds-own-tests): before it, `-PtestLevel=component` runs none of `build-logic`'s tests and
`-PtestLevel=deterministic` runs all of them.

### Which suites run, and why

- **The pre-commit check.** `./gradlew :build-logic:test`, whose tests run in about five seconds, is the change's
  pre-commit check: it runs every test of `build-logic`, the tests of each function the change puts there (the parser,
  the catalog helper, the rehearsal helpers and the mapping) and of the rehearsal wiring. What the conventions do to a
  build is proven by each step's checks in [the proof](#the-proof), which pass before that step is committed.
- **The gating set keeps no class.** R-12 holds the gating set active only until the work in progress is finished, so no
  gating test remains at landing, as none remains anywhere in the repository. `:build-logic:gatingTest`, and
  `-PtestLevel=gating` with it, run no test of `build-logic` and pass (checks [B3 and I3](#step-3-the-builds-own-tests)).
- `:build-logic:test` exercises the moved parser and runs in `check`. From step 3 it exercises the catalog helper, the
  rehearsal helpers, the rehearsal wiring and the mapping as well, and `check` runs it when `-PtestLevel` is unset and the
  selected sets' tasks otherwise.
- `jvmTest`, `jsNodeTest` and `wasmJsNodeTest` run after step 1 because they are how the test-set convention and the moved
  test configuration are exercised (parent assumption A25): their counts, the selection by `-PtestLevel` and the failure
  text are the proof that the block moved intact. They do not re-check the library's code, and no baseline run is planned.
  After step 2 `./gradlew build` runs once more, because it is the command CI runs on the changed wiring, and after step 3
  once more for the same reason.
- Step 3's proof otherwise runs only `build-logic`'s tasks: each set's task by name, and `check --dry-run` for each
  selection, which skips the library's tasks and runs the `build-logic` tasks it depends on.
- No other module's suite exists, so R-1025's prohibition has nothing to bar.

### What cannot be automated

- The convention plugins' behaviour on a build (the published shape, Dokka's pages, a rehearsal run and its cleanup) is a
  procedure, not a test: [the proof](#the-proof). From step 3 the cleanup's registration, its delete target and its place
  ahead of every publish-to-rehearsal task are tested on Gradle's project model, without the keyring; the run itself, which
  signs, stays check X.
- The signed rehearsal needs the maintainer's keyring (`signing.keyId`, `signing.password`, `signing.secretKeyRingFile`), so it
  runs on the maintainer's machine and never in CI.
- CI's Linux and Temurin 17 are not run before the push (assumption 7).
- Configuration-cache compatibility needs a real build, which a test could run only through a TestKit harness, a
  [non-goal](#non-goals): checks K, K2 and K3 store and reuse an entry for each step's wiring.
- The maintainer's selection, `check -PtestLevel=<set>` reaching `:build-logic:<set>Test` and that set's tests, is proven
  by hand. The mapping from a selection to tasks is tested, but the test-set convention's wiring of `check` is not: a
  project that `ProjectBuilder` builds includes no other build, so applying the convention to it fails with `Included
  build 'build-logic' not found`. Checks [B3, I3 and J3](#step-3-the-builds-own-tests) prove it: each set's task and its
  count, the tasks `check` runs for each selection, and a broken component test failing `check` under the component
  selection and not under the deterministic one.

### The proof

Run every command from the repository root, on one machine, in one checkout, in sequence. A klib records absolute source paths,
so two checkouts give different klib digests in the module files. `$S` is a directory outside the repository
(`S=<scratch>`). Never print `~/.gradle/gradle.properties` or any credential file.

**Never run** the lifecycle `publish`, `publishToMavenLocal`, `publishToMavenCentral`, `publishAndReleaseToMavenCentral`, any
task whose name contains `MavenCentral`, or `updateKotlinAbi`. The only publishing task the proof runs is
`publishAllPublicationsToRehearsalRepository`, by its full name, and only after its dry run shows no task with
`MavenCentral` in its name. A failing `checkKotlinAbi` means the edit did something this plan did not expect: stop and report.

The eight publication files are `build/publications/<publication>/pom-default.xml` and `module.json` for
`kotlinMultiplatform`, `jvm`, `js` and `wasmJs`. The generating command, used throughout, is:

```sh
rm -rf build/publications
./gradlew generatePomFileForKotlinMultiplatformPublication generatePomFileForJvmPublication \
          generatePomFileForJsPublication generatePomFileForWasmJsPublication \
          generateMetadataFileForKotlinMultiplatformPublication generateMetadataFileForJvmPublication \
          generateMetadataFileForJsPublication generateMetadataFileForWasmJsPublication
```

The test counts are read from the result XML, summed over its files:

```sh
count() { cat "$1"/*.xml | grep -o '<testsuite [^>]*' | sed -n 's/.* tests="\([0-9]*\)".*/\1/p' | awk '{s+=$1} END {print s}'; }
for t in jvmTest jsNodeTest wasmJsNodeTest; do printf '%s ' "$t"; count "build/test-results/$t"; done
```

#### Step 1: the conventions

**Before the first edit** (step `before-state`; the tree is the baseline, and `git status --porcelain` lists only this
folder's planning documents and the generated board files):

```sh
git rev-parse --short HEAD
git grep -nE -e '"[^": ]+:[^": ]+:[0-9][^"]*"' -e 'version "[^"]+"' \
             -e '= "[0-9]+\.[0-9]+(\.[0-9]+)?"' -e 'KotlinVersion\.KOTLIN_[0-9]' \
             -- build.gradle.kts settings.gradle.kts                      # A, red: two lines
./gradlew :build-logic:test 2>&1 | grep -F "project 'build-logic' not found"   # B, red: one line, the tests do not exist yet
./gradlew help -PtestLevel=nope,other 2>&1 | grep -F 'Unknown -PtestLevel' | sed 's/^[[:space:]>]*//' | sort -u \
    > "$S/unknown-before.txt"
./gradlew --quiet dependencies > "$S/graph-before.txt"
# the generating command above, then:
rm -rf "$S/before" && cp -r build/publications "$S/before"
```

A prints exactly `build.gradle.kts:21:version = "3.0.0"` and `settings.gradle.kts:3:` the resolver's `version "1.0.0"`: the
project's own version and the resolver's.

Then make the step-1 edits.

**A. The literal scan** (`literals`). Green after: the new files are untracked, so the scan searches the working tree.

```sh
git grep --no-index --exclude-standard -nE -e '"[^": ]+:[^": ]+:[0-9][^"]*"' -e 'version "[^"]+"' \
             -e '= "[0-9]+\.[0-9]+(\.[0-9]+)?"' -e 'KotlinVersion\.KOTLIN_[0-9]' \
             -- build.gradle.kts settings.gradle.kts build-logic
```

It prints exactly one line, the resolver's `version "1.0.0"` in `settings.gradle.kts`. Any other line is a literal left behind.

**B. The parser tests, red then green** (`parser-tests`).

```sh
./gradlew :build-logic:test
cat build-logic/build/test-results/test/*.xml | grep -o '<testsuite [^>]*' \
  | sed -n 's/.* tests="\([0-9]*\)".* failures="\([0-9]*\)" errors="\([0-9]*\)".*/tests=\1 failures=\2 errors=\3/p'
```

reads `tests=8 failures=0 errors=0`. The probe, then its undoing:

```sh
F=build-logic/src/main/kotlin/com/spartanlabs/generaltools/build/TestLevels.kt
cp "$F" "$S/TestLevels.kt.orig"
sed -i 's/\.distinct()//' "$F"
./gradlew :build-logic:test            # fails: the duplicate case, the mixed case and the repeated unknown set
cp "$S/TestLevels.kt.orig" "$F"
cmp "$F" "$S/TestLevels.kt.orig" && ./gradlew :build-logic:test    # green again, tests=8 failures=0
```

Run B before C to F, so a probe edit left behind fails them.

**C. The resolved graph** (`dependency-graph`). Green.

```sh
./gradlew --quiet dependencies > "$S/graph-after.txt"
diff "$S/graph-before.txt" "$S/graph-after.txt"                    # no output
```

**D. The publication files** (`published-files`). Green: the generating command, then `diff -r "$S/before" build/publications`
prints nothing. An
empty diff, with no `files` hunk in any module file, shows the jars and klibs identical too. Any hunk is a failure to explain
before going on.

**E. The API dumps and the Yarn lock** (`api-dumps`). Green: `./gradlew checkKotlinAbi` passes, and
`git diff --exit-code -- api kotlin-js-store` is empty afterwards.

**F. The full build and the counts** (`full-build`).

```sh
rm -rf build/test-results
./gradlew build --console=plain 2>&1 | tee "$S/build.txt"
grep -F 'BUILD SUCCESSFUL' "$S/build.txt"
grep -F ':build-logic:test' "$S/build.txt"                         # the task, run or UP-TO-DATE
for t in jvmTest jsNodeTest wasmJsNodeTest; do printf '%s ' "$t"; count "build/test-results/$t"; done
```

reads `jvmTest 406`, `jsNodeTest 354`, `wasmJsNodeTest 354`, and the plain console lists `:build-logic:test` in the build.

**G. Selection by test set** (`selection`). The run names the test tasks, not `check`, so the three counts are those of the
filter alone:

```sh
rm -rf build/test-results
./gradlew jvmTest jsNodeTest wasmJsNodeTest -PtestLevel=deterministic,e2e --no-configuration-cache 2>&1 | tee "$S/select.txt"
grep -cF 'Test levels selected: [deterministic, e2e]' "$S/select.txt"          # 1
for t in jvmTest jsNodeTest wasmJsNodeTest; do printf '%s ' "$t"; count "build/test-results/$t"; done
```

reads `jvmTest 19`, `jsNodeTest 18`, `wasmJsNodeTest 18`.

**H. The failure text** (`unknown-set`). Green: the same lines as before.

```sh
./gradlew help -PtestLevel=nope,other 2>&1 | grep -F 'Unknown -PtestLevel' | sed 's/^[[:space:]>]*//' | sort -u \
    > "$S/unknown-after.txt"
diff "$S/unknown-before.txt" "$S/unknown-after.txt"                # no output
cat "$S/unknown-after.txt"
```

`unknown-after.txt` holds `Unknown -PtestLevel [nope, other]; expected a comma-separated subset of [gating, component,
integration, deterministic, e2e, nonfunctional, uat]` on one line, and both unknown sets are named.

**I. The task graph** (`task-graph`).

```sh
./gradlew build --dry-run --no-configuration-cache                           | grep -c 'build-logic:test'    # 1 or more
./gradlew build --dry-run --no-configuration-cache -PtestLevel=deterministic | grep -c 'build-logic:test'    # 1 or more
./gradlew build --dry-run --no-configuration-cache -PtestLevel=component     | grep -c 'build-logic:test'    # 0
```

**J. The wiring probe** (`wiring-probe`). A failing `build-logic` test fails `check`:

```sh
sed -i 's/\.distinct()//' "$F"
./gradlew check -PtestLevel=deterministic --no-configuration-cache 2>&1 | grep -E "Execution failed for task ':build-logic:test'"
cp "$S/TestLevels.kt.orig" "$F" && cmp "$F" "$S/TestLevels.kt.orig"
```

The `grep` prints the failing task's line, and `cmp` confirms the parser is restored.

**K. The configuration cache** (`configuration-cache`).

```sh
rm -rf .gradle/configuration-cache
./gradlew --configuration-cache checkKotlinAbi 2>&1 | grep -E 'Configuration cache entry (stored|reused)'    # stored
./gradlew --configuration-cache checkKotlinAbi 2>&1 | grep -E 'Configuration cache entry (stored|reused)'    # reused
```

with no configuration-cache problem report in either output.

**L. The change set** (`change-set`). `git status --porcelain -uall` lists `CHANGELOG.md`, `README.md`, `build.gradle.kts`,
`gradle.properties`, `gradle/libs.versions.toml`, `settings.gradle.kts`, nine new files under `build-logic/`
(`settings.gradle.kts`, `build.gradle.kts`, the three conventions, `GeneralToolsBuild.kt`, `Catalog.kt`, `TestLevels.kt` and
the test class), this folder's `plan.md` and `consequences.md` (and `final-implementation.md`, once a deviation is recorded),
and nothing else besides the generated board files named under [Version control](#version-control).
`git diff --stat -- build.gradle.kts` shows the script cut to about thirty lines.

**Order of work.**

1. Take the before-state above (`before-state`: A and B red, the failure text, the graph, the publication files).
2. Edit the catalog (`catalog`), add `build-logic` (`build-logic`: settings, build script, constants, helper, parser, test
   class), write the three conventions (`plugins`), then change `settings.gradle.kts`, `gradle.properties` and
   `build.gradle.kts` (`module`), and update `README.md` and `CHANGELOG.md` (`documents`).
3. Run A (green) and B, then C and D against step 1's before-state, then E to L.
4. Once L passes, the step-1 commit is made, before step 2's first edit ([Version control](#version-control)).

#### Step 2: the API reference

Starting from the step-1 commit ([Version control](#version-control)), in the same checkout, with no change to the build
files left uncommitted.

**Order of work.**

1. *Dokka wiring, jars still empty* (`dokka-wiring`). Add the catalog's `dokka` entries, the two `gradle.properties` lines,
   the `dokka` marker in `build-logic/build.gradle.kts`, and in `generaltools.published-library` the `org.jetbrains.dokka`
   plugin line and the `dokka {}` block, with `GeneralToolsBuild.DOKKA_PUBLICATION_TASK` added to the constants. Leave
   `JavadocJar.Empty()` in the multiplatform convention and add no rehearsal yet.
2. *The Dokka run* (`dokka-run`). `./gradlew dokkaGeneratePublicationHtml` must pass under `failOnWarning`, and
   `build/dokka/html/index.html` must exist. A first run downloads Dokka's tooling.
3. *KDoc corrections, only if the run reports warnings* (`kdoc-corrections`). Correct each in the source that holds it,
   and run again until it passes. The corrections are checked in item 4 and committed alone right after that check, before
   item 5 (commit 2 under [Version control](#version-control)); step 2's other edits stay uncommitted until the step-2
   commit. Their check: the dumps unchanged, only comment lines changed, and the module files differing only in the `files`
   entries of the artifacts that hold the corrected sources.
4. *The before-state* (`before-state`). Take it with Dokka applied and the jars still empty:

   ```sh
   # the generating command, then:
   rm -rf "$S/before2" && cp -r build/publications "$S/before2"
   rm -f build/libs/*-javadoc.jar
   ./gradlew jvmEmptyJavadocJar jsEmptyJavadocJar wasmJsEmptyJavadocJar kotlinMultiplatformEmptyJavadocJar
   rm -rf "$S/empty-jars" && mkdir "$S/empty-jars" && cp build/libs/*-javadoc.jar "$S/empty-jars/"
   ./gradlew --quiet dependencies > "$S/graph-before2.txt"
   ```

   If item 3 made corrections, read what they changed, before they are committed:

   ```sh
   diff -r "$S/before" "$S/before2" | grep -E '^[<>]' | grep -vE '"(size|sha1|sha256|sha512|md5)"'   # no output
   git diff -U0 -- src | grep -E '^[+-][^+-]' | grep -vE '^[+-][[:space:]]*(/\*\*|\*|//)'            # no output
   ./gradlew checkKotlinAbi && git diff --exit-code -- api kotlin-js-store                            # green, no diff
   ```

   With no corrections, `diff -r "$S/before" "$S/before2"` prints nothing: applying Dokka alone changes no published file.
5. *The switch.* The multiplatform convention names `JavadocJar.Dokka(GeneralToolsBuild.DOKKA_PUBLICATION_TASK)`
   (`javadoc-jars`), and the rehearsal repository is added (`rehearsal`: the constants, `Rehearsal.kt`, the publishing
   convention's rehearsal region). Update `README.md` and `CHANGELOG.md` (`documents`).
6. Run the checks below, in this order.

**W. The warning probe** (`warning-probe`). `failOnWarning` is effective and Dokka reads the sources. Add a throwaway file
beside the package's other sources (the source directories leave out `com/spartanlabs`), expect the failure, remove it:

```sh
cat > src/commonMain/kotlin/generaltools/DokkaProbe.kt <<'EOF'
package com.spartanlabs.generaltools

/** A probe: see [NoSuchTypeAnywhere]. */
public object DokkaProbe
EOF
./gradlew dokkaGeneratePublicationHtml 2>&1 | grep -iE 'warning|FAILED'     # fails, naming the unresolved link
rm src/commonMain/kotlin/generaltools/DokkaProbe.kt
./gradlew dokkaGeneratePublicationHtml                                       # green again
git status --porcelain -- src                                                # nothing
```

**D2. The publication files** (`published-files`). The generating command, then `diff -r "$S/before2" build/publications`
prints nothing: the switch and the rehearsal change no POM and no module file, and so no jar or klib (module files do not
list the javadoc jars).

**C2. The resolved graph** (`dependency-graph`). Two readings:

```sh
./gradlew --quiet dependencies > "$S/graph-after2.txt"
diff "$S/graph-before2.txt" "$S/graph-after2.txt"                            # no output: the switch adds no dependency
diff "$S/graph-after.txt" "$S/graph-after2.txt" | grep -c '^<'               # 0: nothing removed or changed
diff "$S/graph-after.txt" "$S/graph-after2.txt" | grep -E '^> [a-z]'         # every configuration listed starts with dokka
```

The last two read step 1's graph against step 2's: only Dokka's own configurations are added.

**E2. The API dumps** (`api-dumps`). `./gradlew checkKotlinAbi` passes and `git diff --exit-code -- api kotlin-js-store` is
empty.

**R. The rehearsal, by its task graph first** (`rehearsal-dry-run`).

```sh
./gradlew publishAllPublicationsToRehearsalRepository --dry-run --no-configuration-cache > "$S/dry.txt"
grep -c 'MavenCentral' "$S/dry.txt"                                           # 0; any other count: stop and report
d=$(grep -n ':deleteRehearsalRepository' "$S/dry.txt" | head -1 | cut -d: -f1)
grep -c 'PublicationToRehearsalRepository' "$S/dry.txt"                       # 4: kotlinMultiplatform, jvm, js, wasmJs
for p in $(grep -n 'PublicationToRehearsalRepository' "$S/dry.txt" | cut -d: -f1); do
  test "$d" -lt "$p" || echo "the cleanup task is not ahead of line $p"      # prints nothing
done
```

Then the signed publication, and what it holds (`rehearsal`):

```sh
./gradlew publishAllPublicationsToRehearsalRepository
R=build/rehearsal-repo/io/github/spartanlaboratories
ls "$R"                                      # exactly GeneralTools, GeneralTools-jvm, GeneralTools-js, GeneralTools-wasm-js
for c in GeneralTools GeneralTools-jvm GeneralTools-js GeneralTools-wasm-js; do
  d="$R/$c/3.0.0"
  for f in "$d"/*; do
    case "$f" in *.asc|*.md5|*.sha1|*.sha256|*.sha512) continue ;; esac
    test -f "$f.asc" || echo "unsigned: $f"
  done
  for suffix in .pom .module -sources.jar -javadoc.jar; do
    test -f "$d/$c-3.0.0$suffix" || echo "missing: $c-3.0.0$suffix"
  done
  ls "$d/$c-3.0.0.jar" "$d/$c-3.0.0.klib" 2>/dev/null | grep -q . || echo "missing main artifact: $c"
done                                          # prints nothing
for pair in kotlinMultiplatform:GeneralTools jvm:GeneralTools-jvm js:GeneralTools-js wasmJs:GeneralTools-wasm-js; do
  p=${pair%%:*}; c=${pair##*:}
  cmp "$R/$c/3.0.0/$c-3.0.0.pom"    "build/publications/$p/pom-default.xml"
  cmp "$R/$c/3.0.0/$c-3.0.0.module" "build/publications/$p/module.json"
done                                          # prints nothing: the repository holds the generated files
```

The four components are `GeneralTools`, `GeneralTools-jvm`, `GeneralTools-js` and `GeneralTools-wasm-js`, each with its POM,
module file, main artifact, sources jar, javadoc jar and signatures. No file is unsigned, and the four directories are the
only ones.

**J2. The javadoc jars** (`javadoc-jars`). Four jars, each holding Dokka's pages, the same pages in all four, against the
empty jars of the before-state:

```sh
for j in $(find build/rehearsal-repo -name '*-javadoc.jar' | sort); do
  jar tf "$j" | sort > "$S/$(basename "$j").list"
done
ls "$S"/*-javadoc.jar.list | wc -l                                            # 4
md5sum "$S"/*-javadoc.jar.list | cut -d' ' -f1 | sort -u | wc -l             # 1: one listing in all four
L=$(ls "$S"/*-javadoc.jar.list | head -1)
grep -qx 'index.html' "$L" || echo "no page: index.html"
for page in com.spartanlabs.generaltools/index.html com.spartanlabs.geometry/index.html \
            com.spartanlabs.geometry.arithmetic/index.html com.spartanlabs.generaltools/-color/index.html \
            com.spartanlabs.geometry/-point/index.html com.spartanlabs.geometry/-rectangle/index.html \
            com.spartanlabs.geometry/-two-doubles/index.html com.spartanlabs.geometry/-axis-aligned-box/index.html; do
  grep -qxE "(.*/)?$page" "$L" || echo "no page: $page"
done                                                                            # prints nothing
for j in "$S"/empty-jars/*.jar; do jar tf "$j" | grep -c '\.html$'; done       # 0 each: the before-state held no page
```

The criterion: an index page at the jar's root, a page for each of the three public packages, and a class page for each of
`Color`, `Point`, `Rectangle`, `TwoDoubles` and `AxisAlignedBox`, at the jar's root or under one directory named after the
module, in all four jars with one identical listing. A jar that holds two chrome pages and nothing else is the failure of
assumption 5.

**X. The cleanup** (`cleanup`). A marker planted in the repository is gone after a second run, and the set is back:

```sh
echo stale > build/rehearsal-repo/stale.txt
./gradlew publishAllPublicationsToRehearsalRepository 2>&1 | grep -F 'Rehearsal repository emptied'
test ! -e build/rehearsal-repo/stale.txt && ls "$R"                           # the four components again
```

**K2. The configuration cache** (`cleanup`). An entry for the cleanup task and Dokka's task is stored, then reused:

```sh
rm -rf .gradle/configuration-cache
./gradlew --configuration-cache --configuration-cache-problems=fail deleteRehearsalRepository dokkaGeneratePublicationHtml
./gradlew --configuration-cache --configuration-cache-problems=fail deleteRehearsalRepository dokkaGeneratePublicationHtml
```

The first run prints `Calculating task graph as no cached configuration is available` and `Configuration cache entry
stored.`, the second `Reusing configuration cache.` and `Configuration cache entry reused.`. Neither reports a
configuration-cache problem, and both end `BUILD SUCCESSFUL`. Both run the cleanup's action, which prints `Rehearsal
repository emptied:` and the root project's `build/rehearsal-repo`, and find `dokkaGeneratePublicationHtml`
`UP-TO-DATE`, since X has run it. Neither task signs, so the check needs no keyring. Observed with step 2 built (Gradle
9.0.0, JDK 23): these lines in both runs and no problem, the reused run in about a second.

**F2. The full build** (`full-build`). `rm -rf build/test-results`, `./gradlew build`, and the three counts read 406, 354 and
354 again. The step-2 wiring, CI's command, is the thing exercised; the library's code is not.

**L2. The change set** (`change-set`). `git status --porcelain -uall` lists, for step 2, `CHANGELOG.md`, `README.md`,
`gradle.properties`, `gradle/libs.versions.toml`, `build-logic/build.gradle.kts`, the two edited conventions,
`GeneralToolsBuild.kt`, the new `Rehearsal.kt`, this folder's `consequences.md` (and `final-implementation.md`, once a
deviation is recorded), and nothing else besides the board files. The KDoc corrections, if there were any, are already in
their own commit and not listed.

#### Step 3: the build's own tests

Starting from the step-2 commit ([Version control](#version-control)), in the same checkout. The tasks of `build-logic`'s
tests that `check` runs for a selection are read from a dry run, which skips the module's tasks and runs those of
`build-logic`:

```sh
tasks() { ./gradlew check --dry-run --console=plain --no-configuration-cache "$@" 2>&1 \
            | grep -E '^> Task :build-logic:([a-z0-9]+Test|test)( |$)' | sed 's/^> Task //; s/ .*//'; }
```

**Before the first edit** (step `before-state`):

```sh
tasks                                      # :build-logic:test
tasks -PtestLevel=component                # nothing: no test of build-logic runs
tasks -PtestLevel=deterministic            # :build-logic:test: every test of build-logic runs
```

Then make the step-3 edits.

**B3. Each set's tests, by their own task** (`set-runs`).

```sh
rm -rf build-logic/build/test-results
./gradlew :build-logic:test :build-logic:componentTest :build-logic:integrationTest :build-logic:deterministicTest \
          :build-logic:gatingTest
for t in test componentTest integrationTest deterministicTest; do printf '%s ' "$t"; count "build-logic/build/test-results/$t"; done
for t in componentTest integrationTest deterministicTest; do
  printf '%s: ' "$t"; ls "build-logic/build/test-results/$t" | sed -n 's/^TEST-.*\.\([A-Za-z]*\)\.xml$/\1/p' | tr '\n' ' '; echo
done
```

The run passes, `gatingTest` with no test in it. The counts read `test 26`, `componentTest 6`, `integrationTest 7` and
`deterministicTest 13`, and the classes `componentTest: CatalogTest`, `integrationTest: RehearsalWiringTest
SharedRehearsalCleanupTest` and `deterministicTest: BuildLogicTestTasksTest ParseTestLevelsTest`.

**P3. The probes** (`probes`). Each probe breaks the code that a test covers, the named tests fail and no others, and the
probe is undone before the next:

```sh
K=build-logic/src/main/kotlin/com/spartanlabs/generaltools/build/Catalog.kt
R=build-logic/src/main/kotlin/com/spartanlabs/generaltools/build/Rehearsal.kt
P=build-logic/src/main/kotlin/generaltools.published-library.gradle.kts
cp "$K" "$S/Catalog.kt.orig"; cp "$R" "$S/Rehearsal.kt.orig"; cp "$P" "$S/published-library.orig"

sed -i 's/has no \$kind/has no such $kind/' "$K"                       # the miss message, Catalog.kt:42
./gradlew :build-logic:componentTest     # fails 2 of 6: the version and the library that the catalog lacks
cp "$S/Catalog.kt.orig" "$K"

sed -i '/if (taskName in tasks.names) return/d' "$R"                   # the reuse branch, Rehearsal.kt:31
./gradlew :build-logic:integrationTest   # fails 4 of 7: the one-task test, and the three wiring tests, whose second
                                         # child then registers the task again
cp "$S/Rehearsal.kt.orig" "$R"

sed -i 's/"To" + GeneralToolsBuild/"Into" + GeneralToolsBuild/' "$P"   # the suffix the wiring picks tasks by, line 80
./gradlew :build-logic:integrationTest   # fails 1 of 7: every task that publishes to the rehearsal repository runs the
                                         # shared cleanup first
cp "$S/published-library.orig" "$P"

cmp "$K" "$S/Catalog.kt.orig" && cmp "$R" "$S/Rehearsal.kt.orig" && cmp "$P" "$S/published-library.orig" \
  && ./gradlew :build-logic:test         # green again, 26 tests
```

**I3. The selection** (`selection`). Each prints exactly the tasks in its comment:

```sh
tasks                                      # :build-logic:test
tasks -PtestLevel=component                # :build-logic:componentTest
tasks -PtestLevel=integration              # :build-logic:integrationTest
tasks -PtestLevel=deterministic            # :build-logic:deterministicTest
tasks -PtestLevel=component,integration    # :build-logic:componentTest, then :build-logic:integrationTest
tasks -PtestLevel=gating                   # :build-logic:gatingTest, which passes with no test in it
```

Against the before-state, a component selection now runs `build-logic`'s component tests, and a deterministic one no
longer runs the others.

**J3. The binding probe** (`binding-probe`). A failing component test fails `check` when the component set is selected, and
not when only the deterministic set is:

```sh
sed -i 's/has no \$kind/has no such $kind/' "$K"
./gradlew check --dry-run --no-configuration-cache -PtestLevel=component 2>&1 \
  | grep -F "Execution failed for task ':build-logic:componentTest'"            # one line
./gradlew check --dry-run --no-configuration-cache -PtestLevel=deterministic   # BUILD SUCCESSFUL
cp "$S/Catalog.kt.orig" "$K" && cmp "$K" "$S/Catalog.kt.orig"
```

**K3. The configuration cache** (`configuration-cache`). The new wiring of `check` is stored and reused:

```sh
rm -rf .gradle/configuration-cache
./gradlew --configuration-cache check --dry-run -PtestLevel=component 2>&1 | grep -E 'Configuration cache entry (stored|reused)'
./gradlew --configuration-cache check --dry-run -PtestLevel=component 2>&1 | grep -E 'Configuration cache entry (stored|reused)'
```

The first prints `stored` and the second `reused`, with no configuration-cache problem report in either output.

**F3. The full build** (`full-build`).

```sh
rm -rf build/test-results build-logic/build/test-results
./gradlew build --console=plain 2>&1 | tee "$S/build3.txt"
grep -F 'BUILD SUCCESSFUL' "$S/build3.txt"
grep -E '^> Task :build-logic:([a-z0-9]+Test|test)( |$)' "$S/build3.txt"         # :build-logic:test, and no other
for t in jvmTest jsNodeTest wasmJsNodeTest; do printf '%s ' "$t"; count "build/test-results/$t"; done
printf 'build-logic '; count build-logic/build/test-results/test
```

reads `jvmTest 406`, `jsNodeTest 354`, `wasmJsNodeTest 354` and `build-logic 26`.

**L3. The change set** (`change-set`). `git status --porcelain -uall` lists, for step 3, `CHANGELOG.md`, `README.md`,
`gradle/libs.versions.toml`, `build-logic/build.gradle.kts`, `TestLevels.kt`, `generaltools.test-sets.gradle.kts`,
`ParseTestLevelsTest.kt`, the four new test classes, this folder's `plan.md`, `consequences.md` and
`superseded/plan-2026-12-06.md` (and `final-implementation.md`, once a deviation is recorded), and nothing else besides
the board files. `Catalog.kt`, `Rehearsal.kt` and the publishing convention are not listed: the probes left nothing behind.

**Order of work.**

1. Take the before-state above (`before-state`).
2. Add the catalog's `mockk` entries and the `testImplementation(libs.mockk)` line (`mockk`); register the set tasks in
   `build-logic/build.gradle.kts` (`set-tasks`); add `buildLogicTestTasks`, its test class and the test-set convention's
   change, with `ParseTestLevelsTest`'s two tests beside them (`binding`); add `CatalogTest` (`catalog-tests`); add
   `SharedRehearsalCleanupTest` and `RehearsalWiringTest` (`rehearsal-tests`); update `README.md` and `CHANGELOG.md`
   (`documents`).
3. Run B3, P3, I3, J3, K3, F3 and L3, in that order.

**Observed in a scratch copy of the target layout** (the parent research; Gradle 9.0.0, KGP 2.4.21, Dokka 2.3.0, vanniktech
0.37.0; nothing published): moving the single module's configuration into a catalog and conventions left all eight POM and
module files byte-identical, jar and klib hashes included; Dokka's javadoc jars changed only the javadoc jars; the repository's
KDoc generated without a warning; a broken link failed the module's Dokka task. Not run there: the web test tasks, signing,
and `build-logic`'s own tests beside Dokka and the publishing plugin; this proof runs each.

## Risks & edge cases

- **Breaking changes.** None for a consumer: step 1 publishes identical files, step 2 changes four javadoc jars, step 3
  publishes nothing new. For the maintainer: `./gradlew build` now compiles `build-logic` and runs its tests, a minute or
  two on a cold cache; the version is set in `gradle.properties`, not the script (the README says so); from step 3 a
  selection by `-PtestLevel` runs `build-logic`'s tests of the selected sets too, which take seconds.
- **A renamed `build-logic`.** `gradle.includedBuild("build-logic")` throws `UnknownDomainObjectException` at configuration if
  the included build's name changes. The settings keep the directory name; a rename changes the settings and the convention
  together.
- **The seven set names are written twice.** `build-logic`'s build script lists them as the test-set convention does,
  because a build script cannot read its own build's sources. A set added to the convention and not to the build
  script fails every run that selects it, with `Task with path ':<set>Test' not found in project ':build-logic'.`; one
  added to the build script alone is a task that no selection reaches. The comment beside each list names the other.
- **`build-logic`'s tests that sit outside the set packages** run in `:build-logic:test` and in no set's task, so a
  selection never reaches them. Every test of `build-logic` sits in `com.spartanlabs.testing.<set>`, as the named test
  sets require of every test.
- **MockK's agent.** The JVM warns, on the test's standard error, that MockK's agent was loaded dynamically and that a
  future release will disallow it by default (JDK 23 here). The tests pass; a JDK that disallows it would fail
  `CatalogTest` until the test task loads the agent at start.
- **Dokka needs the Kotlin plugin in its classloader.** In this single-project build Dokka and the Kotlin plugin both load from
  `build-logic`'s classpath; the module split's root aggregator applies both Kotlin plugins with `apply false` for the same
  reason (assumption 5).
- **`failOnWarning` from here on.** A broken KDoc link in any later unit fails every task that builds a javadoc jar. CI does
  not run Dokka until #19, so a unit's own Dokka run, or at the latest the release rehearsal, catches it.
- **The Dokka run reads the KDoc of `jvm-logging` (#20).** The first run is the confirmation of parent assumption A24; the
  corrections, if any, are comment-only and their own commit.
- **The rehearsal deletes `build/rehearsal-repo`.** That is its purpose and it deletes nothing else; a rehearsal that is
  still wanted is copied away first. The task runs for every invocation that publishes to the repository, `publish` included.
- **Signing.** The rehearsal is always signed, and `3.0.0` needs the keyring-file properties, so it cannot run without the
  maintainer's keys and cannot run in CI. `./gradlew checkSigningConfiguration` is the first diagnostic if signing fails.
- **The shared cleanup is registered on the root project.** With the module split's three modules each applying the
  publishing convention, one task still exists; a task for each module would empty the directory while another module's
  publications were in it.
- **Configuration cache.** The conventions use `configureEach`, `named` and `register`, no `afterEvaluate`; script-level
  values are captured only in configuration-time lambdas, and the cleanup's action captures a `File`. The research stored and
  reused an entry with the same wiring. Check K stores and reuses an entry for step 1's build on `checkKotlinAbi`, K2 for
  step 2's cleanup task and Dokka's task, and K3 for step 3's wiring of `check`.
- **Platform differences.** The proof runs on Windows with Gradle on JDK 23; CI runs Linux on Temurin 17 (assumption 7).
  `build-logic`'s `test` runs on whichever JVM runs the daemon; JUnit 5.14.5 needs Java 8.
- **Cross-repo impact.** None. No published file other than the javadoc jars differs, so no consumer (MyGameTools,
  MyGameClient) sees a change. WebTools' and MyGameTools' own `build-logic` builds are not touched.

## Version control

- **Branch:** `feat/issue-25-convention-plugins`, already cut from `feat/issue-7-kotlin-multiplatform`. One pull request
  targets that integration branch, not `master`.
- **Commits, in order, one per step.** Each is made from the tree its check leaves, so each commit is a state that was built
  and checked. Steps 1 and 2 share eight files (the catalog, `gradle.properties`, `README.md`, `CHANGELOG.md`,
  `build-logic/build.gradle.kts`, `GeneralToolsBuild.kt` and both edited conventions), so the step-1 commit is made before
  step 2's first edit; it cannot be cut out of the finished tree afterwards. Steps 2 and 3 share four (the catalog,
  `README.md`, `CHANGELOG.md` and `build-logic/build.gradle.kts`), so the step-2 commit is made before step 3's first
  edit, for the same reason, and from step 2's files alone: `ParseTestLevelsTest.kt` and this `plan.md` belong to step 3
  and stay out of it, whenever they change.
  1. Once `conventions-check` passes, before step 2 starts: `build: keep the shared build configuration in convention
     plugins`, with `build-logic/` (the nine files), the catalog, `settings.gradle.kts`, `build.gradle.kts`,
     `gradle.properties`, `README.md`, `CHANGELOG.md` and this `plan.md`, so `git log --follow` binds the plan to the change.
  2. Only if Dokka's first run reports warnings, once their check passes ([step 2, order of work 4](#step-2-the-api-reference)),
     before the switch: `docs: correct the KDoc that Dokka reports`, with the corrected source files alone; step 2's other
     edits stay uncommitted. No CHANGELOG entry.
  3. The rest of step 2, once `api-reference-check` passes, before step 3 starts: `build: generate the javadoc jars with
     Dokka and define the rehearsal repository`, with the catalog, `gradle.properties`, the `build-logic` files of step 2
     (`Rehearsal.kt` new), `README.md` and `CHANGELOG.md`.
  4. Once `build-tests-check` passes: `build: run build-logic's tests by test set and test its helpers`, with the catalog,
     `build-logic/build.gradle.kts`, `TestLevels.kt`, `generaltools.test-sets.gradle.kts`, the four new test classes,
     `ParseTestLevelsTest.kt`, `README.md`, `CHANGELOG.md` and this `plan.md`, so `git log --follow` binds the plan's
     step 3 to the change.
- **This folder's other documents.** `consequences.md`, `superseded/plan-2026-12-06.md`, and `final-implementation.md`
  once a deviation is recorded, are committed with the board updates after these commits, not in them.
- **No version moves.** The landing into the integration branch releases nothing; `3.0.0` is released once, at the release
  landing.
- **Closing the issue.** A pull request into a branch other than the default branch closes no issue through its keywords,
  so #25 is closed when the pull request merges, with a resolution comment that links it, as #24, #20 and #26 were.
- **Files kept out of the commits.** The working tree also holds work-board files that the board tooling generates:
  `plan.json`, `plan.js` and `dashboard.html` in this folder and in `24-version-catalog/` and `docs/plans/7-kotlin-multiplatform/`,
  and `board.json`, `board.js` and `index.html` in `docs/plans/`. They are committed with the board updates, not with this
  change; of this folder, only `plan.md` rides in these commits.

## Interfaces with sibling units

- **`version-catalog` (#24, landed).** This unit reads and adds catalog entries; renaming any of them touches each reader.
  - *Reads, through the string API, in `generaltools.kotlin-multiplatform-library`:* the version `kotlin-floor` (the language
    and API pin, derived by `substringBeforeLast('.')`, moved with the pins), and the libraries `kotlin-stdlib-floor` and
    `logback-classic`.
  - *Reads, through the generated accessors, in the module script:* the libraries `kotlin-logging`, `slf4j-api` and
    `commons-io`.
  - *Reads, as `build-logic` dependencies in `build-logic/build.gradle.kts`:* the plugin aliases `kotlin-multiplatform` and
    `vanniktech-maven-publish`, and in step 2 `dokka`; the root script no longer reads a plugin alias.
  - *Adds:* the version `junit` and the libraries `junit-bom`, `junit-jupiter` and `junit-platform-launcher` (step 1); the
    version `dokka` and the plugin alias `dokka` (step 2); the version `mockk` and the library `mockk` (step 3). It brings
    the catalog's header comment up to date with its three readers.
  - *Leaves:* the toolchain resolver's literal in `settings.gradle.kts` and its two sentences (the catalog header's and the
    README's), which `java-floor` removes.
- **`jvm-logging` (#20, landed).** The Dokka run with `failOnWarning` reads the KDoc that unit added to `MiscJvm.kt` and
  `UserActions.kt`, the first reading of parent assumption A24. A correction, if any, is comment-only and is its own commit.
- **`kotlin-logging-version` (#26, landed).** The module script keeps `implementation(libs.kotlin.logging)` in `commonMain`,
  on the catalog's one exact version; nothing else of it moves.
- **`java-floor` (#23, next).** It meets this unit at these places:
  - *The constant:* `GeneralToolsBuild.JAVA_FLOOR` (`const val JAVA_FLOOR: Int = 17`) in
    `build-logic/src/main/kotlin/com/spartanlabs/generaltools/build/GeneralToolsBuild.kt`, package
    `com.spartanlabs.generaltools.build`. The multiplatform convention reads it into `val jvmFloor`.
  - *Where the three current uses sit, in `generaltools.kotlin-multiplatform-library.gradle.kts`:* `jvmToolchain(jvmFloor)` is
    the first line of `kotlin {}` (java-floor removes it); `jvmTarget.set(JvmTarget.fromTarget(jvmFloor.toString()))` sits in
    `jvm { compilerOptions { ... } }` under `//region Targets` (java-floor adds `-Xjdk-release` at the same value beside it,
    inside the `jvm` target); the by-hand `attributes { attribute(TargetJvmVersion.TARGET_JVM_VERSION_ATTRIBUTE, jvmFloor) }`
    sits in the same block (kept, now asserted by the guard).
  - *What java-floor adds to `build-logic`:* the registration entry point, a plain Kotlin file beside `Catalog.kt` in
    `com.spartanlabs.generaltools.build`, called from the convention's `jvm` target, and `verifyJavaFloor` registered into
    `check` (which exists, because `generaltools.test-sets` applies `lifecycle-base`).
  - *Its tests of `build-logic` code* go under `build-logic/src/test/kotlin/com/spartanlabs/testing/<set>/generaltools/build/`,
    in the set their kind of test belongs to. That set's task, `:build-logic:<set>Test`, `:build-logic:test` and `check`
    then run them with no change to the build; JUnit 5, MockK and `ProjectBuilder` are already on the test classpath.
  - *What it removes elsewhere:* the toolchain resolver's plugin block in `settings.gradle.kts` (the root settings now also
    hold `pluginManagement { includeBuild("build-logic") }`, which stays and stays first), the settings comment above it, the
    catalog header's and the README's sentences that name the resolver, and the README's toolchain sentence at the top of
    Build & test. After it, no dependency or plugin version is left outside the catalog.
- **`module-split` (#21).** It inherits this layout and meets it at these places:
  - *The JVM-library convention* is one more precompiled script in the same directory, named in the same pattern
    (`generaltools.kotlin-jvm-library`), with the same composition as the multiplatform one: the Kotlin/JVM plugin, then
    `generaltools.published-library`, then `generaltools.test-sets`. Its `kotlin-jvm` plugin alias goes in the catalog's
    `[plugins]`, and its marker dependency in `build-logic/build.gradle.kts` is one line beside the existing three,
    `implementation(libs.plugins.kotlin.jvm.marker())`. The pins' derivation stays inline in the multiplatform convention
    while it has one reader; the JVM convention is its second, and the two can share it as a plain Kotlin function in
    `com.spartanlabs.generaltools.build`.
  - *Test sets:* both library conventions apply `generaltools.test-sets`. Applied more than once in a build, every
    module's `check` depends on the same tasks of `build-logic` (`:build-logic:test`, or `:build-logic:<set>Test` for each
    selected set), each of which runs once, and its lifecycle line `Test levels selected: [...]` is then printed once for
    each library module.
  - *The root aggregator* has its own name, applies both Kotlin plugins with `apply false`, applies Dokka, aggregates with
    `dokka(project(...))` and sets its own `failOnWarning`; the two page-count checks (the root aggregate's, the umbrella
    jar's) arrive with the split. The root then applies no convention: its script becomes the aggregator, and the module's
    lines of this unit move to the core module's script, with that module's own coordinates.
  - *The umbrella* applies `java-library` and `generaltools.published-library`, and its own script names
    `JavadocJar.Dokka(GeneralToolsBuild.DOKKA_PUBLICATION_TASK)` as its javadoc jar in its own `configure(...)`, reading the
    constant, which is public for this reason. Its sources jar, folded from both library modules, is the split's own.
  - *The release set* is added to `GeneralToolsBuild` as its own constants.
  - *The component-set assertion* reads the rehearsal directory under the root project's build directory. The name and the
    directory are `GeneralToolsBuild.REHEARSAL_REPOSITORY_NAME` (`rehearsal`) and `GeneralToolsBuild.REHEARSAL_DIRECTORY`
    (`rehearsal-repo`, relative to the root project's `build/`); a root script, compiled as another Kotlin module, reads the
    constants and resolves the directory itself.
  - *The one shared delete task:* `deleteRehearsalRepository` (`GeneralToolsBuild.REHEARSAL_CLEANUP_TASK`) is already
    registered on the root project by whichever project first applies `generaltools.published-library`, and every
    publish-to-rehearsal task of every module depends on it. The split must keep it one task for all three modules,
    never one per module, because a task per module would empty the shared directory while another module's
    publications were in it. Nothing in the split needs to change for that, and `SharedRehearsalCleanupTest` and
    `RehearsalWiringTest` hold the build to it on a root project with two child projects.
  - *`mavenPublishing {}`:* each module declares its own `coordinates(...)`, its POM name and description; the group and
    version stay in `gradle.properties`.
  - *Dokka's mode and `failOnWarning`* are set once (`gradle.properties` and the publishing convention); the aggregate's own
    `failOnWarning` is the root script's.
- **`built-units-review` (#30).** It audits `build-logic`'s five test classes against the named test sets, all on JUnit 5
  under `build-logic/src/test/kotlin/com/spartanlabs/testing/<set>/generaltools/build/`, each set run by its own task:
  `CatalogTest` in the component set, on MockK; `SharedRehearsalCleanupTest` and `RehearsalWiringTest` in the integration
  set, on `ProjectBuilder`; `ParseTestLevelsTest` and `BuildLogicTestTasksTest` in the deterministic set. It reviews the
  KDoc and comments of the new `build-logic` files against the documentation standard, and the README's Build & test text.
- **`release` (#31).** It uses the rehearsal task `publishAllPublicationsToRehearsalRepository` (the full name; never `publish`)
  and the directory `build/rehearsal-repo` under the root project. It rewrites the README's Releasing section: this unit
  corrects only its step 1 (the version is set in `gradle.properties`). It folds the two CHANGELOG entries of this unit, the
  `Changed` one (the build move) and the `Added` one (the API reference and the rehearsal task), into the `[3.0.0]` section.
- **Neighbouring issues.** #19 (the Dokka job in CI, the site, the branding) builds on the publishing convention's Dokka
  application and `failOnWarning` and on `DOKKA_PUBLICATION_TASK`; it is the first thing that runs Dokka in CI. #22 (the
  import regrouping) leaves the new `build-logic` files alone: they are written to the grouping already.

## Sequencing & follow-ups

- **Order.** Step 1, then step 2, then step 3, in one pull request: step 3 tests what the first two built, the rehearsal
  wiring among it. The catalog came first (#24) because `build-logic` reads it; this unit comes before `java-floor` because
  the floor's constant and its guard live in `build-logic`.
- **Landing.** The pull request lands into the integration branch and moves no version. `java-floor` (#23) starts from it.
- **Follow-ups this unit leaves, each named:**
  - the Dokka job in CI, the site and the branding (#19);
  - the Java floor's mechanics (#23);
  - the JVM-library convention, the Dokka aggregate, the page-count checks, the release set and the component-set assertion
    (#21);
  - folding this unit's CHANGELOG entries into `[3.0.0]` (#31).
- **Follow-ups this unit takes in.** From #24: the `dokka` version and plugin alias, the string-API reads of `kotlin-floor`,
  `kotlin-stdlib-floor` and `logback-classic`, and the language pin's derivation moved with the pins. From #20: the Dokka run
  with `failOnWarning` that reads its KDoc.

## Considerations

None. Every call this plan makes follows from the parent architecture or is a mechanical consequence of it.
