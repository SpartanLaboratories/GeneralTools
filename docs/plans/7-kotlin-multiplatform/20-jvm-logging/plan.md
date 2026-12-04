# Plan: log through kotlin-logging in the JVM sources

- **Covers:** [SpartanLaboratories/GeneralTools#20](https://github.com/SpartanLaboratories/GeneralTools/issues/20),
  *"Log through kotlin-logging in the JVM sources as well (MiscJvm.kt, UserActions.kt)"*, a sub-issue of the tracking
  issue [SpartanLaboratories/GeneralTools#7](https://github.com/SpartanLaboratories/GeneralTools/issues/7),
  *"Make GeneralTools Kotlin Multiplatform (Color and geometry usable from common code)"*.
- **Architecture:** [`../architecture.md`](../architecture.md), unit 2, `jvm-logging`
  ([section 11.2](../architecture.md#112-remaining-units-and-landing-order)). The unit rests on the per-file logger
  convention of [S3](../architecture.md#s3-failure-and-logging-seam), on the two files it changes
  ([S8](../architecture.md#s8-misc-helpers) and [S9](../architecture.md#s9-desktop-edge)), on the test suite of
  [S10](../architecture.md#s10-test-suite), on the README rule of [section 8.1](../architecture.md#81-this-repository),
  on the adoption verdicts of [section 8.2](../architecture.md#82-adoption-verdicts) and on the publication comparison of
  [section 11.3](../architecture.md#113-break-ledger-and-proof).
- **Branch:** `fix/issue-20-kotlin-logging-jvm-sources`, cut from the integration branch
  `feat/issue-7-kotlin-multiplatform`, which it lands into by its own pull request (not `master`). This plan is committed
  with the first commit of the change it describes.
- **What this plans:** `MiscJvm.kt` and `UserActions.kt` obtain a kotlin-logging logger of the same name in place of the
  slf4j one, and each of their thirteen log calls becomes a lazy call of the same level that renders the same text. Three
  log-capture test classes pin the logger name, level, text and placement of ten of the thirteen calls at the logback
  backend, with a display and without one; the README's Logging section and `CHANGELOG.md` follow. The proof is a source and
  bytecode reading that is red today, capture tests that stay green across the change, an unchanged API dump, and a
  publication comparison in which only the size and digests of the JVM jar and its sources jar differ.
- **Status:** planning only.
- **Version:** none moves. The branch carries the unreleased `3.0.0` (A14).
- **Baseline:** `feat/issue-7-kotlin-multiplatform` at `b8d2758`. Line references are to it.

## Requirements

1. **Loggers.** `MiscJvm.kt` and `UserActions.kt` each hold `private val log = KotlinLogging.logger("<name>")`, with the
   names the 2.x code logged under: `com.spartanlabs.generaltools.Misc` and `com.spartanlabs.generaltools.UserActions`. No
   file under `src/commonMain` or `src/jvmMain` obtains a logger from slf4j, and no class of the JVM main output references
   `org/slf4j/LoggerFactory`.
2. **Calls.** Each of the thirteen calls (three in `MiscJvm.kt`, ten in `UserActions.kt`) is a lambda call of the same
   level, `log.<level> { "..." }`, and renders the text it rendered before. Every event reaches the backend with the same
   logger name, level, formatted message and caller frame, and still carries no throwable.
3. **The slf4j contract.** `Logger.time` keeps its slf4j `Logger` receiver, and `slf4j-api` stays an `api` dependency of
   the JVM source set. No build line changes: kotlin-logging is already an `implementation` dependency of `commonMain`,
   which the JVM compilation sees.
4. **API and published output.** `api/GeneralTools.api`, `Logger.time`'s descriptor included, and
   `api/GeneralTools.klib.api` are unchanged, and `checkKotlinAbi` passes without either being rewritten. In the generated
   publication files the dependency lists, variants and attributes are unchanged: the only differences are the size and
   digests of the JVM jar and of the JVM sources jar in the `jvm` module file, which hold the changed classes and sources.
   No public declaration changes: both loggers are `private`.
5. **Tests.** Log-capture tests in the integration set pin the logger name, level, text and placement of ten of the thirteen
   calls at the logback backend: those of `asURL`, `read`, `cropImage`, `to`, `saveTo`, `openInBrowser`, `screenshotBrowser`,
   `screenshotArea` and `screenshotFull`. The other three, in the unused private helpers, are the exceptions. Each pinned call
   logs before the operation that can fail, and every pinned call that takes an input is also run on an input that fails after
   its log line; `screenshotFull` takes none. The tests pass on the unchanged sources and after the change, on a machine with a
   display and on one without, and none opens a browser, moves the mouse, presses a key or clicks. `jvmTest` runs 406 tests,
   the 392 of the baseline and the fourteen new ones, none failing.
6. **Documents.** The README's Logging section says that every logger is a kotlin-logging logger and that `Logger.time` logs
   to the slf4j `Logger` it is called on. `CHANGELOG.md` holds this change's entry under `[Unreleased]`.
7. **Nothing else.** The change set is the two source files, the three test classes, `README.md`, `CHANGELOG.md` and this
   plan.

### Not in this fix

- **`Logger.time`.** It keeps its slf4j receiver, the caller's own logger and the public JVM contract; a twin on
  kotlin-logging's logger would put an internal dependency in the public API ([S8](../architecture.md#s8-misc-helpers),
  [section 8.2](../architecture.md#82-adoption-verdicts)). `slf4j-api` stays `api`.
- **The build.** No dependency, version or publication setting changes; the version literal is `version-catalog`'s (#24).
- **Where the files live.** `module-split` (#21) moves `UserActions.kt` to the desktop module unchanged. This change is made
  while the files stand where they are, so that the move is not blurred by a rewrite.
- **The unused private helpers of `UserActions.kt`.** `click`, `shiftType`, `typeText`, `typeCharacters` and
  `typeRandomKeys` have no caller. Their three log calls are converted with the rest and are the only three of the thirteen
  that no committed capture test pins ([What no committed test pins](#what-no-committed-test-pins)); deleting or exposing
  the helpers is a separate change.
- **The other tests' handling of the backend.** `EvaluateListLoggingTest`, `LoggerTimeTest` and the geometry capture tests
  stay as they are; they read events at the backend whatever API produced them ([section 8.2](../architecture.md#82-adoption-verdicts)).
- **Regrouping the two files' imports** (#22), the state boards and the work boards, and any version bump.

## Root cause

**Cause.** `src/jvmMain/kotlin/generaltools/MiscJvm.kt:18` and `src/jvmMain/kotlin/generaltools/UserActions.kt:17` obtain their
loggers from `org.slf4j.LoggerFactory`. `UserActions.kt:17` was written in `de5d6d4` (2026-08-25) and `MiscJvm.kt:18` came with
the split of `Misc.kt` in `9626505` (2026-10-20), when every file logged through slf4j. The common code then moved onto
kotlin-logging unit by unit, and these two JVM-only files were part of none of those moves (the non-goals of
[`plan-logging.md`](../plan-logging.md)). The organization's
[Logging policy](https://github.com/SpartanLaboratories/.github/blob/main/policy/logging/README.md#kotlin-code-logs-through-kotlin-logging),
added on 2026-11-14, says that all Kotlin code logs through kotlin-logging, JVM-only libraries included. Nothing in the build or
the tests ties the two files to it.

**Where it shows.** `LoggerFactory` is imported and called in exactly these two files of the main sources. `MiscJvm.kt:18` is
used at `:25`, `:33` and `:35`, in `asURL` and `read`; `UserActions.kt:17` is used at ten sites, `:23`, `:32`, `:46`, `:54`,
`:63`, `:71`, `:78`, `:89`, `:122` and `:143`: six at DEBUG, one at INFO and three at TRACE. The common code logs through
kotlin-logging, so the library has two logging APIs, and a function that later moves from a JVM source set into common code
would need its logging rewritten.

**What the conversion does to an event.** kotlin-logging's JVM logger wraps the slf4j logger of the same name. When the level
is enabled it runs the lambda and hands the rendered text to that logger, so a consumer's backend receives the same logger
name, level and formatted message, from the same caller frame, with no throwable. Observed on all thirteen sites
([The proof](#the-proof)): level, logger name, formatted message, throwable (none) and caller frame (class, method, file and
line) are identical before and after. Two properties of the event differ. `getMessage()` holds the rendered text instead of the
`{}` template, and `getArgumentArray()` is `null` instead of the arguments, as for any kotlin-logging call. A pattern such as
`%msg`, `%class` or `%line`, or a JSON encoder's `message` field, reads neither.

## Fix

### The source files

Both files change in the same way. Only the logger's declaration, the import that serves it and the call lines change; every
other line, `Logger.time` and its `import org.slf4j.Logger` included, stays.

- **Imports.** Add `import io.github.oshai.kotlinlogging.KotlinLogging` as the first import line, where each file's existing
  order puts it, and remove `import org.slf4j.LoggerFactory`. An import is added and one removed in each file, so every line
  after the imports keeps its number.
- **The declaration.** `private val log = KotlinLogging.logger("<name>")`, the convention of the shared files
  ([S3](../architecture.md#s3-failure-and-logging-seam)), its type inferred. The `: Logger` annotation of `MiscJvm.kt:18` goes
  with the slf4j type. The KDoc line above each declaration, *"Logger used for diagnostic output from this file's
  functions."*, stays true and stays.
- **The calls.** Each `{}` becomes the template of its argument, in order, as `$name` for a simple name and `${expression}` for
  anything else; every other character of the message stays, the quotes and the `.png` suffixes included. The level is
  unchanged. Each call keeps its place, so each logs before the operation that can fail.
- **Signatures and failures.** No signature, return type or failure path changes: `asURL` still throws
  `MalformedURLException`, `read` still throws `FileNotFoundException` or another `IOException`, and the display-bound functions
  still throw `HeadlessException` or `AWTException` without a display. No function gains or loses a log call, and none logs a
  throwable.

**`MiscJvm.kt`**

| Baseline line | Before | After |
|---|---|---|
| `:15` | `import org.slf4j.LoggerFactory` | removed (`import org.slf4j.Logger`, for `Logger.time`, stays) |
| `:18` | `private val log: Logger = LoggerFactory.getLogger("com.spartanlabs.generaltools.Misc")` | `private val log = KotlinLogging.logger("com.spartanlabs.generaltools.Misc")` |
| `:25` | `log.debug("Parsing '{}' as a URL", this)` | `log.debug { "Parsing '$this' as a URL" }` |
| `:33` | `log.debug("Reading file at path '{}'", textFile)` | `log.debug { "Reading file at path '$textFile'" }` |
| `:35` | `log.debug("Read {} line(s) from '{}'", lines.size, textFile)` | `log.debug { "Read ${lines.size} line(s) from '$textFile'" }` |

**`UserActions.kt`**

| Baseline line | Before | After | Reached by |
|---|---|---|---|
| `:4` | `import org.slf4j.LoggerFactory` | removed | |
| `:17` | `private val log = LoggerFactory.getLogger("com.spartanlabs.generaltools.UserActions")` | `private val log = KotlinLogging.logger("com.spartanlabs.generaltools.UserActions")` | |
| `:23` | `log.debug("Cropping image to x={}, y={}, width={}, height={}", x, y, width, height)` | `log.debug { "Cropping image to x=$x, y=$y, width=$width, height=$height" }` | `cropImage`; pinned, on a success and on a failure |
| `:32` | `log.debug("Saving image to '{}.png'", filePath)` | `log.debug { "Saving image to '$filePath.png'" }` | private `saveImage`, through `to`; pinned, on a success and on a failure |
| `:46` | `log.debug("Copying file '{}' to '{}.png'", this.path, fileName)` | `log.debug { "Copying file '${this.path}' to '$fileName.png'" }` | `saveTo`; pinned, on a success and on a failure |
| `:54` | `log.info("Screenshotting browser at address '{}'", address)` | `log.info { "Screenshotting browser at address '$address'" }` | `screenshotBrowser`; pinned, on an invalid address |
| `:63` | `log.debug("Opening browser at address '{}'", address)` | `log.debug { "Opening browser at address '$address'" }` | `openInBrowser`; pinned, on an invalid address |
| `:71` | `log.debug("Taking screenshot of area x={}, y={}, width={}, height={}", x, y, width, height)` | `log.debug { "Taking screenshot of area x=$x, y=$y, width=$width, height=$height" }` | `screenshotArea`; pinned, on an empty area |
| `:78` | `log.debug("Taking full screen screenshot")` | `log.debug { "Taking full screen screenshot" }` | `screenshotFull`; pinned, with a display or without one |
| `:89` | `log.trace("Clicking at x={}, y={}", x, y)` | `log.trace { "Clicking at x=$x, y=$y" }` | private `click`; no caller, not pinned |
| `:122` | `log.trace("Typing text of length {}", text.length)` | `log.trace { "Typing text of length ${text.length}" }` | private `typeText`; no caller, not pinned |
| `:143` | `log.trace("Typing {} random key(s)", amount)` | `log.trace { "Typing $amount random key(s)" }` | private `typeRandomKeys`; no caller, not pinned |

Every interpolated expression is a parameter, a property read, `lines.size`, `text.length` or `this.path`: each is cheap and free
of side effects, so evaluating it inside the lambda, and so only when the level is enabled, changes nothing a caller can see. The
lazy form is what the shared code already uses (`Misc.kt:57`).

**Documentation.** Level 1: the private loggers' KDoc lines stay true, and a message template needs no comment. Level 2: nothing
the API reference shows changes. Level 3: the README and the CHANGELOG, below, and this plan.

### README

`README.md:277-278`, two lines in the Logging section's first bullet, become three:

```markdown
  `com.spartanlabs.generaltools.Misc` and `com.spartanlabs.generaltools.UserActions`. Every logger
  is a kotlin-logging logger, those of the JVM-only helpers (`read`, `asURL`, `UserActions`) included,
  so every source set has one logging API. `Logger.time` logs to the slf4j `Logger` you call it on.
```

They replace the two lines that end the bullet today, *"... `com.spartanlabs.generaltools.UserActions`. The JVM-only"* and
*"helpers (`read`, `asURL`, `Logger.time`, `UserActions`) log through slf4j directly."* The bullet's first two lines
(`:275-276`) and the bullets after it are untouched. Nothing else in the section changes, and each remaining statement stays
true:

- the startup-line bullet (`README.md:286-288`) and the migration row (`README.md:300`) say that kotlin-logging prints its line
  "on first use" and "the first time any GeneralTools code that holds a logger runs"; `read`, `asURL` and `UserActions` now hold
  one ([Risks](#risks));
- the JVM delegates to slf4j, and the logger names are unchanged from 2.x, as the section says.

`README.md:13` and `:56-58` call `Logger.time` "the slf4j `Logger.time` extension" and `UserActions` a JVM-only helper; both stay
true.

### Changelog

`CHANGELOG.md` has one entry under `[Unreleased]`, `Changed`. A second bullet follows it, in the same layout:

```markdown
- `read`, `asURL` and `UserActions` log through kotlin-logging, as the rest of the library does, in place of slf4j
  directly. Logger names, levels and message texts are unchanged, and `Logger.time` keeps its slf4j receiver. A
  program that uses only `asURL`, `read` or `UserActions` now prints kotlin-logging's one startup line on first use;
  the [migration notes](README.md#300-migration-notes) give the switch that turns it off (Issue #20).
```

The entry sits under `Changed` because it changes how existing functions log. It names the change in a line and links the
README's migration notes instead of repeating them ([section 8.1](../architecture.md#81-this-repository)).

### Documents that keep their text

`git grep -n -i -E 'slf4j directly|LoggerFactory|obtain an slf4j' -- docs` lists these. None is edited by this change; the one
line of the README that the search finds outside `docs` and that this change makes untrue is edited above.

| Where | What it says | Why it stays |
|---|---|---|
| `architecture.md` section 3.1 (`:257-260`) | The baseline `29dd4ff`: two files still obtain an slf4j logger | A record of that baseline, true of it; S3, S8, S9, sections 8.2 and 11.2 already state the move |
| `architecture.md` section 8.2 (`:1283-1284`, `:1359`) | `MiscJvm.kt:18` and `UserActions.kt:17` are in scope for this unit | Statements of the move, true before and after |
| `impact.md:75` | The adoption row for the two loggers | A statement of the move, true before and after; section 5 of `impact.md` records, per landed unit, what the unit made no longer current |
| `plan-logging.md` and the other built units' plans, `final-implementation.md`, `research/` and `superseded/` in the parent folder, and the plans of #1 and #3 | The state at each one's own commits | Each names the paths and lines true at its own commits |
| `26-kotlin-logging-version/plan.md:122` | `README.md:277-278` stays true until this unit changes those files | A statement of when it stops being true |
| `docs/dashboards/` (`desktop-edge`, `misc-helpers`, `failure-and-logging-seam`, `test-suite`) | The code at a named commit | Generated from the code; regenerated when this change lands, not edited by hand |
| `plan.json`, `plan.js` and `dashboard.html` here and in the parent folder, `docs/plans/board.*`, `docs/plans/index.html` | The work boards' data and renderings | Generated by the board tooling |

### Order of work

1. **Baseline readings, before the first edit.** Take the red readings of check A in [The proof](#the-proof), and keep the
   generated publication files of check B in a directory outside the repository.
2. **Add the three capture test classes** ([The capture tests](#the-capture-tests)) and run them on the unchanged sources: all
   fourteen pass, with a display and with the test JVM forced headless (check D). They describe the behaviour the change must
   keep, so a red test here is a wrong test, to be corrected before the sources are touched.
3. **Edit** `MiscJvm.kt` and `UserActions.kt`, then `README.md` and `CHANGELOG.md`.
4. **After readings.** Run the capture tests again, then checks A to E: A turns green, B shows its three hunks, C and D pass.

## Regression test

### What fails at the baseline

No capture test can fail at the baseline, and none is written to. The change keeps the logger name, level and text of every
call, and these tests pin exactly those, so they pass on the unchanged sources and after the change (fourteen of fourteen
both times, with a display and with the test JVM forced headless, observed). They guard what must not change: this change,
and then the module split that moves both files.

They pin placement as well. Each pinned call logs before the operation that can fail, and every pinned call that takes an
input is also run on an input that fails after the log line, with the assertion that exactly the events logged before the
failure are there. A call moved behind its operation therefore turns its test red: moving each of the eight calls that take
such an input (`asURL`, the path line of `read`, `cropImage`, `to`, `saveTo`, `openInBrowser`, `screenshotBrowser` and
`screenshotArea`) behind its operation did, with a display and without one. The ninth pinned function, `screenshotFull`,
takes no input, so nothing can make its capture fail, and its placement is pinned only where its first AWT call fails, on a
machine without a display, which is the CI case: moved behind the capture, its test turned red headless and stayed green with
a display, where it pins the event alone. The second line of `read` follows the read by construction, since its text holds
the line count. A wrong template, level or logger name turns the matching tests red as well (the slips under
[The proof](#the-proof), Observed).

What is red today is **check A** of [The proof](#the-proof), the reading that stands in for a failing test:

- `git grep -n 'LoggerFactory' -- ':(glob)src/*Main/**'` prints four lines (`MiscJvm.kt:15`, `MiscJvm.kt:18`,
  `UserActions.kt:4`, `UserActions.kt:17`), and
- `grep -rl 'org/slf4j/LoggerFactory' build/classes/kotlin/jvm/main` prints two class files (`MiscKt__MiscJvmKt.class` and
  `UserActionsKt.class`).

After the change both print nothing. That is the assertion for the property *no main source file obtains a logger from slf4j*,
read from the source and from what ships.

No test class is added for that property. A test that asserted the shape kotlin-logging gives an event, the rendered text in
`getMessage()` and no arguments, would fail today, but it would pin which API produced the event, which neither the
requirement nor any consumer relies on; the capture tests read what a consumer's backend rules read, whatever API produced
it ([section 8.2](../architecture.md#82-adoption-verdicts)). A test that scanned source or class files would pin a property of
the code base to a file layout that `module-split` changes.

### The capture tests

Three classes in the integration set, one class per file, in
`src/jvmTest/kotlin/com/spartanlabs/testing/integration/generaltools/` beside `LogCapture.kt` and
`EvaluateListLoggingTest.kt`, whose pattern they follow: `LogCapture.attach(<logger name>).use { }`
around the call, then assertions on each event's `level`, `loggerName` and `formattedMessage`, read at the logback backend
where a consumer's rules apply. They reuse `LogCapture` and `logback-test.xml` unchanged. Each class opens with the KDoc the
existing capture tests carry: *Level 3 (Integration) coverage for the logging of ... through the real kotlin-logging -> slf4j
-> logback path*. The sources are under [Test sources](#test-sources).

| Class | Test | Pins |
|---|---|---|
| `AsUrlLoggingTest` | `asURL logs the text it parses at DEBUG on the Misc logger` | One event: DEBUG, logger `com.spartanlabs.generaltools.Misc`, `Parsing 'https://www.example.com' as a URL` |
| | `asURL logs the text before it rejects an invalid URL` | `MalformedURLException` is thrown and one event was logged first: DEBUG, `Parsing 'not a valid url' as a URL` |
| `ReadLoggingTest` | `read logs the path and then the line count at DEBUG on the Misc logger` | Two events, in order, both DEBUG on the `Misc` logger: `Reading file at path '<path>'`, then `Read 3 line(s) from '<path>'` |
| | `read logs only the path of a file that cannot be opened` | `FileNotFoundException` is thrown and one event was logged: DEBUG, `Reading file at path '<path>'` |
| `UserActionsLoggingTest` | `cropImage logs the crop rectangle at DEBUG on the UserActions logger` | One event: DEBUG, logger `com.spartanlabs.generaltools.UserActions`, `Cropping image to x=5, y=6, width=7, height=8` for `cropImage(image, 5, 6, 7, 8)` |
| | `cropImage logs the crop rectangle before it rejects an empty one` | `IllegalArgumentException` is thrown and one event was logged first: DEBUG, `Cropping image to x=3, y=4, width=0, height=5` |
| | `BufferedImage to logs the png path at DEBUG on the UserActions logger` | One event: DEBUG, `Saving image to '<path>.png'` |
| | `BufferedImage to logs the png path before it fails to write into a directory that does not exist` | An `IOException` is thrown and one event was logged first: DEBUG, `Saving image to '<path>.png'`, for a base path in a directory that is not there |
| | `File saveTo logs the source path and the png destination at DEBUG on the UserActions logger` | One event: DEBUG, `Copying file '<source path>' to '<destination>.png'` |
| | `File saveTo logs the source path and the destination before it fails on a missing source` | `FileNotFoundException` is thrown and one event was logged first: DEBUG, `Copying file '<missing source path>' to '<destination>.png'` |
| | `openInBrowser logs the address at DEBUG before it fails on an invalid URL` | The call fails and one event was logged first: DEBUG, `Opening browser at address 'not a valid url'` |
| | `screenshotBrowser logs at INFO and then the browser line before it fails on an invalid URL` | The call fails and exactly two events were logged first, in order: INFO `Screenshotting browser at address 'not a valid url'`, then DEBUG `Opening browser at address 'not a valid url'` |
| | `screenshotArea logs the area at DEBUG before it rejects an empty one` | The call fails and one event was logged first: DEBUG, `Taking screenshot of area x=3, y=4, width=0, height=5` |
| | `screenshotFull logs at DEBUG with a display or without one` | One event: DEBUG, `Taking full screen screenshot`, whether the capture succeeds or fails |

**The failing inputs.** Each is chosen so that nothing acts on the machine. Each was run with a display and with the test JVM
forced headless (a JDK 17 JVM, the floor). The exception thrown is:

| Call and input | With a display | Headless |
|---|---|---|
| `asURL("not a valid url")` | `MalformedURLException` | the same |
| `read` of a path that does not exist | `FileNotFoundException` | the same |
| `cropImage(image, 3, 4, 0, 5)` | `IllegalArgumentException` (`Width (0) and height (5) cannot be <= 0`) | the same |
| `to` with a base path in a directory that does not exist | `javax.imageio.IIOException` (`Can't create an ImageOutputStream!`), an `IOException` | the same |
| `saveTo` from a source that does not exist | `FileNotFoundException` (`Source '...' does not exist`); no destination file is created | the same |
| `openInBrowser("not a valid url")` | `MalformedURLException` (`no protocol: not a valid url`) | `HeadlessException` |
| `screenshotBrowser("not a valid url")` | `MalformedURLException`, raised inside `openInBrowser` | `HeadlessException`, raised there too |
| `screenshotArea(3, 4, 0, 5)` | `IllegalArgumentException` (`Rectangle width and height must be > 0`) | `AWTException` (`headless environment`) |
| `screenshotFull()` | returns the full-screen capture | `HeadlessException` |

The display-bound calls fail before anything acts on the machine. `openInBrowser` evaluates `Desktop.getDesktop()` and then
`URL(address)`, which throws before `browse` is called, so no browser opens with a display; `screenshotBrowser` fails inside
it, after both of its log lines and before its 1.6 s pause and any capture. `screenshotArea` is rejected by the rectangle
check of `Robot.createScreenCapture` before it captures anything; with a display it builds a `Robot`, as `UserActionsTest`
does, which moves nothing and presses nothing. `screenshotFull` takes the full-screen capture that `UserActionsTest` already
takes, and nothing more. No test clicks, moves the mouse, presses a key or opens a browser.

The tests of the four display-bound calls assert that the call fails (`assertFails`) and not how, because the exception's type
depends on the machine: `Desktop.getDesktop()` also documents an `UnsupportedOperationException` where the platform has no
Desktop API, which `assertFails` accepts. The test of `screenshotFull` ignores the outcome (`runCatching`), since it pins the
event and `UserActionsTest` already pins the capture. The failure tests of the file and image calls assert the exception type,
which is the same on every machine; `to` asserts `IOException`, the supertype of the `IIOException` it gets, so a JDK that
reports another I/O failure still passes.

The paths in the expected texts are the temporary files' own, built from the same values the test passes, so no platform
separator is assumed. The tests read DEBUG and INFO events, so they rely on `src/jvmTest/resources/logback-test.xml`, which sets
`com.spartanlabs` to TRACE for the tests; a change there shows as a red test, not a silent one.

### What no committed test pins

Three of the thirteen sites are in no committed capture test: `click` (`:89`), `typeText` (`:122`) and `typeRandomKeys`
(`:143`), the private helpers with no caller. A test could reach them only by reflection on their private names, and `click`
builds a `Robot` after its log line and then moves the mouse, so it cannot be run on a machine with a display.

Their conversion rests on the table under [The source files](#the-source-files) and on a one-off reading, made in the scratch
copy and not committed: a JVM forced headless ran the three through reflection, so no key press or click could occur, and
recorded each event's level, logger name, formatted text, throwable and caller frame, before and after the change. The three
sites came out identical in all five. A later edit to one of these lines is not caught by a test.

### The proof

Run every command from the repository root, on one machine, in one checkout, in sequence: a klib records absolute source
paths, so two checkouts give different klib digests in the module files.

**A. No main source file obtains a logger from slf4j.** Red before, green after.

```sh
git grep -n 'LoggerFactory' -- ':(glob)src/*Main/**'
./gradlew --quiet jvmMainClasses
grep -rl 'org/slf4j/LoggerFactory' build/classes/kotlin/jvm/main
```

Before the edit the first command prints the four lines and the third the two class files named above. After it, both print
nothing (each exits 1).

**B. The publication comparison.** The `generate*` tasks write the POM and the Gradle module file of each publication; they sign
nothing and upload nothing. Never run a `sign*`, `publish*` or `prepareMavenCentralPublishing` task in this change. Run the same
two commands before and after the edit, with a scratch directory outside the repository for `<scratch>`:

```sh
rm -rf build/publications
./gradlew generatePomFileForKotlinMultiplatformPublication generatePomFileForJvmPublication \
          generatePomFileForJsPublication generatePomFileForWasmJsPublication \
          generateMetadataFileForKotlinMultiplatformPublication generateMetadataFileForJvmPublication \
          generateMetadataFileForJsPublication generateMetadataFileForWasmJsPublication
rm -rf <scratch>/before && cp -r build/publications <scratch>/before     # before the edit only
diff -r --strip-trailing-cr <scratch>/before build/publications          # after the edit only
```

After the edit the diff is exactly three hunks, all in `jvm/module.json`, each the `size` and four digests of one `files`
entry: `GeneralTools-jvm-3.0.0.jar` in `jvmApiElements-published` and in `jvmRuntimeElements-published` (the same jar), and
`GeneralTools-jvm-3.0.0-sources.jar` in `jvmSourcesElements-published`. Every POM, `kotlinMultiplatform/`, `js/` and `wasmJs/`
are identical, so no `dependencies`, `requires`, `attributes` or `org.gradle.jvm.version` line moved, kotlin-logging stays in
the runtime variants and the `runtime`-scope POM entries only, `slf4j-api` stays in the JVM API variant, and the klibs, the
metadata jar and the other sources jars are byte-identical. Any other hunk is a failure to explain before going on.

**C. The API dumps.** `./gradlew checkKotlinAbi` passes, and `git diff --exit-code -- api kotlin-js-store` is empty afterwards.
Never run `updateKotlinAbi` in this change: both dumps are expected to stay as committed, and a failing `checkKotlinAbi` means
the edit did something this plan did not expect, so stop and report it. The klib dump unchanged also shows that the `js` and
`wasmJs` targets, which compile no JVM source, are unaffected.

**D. The tests.** The change touches the JVM source set only, so the run is the JVM tests: first the three new classes on the
unchanged sources (step 2 of [Order of work](#order-of-work)), then everything after the edit. Each run is made on a machine
with a display and again with the test JVM forced headless, as CI on Linux runs it. The forcing is an init script kept outside
the repository, in `<scratch>`:

```groovy
// <scratch>/headless.init.gradle
allprojects {
    tasks.withType(Test).configureEach {
        systemProperty "java.awt.headless", "true"
    }
}
```

```sh
T=com.spartanlabs.testing.integration.generaltools
# on the unchanged sources: the three new classes, with a display and then headless
./gradlew jvmTest --tests "$T.AsUrlLoggingTest" --tests "$T.ReadLoggingTest" --tests "$T.UserActionsLoggingTest"
./gradlew jvmTest --tests "$T.AsUrlLoggingTest" --tests "$T.ReadLoggingTest" --tests "$T.UserActionsLoggingTest" \
          --init-script <scratch>/headless.init.gradle
# after the edit: everything, with a display and then headless
./gradlew jvmTest checkKotlinAbi
./gradlew jvmTest --init-script <scratch>/headless.init.gradle
```

```sh
python - <<'EOF'
import glob, xml.etree.ElementTree as ET
totals = dict.fromkeys(("tests", "failures", "errors", "skipped"), 0)
for path in glob.glob("build/test-results/jvmTest/*.xml"):
    root = ET.parse(path).getroot()
    for key in totals:
        totals[key] += int(root.get(key, 0))
print("jvmTest", totals)
EOF
```

Expected, with a display or headless: `tests` 406 with `failures` and `errors` 0. `skipped` is 0 with a display and 2 headless, the
two screenshot tests of `UserActionsTest`, which skip without a display. The three new classes alone run 14 tests with `skipped` 0
either way. `jsNodeTest` and `wasmJsNodeTest` are not run: neither compiles any source this change touches, which checks B and C
show by identical klibs and an unchanged klib dump.

**E. The change set.** `git status --porcelain` lists `MiscJvm.kt`, `UserActions.kt`, `README.md`, `CHANGELOG.md`, the three
new test files and this folder's `plan.md`, and nothing else besides the generated board files named under
[Version control](#version-control). `git diff --stat` shows `MiscJvm.kt` at 10 lines changed (5 added, 5 removed),
`UserActions.kt` at 24 (12 and 12), `README.md` at 5 (3 and 2) and `CHANGELOG.md` at 4 (added).

**Observed** in a scratch copy of `b8d2758` outside the repository, with the edits above applied (Windows 11, which has a display;
Gradle 9.0.0 launched on JDK 23.0.2, the tests running on the 17 toolchain, Eclipse Adoptium 17.0.20):

- **Capture tests.** The fourteen pass on the unchanged sources and after the change, with a display and with the test JVM forced
  headless by the init script of check D. Headless, `UserActionsTest` skips its two screenshot tests; nothing else is skipped.
  Three further runs of `UserActionsLoggingTest` in each mode were all green and left no temporary file behind.
- **The failing inputs.** Each threw what [The capture tests](#the-capture-tests) tabulates, with a display and headless.
- **A.** Four source lines and two class files before; none after.
- **B.** Three hunks, all in `jvm/module.json`: the jar 63398 to 64441 bytes in both variants, the sources jar 34549 to 34543.
  The JVM jar keeps its 40 entries, of which only `MiscKt__MiscJvmKt.class` and `UserActionsKt.class` differ; the sources jar
  differs in `MiscJvm.kt` and `UserActions.kt` alone. Everything else in `build/publications` is identical, and the metadata jar
  and the other sources jars are byte-identical.
- **C and D.** `checkKotlinAbi` ran and passed, with neither dump rewritten. `jvmTest` ran 46 classes and 392 tests before
  (without the new classes) and 49 classes and 406 tests after, none failing or erroring and with no compiler warning: 0 skipped
  with a display, 2 headless.
- **Every site.** The one-off reading of all thirteen sites, headless, showed identical level, logger name, formatted message,
  throwable (none) and caller frame before and after; only `getMessage()` and `getArgumentArray()` differed, as
  [Root cause](#root-cause) states.
- **The startup line.** Each run alone, with no logging backend, `asURL` and `cropImage` printed no kotlin-logging startup line
  before the change, and `Logger.time` did (it calls `profile`, in `Misc.kt`, whose logger is kotlin-logging's); after it, all
  three print the line once.
- **Slips.** Each of these deliberate slips, made one at a time in the scratch copy, turned red exactly the tests named, with a
  display and headless alike, except where the table says otherwise:

| Slip | Tests that turned red |
|---|---|
| `asURL` logs after it parses | the invalid-URL test of `asURL` |
| the path line of `read` logs after the file is opened | the missing-file test of `read` |
| `cropImage` logs after it builds the image | the empty-crop test of `cropImage` |
| `saveImage` logs after it writes | the missing-directory test of `to` |
| `saveTo` logs after it copies | the missing-source test of `saveTo` |
| `openInBrowser` logs after `browse` | its own test and that of `screenshotBrowser`, which calls it |
| the INFO line of `screenshotBrowser` logs after `openInBrowser` | the test of `screenshotBrowser` |
| `screenshotArea` logs after the capture | the test of `screenshotArea` |
| `screenshotFull` logs after the capture | the test of `screenshotFull`, headless only; with a display every test stays green |
| the INFO call of `screenshotBrowser` becomes DEBUG | the test of `screenshotBrowser` |
| `x` and `y` swapped in the crop template | both `cropImage` tests |
| `width` and `height` swapped in the text of `screenshotArea` | the test of `screenshotArea` |
| the `.png` suffix dropped from the text of `saveTo` | both `saveTo` tests |
| the `.png` suffix dropped from the text of `saveImage` | both `to` tests |
| `asURL` logs at INFO | both `asURL` tests |
| the last letter dropped from the `UserActions` logger name | all ten `UserActionsLoggingTest` tests |

### Test sources

The three classes, as run in the scratch copy. `UserActionsLoggingTest` holds ten tests.

`AsUrlLoggingTest.kt`:

```kotlin
package com.spartanlabs.testing.integration.generaltools

import ch.qos.logback.classic.Level
import com.spartanlabs.generaltools.asURL
import java.net.MalformedURLException
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith

/**
 * Level 3 (Integration) coverage for the logging of `asURL` through the real kotlin-logging -> slf4j -> logback
 * path: each call logs one DEBUG line with the text it was given on the `com.spartanlabs.generaltools.Misc` logger,
 * the name `asURL` logged under in 2.x, before it parses the text.
 */
class AsUrlLoggingTest {
    private val miscLogger = "com.spartanlabs.generaltools.Misc"

    @Test
    fun `asURL logs the text it parses at DEBUG on the Misc logger`() {
        LogCapture.attach(miscLogger).use { capture ->
            "https://www.example.com".asURL()
            val event = capture.events.single()
            assertEquals(Level.DEBUG, event.level)
            assertEquals(miscLogger, event.loggerName)
            assertEquals("Parsing 'https://www.example.com' as a URL", event.formattedMessage)
        }
    }

    @Test
    fun `asURL logs the text before it rejects an invalid URL`() {
        LogCapture.attach(miscLogger).use { capture ->
            assertFailsWith<MalformedURLException> { "not a valid url".asURL() }
            val event = capture.events.single()
            assertEquals(Level.DEBUG, event.level)
            assertEquals(miscLogger, event.loggerName)
            assertEquals("Parsing 'not a valid url' as a URL", event.formattedMessage)
        }
    }
}
```

`ReadLoggingTest.kt`:

```kotlin
package com.spartanlabs.testing.integration.generaltools

import ch.qos.logback.classic.Level
import com.spartanlabs.generaltools.read
import java.io.File
import java.io.FileNotFoundException
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith

/**
 * Level 3 (Integration) coverage for the logging of `read` through the real kotlin-logging -> slf4j -> logback
 * path: a read logs the path and then the line count, both at DEBUG on the `com.spartanlabs.generaltools.Misc`
 * logger, the name `read` logged under in 2.x. The path is logged before the file is opened.
 */
class ReadLoggingTest {
    private val miscLogger = "com.spartanlabs.generaltools.Misc"

    @Test
    fun `read logs the path and then the line count at DEBUG on the Misc logger`() {
        val file = File.createTempFile("misc-logging-test", ".txt").apply { deleteOnExit() }
        file.writeText("line one\nline two\nline three")
        LogCapture.attach(miscLogger).use { capture ->
            read(file.absolutePath)
            assertEquals(listOf(Level.DEBUG, Level.DEBUG), capture.events.map { it.level })
            assertEquals(listOf(miscLogger, miscLogger), capture.events.map { it.loggerName })
            assertEquals(
                listOf(
                    "Reading file at path '${file.absolutePath}'",
                    "Read 3 line(s) from '${file.absolutePath}'",
                ),
                capture.events.map { it.formattedMessage },
            )
        }
    }

    @Test
    fun `read logs only the path of a file that cannot be opened`() {
        val missing = File.createTempFile("misc-logging-test", ".txt").apply { delete() }
        LogCapture.attach(miscLogger).use { capture ->
            assertFailsWith<FileNotFoundException> { read(missing.absolutePath) }
            val event = capture.events.single()
            assertEquals(Level.DEBUG, event.level)
            assertEquals(miscLogger, event.loggerName)
            assertEquals("Reading file at path '${missing.absolutePath}'", event.formattedMessage)
        }
    }
}
```

`UserActionsLoggingTest.kt`:

```kotlin
package com.spartanlabs.testing.integration.generaltools

import ch.qos.logback.classic.Level
import com.spartanlabs.generaltools.cropImage
import com.spartanlabs.generaltools.openInBrowser
import com.spartanlabs.generaltools.saveTo
import com.spartanlabs.generaltools.screenshotArea
import com.spartanlabs.generaltools.screenshotBrowser
import com.spartanlabs.generaltools.screenshotFull
import com.spartanlabs.generaltools.to
import java.awt.image.BufferedImage
import java.io.File
import java.io.FileNotFoundException
import java.io.IOException
import java.nio.file.Files
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFails
import kotlin.test.assertFailsWith

/**
 * Level 3 (Integration) coverage for the logging of the `UserActions` functions through the real kotlin-logging ->
 * slf4j -> logback path: each logs its line or lines on the `com.spartanlabs.generaltools.UserActions` logger, the
 * name they logged under in 2.x, before the operation that can fail.
 *
 * No test opens a browser, moves the mouse or presses a key. The functions that drive the screen or the browser are
 * given input that fails after the log line, with a display or without one; `screenshotFull`, which takes no input,
 * takes only the full-screen capture that `UserActionsTest` already takes, and fails on its first AWT call without a
 * display. Every test passes on a machine with a display and on one without.
 */
class UserActionsLoggingTest {
    private val userActionsLogger = "com.spartanlabs.generaltools.UserActions"
    private val invalidAddress = "not a valid url"

    private fun sampleImage(): BufferedImage = BufferedImage(20, 20, BufferedImage.TYPE_INT_ARGB)

    private fun tempBasePath(prefix: String): String =
        File.createTempFile(prefix, "").apply { deleteOnExit() }.absolutePath

    /** Asserts [capture] holds exactly the [expected] events, in order, all on the UserActions logger. */
    private fun assertEvents(capture: LogCapture, vararg expected: Pair<Level, String>) {
        assertEquals(expected.map { it.first }, capture.events.map { it.level })
        assertEquals(List(expected.size) { userActionsLogger }, capture.events.map { it.loggerName })
        assertEquals(expected.map { it.second }, capture.events.map { it.formattedMessage })
    }

    @Test
    fun `cropImage logs the crop rectangle at DEBUG on the UserActions logger`() {
        LogCapture.attach(userActionsLogger).use { capture ->
            cropImage(sampleImage(), 5, 6, 7, 8)
            assertEvents(capture, Level.DEBUG to "Cropping image to x=5, y=6, width=7, height=8")
        }
    }

    @Test
    fun `cropImage logs the crop rectangle before it rejects an empty one`() {
        LogCapture.attach(userActionsLogger).use { capture ->
            assertFailsWith<IllegalArgumentException> { cropImage(sampleImage(), 3, 4, 0, 5) }
            assertEvents(capture, Level.DEBUG to "Cropping image to x=3, y=4, width=0, height=5")
        }
    }

    @Test
    fun `BufferedImage to logs the png path at DEBUG on the UserActions logger`() {
        val path = tempBasePath("user-actions-logging-test")
        LogCapture.attach(userActionsLogger).use { capture ->
            val saved = sampleImage() to path
            try {
                assertEvents(capture, Level.DEBUG to "Saving image to '$path.png'")
            } finally {
                saved.delete()
            }
        }
    }

    @Test
    fun `BufferedImage to logs the png path before it fails to write into a directory that does not exist`() {
        val missingDirectory = Files.createTempDirectory("user-actions-logging-missing").toFile().apply { delete() }
        val path = File(missingDirectory, "image").path
        LogCapture.attach(userActionsLogger).use { capture ->
            assertFailsWith<IOException> { sampleImage() to path }
            assertEvents(capture, Level.DEBUG to "Saving image to '$path.png'")
        }
    }

    @Test
    fun `File saveTo logs the source path and the png destination at DEBUG on the UserActions logger`() {
        val source = sampleImage() to tempBasePath("user-actions-logging-source")
        val destinationPath = tempBasePath("user-actions-logging-dest")
        try {
            LogCapture.attach(userActionsLogger).use { capture ->
                source saveTo destinationPath
                assertEvents(capture, Level.DEBUG to "Copying file '${source.path}' to '$destinationPath.png'")
            }
        } finally {
            source.delete()
            File("$destinationPath.png").delete()
        }
    }

    @Test
    fun `File saveTo logs the source path and the destination before it fails on a missing source`() {
        val missingSource = File.createTempFile("user-actions-logging-source", ".png").apply { delete() }
        val destinationPath = tempBasePath("user-actions-logging-dest")
        LogCapture.attach(userActionsLogger).use { capture ->
            assertFailsWith<FileNotFoundException> { missingSource saveTo destinationPath }
            assertEvents(capture, Level.DEBUG to "Copying file '${missingSource.path}' to '$destinationPath.png'")
        }
    }

    @Test
    fun `openInBrowser logs the address at DEBUG before it fails on an invalid URL`() {
        LogCapture.attach(userActionsLogger).use { capture ->
            // MalformedURLException with a display, HeadlessException without one; the browser is never reached.
            assertFails { openInBrowser(invalidAddress) }
            assertEvents(capture, Level.DEBUG to "Opening browser at address 'not a valid url'")
        }
    }

    @Test
    fun `screenshotBrowser logs at INFO and then the browser line before it fails on an invalid URL`() {
        LogCapture.attach(userActionsLogger).use { capture ->
            // Fails in openInBrowser, before the pause and before any capture.
            assertFails { screenshotBrowser(invalidAddress) }
            assertEvents(
                capture,
                Level.INFO to "Screenshotting browser at address 'not a valid url'",
                Level.DEBUG to "Opening browser at address 'not a valid url'",
            )
        }
    }

    @Test
    fun `screenshotArea logs the area at DEBUG before it rejects an empty one`() {
        LogCapture.attach(userActionsLogger).use { capture ->
            // IllegalArgumentException with a display, AWTException without one; nothing is captured either way.
            assertFails { screenshotArea(3, 4, 0, 5) }
            assertEvents(capture, Level.DEBUG to "Taking screenshot of area x=3, y=4, width=0, height=5")
        }
    }

    @Test
    fun `screenshotFull logs at DEBUG with a display or without one`() {
        LogCapture.attach(userActionsLogger).use { capture ->
            // The full-screen capture UserActionsTest takes with a display, a HeadlessException without one: the line
            // comes first either way, so the outcome is not asserted here.
            runCatching { screenshotFull() }
            assertEvents(capture, Level.DEBUG to "Taking full screen screenshot")
        }
    }
}
```

## Risks

- **The shape of the event at the backend.** For these thirteen sites `getMessage()` is now the rendered text and
  `getArgumentArray()` is `null` (observed). An appender or encoder that reads the unformatted template or the arguments, rather
  than the formatted message, sees the difference; every standard pattern, the caller information and a JSON `message` field
  do not. It is the shape every kotlin-logging call already has.
- **A startup line for programs that use only these functions.** kotlin-logging prints one line to stdout on first use, and the
  JVM helpers now hold its loggers, so a program that uses only `asURL`, `read` or `UserActions` now prints it (observed). The
  README's migration row names the cause and the switch, and the CHANGELOG entry says so.
- **Three sites without a committed pin.** A later edit to the log calls of `click`, `typeText` or `typeRandomKeys` is not
  caught by a test ([What no committed test pins](#what-no-committed-test-pins)). The helpers have no caller; removing them
  would remove their three sites, and exposing them would give those sites a test.
- **`screenshotFull`'s placement is pinned only without a display.** It takes no input, so with a display nothing tells whether
  its log line comes before or after the capture, and a contributor who runs the tests only on a desktop sees its test pass
  either way. Without a display its first AWT call fails, and the test then fails if the line comes after it; that is how CI
  runs.
- **The display-bound tests touch AWT.** With a display, `openInBrowser` and `screenshotBrowser` call `Desktop.getDesktop()`,
  `screenshotArea` builds a `Robot` and `screenshotFull` takes a real full-screen capture, as `UserActionsTest` already does
  for the last two. The invalid address and the empty area fail before a browser opens or anything is captured, and no test
  clicks, moves the mouse or presses a key. A machine whose AWT refuses a `Robot` or has no Desktop API still passes: the tests
  of the four calls accept any exception, and `screenshotFull`'s test ignores the outcome.
- **The tests read the test configuration.** `logback-test.xml` sets `com.spartanlabs` to TRACE, and the DEBUG and INFO events
  reach the capture because of it. A change to that file shows as a red test. The desktop module that `module-split` creates
  needs the same setting in its own file for `UserActionsLoggingTest`.
- **Not run before the push.** CI (Linux, Temurin 17) runs `./gradlew build`, which adds the JS and Wasm test tasks, and has no
  display. The fourteen new tests were run here on the 17 toolchain, with a display and with the JVM forced headless, and passed
  in both; nothing else in the change is platform-specific.
- **Later units.** `module-split` (#21) moves `MiscJvm.kt` with the core and `UserActions.kt` with the desktop module, unchanged,
  and its comparison starts from the classes this change produces. `AsUrlLoggingTest` and `ReadLoggingTest` stay with the
  core's `jvmTest`; `UserActionsLoggingTest` moves with `UserActionsTest`, with its own `LogCapture` and `logback-test.xml`, and
  needs the AWT access that `UserActionsTest` already needs. The desktop module's runtime dependency on kotlin-logging, which [S14](../architecture.md#s14-module-layout-and-published-shape)
  already gives it, is what `UserActions.kt` needs once this change lands. `version-catalog` (#24) is unaffected, because the
  kotlin-logging line stays as it is. `built-units-review` audits the three classes against the named test sets; they sit in
  the integration set as `EvaluateListLoggingTest` does.
- **The changelog entry at the release.** The entry records this landing's change for a reader of the `[Unreleased]` section.
  `built-units-review` adds the logging entries of the built units, and `release` turns the section into `[3.0.0]`, where the
  entry can fold into the logging wording.

## Version control

- **Branch:** `fix/issue-20-kotlin-logging-jvm-sources`, cut from `feat/issue-7-kotlin-multiplatform` at `b8d2758`. The pull
  request targets `feat/issue-7-kotlin-multiplatform`.
- **Commits:** two. The first, `test(logging): pin the log events of asURL, read and UserActions`, carries the three test
  classes and this `plan.md`; it is green on the unchanged sources, with a display and headless, so the history shows that the
  tests describe the behaviour the second commit keeps. The second, `fix(logging): log through kotlin-logging in the JVM sources`, carries
  `MiscJvm.kt`, `UserActions.kt`, `README.md` and `CHANGELOG.md`. The README line and the CHANGELOG entry that record the change
  move with it.
- **No version moves** (A14). The landing into the integration branch releases nothing, and `3.0.0` is released once, at the
  release landing.
- **The issue closes by hand.** A pull request into a branch that is not the default branch closes no issue, so #20 is closed
  with a link to the pull request, or at the release landing (A14).
- **Files kept out of the commits.** The working tree also holds work-board files that the board tooling generates:
  `plan.json`, `plan.js` and `dashboard.html` (modified in `docs/plans/7-kotlin-multiplatform/` and in
  `docs/plans/7-kotlin-multiplatform/26-kotlin-logging-version/`, new in this folder), and `board.json`, `board.js` and
  `index.html` (modified in `docs/plans/`). They are committed with the board updates, not with this change.
