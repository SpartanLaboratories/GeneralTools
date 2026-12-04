# Plan: depend on kotlin-logging 8.0.7

- **Covers:** [SpartanLaboratories/GeneralTools#26](https://github.com/SpartanLaboratories/GeneralTools/issues/26),
  *"Depend on kotlin-logging 8.0.7"*, a sub-issue of the tracking issue
  [SpartanLaboratories/GeneralTools#7](https://github.com/SpartanLaboratories/GeneralTools/issues/7),
  *"Make GeneralTools Kotlin Multiplatform (Color and geometry usable from common code)"*.
- **Architecture:** [`../architecture.md`](../architecture.md), unit 1, `kotlin-logging-version`
  ([section 11.2](../architecture.md#112-remaining-units-and-landing-order)). The unit rests on the one version in
  [section 3.4](../architecture.md#34-verified-outside-world-facts-the-design-rests-on) and S3, the README rule in
  [section 8.1](../architecture.md#81-this-repository), the publication comparison in S16 and
  [section 11.3](../architecture.md#113-break-ledger-and-proof), and on assumptions A8 and A14.
- **Branch:** `fix/issue-26-depend-on-kotlin-logging-8-0-7`, cut from the integration branch
  `feat/issue-7-kotlin-multiplatform`, which it lands into by its own pull request (not `master`). This plan is
  committed in the same commit as the change it describes.
- **What this plans:** the kotlin-logging dependency moves from 8.0.4 to 8.0.7; the README's Logging section names the
  new version; `CHANGELOG.md` is created with its `[Unreleased]` section and this change's entry. The proof is a
  resolution check and a publication comparison in which only the kotlin-logging version differs, with both API dumps
  and every test result unchanged.
- **Status:** planning only.
- **Version:** none moves. The branch carries the unreleased `3.0.0` (A14).
- **Baseline:** `feat/issue-7-kotlin-multiplatform` at `36713b5`. Line references are to it.

## Requirements

1. **The dependency.** `commonMain` declares `io.github.oshai:kotlin-logging:8.0.7`: an exact version, `implementation`,
   never `api`. No other build line changes.
2. **Resolution.** Every classpath of every target resolves kotlin-logging to 8.0.7: the compile and runtime classpaths
   of `jvm`, `js` and `wasmJs`, and the JVM test runtime classpath.
3. **Published output.** In the generated POM and Gradle module file of every publication, only the kotlin-logging
   version differs from the baseline. The dependency stays run-time only: it is in the runtime variants and the
   `runtime`-scope POM entries of the three target publications and nowhere else, `slf4j-api` stays in the JVM API
   variant, and the `kotlin-stdlib` requirement stays `2.2.0` (A8). The root publication's files are identical, and so
   are the JVM jar, the two klibs and the sources jars.
4. **API.** `api/GeneralTools.api` and `api/GeneralTools.klib.api` are unchanged, and `checkKotlinAbi` passes without
   either being rewritten. `kotlin-js-store/yarn.lock` is unchanged.
5. **Build.** `./gradlew build` is green on every target, with the baseline's test counts: 392 tests in `jvmTest`, 354
   in `jsNodeTest` and 354 in `wasmJsNodeTest`, none failing or skipped.
6. **Floors.** No compatibility floor moves. 8.0.7 requires the same `kotlin-stdlib` 2.1.21 as 8.0.4, which is below the
   published 2.2.0 requirement, and its classes stay at class-file major 52 with one major-61 `module-info.class`,
   within the Java 17 floor.
7. **Documents.** The README's Logging section names 8.0.7 and is otherwise unchanged and true. `CHANGELOG.md` exists in
   the Keep a Changelog layout, with an `[Unreleased]` section and this change's entry under `Changed`.
8. **Nothing else.** The change set is `build.gradle.kts`, `README.md`, `CHANGELOG.md` and this plan.

**Not in this fix.** The loggers of `MiscJvm.kt` and `UserActions.kt` (`jvm-logging`, #20); the version catalog, which
takes over the literal (`version-catalog`, #24); the state boards and work boards; any version bump; the other
repositories' dependencies.

## Root cause

**Cause.** `build.gradle.kts:74` writes the literal `8.0.4`. It was added in `d178280` (2026-10-20), when 8.0.4
(released 2026-05-27) was the newest kotlin-logging. 8.0.5 and 8.0.6 followed on 2026-11-06 and 8.0.7 on 2026-11-10
([Maven Central metadata](https://repo1.maven.org/maven2/io/github/oshai/kotlin-logging/maven-metadata.xml),
[releases](https://github.com/oshai/kotlin-logging/releases)), and the organization's Logging policy, added on
2026-11-14, names 8.0.7 as
[the one version](https://github.com/SpartanLaboratories/.github/blob/main/policy/logging/README.md#one-kotlin-logging-version).
The version is a literal in the one build script, so nothing ties it to that value.

**Where it shows.** Generating the publications at `36713b5` writes eight files, and six of them carry the version. The
other occurrences in the repository are accounted for under
[Documents that keep 8.0.4](#documents-that-keep-804).

| Publication (artifact) | `module.json` (the Gradle module file) | `pom-default.xml` |
|---|---|---|
| `jvm` (`GeneralTools-jvm`) | `:92`, `"requires": "8.0.4"`, in `jvmRuntimeElements-published` | `:57`, `kotlin-logging-jvm`, `runtime` scope |
| `js` (`GeneralTools-js`) | `:97`, in `jsRuntimeElements-published` | `:52`, `kotlin-logging-js`, `runtime` scope |
| `wasmJs` (`GeneralTools-wasm-js`) | `:83`, in `wasmJsRuntimeElements-published` | `:46`, `kotlin-logging-wasm-js`, `runtime` scope |
| `kotlinMultiplatform` (`GeneralTools`) | no mention | no mention; the POM lists `kotlin-stdlib` 2.2.0 only |

The remaining structure that A8 names is already as designed at the baseline: the `jvm` module file lists `slf4j-api`
2.0.16 and `kotlin-stdlib` 2.2.0 in `jvmApiElements-published`, and adds `org.apache.directory.studio:org.apache.commons.io`
2.4 and kotlin-logging in `jvmRuntimeElements-published`. Neither committed dump mentions kotlin-logging, since an
`implementation` dependency is in no signature.

**What 8.0.4 to 8.0.7 changes in the dependency**, read from the published files and from
[the comparison of the two tags](https://github.com/oshai/kotlin-logging/compare/8.0.4...8.0.7):

- **Published shape.** The POMs of the four 8.0.7 components (`kotlin-logging` and its `-jvm`, `-js` and `-wasm-js`
  targets) equal 8.0.4's apart from the version, and their module files equal 8.0.4's apart from the artifact sizes and
  digests. No dependency is added, removed or re-versioned on any target: `kotlin-logging-jvm` still holds one
  dependency, `kotlin-stdlib` `requires 2.1.21` (compile scope in the POM), and no slf4j. Its JVM jar holds 64 classes
  at major 52 and `module-info.class` at major 61, with no `META-INF/versions/` entry, as 8.0.4's does with 69; the
  difference is synthetic classes inside the coroutine MDC helper `KotlinLoggingAsyncMDCKt`. Its build still uses
  Kotlin 2.1.21.
- **Main sources that differ.** `KLogger` gains a default `at(level, block)` overload and keeps its three abstract
  members (`name`, `isLoggingEnabledFor(level, marker)` and `at(level, marker, block)`); `LocationAwareKLogger` overrides
  the overload (a fix for the caller information of `logger.at(...)`); `withLoggingContextAsync` handles the MDC
  differently on the JVM; two KDoc and string-template touch-ups. The rest of the difference is tests, build files, CI and
  documentation. The startup message, the configuration objects and their opt-outs, the slf4j logger factory and the JS
  and Wasm backends are not among the differences.
- **What reaches this library.** Nothing in `src/` calls `at(...)`, `withLoggingContext*` or reads caller information.
  The one class that implements `KLogger`, the test fake `RecordingKLogger`, overrides exactly the three unchanged
  abstract members.

## Fix

### Dependency declaration

`build.gradle.kts:74`, the one line of the build that changes. Only the version moves:

```kotlin
implementation("io.github.oshai:kotlin-logging:8.0.7")   // exact version, no range; internal use only, never api
```

The comment on `:73` stays true: 8.0.7's JVM artifact still declares no slf4j, so `jvmMain`'s `api(slf4j-api)` supplies
it. The declaration stays in `commonMain` alone; the test source sets see it through their association with main, as
they do today.

### README

`README.md:269`: `8.0.4` becomes `8.0.7`, in place and character for character, so the wrapping of the paragraph holds.
Nothing else in the Logging section (`README.md:267-288`) changes, and each statement in it still holds at 8.0.7:

- the JVM delegates to slf4j by default, and JS and Wasm log to the console through the direct logger at INFO, with an
  `Appender` that receives each event with its logger name;
- the startup line is `kotlin-logging: initializing... active logger factory: <factory>`, printed with `println` and
  switched off by `-Dkotlin-logging.logStartupMessage=false` or `KOTLIN_LOGGING_STARTUP_MESSAGE=false` (the same name in
  `process.env` on JS);
- the sources behind these are not among the differences between the two tags, and the console output of the three test
  tasks is identical at both versions (see [The proof](#the-proof)).

`README.md:277-278` (the JVM-only helpers log through slf4j directly) stays true until `jvm-logging` (#20) changes
those files, and the migration row at `README.md:300` says only "kotlin-logging 8".

### Changelog

Create `CHANGELOG.md` at the repository root with this content. It is the Keep a Changelog layout of the organization
repository's `CHANGELOG.md`, without a Semantic Versioning sentence, since the versions here follow
`Major.Feature.MinorChange`:

```markdown
# Changelog

All notable changes to this project are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Changed

- kotlin-logging is 8.0.7, the organization's one kotlin-logging version, in place of 8.0.4. It stays an internal
  dependency that consumers get at run time only, and no public API changes (Issue #26).
```

The entry sits under `Changed` because it changes an existing dependency; each later landing adds its own entry under
`[Unreleased]`, and the release turns the section into `[3.0.0] - <date>`.

### Documents that keep 8.0.4

`git grep -n -F 8.0.4` at `36713b5` lists these. None is edited by this change.

| Where | What it says | Why it stays |
|---|---|---|
| `architecture.md` section 3.1 (`:235`, `:257`, `:272`) | The baseline `29dd4ff`: the declaration, the Logging text and the README name 8.0.4 | A record of that baseline, true of it; sections 3.4, S3, S11 and 11.2 already state the move |
| `impact.md:76` | The adoption row: 8.0.4 becomes 8.0.7 in `kotlin-logging-version` | A statement of the move, true before and after |
| `final-implementation.md:404`, the built units' plans (`plan-logging.md`, `plan-kmp-build.md`, `plan-generaltools-breaks.md`, `plan-two-doubles.md`), `research/`, `superseded/` | The version true when each was written | Each names the paths and versions true at its own commits (section 8.1) |
| `docs/dashboards/` (the state boards) | The code at a named commit | Generated from the code; regenerated when this change lands, not edited by hand |
| `plan.json`, `plan.js` and `dashboard.html` here and in the parent folder, `docs/plans/board.*`, `docs/plans/index.html` | The work boards' data and renderings | Generated by the board tooling |

### Order of work

1. **Baseline snapshot, before the first edit.** Take the red readings of checks A and B in [The proof](#the-proof), and
   keep the generated publication files in a directory outside the repository.
2. **Edit** `build.gradle.kts:74` and `README.md:269`, and create `CHANGELOG.md`.
3. **After snapshot.** Take the same readings again: checks A and B go green.
4. **Build.** `./gradlew build` and checks C and D.
5. **Change set.** Check E.

## Regression test

### Why no test class is added

No test is added to any named test set (gating, component, integration, deterministic, e2e, nonfunctional or uat).

- **Nothing observable differs.** The logic that changes is inside kotlin-logging, and none of the differences listed in
  [Root cause](#root-cause) reaches a call this library makes. Any assertion on the library's behaviour (logger name,
  level, rendered text) passes identically before and after, so none can fail today.
- **The one thing that differs is a number.** A test that pins `8.0.7` would write the version a second time. The next
  move of the version would need two edits, and the organization's one-version rule is a policy about the build, not a
  behaviour of the library. `version-catalog` (#24) makes the catalog the one home of the version.
- **The design makes the proof a procedure.** The publication comparison is a procedure and not a task (S16). The
  committed guard for the logging dependencies in the published shape is the component-set assertion that
  `module-split` (#21) adds (section 11.3, "The logging dependencies").

What can fail before the change is therefore a build-level reading, and checks A and B are red at the baseline. The
existing tests are green at both versions: 392, 354 and 354 tests pass with kotlin-logging 8.0.4 and with 8.0.7.

The tests that already cross the kotlin-logging boundary run unchanged, and are the regression net for what the library
relies on (the logger name passed through to slf4j, the level, the lazily rendered text, no throwable):

| Set | Path | Covers |
|---|---|---|
| component | `src/commonTest/kotlin/com/spartanlabs/testing/component/generaltools/FailureTest.kt` with `RecordingKLogger.kt` | The failure helper against a hand-written `KLogger`, on all three targets |
| integration | `src/jvmTest/kotlin/com/spartanlabs/testing/integration/geometry/FailureSitesLoggingTest.kt`, `TwoDoublesDivisionLoggingTest.kt` and `arithmetic/ArithmeticDivisionLoggingTest.kt`, and `.../integration/generaltools/EvaluateListLoggingTest.kt` | The real kotlin-logging, slf4j and logback path: logger name, level, text, no throwable |

Every test source set compiles against the changed dependency, and the repository is one module, so the whole
`./gradlew build` is the right run and no module is left untouched.

### The proof

Run every command from the repository root, on one machine, in one checkout, in sequence. A klib records absolute source
paths, so two checkouts give different klib digests in the module files.

**A. The resolved version, on every classpath.** Red before, green after.

```sh
for c in jvmCompileClasspath jvmRuntimeClasspath jvmTestRuntimeClasspath \
         jsCompileClasspath jsRuntimeClasspath wasmJsCompileClasspath wasmJsRuntimeClasspath; do
  ./gradlew --quiet dependencyInsight --dependency kotlin-logging --configuration "$c" | head -1
done
```

Before the edit the seven lines read `io.github.oshai:kotlin-logging:8.0.4`. After it each reads
`io.github.oshai:kotlin-logging:8.0.7`.

**B. The publication comparison.** `generate*` tasks write the POM and the Gradle module file of each publication; they
sign nothing and upload nothing. Never run a `sign*`, `publish*` or `prepareMavenCentralPublishing` task in this change.
Run the same two commands before and after the edit, with a scratch directory outside the repository for `<scratch>`:

```sh
rm -rf build/publications
./gradlew generatePomFileForKotlinMultiplatformPublication generatePomFileForJvmPublication \
          generatePomFileForJsPublication generatePomFileForWasmJsPublication \
          generateMetadataFileForKotlinMultiplatformPublication generateMetadataFileForJvmPublication \
          generateMetadataFileForJsPublication generateMetadataFileForWasmJsPublication
rm -rf <scratch>/before && cp -r build/publications <scratch>/before     # before the edit only
diff -r --strip-trailing-cr <scratch>/before build/publications          # after the edit only
```

The outputs land in `build/publications/<publication>/pom-default.xml` and `build/publications/<publication>/module.json`
(the module file, published as `<artifact>-<version>.module`) for `kotlinMultiplatform`, `jvm`, `js` and `wasmJs`. Before
the edit, `grep -rn '8\.0\.4' build/publications` prints the six lines of the table under
[Root cause](#root-cause). After it, the diff is exactly six one-line hunks, one at each of those lines, each changing
`8.0.4` to `8.0.7`, and nothing else. The line numbers are those measured at the baseline; the assertion is six
version-only hunks, whatever their numbers.

An empty diff for `kotlinMultiplatform/` and no `files` hunk anywhere shows that the root publication, the JVM jar, the
two klibs, the metadata jar and the sources jars are byte-identical, because their sizes and digests are listed in the
module files. Afterwards `grep -rn '8\.0\.4' build/publications` prints nothing and
`grep -rn 'kotlin-logging' build/publications` prints six lines, none under `kotlinMultiplatform/`. Any other hunk is a
failure to explain before going on.

**C. The API dumps.** `./gradlew checkKotlinAbi` passes (it is part of `check`, so of `build`), and
`git diff --exit-code -- api kotlin-js-store` is empty afterwards. Never run `updateKotlinAbi` in this change: both
dumps are expected to stay as committed, and a failing `checkKotlinAbi` or Yarn lock check means the bump did something
this plan did not expect, so stop and report it.

**D. The build on every target.** `./gradlew build` ends `BUILD SUCCESSFUL`, with `checkKotlinAbi`, `jvmTest`,
`jsNodeTest` and `wasmJsNodeTest` among the executed tasks. Read the counts from the test reports:

```sh
python - <<'EOF'
import glob, xml.etree.ElementTree as ET
for task in ("jvmTest", "jsNodeTest", "wasmJsNodeTest"):
    totals = dict.fromkeys(("tests", "failures", "errors", "skipped"), 0)
    for path in glob.glob(f"build/test-results/{task}/*.xml"):
        root = ET.parse(path).getroot()
        for key in totals:
            totals[key] += int(root.get(key, 0))
    print(task, totals)
EOF
```

Expected: `tests` 392 for `jvmTest` and 354 for each of `jsNodeTest` and `wasmJsNodeTest`, with `failures`, `errors` and
`skipped` all 0.

**E. The change set.** `git status --porcelain` lists `build.gradle.kts`, `README.md`, `CHANGELOG.md` and this folder's
`plan.md`, and nothing else besides the generated board files named under [Version control](#version-control).
`git diff --stat` shows `build.gradle.kts` and `README.md` at one line changed each.

**Observed** in a scratch copy of `36713b5` outside the repository, with the one line changed (Windows 11; Gradle 9.0.0
launched on JDK 23.0.2, the 17 toolchain compiling). Check A read 8.0.4 on all seven classpaths before and 8.0.7 on all
seven after. Check B produced exactly the six hunks, with `compileKotlinJvm`, `compileKotlinJs` and `compileKotlinWasmJs`
rerunning and `jvmJar`, `jsJar`, `wasmJsJar` and `allMetadataJar` reporting up to date. `./gradlew build` was green, with
`checkKotlinAbi` run and passed and the three test counts above, and no tracked file but `build.gradle.kts` differed
afterwards. The console output captured by the three test tasks (the startup line, the WARN lines, the log-capture
lines) was identical between the two versions once run-specific values were normalised (timestamps, temporary file
names, identity hash codes).

## Risks

- **A test fake coupled to kotlin-logging's interface.** `RecordingKLogger` implements `KLogger`. 8.0.7 adds a default
  member and no abstract one, so it compiles on all three targets, as the build above shows. A later bump that adds an
  abstract member breaks that compile, and the repair belongs in the fake.
- **Caller information on the JVM.** The `LocationAwareKLogger` fix changes the caller data of events logged through
  `logger.at(...)` when the slf4j backend is location-aware (logback is). This library never calls it, and no test or
  README statement depends on caller information, so a consumer's `%caller`-style pattern sees no change from GeneralTools.
- **What a consumer resolves.** A consumer of `GeneralTools` 3.0.0 gets kotlin-logging 8.0.7 at run time and none at
  compile time. Gradle picks the highest version asked for in the graph, so a graph that asks for a newer kotlin-logging
  keeps it. Consumers pinned to 2.x see nothing.
- **Floors.** None moves (Requirements, item 6).
- **Not run before the push.** CI (Linux, Temurin 17) runs on the push. Nothing in the change is platform-specific; a
  failure there would be a resolution or platform fault, not this change's content.
- **Drift returns until the catalog lands.** The version is again a literal in the build script until `version-catalog`
  (#24) writes it once.
- **The CHANGELOG wording.** The entry records this landing's change. 8.0.4 never shipped, because 2.2.0 has no
  kotlin-logging, so the `[3.0.0]` section should word the logging dependency for a reader who never saw 8.0.4. That is
  left to the units that write the logging entries (`built-units-review`) and turn the section into `[3.0.0]`
  (`release`).
- **The comparison is valid only on one machine and one path.** Two checkouts differ in klib digests; the procedure
  builds both sides in the same checkout, in sequence.
- **Later units.** `jvm-logging` (#20) logs through this dependency, and its proof expects the publication files to stay
  as this change leaves them. `version-catalog` (#24) takes the line at `build.gradle.kts:74` in the shape above and
  writes `kotlin-logging = "8.0.7"` into the catalog. Every later unit that touches the build repeats check B with the
  same eight tasks; the artifact names in the table under Root cause change with `module-split` (#21).

## Version control

- **Branch:** `fix/issue-26-depend-on-kotlin-logging-8-0-7`, cut from `feat/issue-7-kotlin-multiplatform` at `36713b5`.
  The pull request targets `feat/issue-7-kotlin-multiplatform`.
- **Commit:** one, `fix(logging): depend on kotlin-logging 8.0.7`. It carries `build.gradle.kts`, `README.md`,
  `CHANGELOG.md` and this `plan.md`, so `git log --follow` binds the plan to the change. The dependency, the README line
  and the CHANGELOG entry that record it move together.
- **No version moves** (A14). The landing into the integration branch releases nothing, and `3.0.0` is released once, at
  the release landing.
- **The issue closes by hand.** A pull request into a branch that is not the default branch closes no issue, so #26 is
  closed with a link to the pull request, or at the release landing (A14).
- **Files kept out of the commit.** The working tree also holds work-board files that the board tooling generates:
  `plan.json`, `plan.js` and `dashboard.html` (modified in `docs/plans/7-kotlin-multiplatform/`, new in this folder), and
  `board.json`, `board.js` and `index.html` (modified in `docs/plans/`). They are committed with the board updates, not
  with this change.
