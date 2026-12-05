# Tests of `build-logic` on Gradle 9.0.0, and the `check` that runs them

- **Date read:** 2026-12-05. Gradle 9.0.0 (the wrapper), embedded Kotlin 2.2.0, `build-logic` included through
  `pluginManagement { includeBuild("build-logic") }`.
- **Evidence tiers.** **Consensus** = official documentation or published metadata. **Practice** = what a mature build
  visibly does. **Source-read** = read in Gradle's source at the `v9.0.0` tag. **Observed** = seen in a scratch build
  made outside the repository (a root build with a `build-logic` included build, a catalog imported with
  `from(files("../gradle/libs.versions.toml"))`, one precompiled script plugin, one plain Kotlin function and one JUnit 5
  test class), run with the Gradle 9.0.0 distribution, on JDK 23, with the configuration cache on.

## 1. Question

How does the included `build-logic` build run JUnit 5 tests of its own on Gradle 9.0.0, and how does the root build's
`check` (what `./gradlew build` and CI run) run them, from a convention plugin?

The answer has to meet these requirements:

- The `-PtestLevel` parser becomes a plain Kotlin function in `build-logic/src/main/kotlin`; a `deterministic` test class
  holds its rules (blank entries ignored, duplicates dropped, an unknown set is the failure), on JUnit 5, in
  `com.spartanlabs.testing.deterministic.<package>`.
- Every dependency version is written once, in `gradle/libs.versions.toml`, which `build-logic` imports as `libs`.
- `build-logic` is included through `pluginManagement { includeBuild }` and applies `kotlin-dsl`.
- The `check` dependency is added by a precompiled script plugin, so `.github/workflows/Build.yml` (`./gradlew build` on
  Temurin 17) does not change.
- The configuration cache stays usable.
- A maintainer can run the test class alone from the repository root.

## 2. Bottom line

- **Dependencies: the JUnit BOM from the catalog, as a platform, with `junit-jupiter` and `junit-platform-launcher` taking
  their versions from it.** The catalog gains one version, `junit`, and three libraries (`junit-bom`, `junit-jupiter`,
  `junit-platform-launcher`). The launcher line is not optional on Gradle 9.0.0: without it the `test` task fails with
  "Failed to load JUnit Platform" (observed). The BOM aligns the launcher (1.14.5) with Jupiter (5.14.5) (observed, and
  in the published metadata).
- **Version: JUnit 5.14.5**, the newest JUnit 5 release (2026-11-27), Java 8 baseline, so it runs on Temurin 17 and on JDK
  17 to 24. It replaces the 5.10.1 that `kotlin-test-junit5` brings: `kotlin("test")` in `build-logic` resolves
  `kotlin-test-junit5` at the embedded Kotlin 2.2.0, which brings JUnit 5.10.1 and launcher 1.10.1 (observed), a second,
  older JUnit with no entry in the catalog. JUnit 6 exists (6.1.3, 2026-08-07; Java 17 and Kotlin 2.2 baselines) and ran
  in the scratch build, but it is a new major version, and the organization's rule names JUnit 5.
- **Wiring: `tasks.named("check") { dependsOn(gradle.includedBuild("build-logic").task(":test")) }` in a precompiled script
  plugin works as written on Gradle 9.0.0, for a build included through `pluginManagement`.** Gradle documents exactly
  this API for task dependencies on an included build; in the `v9.0.0` source, `pluginManagement { includeBuild }` adds
  the build to the same list `gradle.includedBuild(name)` searches. Observed: it ran the 3 tests under `build`, the
  configuration cache entry was stored and then reused, a failing test failed `build`, and the plugin also worked when the
  whole project was itself included by another build (even one with its own `build-logic`). No guard is needed on 9.0.0.
