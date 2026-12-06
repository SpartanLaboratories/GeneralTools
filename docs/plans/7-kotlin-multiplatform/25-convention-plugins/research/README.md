# Research: convention plugins and Dokka javadoc jars (#25)

The open points that
[SpartanLaboratories/GeneralTools#25](https://github.com/SpartanLaboratories/GeneralTools/issues/25) depends on, as
implementation questions under the parent design, [`../../architecture.md`](../../architecture.md) (unit 4,
`convention-plugins`; systems S12, S15 and S16). Everything the design settles at the systems level is read there. One
question needs evidence from outside this repository. The other implementation points are answered by the parent's
research, listed below, at the versions this build still uses: Gradle 9.0.0, the Kotlin Gradle plugin 2.4.21, Dokka
2.3.0 and the publishing plugin `com.vanniktech.maven.publish` 0.37.0.

## Questions

### 1. How does `build-logic` run JUnit 5 tests of its own on Gradle 9.0.0, and how does the main build's `check` run them?

The `-PtestLevel` parser becomes a plain function in the included `build-logic` build, and a test class in the
`deterministic` set holds its rules: blank entries are ignored, duplicates are dropped, and an unknown set is the
failure. `./gradlew build`, which is all CI runs, runs that test class through the module's `check`, by a dependency
that a convention plugin adds.

**Options to compare**

- The test dependencies:
  - the JUnit BOM as a platform, with `junit-jupiter` and `junit-platform-launcher` taking their versions from it;
  - `kotlin("test")`, which resolves `kotlin-test-junit5` at the Kotlin version that `kotlin-dsl` embeds, with the
    launcher beside it;
  - `junit-jupiter` and `junit-platform-launcher`, each with a version of its own.
- The JUnit version: the newest JUnit 5 release, or the 5.10.1 that the library's own JVM tests resolve today through
  `kotlin-test-junit5` 2.4.21.
- The wiring:
  - `check` depending on `gradle.includedBuild("build-logic").task(":test")`, from a precompiled script plugin;
  - any other mechanism that runs an included build's tests from the main build's `check`.

**Requirements an answer meets**

- Tests that run on the JVM use JUnit 5, and every test class sits in `com.spartanlabs.testing.<set>.<package>`.
- Every dependency version is written once, in `gradle/libs.versions.toml`. `build-logic` imports that catalog with
  `from(files("../gradle/libs.versions.toml"))`. The catalog holds no JUnit entry today.
- `build-logic` applies `kotlin-dsl`. Gradle 9.0.0 embeds Kotlin 2.2.0, and the build runs on JDK 17 in CI and on JDK 17
  to 24 elsewhere.
- The settings include `build-logic` through `pluginManagement { includeBuild("build-logic") }`.
- The build stays compatible with Gradle's configuration cache, which maintainers run with.
- `.github/workflows/Build.yml` does not change. It runs `./gradlew build` on Temurin 17.
- A maintainer can also run the test class on its own from the repository root.

**Evidence that would settle it**

- JUnit's release notes and published metadata for the newest JUnit 5 release, with its Java baseline and its
  support status.
- Gradle 9.0.0's documentation on the JUnit Platform launcher, and whether a test task fails without one.
- How JUnit's Gradle module metadata aligns the launcher's version with the BOM's.
- Gradle 9.0.0's documentation and source on `Gradle.includedBuild(name)` and the task references of a build included
  through `pluginManagement`, from the command line, from a build script and from a precompiled script plugin, under the
  configuration cache.
- Practice in comparable builds. The organization's WebTools build makes a module's `check` depend on
  `gradle.includedBuild("build-logic").task(":fixturesPublicationCheck")`, with `build-logic` included through
  `pluginManagement`, on Gradle 9.7.1.

**Findings:** [`build-logic-tests.md`](build-logic-tests.md).

## Verification results

Read again at their sources on 2026-12-05. Every load-bearing claim of
[`build-logic-tests.md`](build-logic-tests.md) holds, so none of them leaves the design inputs.

| # | Claim | Result |
|---|---|---|
| 1 | Gradle 9.0.0 needs an explicit `runtimeOnly` dependency on `junit-platform-launcher` for JUnit 5 outside test suites, and test suites manage the framework dependencies themselves | Holds |
| 2 | On Gradle 9.0.0, a test task with test sources and no filter fails when it discovers no tests | Holds; the same page names `failOnNoDiscoveredTests = false` as the way to turn it off |
| 3 | JUnit 5.14.5 recommends its BOM, with `junit-jupiter` and `junit-platform-launcher` taking their versions from it | Holds |
| 4 | JUnit's Gradle Kotlin starter at `r5.14.5` declares the same three lines | Holds |
| 5 | The `junit-bom` 5.14.5 module metadata constrains the launcher to 1.14.5 and `junit-jupiter` to 5.14.5 | Holds |
| 6 | `junit-jupiter` 5.14.5 endorses the BOM's strict versions and declares `org.gradle.jvm.version` 8 | Holds |
| 7 | A version catalog may hold a library without a version | Holds |
| 8 | JUnit 5.14.5 (2026-11-27) is the newest JUnit 5 release and came out after JUnit 6.1.3 (2026-08-07) | Holds; a 6.2.0 milestone (2026-11-15) is the only newer release, and no 5.x is newer than 5.14.5 |
| 9 | JUnit 5 requires Java 8 or newer at run time | Holds |
| 10 | JUnit 5.14.5 is a bug-fix release | Holds; it lists two platform fixes and one Jupiter fix |
| 11 | JUnit 5.14 eases the migration to JUnit 6 | Holds |
| 12 | JUnit 6 requires Java 17 and Kotlin 2.2 | Holds |
| 13 | Gradle 9.0.0 documents `Gradle.includedBuild(name)` and `IncludedBuild.task(path)` for task dependencies on an included build, the `:<included build>:<task>` command-line form, and plugin builds included inside `pluginManagement {}` | Holds |
| 14 | `Gradle.includedBuild(name)` returns the included build of that name and throws `UnknownDomainObjectException` when there is none | Holds |
| 15 | At Gradle `v9.0.0`, a build included through `pluginManagement` is among the builds `gradle.includedBuild(name)` searches | Holds |
| 16 | `JvmTestSuite.useJUnitJupiter(Provider<String>)` exists in Gradle 9.0.0 | Holds |
| 17 | Gradle 9.0.0 embeds Kotlin 2.2.0 and runs its daemon on Java 17 or newer | Holds |
| 18 | WebTools (`3cbbd37`, Gradle 9.7.1) declares the BOM, `junit-jupiter` and the launcher in `build-logic`, makes a module's `check` depend on an included-build task of `build-logic`, and does not run `build-logic`'s tests from `./gradlew build` | Holds; its dependency is guarded by `gradle.parent == null` and by a `build-logic` included build being present |

The facts about this repository that the question rests on were read from the repository: Gradle 9.0.0 with embedded
Kotlin 2.2.0 (`./gradlew --version`), the JUnit 5.10.1 that the library's `jvmTest` resolves through `kotlin-test-junit5`
2.4.21 (`./gradlew dependencies --configuration jvmTestRuntimeClasspath`), and a catalog with no JUnit entry.

**Did not hold in the build.** The wiring that [How `check` runs them](#how-check-runs-them) recommends, a dependency of
`check` on the whole of `:build-logic:test` when `-PtestLevel` is unset or names `deterministic`, keeps a selection to its
sets only while every test of `build-logic` is in the deterministic set. The build has `build-logic` tests in the
component and integration sets as well, so `check` depends on a task of `build-logic` for each selected set, and on
`:build-logic:test` only when none is selected
([`plan.md`, The build's own tests (step 3)](../plan.md#the-builds-own-tests-step-3)).

## Summary of findings

### `build-logic`'s own tests

- **What holds.** JUnit's BOM, taken as a platform, aligns `junit-jupiter` and `junit-platform-launcher`, so only the BOM
  carries a version, and a version catalog can name the other two without one. Gradle 9.0.0 no longer supplies the
  launcher, and a test task that discovers no tests fails. The newest JUnit 5 is 5.14.5, which needs Java 8 and so runs
  on every JDK the build runs on.
- **Recommended.**
  - The catalog takes the version `junit = "5.14.5"`, the library `junit-bom` on that version, and `junit-jupiter` and
    `junit-platform-launcher` with no version of their own.
  - `build-logic/build.gradle.kts` declares `testImplementation(platform(libs.junit.bom))`,
    `testImplementation(libs.junit.jupiter)` and `testRuntimeOnly(libs.junit.platform.launcher)`, and runs `test` on the
    JUnit Platform.
  - The test class asserts with JUnit Jupiter's `Assertions` on the parser's `getOrNull()`, `isFailure` and
    `exceptionOrNull()`. That fits a JVM-only build, so no `kotlin-test` is added there.
  - Evidence: [`build-logic-tests.md`](build-logic-tests.md) §3.1-3.3, §3.7, claims 1-12.
- **Not fitting.**
  - `kotlin("test")` in `build-logic` resolves at Kotlin 2.2.0, the version `kotlin-dsl` embeds, and so brings JUnit 5.10.1,
    a version no catalog entry names (§3.5).
  - JUnit 6 meets the build's Java and Kotlin baselines, but tests on the JVM use JUnit 5, and the library's own tests run
    on Jupiter 5.10.1. A later move is a change of the one catalog version.
  - Gradle's test-suite form, `useJUnitJupiter(libs.versions.junit)`, works, but it hides the BOM and the launcher inside
    Gradle, leaves the catalog no library entry to read, and has no precedent in the organization's builds (§3.6).

### How `check` runs them

- **What holds.** `gradle.includedBuild("build-logic").task(":test")` is Gradle's documented task reference into an
  included build. At Gradle 9.0.0 it reaches a build that the settings include through `pluginManagement`, from a
  precompiled script plugin, under the configuration cache (§3.4). `./gradlew :build-logic:test` runs the tests alone
  from the repository root.
- **Recommended.**
  - The test-set convention, which already reads `-PtestLevel`, makes `check` depend on that task. It applies
    `lifecycle-base` so that `check` exists on whatever applies it. `./gradlew build` and CI then run the tests with no
    workflow change.
  - It adds the dependency only when `-PtestLevel` is unset or selects the set that `build-logic`'s tests belong to,
    `deterministic`. A `-PtestLevel` run then still runs only the selected sets, because each set can be run, skipped or
    gated on its own.
  - The settings keep the included build's name, `build-logic`, which the reference names. A rename throws
    `UnknownDomainObjectException` at configuration.
- **Where sources differ.** WebTools runs the same reference from a module script, guarded by `gradle.parent == null`, to
  keep a heavy end-to-end check out of builds that include it. The guard does not fit here: this test takes seconds, a
  nested build ran it correctly (§3.4), and the guard would skip it silently whenever another build includes this one.

### What stays open

- No end-of-support statement for JUnit 5 was found. The only evidence the line is maintained is that 5.14.5 shipped.
- The scratch build behind §3.4 had `kotlin-dsl` and the Kotlin Gradle plugin in `build-logic`, but not Dokka or the
  publishing plugin. It ran on Windows with JDK 23. CI runs Linux with JDK 17.

## Answered by the parent's research

Each of these findings still describes the versions above, so it is cited and not researched again.

| Point | Finding |
|---|---|
| The `build-logic` layout: precompiled script plugins as entry points, plain Kotlin beside them, the catalog imported into `build-logic` and read through its string API, plugin aliases turned into `build-logic` dependencies, `pluginManagement { includeBuild }` | [`build-logic-and-version-catalog.md`](../../research/build-logic-and-version-catalog.md) §3.1-3.3, §6.1-6.3 |
| Dokka 2.3.0 in V2 mode (`V2Enabled`, with `noWarn`), `failOnWarning` on every Dokka publication, `JavadocJar.Dokka(...)` in the library convention's `configure(...)`, the same Dokka output in all four javadoc jars of the multiplatform module | [`build-logic-and-version-catalog.md`](../../research/build-logic-and-version-catalog.md) §3.4, §3.5, §6.4 |
| `group` and `version` read from `gradle.properties` reaching every POM | [`build-logic-and-version-catalog.md`](../../research/build-logic-and-version-catalog.md) §3.5, §6.2 |
| The test-set filter on every `AbstractTestTask`, the Node test tasks of `js` and `wasmJs` included | [`kmp-test-levels-and-names.md`](../../research/kmp-test-levels-and-names.md) F3, F6; [`build-logic-and-version-catalog.md`](../../research/build-logic-and-version-catalog.md) §3.7 |
| The conventions under the configuration cache; `kotlin-dsl` beside the Kotlin Gradle plugin 2.4.21 in `build-logic` | [`build-logic-and-version-catalog.md`](../../research/build-logic-and-version-catalog.md) §3.8 |
| The publication comparison, and why both sides are built at one checkout path | [`build-logic-and-version-catalog.md`](../../research/build-logic-and-version-catalog.md) §5 item 2, §6.6 |
| The rehearsal repository: a file repository named `rehearsal` under the root project's build directory, `publishAllPublicationsToRehearsalRepository`, the full Maven layout with signatures and checksums, and signing required for a version without `-SNAPSHOT`, with the keyring-file properties | [`published-shape-after-the-split.md`](../../research/published-shape-after-the-split.md) §5 item 10, §6.6; [`kmp-maven-central-publishing.md`](../../research/kmp-maven-central-publishing.md) F2, F3, F8 |
