# Plan: keep dependency and plugin versions in a version catalog

- **Covers:** [SpartanLaboratories/GeneralTools#24](https://github.com/SpartanLaboratories/GeneralTools/issues/24),
  *"Keep dependency and plugin versions in a version catalog"*, a sub-issue of the tracking issue
  [SpartanLaboratories/GeneralTools#7](https://github.com/SpartanLaboratories/GeneralTools/issues/7),
  *"Make GeneralTools Kotlin Multiplatform (Color and geometry usable from common code)"*.
- **Architecture:** [`../architecture.md`](../architecture.md), unit 3, `version-catalog`
  ([section 11.2](../architecture.md#112-remaining-units-and-landing-order)); system
  [S11](../architecture.md#s11-version-catalog); the "Version literals" table of
  [section 8.2](../architecture.md#82-adoption-verdicts); and the research
  [`../research/build-logic-and-version-catalog.md`](../research/build-logic-and-version-catalog.md).
- **Branch:** `fix/issue-24-version-catalog`, cut from the integration branch `feat/issue-7-kotlin-multiplatform`, which it
  lands into by its own pull request (not `master`). This plan is committed in the same commit as the change it describes.
- **What this plans:** `gradle/libs.versions.toml` is added with the version of every dependency and plugin the build uses,
  and `build.gradle.kts` reads each one from it, with no value changing. The README's Build & test section names the
  catalog and `CHANGELOG.md` gets an entry. The proof is a literal scan that is red at the baseline, and comparisons of the
  resolved dependency graph, every generated POM and module file, and both API dumps, all of which stay as they are.
- **Status:** planning only.
- **Version:** none moves. The branch carries the unreleased `3.0.0`.
- **Baseline:** `feat/issue-7-kotlin-multiplatform` at `391938e`. Line references are to it.

## Requirements

1. **The catalog.** `gradle/libs.versions.toml` holds each version once: Kotlin `2.4.21` (the Kotlin Gradle plugin), the
   Kotlin floor `2.2.0`, the publishing plugin `0.37.0`, kotlin-logging `8.0.7`, slf4j `2.0.16`, logback `1.5.13` and
   commons-io `2.4`; and it has an entry for each of the five libraries and two plugins that the build declares. Every
   value is the one the baseline writes as a literal: no version changes.
2. **The build reads it.** `build.gradle.kts` takes both plugins, the five libraries and the floor from the catalog through
   the generated `libs` accessors, and holds no dependency or plugin version literal. One catalog version, the floor, feeds
   both the language and API pin (its major.minor) and the `kotlin-stdlib` requirement, which the baseline writes as two
   separate literals.
3. **What stays outside.** Afterwards the only version literals in the two build scripts are the project's own version
   (`build.gradle.kts:21`) and the toolchain resolver's (`settings.gradle.kts`).
4. **Published output.** The generated POM and Gradle module file of every publication are byte-identical to the baseline's.
   The module files list the size and digests of each artifact, so the JVM jar, the two klibs, the metadata jar and the
   sources jars are identical too.
5. **Resolution.** The resolved dependency graph of every configuration is unchanged.
6. **API.** `api/GeneralTools.api` and `api/GeneralTools.klib.api` are unchanged, `checkKotlinAbi` passes without either
   being rewritten, and `kotlin-js-store/yarn.lock` is unchanged.
7. **Documents.** The README's Build & test section says where the versions live, and `CHANGELOG.md` has this change's
   entry under `[Unreleased]`.
8. **Nothing else.** The change set is `gradle/libs.versions.toml`, `build.gradle.kts`, `settings.gradle.kts` (one comment
   line), `README.md`, `CHANGELOG.md` and this plan.

### Not in this fix

- The toolchain resolver's version. A settings file cannot read a catalog, so it stays a literal in `settings.gradle.kts`
  until `java-floor` (#23) removes the resolver.
- Entries for what the build does not use yet. An entry no script reads is not a version of the build: the Dokka version and
  plugin alias arrive with `convention-plugins` (#25), and the Kotlin/JVM plugin alias with `module-split` (#21).
- The Java floor (`jvmFloor`), which is a property of the output and not the version of a dependency; the project's own
  version, which `convention-plugins` moves to `gradle.properties`; the wrapper's Gradle version; the workflow's action
  versions.
- The `build-logic` build and its readers of the catalog (`convention-plugins`).
- A committed guard against a future literal. No named test set owns a check of the build scripts (see
  [Regression test](#regression-test)).

## Root cause

**Cause.** The build writes every version as a literal where it is used, and no catalog exists: `gradle/` holds only the
wrapper. The literals are `build.gradle.kts:16-17` (the two plugins), `:29-30` (the Kotlin floor, written twice: the enum
constant `KotlinVersion.KOTLIN_2_2` and the string `"2.2.0"`), `:74` (kotlin-logging), `:82-83` (slf4j-api and commons-io)
and `:89` (logback), and `settings.gradle.kts:2` (the toolchain resolver). `0f6ddde`, the move to Kotlin Multiplatform,
wrote `:16-17`, `:29-31`, `:82-83` and `:89`; `d178280` added kotlin-logging and `91d893f` (#26) set its current value;
`5714185` last set the resolver's line. The organization's multiplatform policy has every multiplatform library keep these
versions in `gradle/libs.versions.toml`, so each literal is a place where the build can disagree with the policy or with
itself, and the floor is the one fact the build already states twice.

## Fix

### `gradle/libs.versions.toml` (new)

Entries are sorted within each table. The comments carry what the literals' comments said: the floor's two roles, and that
kotlin-logging is an exact version. Versions are separate from the entries that use them, so each is written once.

```toml
# The version of every dependency and plugin the build uses, written once and read by the build scripts through
# the generated `libs` accessors. The toolchain resolver's version stays in settings.gradle.kts: a settings file
# cannot read a catalog.

[versions]
commons-io = "2.4"
kotlin = "2.4.21"
# The Kotlin floor, as major.minor.patch: its major.minor is the language and API pin, and the whole version is
# the published kotlin-stdlib requirement.
kotlin-floor = "2.2.0"
# An exact version, never a range.
kotlin-logging = "8.0.7"
logback = "1.5.13"
slf4j = "2.0.16"
vanniktech-maven-publish = "0.37.0"

[libraries]
commons-io = { module = "org.apache.directory.studio:org.apache.commons.io", version.ref = "commons-io" }
kotlin-logging = { module = "io.github.oshai:kotlin-logging", version.ref = "kotlin-logging" }
kotlin-stdlib-floor = { module = "org.jetbrains.kotlin:kotlin-stdlib", version.ref = "kotlin-floor" }
logback-classic = { module = "ch.qos.logback:logback-classic", version.ref = "logback" }
slf4j-api = { module = "org.slf4j:slf4j-api", version.ref = "slf4j" }

[plugins]
kotlin-multiplatform = { id = "org.jetbrains.kotlin.multiplatform", version.ref = "kotlin" }
vanniktech-maven-publish = { id = "com.vanniktech.maven.publish", version.ref = "vanniktech-maven-publish" }
```

Gradle reads `gradle/libs.versions.toml` as the catalog `libs` with no entry in the settings file. The plugin alias is named
for its vendor so that it is not read as Gradle's core `maven-publish` plugin.

### `build.gradle.kts`

Nine lines are replaced by nine, in five places; nothing else in the script moves. `stdlibFloor` had one use (`:72`), which
the diff replaces, so the variable goes. `webStdlib` (derived from the plugin's own `coreLibrariesVersion`),
`kotlin("test")` (versioned by the plugin), `jvmFloor` and the project's `version` carry no catalog version and stay.

```diff
-    kotlin("multiplatform") version "2.4.21"
-    id("com.vanniktech.maven.publish") version "0.37.0"
+    alias(libs.plugins.kotlin.multiplatform)
+    alias(libs.plugins.vanniktech.maven.publish)
```

```diff
 // The oldest consumers: Kotlin 2.2.0 (MyGameTools) and Kotlin 2.1.20 (MyGameClient via gametools) can read language/API 2.2.
-val languageFloor = KotlinVersion.KOTLIN_2_2
-val stdlibFloor = "2.2.0"
+// One catalog version, kotlin-floor, is both the language/API pin (its major.minor) and the kotlin-stdlib requirement.
+val languageFloor = KotlinVersion.fromVersion(libs.versions.kotlin.floor.get().substringBeforeLast('.'))
 val jvmFloor = 17
```

```diff
-                api("org.jetbrains.kotlin:kotlin-stdlib:$stdlibFloor")
+                api(libs.kotlin.stdlib.floor)
                 // Runtime-only on the JVM variant; kotlin-logging's jvm artifact does not bring slf4j - jvmMain's api(slf4j-api) supplies it.
-                implementation("io.github.oshai:kotlin-logging:8.0.7")   // exact version, no range; internal use only, never api
+                implementation(libs.kotlin.logging)   // internal use only, never api
```

```diff
                 // The library only needs the slf4j API - consumers choose their own logging backend.
-                api("org.slf4j:slf4j-api:2.0.16")
-                implementation("org.apache.directory.studio:org.apache.commons.io:2.4")   // Files Utility
+                api(libs.slf4j.api)
+                implementation(libs.commons.io)   // Files Utility
```

```diff
             // Logback is only needed to actually see log output while running the JVM tests.
-            dependencies { implementation("ch.qos.logback:logback-classic:1.5.13") }
+            dependencies { implementation(libs.logback.classic) }
```

`KotlinVersion.fromVersion` takes the language version as `major.minor`, so the floor must stay a `major.minor.patch` string.
It yields the same `KOTLIN_2_2` the baseline names, which is what `languageVersion` and `apiVersion` receive.

### `settings.gradle.kts`

One comment line above the resolver's plugin line, so the one literal left outside the catalog says why. The line itself
and the rest of the file stay as they are.

```diff
 plugins {
+    // The one version kept outside the version catalog: a settings file cannot read a catalog.
     id("org.gradle.toolchains.foojay-resolver-convention") version "1.0.0"
 }
```

### README and CHANGELOG

[Documentation impact](#documentation-impact) gives the text.

### What later units read

The entry names above are what the next build units read (architecture S11 and S12); renaming one touches each reader.

- `convention-plugins` (#25) brings the file into `build-logic`, turns the two plugin aliases into its dependencies, reads
  `kotlin-floor`, `kotlin-stdlib-floor` and `logback-classic` through the string API, and adds the `dokka` version and plugin
  alias. The derivation of the language pin moves with the pins into the convention.
- `module-split` (#21) adds the `kotlin-jvm` plugin alias for the desktop module.
- `java-floor` (#23) removes the toolchain resolver, so no dependency or plugin version is left outside the catalog. It also
  drops the README sentence that names the resolver as the exception.

### What does not change

`gradle.properties`, the wrapper, `.github/workflows/Build.yml`, `.gitattributes` (no check reads the catalog byte for byte,
and Gradle reads it with either line ending), `api/`, `kotlin-js-store/`, `src/` and every test.

## Regression test

| | |
|---|---|
| **Set, package, path** | None. No test is added to any named test set. |
| **Assertion that fails today and passes after** | The literal scan, check A below, prints ten lines at the baseline and exactly the two permitted lines afterwards. |
| **Tests that exercise the change** | None, so no test suite is run for it. |

### Why no test class is added

- **Nothing observable differs.** The library's behaviour and every published file are identical, so any assertion on either
  passes before and after the change; none can fail today.
- **The property belongs to the build scripts.** The named test sets hold tests of the library's behaviour, compiled in its
  source sets for its targets. A test there that scanned `build.gradle.kts` would break when `convention-plugins` and
  `module-split` split and move the scripts, and one that pinned the catalog's values would write each version a second
  time. The architecture makes the publication comparison a procedure and not a task (S16).
- **No suite exercises the change.** The module's code is untouched, and the identical published files, the identical
  resolved graph and the unchanged dumps prove it unaffected. Running its test suites would add nothing, so the plan does
  not. CI runs `./gradlew build` on the push, as for any push.

### The proof

Run every command from the repository root, on one machine, in one checkout, in sequence. A klib records absolute source
paths, so two checkouts give different klib digests in the module files. `<scratch>` is a directory outside the repository.

**A. The literal scan.** Red before, green after.

```sh
git grep -nE -e '"[^": ]+:[^": ]+:[0-9][^"]*"' -e 'version "[^"]+"' \
             -e '= "[0-9]+\.[0-9]+(\.[0-9]+)?"' -e 'KotlinVersion\.KOTLIN_[0-9]' \
             -- build.gradle.kts settings.gradle.kts
```

Before the edit it prints ten lines: `build.gradle.kts:16`, `:17`, `:21`, `:29`, `:30`, `:74`, `:82`, `:83` and `:89`, and
`settings.gradle.kts:2`. After it prints exactly two: the project's own `version = "3.0.0"` and the resolver's
`version "1.0.0"`. Any other line is a literal left behind.

**B. The build reads the catalog.** Red before, because the file does not exist. Run it after A and before C to E, so a probe
edit left behind fails them.

```sh
test -f gradle/libs.versions.toml
sed -i 's/^kotlin-logging = "8.0.7"/kotlin-logging = "8.0.6"/' gradle/libs.versions.toml
./gradlew --quiet dependencyInsight --dependency kotlin-logging --configuration jvmRuntimeClasspath | head -1
sed -i 's/^kotlin-logging = "8.0.6"/kotlin-logging = "8.0.7"/' gradle/libs.versions.toml
grep -n '^kotlin-logging = "' gradle/libs.versions.toml
```

The `dependencyInsight` line reads `io.github.oshai:kotlin-logging:8.0.6`: the one edit of the catalog moved the build. The
`grep` reads `kotlin-logging = "8.0.7"` again. Every other entry is read the same way, and A shows that no literal stands
beside them.

**C. The resolved graph.** Green both sides.

```sh
./gradlew --quiet dependencies > <scratch>/graph-before.txt      # before the edit
./gradlew --quiet dependencies > <scratch>/graph-after.txt       # after
diff <scratch>/graph-before.txt <scratch>/graph-after.txt        # no output
```

**D. The publication files.** Green both sides. The `generate*` tasks write the POM and the Gradle module file of each
publication; they sign nothing and upload nothing. Never run a `sign*`, `publish*` or `prepareMavenCentralPublishing` task in
this change.

```sh
rm -rf build/publications
./gradlew generatePomFileForKotlinMultiplatformPublication generatePomFileForJvmPublication \
          generatePomFileForJsPublication generatePomFileForWasmJsPublication \
          generateMetadataFileForKotlinMultiplatformPublication generateMetadataFileForJvmPublication \
          generateMetadataFileForJsPublication generateMetadataFileForWasmJsPublication
rm -rf <scratch>/before && cp -r build/publications <scratch>/before     # before the edit only
diff -r <scratch>/before build/publications                              # after the edit only: no output
```

The eight files are `build/publications/<publication>/pom-default.xml` and `module.json` for `kotlinMultiplatform`, `jvm`,
`js` and `wasmJs`. An empty diff, with no `files` hunk in any module file, shows the jars and klibs identical too. Any
hunk is a failure to explain before going on.

**E. The API dumps and the Yarn lock.** Green both sides. `./gradlew checkKotlinAbi` passes, and
`git diff --exit-code -- api kotlin-js-store` is empty afterwards. Never run `updateKotlinAbi` in this change: a failing
check means the edit did something this plan did not expect, so stop and report it.

**F. The change set.** `git status --porcelain` lists `build.gradle.kts`, `settings.gradle.kts`,
`gradle/libs.versions.toml`, `README.md`, `CHANGELOG.md` and this folder's `plan.md`, and nothing else besides the generated
board files named under [Version control](#version-control). `git diff --stat` shows `build.gradle.kts` at nine lines added
and nine removed, and `settings.gradle.kts` at one added.

**Order of work.**

1. Before the first edit, run A and read it red: ten lines, not the two permitted. Take the graph of C and the publication
   files of D.
2. Create the catalog, then edit `build.gradle.kts`, `settings.gradle.kts`, `README.md` and `CHANGELOG.md`.
3. Run A again and read it green (two lines), then B. Take the graph of C and the files of D and compare them with step 1's;
   then E and F.

**Observed** in a scratch copy of `391938e` outside the repository, with the change applied (Windows 11; Gradle 9.0.0 launched
on JDK 23.0.2, the 17 toolchain compiling), built in one directory in sequence, and once more from a clean state after the
edit. A printed ten lines before and two after. B read `8.0.6` on `jvmRuntimeClasspath` and on `jsRuntimeClasspath` with the
entry changed. C: the 986-line graph was identical. D: all eight files were byte-identical, and the eight jar and klib files
built beside them had the same SHA-256. E: `checkKotlinAbi` passed, and `api/` and `kotlin-js-store/` matched the committed
files. A catalog with CRLF line endings, as a Windows checkout writes, read the same. A floor of `2.9.0` failed at
configuration with `Unknown Kotlin version: 2.9` and the list of available versions.

## Documentation impact

Level 1 (the catalog's comments, the build script's comments), level 3 (README, CHANGELOG, this plan) and, through generated
files only, level 4. Level 2 is untouched: no declaration or KDoc changes.

- **README, Build & test.** `README.md:99`, the sentence about a Kotlin Gradle plugin bump, becomes this paragraph, which
  keeps that instruction and says where the bump is made. The new text wraps as the section does:

  ```markdown
  Dependency and plugin versions live in the version catalog, `gradle/libs.versions.toml`, and the build scripts read them
  from it: to move a version or add a dependency, edit the catalog. The one exception is the toolchain resolver's plugin
  version in `settings.gradle.kts`, because a settings file cannot use a catalog's plugins. After a Kotlin Gradle plugin
  bump (the catalog's `kotlin` entry), run `./gradlew kotlinUpgradeYarnLock` and commit `kotlin-js-store/`.
  ```

  Nothing else in the README changes. `README.md:115` ("Set `version` in `build.gradle.kts`") stays true, because the
  project's own version stays there until `convention-plugins`. `README.md:269` names kotlin-logging 8.0.7 for a consumer and
  is not a build input.
- **CHANGELOG.** `CHANGELOG.md` gets one entry under `[Unreleased]`, `Changed`, after the existing two. Every landing records
  its entry; this one is about the build, so it says that nothing a consumer reads changes:

  ```markdown
  - The build keeps the version of every dependency and plugin in the version catalog `gradle/libs.versions.toml`, in place of
    literals in `build.gradle.kts`. No version changes, and no published file or API dump changes (Issue #24).
  ```

- **Boards.** The state board of the build, `docs/dashboards/gradle-build/`, draws the catalog as planned and names
  `stdlibFloor` among the three floor values. The state boards and the work boards are generated: regenerated when this
  change lands, not edited by hand.

## Risks

- **The floor's form.** `KotlinVersion.fromVersion` fails at configuration when the floor is not `major.minor.patch` with a
  language version Kotlin knows, with `Unknown Kotlin version: <value>` and the list of available versions (observed). The
  catalog's comment states the form.
- **A missing or renamed alias** fails the script's compilation at the accessor that names it. The names are the contract of
  [What later units read](#what-later-units-read).
- **The shape of `libs.versions.kotlin`.** `kotlin` is both an entry and the parent of `kotlin-floor` and `kotlin-logging`, so
  its value reads `libs.versions.kotlin.asProvider().get()` (observed: `2.4.21`) and not `libs.versions.kotlin.get()`. The
  build reads the Kotlin version through the plugin alias only.
- **A second statement of kotlin-logging's version.** The README's Logging section names 8.0.7 in prose. It is not a build
  input, so a later bump moves the catalog entry and that sentence together.
- **Other repositories.** None. No published file differs, so no consumer (MyGameTools, MyGameClient) sees a change.
- **The comparison is valid on one machine and one path.** Two checkouts differ in klib digests, so both sides are built in
  the same checkout, in sequence.
- **Not run before the push.** CI (Linux, Temurin 17) runs `./gradlew build` on the push. The catalog is platform-neutral, and
  a configuration or resolution fault would already show in the checks above.

## Version control

- **Branch:** `fix/issue-24-version-catalog`, cut from `feat/issue-7-kotlin-multiplatform` at `391938e`. The pull request
  targets `feat/issue-7-kotlin-multiplatform`.
- **Commit:** one, `fix(build): keep dependency and plugin versions in a version catalog`. It carries
  `gradle/libs.versions.toml`, `build.gradle.kts`, `settings.gradle.kts`, `README.md`, `CHANGELOG.md` and this `plan.md`, so
  `git log --follow` binds the plan to the change.
- **No version moves.** The landing into the integration branch releases nothing, and `3.0.0` is released once, at the
  release landing.
- **The issue closes by hand.** A pull request into a branch that is not the default branch closes no issue, so #24 is closed
  with a link to the pull request, or at the release landing.
- **Files kept out of the commit.** The working tree also holds work-board files that the board tooling generates:
  `plan.json`, `plan.js` and `dashboard.html` in this folder, in `20-jvm-logging/` and in `docs/plans/7-kotlin-multiplatform/`,
  and `board.json`, `board.js` and `index.html` in `docs/plans/`. They are committed with the board updates, not with this
  change; of this folder, only `plan.md` is added.