- **The command line addressing works:** `./gradlew :build-logic:test` from the repository root (observed; the included
  build's name is its directory name). Add `--tests '*ParseTestLevelsTest'` to narrow it.
- **The assertions are Jupiter's** (`org.junit.jupiter.api.Assertions`), because the BOM option adds no `kotlin.test`; the
  test asserts on `getOrNull()`, `isFailure` and `exceptionOrNull()`'s type and message.

## 3. Findings

### 3.1 Gradle 9 needs the launcher declared (Consensus; Gradle 9.0.0; Observed)

Gradle 8 deprecated loading test-framework classes from its own distribution and Gradle 9.0 removed it. Without test
suites, "If using JUnit 5, an explicit runtimeOnly dependency on junit-platform-launcher is required in addition to the
existing implementation dependency on the test engine"
([Gradle 8 upgrade notes, 9.0.0 docs](https://docs.gradle.org/9.0.0/userguide/upgrading_version_8.html); claim 1).
Observed on 9.0.0 with `junit-jupiter` and no launcher: `Could not start Gradle Test Executor 3: Failed to load JUnit
Platform. Please ensure that the JUnit Platform is available on the test runtime classpath.` Also new in 9.0.0: the test
task fails when it finds no tests and no filter is set ([Gradle 9 upgrade notes](https://docs.gradle.org/9.0.0/userguide/upgrading_major_version_9.html);
claim 2), so an empty `build-logic/src/test` would fail the build once `test` is wired into `check`.

### 3.2 The BOM aligns the launcher (Consensus + Observed; JUnit 5.14.5, Gradle 9.0.0)

- JUnit recommends the BOM: "it is recommended to use the JUnit Platform Bill of Materials (BOM) to align the versions of
  all JUnit 5 artifacts", with `testImplementation(platform("org.junit:junit-bom:5.14.5"))`,
  `testImplementation("org.junit.jupiter:junit-jupiter")` and `testRuntimeOnly("org.junit.platform:junit-platform-launcher")`
  ([JUnit 5.14.5 build support](https://docs.junit.org/5.14.5/running-tests/build-support.html); claim 3). The same three
  lines are in JUnit's Gradle Kotlin starter ([junit-examples @ r5.14.5](https://github.com/junit-team/junit-examples/blob/r5.14.5/junit-jupiter-starter-gradle-kotlin/build.gradle.kts);
  claim 4).
- The `junit-bom` 5.14.5 Gradle module metadata constrains `junit-platform-launcher` to `1.14.5` and the Jupiter modules to
  `5.14.5` ([junit-bom-5.14.5.module](https://repo1.maven.org/maven2/org/junit/junit-bom/5.14.5/junit-bom-5.14.5.module);
  claim 5). `junit-jupiter` 5.14.5 declares the BOM as an enforced platform (`endorseStrictVersions`) and
  `org.gradle.jvm.version` 8 ([junit-jupiter-5.14.5.module](https://repo1.maven.org/maven2/org/junit/jupiter/junit-jupiter/5.14.5/junit-jupiter-5.14.5.module);
  claim 6). Observed `testRuntimeClasspath` in the scratch build: `junit-jupiter -> 5.14.5`,
  `junit-platform-launcher -> 1.14.5`, with no version written on either line.
- A catalog library with no version is documented: `my-lib-no-version.module = "com.mycompany:mylib"`
  ([Version catalogs, 9.0.0](https://docs.gradle.org/9.0.0/userguide/version_catalogs.html); claim 7). Observed:
  `junit-jupiter = { module = "org.junit.jupiter:junit-jupiter" }` and the launcher in the same form resolve through the
  BOM. `platform(libs.junit.bom)` accepts the catalog accessor (observed).

### 3.3 The JUnit version (Consensus + Observed; checked 2026-12-05)

- **Newest JUnit 5: 5.14.5**, released 2026-11-27, after JUnit 6.1.3 (2026-08-07): 5.x is still being released
  ([GitHub releases](https://github.com/junit-team/junit-framework/releases); claim 8). JUnit 5 "requires Java 8 (or
  higher) at runtime" ([user guide 5.14.5](https://docs.junit.org/5.14.5/user-guide/); claim 9), and the 5.14.5 module
  metadata says `org.gradle.jvm.version` 8 (claim 6). The 5.14.5 notes list only bug fixes
  ([release notes 5.14.5](https://docs.junit.org/5.14.5/release-notes/); claim 10).
- **No published end-of-support statement for JUnit 5.x was found.** The 5.14 notes call the line a preparation for 6
  ("Deprecations along with new APIs to ease migration to JUnit 6", [5.14.0 notes](https://docs.junit.org/5.14.0/release-notes/);
  claim 11). The only support evidence is that 5.14.5 shipped (see Gaps).
- **JUnit 6 exists.** 6.0.0 shipped 2025-09-30, 6.1.3 is the latest GA; its notes say "Minimum required Java version is now
  17" and "Minimum required Kotlin version is now 2.2" ([6.0.0 notes](https://docs.junit.org/6.0.0/release-notes/);
  claim 12). It keeps the `org.junit.jupiter` coordinates and the BOM, and in the scratch build `junit = "6.1.3"` in the
  same three catalog entries ran the same test green on Gradle 9.0.0 with embedded Kotlin 2.2.0 (observed). It does not
  fit the settled rule that JVM tests use JUnit 5: it is another major version, and the library's own `jvmTest` runs on
  Jupiter 5.10.1, so adopting 6 here would put two majors in one repository for no feature this test uses. Moving to 6 later
  is a change of the one catalog version (Java 17 and Kotlin 2.2 baselines are already met by the build).
- **5.10.1 (the library's resolved version) is not chosen** because `build-logic` would then need a JUnit version of its
  own anyway: `kotlin("test")` there resolves at 2.2.0, not at the catalog's Kotlin 2.4.21 (3.5), and no catalog entry
  would name the version.

### 3.4 The wiring: `gradle.includedBuild(...).task(...)` from a precompiled script plugin (Consensus + Source-read + Observed; Gradle 9.0.0)

- **Documented API.** "The included builds are accessed using Gradle.getIncludedBuilds() or Gradle.includedBuild(java.lang.String),
  and a task reference is obtained via the IncludedBuild.task(java.lang.String) method", with
  `dependsOn(gradle.includedBuild("my-app").task(":app:run"))` as the example ([Composite builds, 9.0.0](https://docs.gradle.org/9.0.0/userguide/composite_builds.html);
  claim 13). `Gradle.includedBuild(String)` "Returns the included build with the specified name for this build" and throws
  `UnknownDomainObjectException` when absent ([javadoc 9.0.0](https://docs.gradle.org/9.0.0/javadoc/org/gradle/api/invocation/Gradle.html);
  claim 14).
- **A `pluginManagement` build is in that list.** At `v9.0.0`, `DefaultSettings.pluginManagement(Action)` runs the block and then
  `includedBuildSpecs.addAll(((PluginManagementSpecInternal) getPluginManagement()).getIncludedBuilds())`;
  `ChildBuildRegisteringSettingsLoader` turns every spec of `getIncludedBuilds()` into the build's visible
  `gradle.setIncludedBuilds(children)`, and `DefaultGradle.includedBuild(name)` searches those by name
  ([DefaultSettings @ v9.0.0](https://github.com/gradle/gradle/blob/v9.0.0/subprojects/core/src/main/java/org/gradle/initialization/DefaultSettings.java),
  [ChildBuildRegisteringSettingsLoader @ v9.0.0](https://github.com/gradle/gradle/blob/v9.0.0/subprojects/core/src/main/java/org/gradle/internal/composite/ChildBuildRegisteringSettingsLoader.java),
  [DefaultGradle @ v9.0.0](https://github.com/gradle/gradle/blob/v9.0.0/subprojects/core/src/main/java/org/gradle/invocation/DefaultGradle.java);
  claim 15). The build's name is its directory name, `build-logic`, unless `includeBuild("...") { name = ... }` renames it.
- **Command line.** "You can call a task in an included build using a fully qualified path, for example,
  :included-build-name:project-name:taskName" (claim 13). Observed: `./gradlew :build-logic:test` from the root ran
  `:build-logic:test` and its compilation tasks and nothing else of the root.
- **Precompiled script plugin.** `gradle` is the script's `Project.getGradle()`; the line compiles and runs there (observed).
  The plugin must make sure `check` exists: the scratch plugin applied `lifecycle-base` first, so a source-less root project
  also gets `check`. Observed with `org.gradle.configuration-cache=true`: first run "Configuration cache entry stored.", second
  run "Configuration cache entry reused." with `:build-logic:test`, `:check` and `:build` `UP-TO-DATE`, and no
  configuration-cache problem report. After a source change the dependency re-runs the test.
- **Scope.** Because `dependsOn` is a task dependency, only `check` (and what depends on it, `build`) starts the tests; `test`,
  `assemble` and the publishing tasks do not. A failing `build-logic` test fails `./gradlew build` (observed). Applying
  the plugin in several modules is harmless: one `:build-logic:test` task runs once per build.
- **Nesting.** When the whole project was included from a second build (`includeBuild("../scratch-bl")`) that also had its
  own `build-logic` through `pluginManagement`, `./gradlew :scratch-bl:check` in that second build ran
  `:scratch-bl:build-logic:test`, and nothing collided (observed). Nothing in the plugin needs the `gradle.parent == null`
  guard WebTools uses; WebTools needs it to keep a heavy TestKit check from starting in a consumer.

### 3.5 `kotlin("test")` beside `kotlin-dsl` (Observed; Gradle 9.0.0)

With `kotlin-dsl` (embedded Kotlin 2.2.0) and `implementation("org.jetbrains.kotlin:kotlin-gradle-plugin:2.4.21")` also on
`build-logic`'s classpath, `testImplementation(kotlin("test"))` resolved `kotlin-test -> 2.2.0` and
`kotlin-test-junit5:2.2.0`, which brings `junit-jupiter-engine:5.10.1`, `junit-bom:5.10.1` and
`junit-platform-launcher:1.10.1`. The tests passed. So option (b) fixes the JUnit version in the Kotlin version of the
embedded compiler, 5.10.1, which no catalog entry names; it also needs the launcher line on 9.0.0 (here it was declared and
took 1.10.1 from the BOM `kotlin-test-junit5` brings).

### 3.6 Gradle's JVM test-suite alternative (Consensus + Observed; Gradle 9.0.0)

`JvmTestSuite.useJUnitJupiter(Provider<String> version)` exists in 9.0.0 ([javadoc](https://docs.gradle.org/9.0.0/javadoc/org/gradle/api/plugins/jvm/JvmTestSuite.html);
claim 16), and the upgrade notes say "Test suites manage the test framework dependencies automatically and do not require
dependencies to be explicitly declared" (claim 1). Observed in `build-logic/build.gradle.kts`:

```kotlin
testing { suites { val test by getting(JvmTestSuite::class) { useJUnitJupiter(libs.versions.junit) } } }
```

with only `junit = "5.14.5"` in the catalog ran the 3 tests, put `junit-jupiter:5.14.5` and the launcher on the runtime
classpath, and needed no `useJUnitPlatform()`. It is the shortest form and equally valid; it hides the BOM and launcher
inside Gradle, so the catalog has no library entry to read, and neither WebTools nor JUnit's own guidance shows it.

### 3.7 The test shape (Practice; Observed)

A pure function returning `Result` is asserted through `getOrNull()` (success value), `isFailure` and `exceptionOrNull()`
(type and message), not by comparing `Result` objects, whose `toString` and equality give poor failure messages. Jupiter's
`Assertions` take `(expected, actual)`, the order `kotlin.test` also uses, and `assertInstanceOf(Class, Object)` is
available. The library's `commonTest` uses `kotlin.test` because it targets three platforms; `build-logic` is JVM-only and
the organization's rule for JVM tests is JUnit 5 (R-12), so Jupiter's own assertions are the fitting choice and no
`kotlin-test` is added. Test names are backticked sentences, as in the library's `ColorTest`.

## 4. How comparable projects do it

- **WebTools (this organization), Gradle 9.7.1, commit `3cbbd37`.** `build-logic/build.gradle.kts` declares
  `testImplementation(platform("org.junit:junit-bom:5.11.4"))`, `testImplementation("org.junit.jupiter:junit-jupiter")` and
  `testRuntimeOnly("org.junit.platform:junit-platform-launcher")` as literals, with a comment that "Gradle 9 needs an
  explicit launcher for JUnit 5 in a plain `test` source set" and "No version catalog: literal coordinates". The wiring is in
  a module script, `webtools-http/build.gradle.kts`:
  `if (gradle.parent == null && gradle.includedBuilds.any { it.name == "build-logic" }) { tasks.named("check") { dependsOn(gradle.includedBuild("build-logic").task(":fixturesPublicationCheck")) } }`
  with `build-logic` included through `pluginManagement`. Its README documents `./gradlew :build-logic:test` and says
  `./gradlew build` runs none of `build-logic`'s tests apart from that one check. This is the same mechanism, the same task
  reference API and the same addressing, on a newer Gradle; it differs in that it names a TestKit task and lives in a module
  script rather than a convention plugin, and it carries a literal BOM version. Practice (one organization build).
- **JUnit's own Gradle Kotlin starter (r5.14.5):** the BOM as `platform(...)`, `junit-jupiter`, launcher as
  `testRuntimeOnly`; the shape recommended here.
- **Other large builds with a `build-logic` (Ktor 3.6.0, Now in Android @ `2982e63`):** their `build-logic` directories hold
  `src/main` only (read at those refs), so they give no precedent for tests of build logic or for running them from `check`.
  Gradle's own documentation shows the included-build task dependency only with a `run`-style example, not a test one.

## 5. Pitfalls and regrets

- **No launcher, no tests (Gradle 9).** Declaring only `junit-jupiter` compiles and then fails at the first `test` run
  (observed). Keep the launcher line even if an IDE runs the tests without it.
- **An empty test source set fails `check`.** Gradle 9 fails a test task that runs and discovers no tests when no filter is
  set (claim 2). If the test class is removed or its package typo'd off the discovery path, `build` fails, which is the wanted
  signal here.
- **`-PtestLevel` does not reach `build-logic`'s `test`.** The filter in the root build is configured by a convention plugin
  on the test tasks of the modules; `build-logic`'s `test` belongs to another build and has no such filter, so
  `./gradlew build -PtestLevel=component` still runs the `deterministic` class (inferred from the build structure, not
  observed). That is acceptable for a seconds-long class, but it means the test-set names in the package are a naming rule
  here, not a selection mechanism, unless `build-logic` adds its own filter.
- **`gradle.includedBuild("build-logic")` throws if the included build is renamed** (`UnknownDomainObjectException`, claim 14).
  Keep the settings line `includeBuild("build-logic")` without a `name =`, or change the plugin together with it.
- **Typed catalog accessors do not exist inside the precompiled script plugin** (parent research), but the wiring line needs
  no catalog entry, and `build-logic/build.gradle.kts` is an ordinary build script where `libs.junit.bom` etc. are generated.
- **Test JVM.** `build-logic`'s `test` runs on the JVM that runs the Gradle daemon (17 on CI, 23 on the maintainer's
  machine here), unless a toolchain is set for `build-logic`. JUnit 5.14.5 needs Java 8, so either is fine.
- **Do not copy WebTools' guard.** `gradle.parent == null` would silently skip the check whenever GeneralTools is included by
  another build, hiding failures there; the test is a few seconds, and nesting was observed to work.

## 6. Recommendation for this repo

Use the BOM-as-platform shape with JUnit 5.14.5, and wire `check` from a small precompiled script plugin with the
documented included-build task reference. Reasons: it is what JUnit documents for Gradle and what WebTools already runs,
it puts the one JUnit version in the catalog where the repository keeps every version, and it works unchanged on Gradle 9.0.0
under the configuration cache (observed). The test-suite form (3.6) is the one alternative worth keeping in view; it is
rejected only because it leaves no library entries in the catalog and has no precedent in the organization. `kotlin("test")`
is rejected because it pins a JUnit the catalog does not name; JUnit 6 is rejected because the rule says JUnit 5.

**Catalog (`gradle/libs.versions.toml`)**, keeping alphabetical order:

```toml
[versions]
junit = "5.14.5"

[libraries]
junit-bom = { module = "org.junit:junit-bom", version.ref = "junit" }
junit-jupiter = { module = "org.junit.jupiter:junit-jupiter" }
junit-platform-launcher = { module = "org.junit.platform:junit-platform-launcher" }
```

`junit-jupiter` and `junit-platform-launcher` carry no version of their own; the BOM sets 5.14.5 and 1.14.5. A comment in
the catalog should say that the two version-less entries take their version from `junit-bom`.

**`build-logic/build.gradle.kts`** (beside `kotlin-dsl`):

```kotlin
dependencies {
    testImplementation(platform(libs.junit.bom))
    testImplementation(libs.junit.jupiter)
    testRuntimeOnly(libs.junit.platform.launcher)   // Gradle 9 no longer supplies the launcher
}

tasks.test { useJUnitPlatform() }
```

**The parser**, `build-logic/src/main/kotlin/com/spartanlabs/generaltools/build/TestLevels.kt` (any named package works; the
test package mirrors it as `com.spartanlabs.testing.deterministic.<production package below com.spartanlabs>`):
`fun parseTestLevels(raw: String?, known: List<String>): Result<List<String>>`, the body moved unchanged from
`build.gradle.kts:100-106`.

**The test**, `build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/generaltools/build/ParseTestLevelsTest.kt`
(one class, one file; this shape compiled and ran green on 9.0.0):

```kotlin
package com.spartanlabs.testing.deterministic.generaltools.build

import com.spartanlabs.generaltools.build.parseTestLevels
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertInstanceOf
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.Test

class ParseTestLevelsTest {
    private val known = listOf("gating", "component", "deterministic")

    @Test
    fun `null and blank input select no level`() {
        assertEquals(emptyList<String>(), parseTestLevels(null, known).getOrNull())
        assertEquals(emptyList<String>(), parseTestLevels(" , ,", known).getOrNull())
    }

    @Test
    fun `duplicates are dropped and order is kept`() {
        assertEquals(listOf("component", "gating"), parseTestLevels("component, gating,component", known).getOrNull())
    }

    @Test
    fun `an unknown set is the failure`() {
        val failure = parseTestLevels("gating,nope", known).exceptionOrNull()
        assertInstanceOf(IllegalArgumentException::class.java, failure)
        assertTrue(failure!!.message!!.contains("[nope]"), failure.message)
    }
}
```

The rules also call for a case that mixes a known entry with blanks and duplicates, and a case where two unknown sets are
both named in the failure message; they are added in the same shape.

**Wiring**, a precompiled script plugin in `build-logic/src/main/kotlin`, for example
`generaltools.build-logic-tests.gradle.kts` (plugin id `generaltools.build-logic-tests`):

```kotlin
plugins { id("lifecycle-base") }   // makes sure `check` exists, e.g. on a source-less root or umbrella project

tasks.named("check") { dependsOn(gradle.includedBuild("build-logic").task(":test")) }
```

Applied by each library convention plugin (and by the root build script if the root's own `check` should run it), through
`id("generaltools.build-logic-tests")` in their `plugins {}` blocks; applying it from several modules is harmless. A
`build-logic` test source set must hold at least one test (3.1).

**Commands.** `./gradlew build` (what CI runs) runs `:build-logic:test` through each module's `check`.
`./gradlew :build-logic:test` runs it alone from the repository root; add
`--tests 'com.spartanlabs.testing.deterministic.generaltools.build.ParseTestLevelsTest'` for the one class.
`.github/workflows/Build.yml` is unchanged. The README's maintainer section should name `./gradlew :build-logic:test`.

## 7. Load-bearing claims

1. **Launcher required on Gradle 9; test suites manage it.** "If using JUnit 5, an explicit runtimeOnly dependency on
   junit-platform-launcher is required in addition to the existing implementation dependency on the test engine." and
   "Test suites manage the test framework dependencies automatically and do not require dependencies to be explicitly
   declared." Source: <https://docs.gradle.org/9.0.0/userguide/upgrading_version_8.html> (Gradle 9.0.0 documentation).
2. **A test task with no tests fails in Gradle 9.** "When test sources are present and no filters are applied, the test task
   will now fail with an error if it runs but doesn't discover any tests." Source:
   <https://docs.gradle.org/9.0.0/userguide/upgrading_major_version_9.html> (Gradle 9.0.0).
3. **JUnit recommends the BOM, with the launcher.** "it is recommended to use the JUnit Platform Bill of Materials (BOM) to
   align the versions of all JUnit 5 artifacts." and the example `testImplementation(platform("org.junit:junit-bom:5.14.5"))`,
   `testImplementation("org.junit.jupiter:junit-jupiter")`, `testRuntimeOnly("org.junit.platform:junit-platform-launcher")`.
   Source: <https://docs.junit.org/5.14.5/running-tests/build-support.html> (JUnit 5.14.5).
4. **JUnit's Kotlin starter uses the same three lines.** `testImplementation(platform("org.junit:junit-bom:5.14.5"))`,
   `testImplementation("org.junit.jupiter:junit-jupiter")`, `testRuntimeOnly("org.junit.platform:junit-platform-launcher")`.
   Source: <https://github.com/junit-team/junit-examples/blob/r5.14.5/junit-jupiter-starter-gradle-kotlin/build.gradle.kts>
   (tag `r5.14.5`).
5. **The BOM constrains the launcher to the platform version.** In the BOM's `dependencyConstraints` (JSON, whitespace condensed): `"module": "junit-platform-launcher", "version": {"requires": "1.14.5"}` and `"module": "junit-jupiter", "version": {"requires": "5.14.5"}`.
   Source: <https://repo1.maven.org/maven2/org/junit/junit-bom/5.14.5/junit-bom-5.14.5.module> (5.14.5).
6. **`junit-jupiter` 5.14.5 endorses the BOM and targets Java 8.** `"endorseStrictVersions": true` on its `junit-bom`
   platform dependency and `"org.gradle.jvm.version": 8`. Source:
   <https://repo1.maven.org/maven2/org/junit/jupiter/junit-jupiter/5.14.5/junit-jupiter-5.14.5.module> (5.14.5).
7. **A version-less catalog library is documented.** `my-lib-no-version.module = "com.mycompany:mylib"`. Source:
   <https://docs.gradle.org/9.0.0/userguide/version_catalogs.html> (Gradle 9.0.0, "Libraries").
8. **JUnit 5.14.5 is the newest 5.x and post-dates 6.1.3.** The releases list shows "JUnit 5.14.5 r5.14.5
   2026-11-27T11:44:15Z" above "JUnit 6.1.3 Latest r6.1.3 2026-08-07T13:11:01Z". Source:
   <https://github.com/junit-team/junit-framework/releases> (read with `gh release list -R junit-team/junit-framework`,
   2026-12-05).
9. **JUnit 5 baseline.** "JUnit 5 requires Java 8 (or higher) at runtime." Source: <https://docs.junit.org/5.14.5/user-guide/>
   (5.14.5).
10. **5.14.5 is a bug-fix release.** Its notes list "A memory leak when using `NamespacedHierarchicalStore::getOrComputeIfAbsent`
    has been fixed." and a Jupiter `@Nested` fix, and nothing else. Source: <https://docs.junit.org/5.14.5/release-notes/>
    (5.14.5).
11. **5.14 prepares for JUnit 6.** "Deprecations along with new APIs to ease migration to JUnit 6". Source:
    <https://docs.junit.org/5.14.0/release-notes/> (5.14.0).
12. **JUnit 6 baselines.** "Minimum required Java version is now 17." and "Minimum required Kotlin version is now 2.2."
    Source: <https://docs.junit.org/6.0.0/release-notes/> (6.0.0).
13. **The included-build task API and CLI addressing.** "The included builds are accessed using Gradle.getIncludedBuilds() or
    Gradle.includedBuild(java.lang.String), and a task reference is obtained via the IncludedBuild.task(java.lang.String)
    method." and "You can call a task in an included build using a fully qualified path, for example,
    :included-build-name:project-name:taskName." and, on plugin builds, "These builds should be included using the
    includeBuild statement inside the pluginManagement {} block of the settings file." Source:
    <https://docs.gradle.org/9.0.0/userguide/composite_builds.html> (Gradle 9.0.0).
14. **`Gradle.includedBuild(String)` contract.** "Returns the included build with the specified name for this build."
    (throws `UnknownDomainObjectException`). Source: <https://docs.gradle.org/9.0.0/javadoc/org/gradle/api/invocation/Gradle.html>
    (Gradle 9.0.0).
15. **A `pluginManagement` build is among `gradle.includedBuilds`.** `DefaultSettings.pluginManagement`:
    `rule.execute(getPluginManagement()); includedBuildSpecs.addAll(((PluginManagementSpecInternal) getPluginManagement()).getIncludedBuilds());`
    and `DefaultGradle.includedBuild`: `for (IncludedBuild includedBuild : includedBuilds()) { if (includedBuild.getName().equals(name)) { return includedBuild; } }`
    with `ChildBuildRegisteringSettingsLoader` building the list from `state.getSettings().getIncludedBuilds()`. Sources:
    <https://github.com/gradle/gradle/blob/v9.0.0/subprojects/core/src/main/java/org/gradle/initialization/DefaultSettings.java>,
    <https://github.com/gradle/gradle/blob/v9.0.0/subprojects/core/src/main/java/org/gradle/invocation/DefaultGradle.java>,
    <https://github.com/gradle/gradle/blob/v9.0.0/subprojects/core/src/main/java/org/gradle/internal/composite/ChildBuildRegisteringSettingsLoader.java>
    (tag `v9.0.0`).
16. **`useJUnitJupiter(Provider<String>)` exists.** "Use the JUnit Jupiter testing framework with a specific version."
    Source: <https://docs.gradle.org/9.0.0/javadoc/org/gradle/api/plugins/jvm/JvmTestSuite.html> (Gradle 9.0.0).
17. **Gradle 9.0.0 embeds Kotlin 2.2.0 and needs JVM 17 for the daemon.** "Gradle now embeds Kotlin 2.2.0, upgrading from the
    previously embedded version 2.0.21." and "Gradle 9.0.0 requires a Java Virtual Machine (JVM) version 17 or higher to run
    the Gradle Daemon." Source: <https://docs.gradle.org/9.0.0/userguide/upgrading_major_version_9.html> (Gradle 9.0.0).
18. **WebTools precedent.** `build-logic/build.gradle.kts`: "Gradle 9 needs an explicit launcher for JUnit 5 in a plain `test`
    source set."; `webtools-http/build.gradle.kts`: `dependsOn(gradle.includedBuild("build-logic").task(":fixturesPublicationCheck"))`;
    README: "`./gradlew build` runs none of them, with one exception". Source: the SpartanLaboratories/WebTools checkout at
    commit `3cbbd37a02df530beffb0455ce4c2ee53fc6e2dc` (Gradle 9.7.1), files `build-logic/build.gradle.kts`,
    `webtools-http/build.gradle.kts` and `README.md`, <https://github.com/SpartanLaboratories/WebTools>.

## 8. Assumptions

- The module-level `check` the issue names exists on every module that applies the plugin; the plugin applies
  `lifecycle-base` so it also exists on a source-less project.
- `build-logic`'s settings keep the included-build name `build-logic` (no `name =` on `includeBuild`).
- The maintainer's and CI's `./gradlew build` start the Gradle 9.0.0 wrapper; later Gradle versions behave the same for these
  APIs (WebTools runs the same call on 9.7.1), but only 9.0.0 was run for this report.

## 9. Gaps

- **JUnit 5 support policy.** No official end-of-support or maintenance statement for the 5.x line was found (the release
  notes and README do not give one). The evidence that 5.x is alive is only that 5.14.5 shipped 2026-11-27. A later JUnit 5
  retirement would be solved by changing the single catalog version to a 6.x one, which ran in the scratch build.
- **`-PtestLevel` and `build-logic`'s `test`.** The statement that the property does not filter `build-logic`'s test is an
  inference from the build structure, not an observation; whether command-line `-P` properties reach the included build was not
  checked.
- **The real `build-logic`.** The scratch build had `kotlin-dsl` only (plus, in one run, the Kotlin Gradle plugin 2.4.21 as an
  `implementation` dependency); the repository's `build-logic` adds Dokka and vanniktech. Neither touches the `test`
  source set, but the combination was not built here.
- **Gradle 9.0.0 on CI's JDK 17.** The scratch build ran on JDK 23 with the 9.0.0 distribution; JDK 17 was not run (Gradle
  9.0.0 supports it, and JUnit 5.14.5 targets Java 8).
- **Windows-only run.** The scratch builds ran on Windows 11; Linux CI paths were not run.
- **Test-suite form with the configuration cache and a `Provider`.** Observed to work (3.6) but only once; it is not the
  recommended form.
