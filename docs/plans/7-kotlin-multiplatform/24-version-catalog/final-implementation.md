# Final implementation: keep dependency and plugin versions in a version catalog (#24)

The as-built record of
[SpartanLaboratories/GeneralTools#24](https://github.com/SpartanLaboratories/GeneralTools/issues/24). It states what was
built, where the build departs from [`plan.md`](plan.md), the measurements that show it holds, and the acceptance of each
requirement.

The change replaces version literals that the `kmp-build` unit of the parent issue wrote, so what it made no longer
current, the follow-ups it leaves and what it closed are in the parent's [`impact.md`](../impact.md), sections
[4.1](../impact.md#41-in-this-repository) and [5.3](../impact.md#53-unit-3-version-catalog-24). This record does not
repeat them.

The branch is `fix/issue-24-version-catalog`, cut from `feat/issue-7-kotlin-multiplatform` at `391938e`, and it lands
into that branch. The catalog, the build scripts and the plan landed in `fe0d795`; the comment wording of section 2, the
README and the CHANGELOG are committed with this record.

## 1. What was built

Three build files changed or were added, and two documents, each as [`plan.md`](plan.md#fix) gives it except where
section 2 says otherwise.

- **The catalog.** `gradle/libs.versions.toml` is new, 28 lines: the seven versions, five library entries and two plugin
  aliases of the plan, in its order and with its values (Kotlin `2.4.21`, the floor `2.2.0`, vanniktech `0.37.0`,
  kotlin-logging `8.0.7`, slf4j `2.0.16`, logback `1.5.13`, commons-io `2.4`), sorted within each table. Its header comment
  and its comments on `kotlin-floor` and `kotlin-logging` are those of section 2.
- **`build.gradle.kts`.** Both plugins are `alias(libs.plugins....)` lines (`:16-17`). `languageFloor` is
  `KotlinVersion.fromVersion(libs.versions.kotlin.floor.get().substringBeforeLast('.'))` (`:29`), and `stdlibFloor` is
  gone. `commonMain` declares `api(libs.kotlin.stdlib.floor)` (`:72`) and `implementation(libs.kotlin.logging)` (`:74`),
  `jvmMain` declares `api(libs.slf4j.api)` (`:82`) and `implementation(libs.commons.io)` (`:83`), and `jvmTest` declares
  `implementation(libs.logback.classic)` (`:89`). `webStdlib`, `kotlin("test")`, `jvmFloor` and the project's `version`
  (`:21`, the one version literal left in the script) are as they were, and the file keeps its 154 lines.
- **`settings.gradle.kts`.** A comment line at `:2`, above the resolver's plugin line, which is `:3` and unchanged.
- **The README.** In Build & test, the paragraph of the plan's [Documentation impact](plan.md#documentation-impact)
  stands in place of the sentence about a Kotlin Gradle plugin bump (`README.md:99`).
- **The CHANGELOG.** The plan's entry is the third bullet under `[Unreleased]`, `Changed`, after those of #26 and #20
  (Issue #24).

No source file, test, API dump, Yarn lock, workflow, `gradle.properties`, wrapper or `.gitattributes` changed, and no
version moved: `3.0.0` is unchanged and the CHANGELOG entry stays under `[Unreleased]`.

## 2. Deviations

The build files are as [`plan.md`](plan.md#fix) gives them, apart from the wording of their comments, and the commits
differ from the plan's Version control. The counts of check F follow from the three entries on comments (section 3).

### The reason the resolver's version stays outside the catalog

- **Plan:** [Not in this fix](plan.md#not-in-this-fix), first bullet (`:47`): "A settings file cannot read a catalog"; the
  header comment of the catalog (`:77-79`) and the comment above the resolver in `settings.gradle.kts` (`:162`), both in
  [Fix](plan.md#fix), which say the same.
- **What differs:** both comments give the limit as Gradle documents it: a settings file cannot use a catalog's plugins.
  The settings comment also says "plugin version" where the plan's said "version". The paragraph that the plan's
  [Documentation impact](plan.md#documentation-impact) gives for the README words the reason as the comments do.
- **Why:** Gradle's documentation says that a plugin declared in a version catalog cannot be used in a settings file or in
  a settings plugin. The resolver is a settings plugin, so that is the exact reason its version stays a literal; "cannot
  read a catalog" says more than the documentation does.
- **Based on:** [the research](../research/build-logic-and-version-catalog.md#32-the-catalog-and-build-logic-consensus--practice),
  section 3.2 and its claim 4, which holds the documentation's sentence
  ([Version catalogs](https://docs.gradle.org/9.0.0/userguide/version_catalogs.html)); and
  [architecture S11](../architecture.md#s11-version-catalog) and [section 8.2](../architecture.md#82-adoption-verdicts),
  which give the reason in the plan's words.

### The comments that name a Kotlin version

- **Plan:** [Fix](plan.md#fix): the catalog's comment on `kotlin-floor` (`:84-85`) and on `kotlin-logging` (`:87`), the
  floors comment of the build script (`:125`, beside the "oldest consumers" line it keeps), and, for the comment on the
  pins, [`build.gradle.kts`](plan.md#buildgradlekts): "nothing else in the script moves".
- **What differs:**
  - The reason for the floor, that the oldest consumers (Kotlin 2.2.0 in MyGameTools, Kotlin 2.1.20 in MyGameClient
    through gametools) can read language and API 2.2, is stated in the catalog beside `kotlin-floor`, and the line that
    said so is gone from the script. The catalog's comment also says that the web targets require the compiler's own
    stdlib as well.
  - The floors comment of the script says that one catalog version, `kotlin-floor`, is the language and API pin (its
    major.minor) and common code's `kotlin-stdlib` requirement.
  - The comment on the pins (`:40-42`) says that web consumers need the major.minor of the catalog's `kotlin` version or
    newer, where it said Kotlin 2.4.
  - The comment on `kotlin-logging` says that the version is the organization's one kotlin-logging version, exact and never
    a range.
- **Why:** the reason for a value belongs beside the value, and the value now lives in the catalog. A comment that spells
  out the compiler's version states it a second time, and would go stale at the next bump, which is what the catalog is
  there to prevent. The floor is common code's `kotlin-stdlib` requirement and not every target's, since the web source
  sets also depend on the compiler's own stdlib (`webStdlib`). "Exact, never a range" had no reason beside it.
- **Based on:** [architecture S11](../architecture.md#s11-version-catalog), which has the catalog hold each version once;
  the plan's [Root cause](plan.md#root-cause), where the floor is written twice; and the
  [kotlin-logging plan](../26-kotlin-logging-version/plan.md#root-cause), which names the organization's one version.

### The comments that describe the code

- **Plan:** [`build.gradle.kts`](plan.md#buildgradlekts): "nothing else in the script moves", and the third hunk, whose
  context keeps the comment that quotes `api(slf4j-api)` (`:133`).
- **What differs:** the comment on the `plugins` block (`:13-15`) says what the module requires, where it told how the
  module came to be: `java-library` cannot be applied with the multiplatform plugin (an error on Gradle 8.7 and later),
  and `kotlin-dsl` is not applied because its `gradleApi()` bundles an SLF4J provider that conflicts with logback on the
  test classpath. The comment above the kotlin-logging dependency (`:73`) quotes `api(libs.slf4j.api)`, the declaration it
  names.
- **Why:** a comment says what the code requires and does and not how it came about, and a comment that names a
  declaration quotes it as the code now writes it.
- **Based on:** [the documentation levels](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/README.md),
  which the plan's [Documentation impact](plan.md#documentation-impact) follows.

### The commits

- **Plan:** [Version control](plan.md#version-control): one commit carrying the six files, with the subject
  `fix(build): keep dependency and plugin versions in a version catalog`.
- **What differs:** `fe0d795` is `build: move dependency and plugin versions into a version catalog` and carries the
  catalog, `build.gradle.kts`, `settings.gradle.kts` and `plan.md`. `README.md` and `CHANGELOG.md` are committed with the
  documents.
- **Why:** the README paragraph repeats the resolver's reason as the final comments word it, so the README and the
  CHANGELOG follow that wording. The `build:` type is the one this build's earlier configuration commits carry, such as
  `build: bump version to 3.0.0`.
- **Based on:** [Version control](plan.md#version-control), whose rule that the plan is committed with the change it
  describes holds.

## 3. Measurements

Each reading compares the baseline (`391938e`) with the tree of the change, in one checkout and in sequence, on Windows 11
with Gradle 9.0.0 launched on JDK 23.0.2 and the 17 toolchain compiling. The checks are those of
[The proof](plan.md#the-proof). No test suite exercises this change, so none is among these measurements, as the plan's
[Regression test](plan.md#regression-test) says.

- **A, the literal scan.** At `391938e` it prints ten lines: `build.gradle.kts:16`, `:17`, `:21`, `:29`, `:30`, `:74`,
  `:82`, `:83` and `:89`, and `settings.gradle.kts:2`. On the tree of the change it prints two: `build.gradle.kts:21`, the
  project's own `version = "3.0.0"`, and `settings.gradle.kts:3`, the resolver's `version "1.0.0"`.
- **B, the build reads the catalog.** With the kotlin-logging entry changed to `8.0.6` and nothing else, `dependencyInsight`
  on `jvmRuntimeClasspath` read `io.github.oshai:kotlin-logging:8.0.6`. The entry was set back to `8.0.7`.
- **C, the resolved graph.** The 986 lines of `./gradlew --quiet dependencies` are identical before and after.
- **D, the publication files.** The eight generated files, `pom-default.xml` and `module.json` of `kotlinMultiplatform`,
  `jvm`, `js` and `wasmJs`, are byte-identical. No `files` entry of any module file changed, so the JVM jar, the two
  klibs, the metadata jar and the sources jars are identical too.
- **E, the API dumps.** `checkKotlinAbi` passed, and `api/` and `kotlin-js-store/` are as committed.
- **F, the change set.** The three build files, `README.md`, `CHANGELOG.md`, this folder's `plan.md` and this record, and
  the unit's entry in the parent's `impact.md`, beside the generated board files that the plan's
  [Version control](plan.md#version-control) keeps out of the commits. `git diff --stat 391938e` shows `build.gradle.kts` at
  32 lines (16 added, 16 removed), `settings.gradle.kts` at one added and `gradle/libs.versions.toml` at 28 added. The
  plan's nine and nine hold at `fe0d795`; the seven further lines on each side are the comments of section 2.
- **After the comment wording.** `git diff fe0d795` shows comment lines only, so no line of code moved after that commit.
  Checks A and C to E were repeated on a copy of the final tree outside the repository, in the directory where a copy of
  `391938e` had been read, so that the klib digests compare: the same two lines, the same 986-line graph, the same eight
  files, the same SHA-256 for the eight jar and klib files built beside them, and `checkKotlinAbi` green.

## 4. Acceptance

Each requirement is that of [`plan.md`](plan.md#requirements).

| # | Requirement | Result |
|---|---|---|
| 1 | The catalog | Met. `gradle/libs.versions.toml` holds the seven versions, the five library entries and the two plugin aliases, each with the baseline's value. |
| 2 | The build reads it | Met. The reads of section 1; check A finds no dependency or plugin literal, and check B moves the build with one catalog entry. |
| 3 | What stays outside | Met. Check A: the project's own version and the resolver's. |
| 4 | Published output | Met. Check D: the eight files are byte-identical, and with them the artifacts they list. |
| 5 | Resolution | Met. Check C. |
| 6 | API | Met. Check E: `checkKotlinAbi` passed, with both dumps and the Yarn lock as committed. |
| 7 | Documents | Met. `README.md` and `CHANGELOG.md` carry the plan's text, as section 1 gives them. |
| 8 | Nothing else | Met. Check F: the plan's change set, with this record and the unit's entry in `impact.md`. |
