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
