# Final implementation: log through kotlin-logging in the JVM sources (#20)

The as-built record of
[SpartanLaboratories/GeneralTools#20](https://github.com/SpartanLaboratories/GeneralTools/issues/20). It states what was
built, where the build departs from [`plan.md`](plan.md), the measurements that show it holds, and the acceptance of
each requirement. What the change does to its surroundings and what it leaves open is in
[`consequences.md`](consequences.md); this record does not repeat it.

The branch is `fix/issue-20-kotlin-logging-jvm-sources`, cut from `feat/issue-7-kotlin-multiplatform` at `b8d2758`, and
it lands into that branch. The capture tests landed with the plan in `b9d7c5f`, and the change to the sources, the README
and the CHANGELOG in `212a5a5`.

## 1. What was built

Seven files changed or were added, each as [`plan.md`](plan.md#fix) gives it except where section 2 says otherwise.

- **`MiscJvm.kt`.** `import io.github.oshai.kotlinlogging.KotlinLogging` is the first import line and
  `import org.slf4j.LoggerFactory` is gone; `import org.slf4j.Logger` stays for `Logger.time`. The logger is
  `private val log = KotlinLogging.logger("com.spartanlabs.generaltools.Misc")`, its type inferred, under the unchanged
  KDoc line. The three calls of `asURL` and `read` are `log.debug { "..." }` with the texts of the plan's table, each in
  its place before the operation that can fail. `Logger.time` is unchanged but for its KDoc.
- **`UserActions.kt`.** The same import change, the logger
  `private val log = KotlinLogging.logger("com.spartanlabs.generaltools.UserActions")`, and the ten calls as lambda
  calls of the same level (six DEBUG, one INFO, three TRACE) with the texts of the plan's table. Besides the KDoc below
  and one line comment in `screenshotBrowser`, no other line changed, and the file keeps its CRLF line endings.
- **The KDoc.** Each of the nine public functions that log (`asURL`, `read`, `cropImage`, `to`, `saveTo`,
  `screenshotBrowser`, `openInBrowser`, `screenshotArea` and `screenshotFull`) carries `@param`, `@return` and `@throws`
  tags and one line saying what it logs, at which level and on which logger, before the operation that can fail.
  `Logger.time` has its parameters and its contract: it runs the action once on the calling thread and logs
  `"<actionName> took <n>ms"` at INFO on the receiver. Two descriptions now say what the code does:
  `screenshotBrowser` does not detect when the page has loaded, it waits a fixed 1.6 s and captures the fixed area
  `x=40, y=100`, 2520 x 1280, and `to` writes `$fileName.png`. The note on the private `typeText` now says that only
  lowercase ASCII letters give the intended key. No declaration, call or import changed.
- **The capture tests.** `AsUrlLoggingTest`, `ReadLoggingTest` and `UserActionsLoggingTest`, in the integration tests
  under `src/jvmTest/kotlin/com/spartanlabs/testing/integration/generaltools/`, one class per file, are the plan's
  [Test sources](plan.md#test-sources) with their imports grouped under region comments: fourteen tests that read the
  logger name, level and formatted message of each event at the logback backend through the existing `LogCapture` and
  `logback-test.xml`, both unchanged. `AsUrlLoggingTest` and `ReadLoggingTest` hold two each; `UserActionsLoggingTest`
  holds ten, covering `cropImage`, `to`, `saveTo`, `openInBrowser`, `screenshotBrowser`, `screenshotArea` and
  `screenshotFull`. Each call that takes an input is also run on an input that fails after its log line, and the test
  asserts that exactly the events logged before the failure are there, so a log line moved behind its operation turns a
  test red. The inputs fail before anything acts on the machine: no test opens a browser, moves the mouse, presses a key
  or clicks.
- **The README.** The last two lines of the Logging section's first bullet are the plan's three
  ([README](plan.md#readme)), now `README.md:277-279`: every logger is a kotlin-logging logger, those of `read`, `asURL`
  and `UserActions` included, and `Logger.time` logs to the slf4j `Logger` it is called on. The rest of the section is as
  it was.
- **The CHANGELOG.** `CHANGELOG.md` holds a second bullet under `[Unreleased]`, `Changed`, the plan's
  [Changelog](plan.md#changelog) word for word (Issue #20), in the layout of the first.

No build file, API dump, Yarn lock or other source changed, and no version moved: `3.0.0` is unchanged and the entry
stays under `[Unreleased]`.

## 2. Deviations

Each file is as [`plan.md`](plan.md#fix) gives it, apart from three readings.

### The KDoc of the two sources

- **Plan:** [The source files](plan.md#the-source-files): "Only the logger's declaration, the import that serves it and
  the call lines change; every other line ... stays", and its Documentation paragraph, which has level 1 change no further
  than the loggers' KDoc lines staying true.
- **What differs:** the KDoc and the one line comment of section 1, in `MiscJvm.kt` and `UserActions.kt`.
- **Why:** a public function carries `@param`, `@return` and `@throws` tags and states its behavioural contract, and each
  of these nine functions also logs, so a consumer reading the documentation learns there which logger it writes to, at
  which level and before which operation, which is what a consumer's backend rules key on. Two descriptions promised
  behaviour the code does not have, so they were corrected with the rest instead of left standing beside accurate ones.
- **Based on:** the plan's Documentation paragraph followed [the documentation levels](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/README.md)
  for the lines it changed. The architecture leaves the audit of the other KDoc to `built-units-review` (#30), whose
  audit of these two files now starts from this ([section 11.2](../architecture.md#112-remaining-units-and-landing-order),
  row 7).

### The imports of the three capture tests

- **Plan:** [Test sources](plan.md#test-sources), whose three classes have plain, ungrouped imports.
- **What differs:** each class groups its imports under region comments in the order the Commenting page sets out: the
  `com.spartanlabs.generaltools` functions under "1. Organization Internal", the JDK imports under "3. Utility /
  Catch-all", and logback and `kotlin.test` under "4. Programming Infrastructure and Support", logging and testing in
  subgroups. The imports themselves are the plan's.
- **Why:** the convention applies to the files added now, and the grouping of the files that exist is left to one change
  of its own, so the two sources keep their imports as they were.
- **Based on:** [#22](https://github.com/SpartanLaboratories/GeneralTools/issues/22), "keep new files to it", and the plan's
  [Not in this fix](plan.md#not-in-this-fix), which leaves the two files' imports to it.

### The capture tests on the unchanged sources

- **Plan:** [Order of work](plan.md#order-of-work), step 2, and [The proof](plan.md#the-proof), which runs every command
  in one checkout, check D among them.
- **What differs:** the run of the three classes on the unchanged sources, with a display and headless, was made in an
  export of `b8d2758` outside the repository (`git archive b8d2758`) with the three test files added and nothing else
  changed. Every other reading was taken in the checkout.
- **Why:** the checkout's sources already held the change when the tests were added. The export's JVM main classes still
  referenced `org/slf4j/LoggerFactory` in `MiscKt__MiscJvmKt.class` and `UserActionsKt.class`, which shows that it compiled
  the unchanged sources.
- **Based on:** the architecture's order of work, which has `jvm-logging` verified by tests where the two files stand
  ([section 11.2](../architecture.md#112-remaining-units-and-landing-order), "Why this order").

## 3. Measurements

Each reading was taken in the main checkout, in sequence, on the baseline sources (`b8d2758`) and then on the changed
ones, except the one section 2 names, on Windows 11 with Gradle 9.0.0 launched on JDK 23.0.2 and the 17 toolchain
compiling and running the tests. The machine has a display; the headless runs force `java.awt.headless=true` on the test
JVM with the init script of check D, kept outside the repository. The checks are those of
[The proof](plan.md#the-proof).

- **A, the logger reading.** Before the first edit, `git grep -n 'LoggerFactory' -- ':(glob)src/*Main/**'` printed four
  lines:

  ```text
  src/jvmMain/kotlin/generaltools/MiscJvm.kt:15:import org.slf4j.LoggerFactory
  src/jvmMain/kotlin/generaltools/MiscJvm.kt:18:private val log: Logger = LoggerFactory.getLogger("com.spartanlabs.generaltools.Misc")
  src/jvmMain/kotlin/generaltools/UserActions.kt:4:import org.slf4j.LoggerFactory
  src/jvmMain/kotlin/generaltools/UserActions.kt:17:private val log = LoggerFactory.getLogger("com.spartanlabs.generaltools.UserActions")
  ```

  and, after `./gradlew --quiet jvmMainClasses`, `grep -rl 'org/slf4j/LoggerFactory' build/classes/kotlin/jvm/main`
  printed two class files:

  ```text
  build/classes/kotlin/jvm/main/com/spartanlabs/generaltools/MiscKt__MiscJvmKt.class
  build/classes/kotlin/jvm/main/com/spartanlabs/generaltools/UserActionsKt.class
  ```

  After the change both print nothing and exit 1.
- **The capture tests.** The three classes ran on the unchanged sources and on the changed ones, each time with a
  display and headless: fourteen of fourteen passed all four times (`AsUrlLoggingTest` 2, `ReadLoggingTest` 2,
  `UserActionsLoggingTest` 10), none failing, erroring or skipped.
- **B, the publication comparison.** The eight `generate*` tasks were run before the edit, their output kept in a scratch
  directory outside the repository, and run again after it. `diff -r --strip-trailing-cr` shows exactly three hunks, all
  in `jvm/module.json`, each the `size` and four digests of one `files` entry: `GeneralTools-jvm-3.0.0.jar` in
  `jvmApiElements-published` and in `jvmRuntimeElements-published`, 63398 to 64441 bytes, and
  `GeneralTools-jvm-3.0.0-sources.jar` in `jvmSourcesElements-published`, 34365 to 34383 bytes. Every POM,
  `kotlinMultiplatform/`, `js/` and `wasmJs/` are identical, so no dependency, variant or attribute line moved, and the
  klibs, the metadata jar and the other sources jars are byte-identical. The sources jar's sizes differ from those the
  plan observed in its scratch copy (34549 to 34543), and the hunk is the one the plan names.
- **C, the API dumps.** `checkKotlinAbi` passed, and `git diff --exit-code -- api kotlin-js-store` is empty afterwards.
  `updateKotlinAbi` was not run.
- **D, the tests.** On the changed sources, `./gradlew jvmTest checkKotlinAbi` with a display and
  `./gradlew jvmTest --init-script <scratch>/headless.init.gradle` headless each ended `BUILD SUCCESSFUL`. The plan's
  totals script read `jvmTest` at 49 classes and 406 tests both times, with 0 failures and 0 errors; 0 skipped with a
  display and 2 headless, the two screenshot tests of `UserActionsTest`. The compilation printed no warning.
  `jsNodeTest` and `wasmJsNodeTest` were not run, as the plan says.
- **E, the change set.** `git status --porcelain` lists `MiscJvm.kt`, `UserActions.kt`, `README.md`, `CHANGELOG.md`, the
  three test files and this folder, beside the generated board files the plan's
  [Version control](plan.md#version-control) keeps out of the commits. `git diff --stat` shows `MiscJvm.kt` at 10 lines
  (5 added, 5 removed), `UserActions.kt` at 24 (12 and 12), `README.md` at 5 (3 and 2) and `CHANGELOG.md` at 4 (added).
- **After the KDoc and the import grouping.** The readings of C and D were repeated on the sources as documented, on a copy
  of the two sources and the three test files outside the repository: `checkKotlinAbi` passed with both dumps as
  committed, and `jvmTest` read 49 classes and 406 tests with 0 failures and 0 errors, 0 skipped with a display and 2
  headless, and no compiler warning.
- **CI.** The `CI` workflow (`./gradlew build` on Linux with Temurin 17) passed on the push of `212a5a5`, so the build
  holds without a display and on the floor JDK as well, as the plan's [Risks](plan.md#risks) expected.

## 4. Acceptance

Each requirement is that of [`plan.md`](plan.md#requirements).

| # | Requirement | Result |
|---|---|---|
| 1 | Loggers | Met. Both files hold `private val log = KotlinLogging.logger("<name>")` under the 2.x names; check A prints nothing for the sources and the JVM main classes. |
| 2 | Calls | Met. The thirteen calls are lambda calls of the same level with the plan's texts. The capture tests pin the logger name, level and text of ten of them, all but the three unused private helpers', green before and after the change, with a display and headless. |
| 3 | The slf4j contract | Met. `Logger.time` and `import org.slf4j.Logger` are unchanged, and no build line changed. |
| 4 | API and published output | Met. Check C: `checkKotlinAbi` passed and both dumps are as committed. Check B: three hunks, the size and digests of the JVM jar and the JVM sources jar in `jvm/module.json`, nothing else. |
| 5 | Tests | Met. Fourteen capture tests in the integration tests pin the ten calls of `asURL`, `read`, `cropImage`, `to`, `saveTo`, `openInBrowser`, `screenshotBrowser`, `screenshotArea` and `screenshotFull`, each call that takes an input also on one that fails after its log line; fourteen of fourteen before and after, with a display and headless, and none acts on the machine. `jvmTest` at 406 tests, none failing: 0 skipped with a display, 2 headless. |
| 6 | Documents | Met. `README.md:277-279` and the second `[Unreleased]` entry of `CHANGELOG.md`, as section 1 gives them. |
| 7 | Nothing else | Met. Check E: the two source files, the three test classes, `README.md`, `CHANGELOG.md` and this folder's documents; the KDoc in the two sources is the first reading of section 2. |
