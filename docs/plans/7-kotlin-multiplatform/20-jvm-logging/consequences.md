# Consequences: log through kotlin-logging in the JVM sources (#20)

What [SpartanLaboratories/GeneralTools#20](https://github.com/SpartanLaboratories/GeneralTools/issues/20) does to its
surroundings and what it leaves behind. The design is [`plan.md`](plan.md) and the as-built record is
[`final-implementation.md`](final-implementation.md); this file links to them and does not repeat them. Section 5.2 of the
parent folder's [`impact.md`](../impact.md#52-unit-2-jvm-logging-20) links here.

## Published artifacts

- The `jvm` publication's module file changes in three `files` entries, the size and digests of the JVM jar and of the JVM
  sources jar, because two classes and two sources changed. No POM, dependency, variant or attribute line moves in any
  publication, and the klibs, the metadata jar and the other sources jars are byte-identical
  ([check B](final-implementation.md#3-measurements)).
- Both API dumps are unchanged and no public declaration changed ([check C](final-implementation.md#3-measurements)). No
  version moved: `3.0.0` is unreleased, and the CHANGELOG entry waits under `[Unreleased]`.

## What a consumer sees

- **The events.** A consumer's backend receives the same logger names, levels, formatted messages and caller frames, and
  no throwable, from the thirteen call sites. Two properties of the event differ, `getMessage()` and `getArgumentArray()`
  ([Risks](plan.md#risks)); the known gaps below say where that stands.
- **The startup line.** A program that uses only `asURL`, `read` or `UserActions` now prints kotlin-logging's one startup
  line on first use. Before, only code that reached a file holding a kotlin-logging logger printed it (`Logger.time` did,
  through `profile`; `asURL` and `UserActions` did not). The CHANGELOG entry says so, and the README's migration row names
  the cause and the switch.
- **Downstream repositories.** None needs a change: logger names, levels and message texts are as they were, so the rules
  a consumer keyed on them keep matching.

## Blast radius in this repository

- **Changed:** `MiscJvm.kt` and `UserActions.kt` (the logger, the calls and the KDoc), three capture test classes in the
  integration set, the README's Logging section and `CHANGELOG.md`.
- **Kept as they were:** the documents in the plan's table of
  [documents that keep their text](plan.md#documents-that-keep-their-text). The state boards that describe the two loggers
  as slf4j loggers are regenerated from the landed code, not edited by hand.

## Adoption

The two logger adoptions of the architecture's [section 8.2](../architecture.md#82-adoption-verdicts), `MiscJvm.kt:18`
and `UserActions.kt:17`, are carried out. `Logger.time`, `LogCapture`, `LoggerTimeTest` and the geometry capture tests keep
their verdict, not adopted. After this unit no main source file obtains a logger from slf4j; the first known gap below says
what holds that.

## Sibling units

- **`module-split` (#21).** It moves `MiscJvm.kt` with the core and `UserActions.kt` with the desktop module, unchanged,
  and its comparison starts from the classes this unit produced. `AsUrlLoggingTest` and `ReadLoggingTest` stay with the
  core's `jvmTest`. `UserActionsLoggingTest` moves with `UserActionsTest`: the desktop module needs its own `LogCapture`
  and a `logback-test.xml` with `com.spartanlabs` at TRACE, through which the DEBUG and INFO events it reads reach the
  capture. It needs the AWT access that `UserActionsTest` needs, and it passes with a display and headless. The desktop
  module's runtime dependency on kotlin-logging, which [S14](../architecture.md#s14-module-layout-and-published-shape)
  gives it, is what `UserActions.kt` now needs.
- **`built-units-review` (#30).** It audits the three classes against the named test sets; they sit in the integration set
  as `EvaluateListLoggingTest` does. Its review of the built files' KDoc starts, for these two files, from the KDoc this
  unit added to the nine functions that log and to `Logger.time`.
- **`release` (#31).** The CHANGELOG's `[3.0.0]` section folds this unit's entry into the logging wording.
- **`convention-plugins` (#25).** Its Dokka run with `failOnWarning` reads the KDoc this unit added, which the
  architecture's assumption A24 expects to pass ([section 11.2](../architecture.md#112-remaining-units-and-landing-order),
  row 4).
- **`version-catalog` (#24) and `java-floor` (#23).** Unaffected: no build line changed.

## Neighbouring issues

- [#28](https://github.com/SpartanLaboratories/GeneralTools/issues/28), open: `screenshotBrowser` captures a fixed area
  after a fixed delay. The KDoc and one line comment of this unit state that behaviour, and #28 keeps the change to it.
- [#22](https://github.com/SpartanLaboratories/GeneralTools/issues/22), open: the imports of the two sources stay as they
  were for its one regrouping. The three new test files follow the grouping.

## Follow-ups

- [#34](https://github.com/SpartanLaboratories/GeneralTools/issues/34): remove or expose the five unused private input
  helpers of `UserActions` (`click`, `shiftType`, `typeText`, `typeCharacters` and `typeRandomKeys`). Three of them hold
  the log calls that no test pins, and `README.md:58` describes `UserActions` as having "input automation", which its public
  functions do not offer. The plan leaves the helpers in place ([Not in this fix](plan.md#not-in-this-fix)).
- [#35](https://github.com/SpartanLaboratories/GeneralTools/issues/35): `UserActionsTest` leaves three temporary base files
  behind on every run (`:42`, `:55` and `:56`), from `9626505`. The new capture tests mark their own base files for
  deletion.
- [#36](https://github.com/SpartanLaboratories/GeneralTools/issues/36): the JVM helpers that throw checked exceptions do not
  declare them with `@Throws`, so a Java caller cannot catch them by type. The `@throws` tags this unit adds to the KDoc
  state them; #36 puts them in the bytecode.
- **At `module-split` (#21):** weigh a guard that keeps slf4j's `LoggerFactory` out of the main sources and does not depend
  on the file layout, for instance a test that reads a main class through its code-source location instead of a path. It is
  a follow-up of the first known gap below, and not an issue of its own.
- **At the release landing (#31):** fold this unit's CHANGELOG entry into the logging wording of `[3.0.0]`.

## Known gaps

- **No committed guard for "no main source file obtains a logger from slf4j".** The property is read once, from the sources
  and from the class files ([The proof](plan.md#the-proof), check A), and no test holds it, so a `LoggerFactory` that returns
  to a main source would leave the suite green. The plan declined a test that scans files, because it ties the test to a
  layout that `module-split` changes ([What fails at the baseline](plan.md#what-fails-at-the-baseline)).
- **`screenshotFull`'s placement is pinned only on a headless JVM**, which is CI's case. With a display the call takes no
  input that could make it fail, so its test pins the event alone ([Risks](plan.md#risks)).
- **The log calls of `click`, `typeText` and `typeRandomKeys` are pinned by no test.** The three helpers are private and have
  no caller; their conversion rests on the plan's table and a one-off reading
  ([What no committed test pins](plan.md#what-no-committed-test-pins)).
- **The event shape is not in the README's migration notes.** For the thirteen sites an event's `getMessage()` holds the
  rendered text and its `getArgumentArray()` is `null`, so an appender or encoder that reads the unformatted template or the
  arguments sees the difference ([Risks](plan.md#risks)). The 3.0.0 migration notes name the startup line and the new WARN
  lines, not this; a row there is where it would go if it were documented.

## The plan's assumptions and follow-ups, as they came out

No assumption of the plan failed. The plan states none that it could not establish, apart from one prediction it could not
check before the push: that CI on Linux, which has no display, passes ([Risks](plan.md#risks), "Not run before the push").
It held ([CI](final-implementation.md#3-measurements)). The two effects the plan predicted for consumers, the event shape
and the startup line, occurred as written.

The follow-ups the plan names are all still open: regrouping the two files' imports (#22), deleting or exposing the unused
helpers (now #34), and the files' move (#21) ([Not in this fix](plan.md#not-in-this-fix)).
