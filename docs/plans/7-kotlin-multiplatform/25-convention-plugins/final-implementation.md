# Final implementation: keep the shared build configuration in convention plugins (#25)

The as-built record of
[SpartanLaboratories/GeneralTools#25](https://github.com/SpartanLaboratories/GeneralTools/issues/25). It states what was
built, where the build departs from [`plan.md`](plan.md), the measurements that show it holds, and the acceptance of
each requirement. What the change does to its surroundings and what it leaves open is in
[`consequences.md`](consequences.md); this record does not repeat it.

The branch is `feat/issue-25-convention-plugins`, cut from `feat/issue-7-kotlin-multiplatform` at `1f95fd8`, and it lands
into that branch. The three steps landed in order, one commit each: the conventions in `40535bc`, the API reference and
the rehearsal repository in `6139d73`, and the tests of `build-logic` by test set, with the plan, in `3eb549b`. The
comment and KDoc text that the last reading of section 2 describes came after `3eb549b`. Dokka's first run reported no
warning, so no commit corrects the library's KDoc.

## 1. What was built

Each file is as [`plan.md`](plan.md#file-by-file-changes) gives it, except where section 2 says otherwise. Each file the
plan gives whole matches its text line for line at its step's commit, apart from the three test classes that the first
and third readings of section 2 change.

- **The included build.** `settings.gradle.kts` includes `build-logic` under `pluginManagement`, ahead of the toolchain
  resolver, whose version stays a literal there. `build-logic/settings.gradle.kts` imports the catalog as `libs`.
  `build-logic/build.gradle.kts` applies `kotlin-dsl`, turns the catalog's three plugin aliases into its dependencies,
  takes JUnit 5 through its BOM and MockK as test dependencies, and registers a test task for each of the seven test
  sets, `<set>Test`, beside `test`.
- **The plain Kotlin**, in `com.spartanlabs.generaltools.build`: `GeneralToolsBuild`, the shared constants (the Java
  floor, the Dokka task's name, and the rehearsal repository's name, directory and cleanup task); `Catalog` and
  `Project.catalog`, the catalog read through its string API, failing with the alias and the catalog file on a miss;
  `TestLevels.kt`, with `testLevels`, `parseTestLevels` and `buildLogicTestTasks`; `Rehearsal.kt`, with
  `rehearsalDirectory` and `sharedRehearsalCleanup`. Everything but `GeneralToolsBuild` is `internal`.
- **The three conventions.** `generaltools.published-library` holds Maven Central, signing, the shared POM, Dokka with
  `failOnWarning` on every Dokka publication, and the rehearsal repository, with the shared cleanup ahead of every task
  that publishes to it. `generaltools.kotlin-multiplatform-library` applies the other two and holds the Kotlin pins, the
  targets, `explicitApi()`, `abiValidation()`, the `kotlin-stdlib` split, the test dependencies, the JUnit Platform, the
  Java floor's three uses, and the platform line with Dokka's javadoc jar. `generaltools.test-sets` holds `-PtestLevel`
  and makes `check` depend on `build-logic`'s `:test` when no set is selected, and on `:<set>Test` for each selected set.
- **The module.** `build.gradle.kts` applies the multiplatform-library convention and keeps kotlin-logging, slf4j-api and
  commons-io, its coordinates, and its POM name and description. `gradle.properties` holds the group, the version
  `3.0.0` and Dokka's V2 mode.
- **The catalog** gains the `dokka` version and plugin alias, `junit`, `junit-bom`, `junit-jupiter`,
  `junit-platform-launcher` and `mockk`, and its header says how the module scripts, the conventions and `build-logic`'s
  build script each read it.
- **The tests of `build-logic`**, twenty-nine in six classes, each in the package of its set:

  | Set | Class | Tests |
  |---|---|---|
  | component | `CatalogTest` | 6 |
  | integration | `RehearsalWiringTest` | 4 |
  | integration | `SharedRehearsalCleanupTest` | 5 |
  | integration | `TestSetPackagesTest` | 1 |
  | deterministic | `ParseTestLevelsTest` | 10 |
  | deterministic | `BuildLogicTestTasksTest` | 3 |

- **The documents.** The README's Build & test section and its Releasing step 1, and two entries under `[Unreleased]` in
  `CHANGELOG.md`, the API reference and the rehearsal under `Added` and the conventions under `Changed`, as
  [Documentation impact](plan.md#documentation-impact) gives them.

CI (`.github/workflows/Build.yml`), the Gradle wrapper, the library's sources and tests, `api/`, `kotlin-js-store/`,
`.gitignore` and `.gitattributes` are as at `1f95fd8`.

## 2. Deviations

Four readings depart from the plan.

### The rehearsal tests on a root project that publishes

- **Plan:** [Step 3](plan.md#step-3), whose `SharedRehearsalCleanupTest` (four tests) and `RehearsalWiringTest` (three)
  ask for the cleanup and apply the publishing convention from child projects only; [Tests](plan.md#tests), seven
  integration tests and twenty-six in all.
- **What differs:** each class holds one test more. In `SharedRehearsalCleanupTest`, `the root project and a child that
  ask get one task, registered on the root project` has the root project ask first and a child second; both get the one
  `Delete` task, registered on the root project. In `RehearsalWiringTest`, `a root project that applies the convention
  itself publishes to its own rehearsal directory, after the cleanup` applies the convention and the same `probe`
  publication to a single-project root of its own: its rehearsal repository is its own `build/rehearsal-repo`, and its
  publish-to-rehearsal task depends on the cleanup. The class's helper that applies the convention takes any project, and
  one helper reads a project's rehearsal repository for both tests that need it. With the next reading's test, the
  integration set holds ten tests, not seven, and `build-logic` twenty-nine, not twenty-six.
- **Why:** this build applies the publishing convention to its root project, where `rootProject` is the project itself,
  so the cleanup is registered on the project that publishes. The planned tests cover the shape the module split brings, a
  root project with published children; these two hold the build to the shape it has until then.
- **Based on:** [Requirements](plan.md#requirements), 8 and 9, and the architecture's
  [S16](../architecture.md#s16-publication-proof-and-release-set), which put the rehearsal repository under the root
  project's build directory for every project that applies the publishing convention.

### A test of where the tests sit

- **Plan:** [Risks & edge cases](plan.md#risks--edge-cases), "`build-logic`'s tests that sit outside the set packages",
  which leaves such a class to run under `:build-logic:test` alone, with nothing to report it; [Step 3](plan.md#step-3),
  which adds no test of it.
- **What differs:** `TestSetPackagesTest`, in the integration set, asserts that every top-level class among
  `build-logic`'s compiled test classes sits under `com.spartanlabs.testing.<set>.` for one of the seven sets of
  `testLevels`. It reads each class's name from the `this_class` entry of the class file's constant pool, not from the
  file's path, and finds the directory through its own class's code source, so neither the test nor the build script
  names a path. It also asserts that it finds itself, so an empty or wrong directory cannot pass for a clean one. No build
  file changed for it.
- **Why:** each set's task passes when its filter matches nothing, so a class outside every set's package fails no task:
  it runs under `test` and under no set's task, and no selection reaches it. On a file system that ignores case, a class
  whose package is wrongly cased, `testing.Deterministic` for instance, compiles into the directory of the rightly cased
  one, where its path reads as correct; the test run then loads it by the name its path spells, which is not its own, and
  drops it without a failure, so it runs under `test` neither. Reading the declared name catches both cases.
- **Based on:** the research's pitfall on an empty test source set
  ([`build-logic-tests.md`, section 5](research/build-logic-tests.md#5-pitfalls-and-regrets)), under which a package
  mistyped off the discovery path fails `build`. That holds while `build-logic` has one test class. With six classes, and
  set tasks that pass when nothing matches, it fails nothing.

### One list of the seven sets

- **Plan:** [The build's own tests (step 3)](plan.md#the-builds-own-tests-step-3) and
  [Failure paths](plan.md#failure-paths-mutability-and-visibility), which keep the seven names in the test-set convention
  and again in `build-logic`'s build script; [Step 3](plan.md#step-3), whose convention keeps its own list with a comment
  naming the build script, whose build-script comment names the convention's list, and whose `BuildLogicTestTasksTest`
  writes the seven sets and their tasks out again; [Risks & edge cases](plan.md#risks--edge-cases), "The seven set names
  are written twice".
- **What differs:** `testLevels`, an `internal` list in `TestLevels.kt` in the same order, is the one list in
  `build-logic`'s sources. The test-set convention passes it to `parseTestLevels`, `BuildLogicTestTasksTest` maps it to
  the tasks it expects, and `TestSetPackagesTest` takes the set packages from it. The convention's own list is gone. A
  line comment above `testLevels` names the build script's list, and the build script's comment names `testLevels`.
  `-PtestLevel` accepts the same names in the same order, and its failure text is unchanged.
- **Why:** with three readers in `build-logic`'s sources, one list keeps the names the convention accepts, the tasks the
  mapping's test expects and the packages the package test accepts from drifting apart. A build script cannot read its
  own build's sources, so the build script's list stays the second copy.
- **Based on:** the architecture's [S12](../architecture.md#s12-build-logic), which puts the parsing of `-PtestLevel`
  in plain Kotlin beside the conventions; the list it parses against now sits there too.

### The comments and KDoc of `build-logic`

- **Plan:** the comment and KDoc text that [File-by-file changes](plan.md#file-by-file-changes) quotes. In
  [Step 1](plan.md#step-1): the KDoc of `GeneralToolsBuild`, of `Catalog` and its two lookups, and of `parseTestLevels`,
  and the multiplatform convention's comments on its plugins and on `explicitApi()`. In [Step 2](plan.md#step-2): the
  KDoc of `sharedRehearsalCleanup` and the publishing convention's comment on the rehearsal repository. In
  [Step 3](plan.md#step-3): the build script's comment on the set tasks and the KDoc of `buildLogicTestTasks`.
- **What differs:**
  - Each KDoc states its contract without the reasons behind it. `Catalog` reads "looked up by alias; a lookup that
    misses fails naming the alias it missed", gains `@param delegate` and a summary line on each lookup, and each
    `@throws` says that the message names the alias and the catalog file. `parseTestLevels`' `@return` ends "never
    thrown". `sharedRehearsalCleanup` no longer says why it is one task.
  - `GeneralToolsBuild`'s KDoc calls its members compile-time constants that the conventions and module scripts can read,
    in place of saying that module scripts read them.
  - The publishing convention's rehearsal comment says that a rehearsal's publications are signed like every publication,
    so a rehearsal needs the signing properties though it uploads nothing.
  - In the multiplatform convention, the comment on the plugins says what holds: `configure(...)` needs the Kotlin plugin
    applied, and the plugins block applies it before the body runs. The comment on `explicitApi()` drops its reason. A
    new comment above the web stdlib says the web targets take the compiler's stdlib, which their compilers require, and
    common code keeps the floor's.
  - `build-logic/build.gradle.kts` opens with a comment on what the build holds and how the main build includes it, and
    its comment on the set tasks names the main build's `check`.
  - `buildLogicTestTasks`' KDoc names the `check` of a project that applies `generaltools.test-sets`, and `testLevels`'
    note on the build script's list is the line comment of the previous reading.
  - `TestSetPackagesTest` names each constant-pool tag it skips.

  Only comments and KDoc changed.
- **Why:** a KDoc states what a declaration does, takes, returns and throws, and a line comment says what holds where it
  stands; why the code has its shape is the design's to say ([Design](plan.md#design)). Two statements were also not
  true of the build: no module script reads `GeneralToolsBuild` yet, the module split's umbrella being the first, and a
  rehearsal that uploads nothing still signs.
- **Based on:** the organization's
  [documentation levels](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/README.md),
  level 1.

## 3. Measurements

Each reading was taken in the main checkout on Windows 11, with Gradle 9.0.0 launched on JDK 23.0.2 and the 17 toolchain
compiling and running the library's JVM tests, in the order of [the proof](plan.md#the-proof): the checks of each step on
that step's tree, and the readings listed under *After `3eb549b`* on the trees that followed it, two of them on the tree
as it stands, with the comment and KDoc text of section 2. The comparisons' outputs were kept in a directory outside the
repository.

- **Step 1** ([the conventions](plan.md#step-1-the-conventions)).
  - Before the first edit, `./gradlew :build-logic:test` failed: `project 'build-logic' not found in root project
    'GeneralTools'`.
  - C: the resolved graph (`./gradlew dependencies`) is byte-identical before and after.
  - D: the generated POM and module file of each of the four publications, eight files, are byte-identical to the
    baseline's, read on the copy kept at step 2's before-state: step 1's build with Dokka applied and the javadoc jars
    still empty, so applying Dokka changed none of them either.
  - E: `checkKotlinAbi` passed, and `api/` and `kotlin-js-store/` are as at `1f95fd8`.
  - F: `./gradlew build` succeeded.
  - G: `-PtestLevel=deterministic,e2e` printed `Test levels selected: [deterministic, e2e]` and ran `jvmTest`,
    `jsNodeTest` and `wasmJsNodeTest`.
  - H: `-PtestLevel=nope,other` fails while `generaltools.test-sets` is applied, with the baseline's text, byte for byte:
    `Unknown -PtestLevel [nope, other]; expected a comma-separated subset of [gating, component, integration,
    deterministic, e2e, nonfunctional, uat]`.
  - K: `checkKotlinAbi` under the configuration cache stored an entry, then reused it (679 ms).
- **Step 2** ([the API reference](plan.md#step-2-the-api-reference)).
  - Dokka's first run, `dokkaGeneratePublicationHtml` under `failOnWarning`, reported no warning and succeeded.
  - W: a throwaway source file linking a type that does not exist failed the task, `Couldn't resolve link:
    [NoSuchTypeAnywhere]` and `Failed with warningCount=2 and errorCount=0`.
  - D2: the eight publication files are byte-identical to step 1's.
  - C2: the resolved graph is byte-identical before and after the switch of the javadoc jars; against step 1's, nothing
    is removed or changed, and every configuration added is one of Dokka's.
  - R: the rehearsal's dry run lists `:deleteRehearsalRepository` first, then the four
    `publish<Publication>PublicationToRehearsalRepository` tasks, and no task with `MavenCentral` in its name. The signed
    run printed `Rehearsal repository emptied:` with the root project's `build/rehearsal-repo`, signed the four
    publications and published them there; nothing was uploaded.
  - J2: the four javadoc jars of the rehearsal repository, `GeneralTools-3.0.0-javadoc.jar` and the `-jvm`, `-js` and
    `-wasm-js` ones, have one identical listing of 269 entries: `index.html` at the root, and under `-general-tools/` the
    pages of the three packages and of `Color`, `Point`, `Rectangle`, `TwoDoubles` and `AxisAlignedBox`. The four empty
    jars of the before-state held no page. The four javadoc jars in `build/libs` are byte-identical.
  - K2: `deleteRehearsalRepository dokkaGeneratePublicationHtml` with `--configuration-cache-problems=fail` stored an entry
    (1 s), then reused it (790 ms), with no problem; both runs printed the cleanup's line, found Dokka's task up to date
    and succeeded.
  - F2: `./gradlew build` succeeded.
- **Step 3** ([the build's own tests](plan.md#step-3-the-builds-own-tests)).
  - B3: each set's task runs its own set's tests and no others: `componentTest` 6 (`CatalogTest`), `integrationTest` 10
    (`RehearsalWiringTest` 4, `SharedRehearsalCleanupTest` 5, `TestSetPackagesTest` 1), `deterministicTest` 13
    (`BuildLogicTestTasksTest` 3, `ParseTestLevelsTest` 10). `gatingTest`, `e2eTest`, `nonfunctionalTest` and `uatTest`
    run no test and pass, and `test` runs all twenty-nine. None fails or is skipped.
  - A probe class outside every set's package failed `TestSetPackagesTest`, the one failure among the ten integration
    tests.
  - I3: `check` runs `:build-logic:test` with no selection, and `:build-logic:componentTest`, then
    `:build-logic:integrationTest`, under `-PtestLevel=component,integration`, each selection the tasks the plan lists. J3
    read as the plan gives it. `-PtestLevel=Component` fails with the unknown-set text naming `[Component]`.
  - K3: `check --dry-run -PtestLevel=component` stored an entry, then reused it.
  - F3: `./gradlew build` succeeded: `jvmTest` 406 tests in 49 classes, `jsNodeTest` 354 in 36, `wasmJsNodeTest` 354 in
    36, none failing or skipped.
- **After `3eb549b`.**
  - `dokkaGeneratePublicationHtml --rerun` under `failOnWarning` reported no warning and succeeded; the library's
    sources it reads are those of every step.
  - `check --dry-run -PtestLevel=integration` under the configuration cache stored an entry, then reused it, with no
    problem.
  - On the tree as it stands, `:build-logic:test` ran twenty-nine tests, none failing, and `-PtestLevel=deterministic,e2e`
    runs 19 tests in `jvmTest`, 18 in `jsNodeTest` and 18 in `wasmJsNodeTest`, none failing or skipped.
- **CI.** The `CI` workflow (`./gradlew build` on Linux with Temurin 17.0.21) passed on the pushes of `6139d73` and
  `3eb549b`, each running `:build-logic:test` with the library's tests and no Dokka task. On the push of `40535bc` it
  failed while resolving `build-logic`'s plugin classpath, Maven Central answering HTTP 429, Too Many Requests; the two
  later pushes, whose trees hold step 1's, built.

## 4. Acceptance

Each requirement is that of [`plan.md`](plan.md#requirements).

| # | Requirement | Result |
|---|---|---|
| 1 | The conventions | Met. `build-logic` is included under `pluginManagement` and holds the three conventions with the plain Kotlin beside them, as section 1 gives them. |
| 2 | The module keeps what is its own | Met. The root project applies `generaltools.kotlin-multiplatform-library` and keeps kotlin-logging, slf4j-api and commons-io, its coordinates, and its POM name and description; the group and the version are in `gradle.properties`. |
| 3 | No published file changes in step 1 | Met. Check D: the eight POM and module files are byte-identical; check C: the resolved graph is identical; check E: `checkKotlinAbi` passed, and `api/` and `kotlin-js-store/` are unchanged. |
| 4 | `-PtestLevel` behaves exactly as before | Met. Check H: the failure text is byte-identical, thrown while the test-set convention is applied; the lifecycle line is printed; `jvmTest`, `jsNodeTest` and `wasmJsNodeTest` run 406, 354 and 354 tests, and 19, 18 and 18 under `-PtestLevel=deterministic,e2e`. |
| 5 | The parsing has tests, and `check` runs them by set | Met. `ParseTestLevelsTest`, ten deterministic tests, holds the parser's rules. `./gradlew :build-logic:test` runs `build-logic`'s tests alone, and `./gradlew build` and CI run them with no workflow change. `check` depends on `:build-logic:test` with no selection and on `:build-logic:<set>Test` for each selected set (checks B3 and I3). |
| 6 | One catalog, read three ways | Met. The catalog holds the JUnit, Dokka and MockK entries; the conventions read it through `Catalog`, which names a missing alias; `build-logic`'s build script turns the three plugin aliases into its dependencies; the module script keeps the `libs` accessors. |
| 7 | The API reference | Met. Check J2: the four javadoc jars hold one identical listing of Dokka's pages. `failOnWarning` is set on every Dokka publication, and check W fails on a broken link. Dokka's first run reported no warning, so the library's KDoc is unchanged. Dokka is not part of `check`, and CI runs none of its tasks. |
| 8 | The rehearsal repository | Met. The `rehearsal` file repository is the root project's `build/rehearsal-repo`. Check R: the shared cleanup runs ahead of the four tasks that publish to it, and no task that uploads is in the graph; the signed rehearsal ran and uploaded nothing. |
| 9 | The helpers have tests | Met. `CatalogTest`, six component tests on MockK mocks, with the exact failure texts; `SharedRehearsalCleanupTest` and `RehearsalWiringTest`, nine integration tests on `ProjectBuilder` projects with no keyring, two of them beyond the plan's (section 2). |
| 10 | Documents | Met. The README's Build & test section and Releasing step 1, and the two `[Unreleased]` entries of `CHANGELOG.md`, as section 1 gives them. |
| 11 | Nothing else | Met. CI, the wrapper, the library's sources and tests, `api/` and `kotlin-js-store/` are as at `1f95fd8`. |
