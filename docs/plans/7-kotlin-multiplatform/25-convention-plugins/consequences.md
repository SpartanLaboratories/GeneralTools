# Consequences: keep the shared build configuration in convention plugins (#25)

What [SpartanLaboratories/GeneralTools#25](https://github.com/SpartanLaboratories/GeneralTools/issues/25) does to its
surroundings and what it leaves behind. The design is [`plan.md`](plan.md); this file links to it and does not repeat it.

## Published artifacts

- **Step 1 publishes nothing new.** The generated POM and Gradle module file of each of the four publications
  (`GeneralTools`, `GeneralTools-jvm`, `GeneralTools-js`, `GeneralTools-wasm-js`) stay byte-identical, with the size and
  digests of every jar and klib they list, and both API dumps stay as they are ([Requirements](plan.md#requirements), 3).
- **Step 2 changes the four javadoc jars and nothing else.** Each holds the HTML pages Dokka generates from the KDoc, with
  the pages of every target, in place of an empty jar. The module files do not list javadoc jars and the POMs list no
  artifacts, so no other published file differs ([the proof](plan.md#step-2-the-api-reference), check D2).
- **Step 3 publishes nothing new.** It changes `build-logic`, its tests and the catalog's test-only MockK entries; MockK
  reaches no module and no published file.
- **No version moves.** `3.0.0` is unreleased, and the two CHANGELOG entries wait under `[Unreleased]`.

## What a consumer sees

- **The API reference.** Once `3.0.0` is published, a tool or site that opens a component's javadoc jar finds Dokka's
  pages for the three public packages, `com.spartanlabs.generaltools`, `com.spartanlabs.geometry` and
  `com.spartanlabs.geometry.arithmetic`, instead of an empty jar.
- **Nothing else.** Coordinates, dependencies, variants, attributes, classes and klibs are as they were, so a consumer's
  build resolves the same graph. No downstream repository (MyGameTools, MyGameClient) needs a change for this unit.

## What the maintainer sees

- The version is set in `gradle.properties`, not in `build.gradle.kts`; the README's Releasing step 1 says so.
- `./gradlew build`, and CI with it, also compiles `build-logic` and runs its tests, twenty-nine in the component,
  integration and deterministic sets. `-PtestLevel` selects among them as it does among the library's: `check` runs
  `:build-logic:test` when it is unset and `:build-logic:<set>Test` for each set it names, and
  `./gradlew :build-logic:<set>Test` runs one set's ([the build's own tests](plan.md#the-builds-own-tests-step-3)). A test
  class of `build-logic` outside every set's package fails `TestSetPackagesTest`, in the integration set.
- From step 2, a KDoc warning, a broken link among them, fails every task that builds a javadoc jar. `check` and CI do not
  run Dokka, so such a warning shows first in `./gradlew dokkaGeneratePublicationHtml`, in a rehearsal or at an upload.
- `./gradlew publishAllPublicationsToRehearsalRepository` rehearses a release into `build/rehearsal-repo`, signed with the
  maintainer's key, and uploads nothing; it empties the directory first. The lifecycle task `publish` now also publishes
  to that repository, and it still uploads to Maven Central ([Risks](plan.md#risks--edge-cases)).

## Blast radius in this repository

- **Changed:** `build.gradle.kts` (cut to the module's own lines), `settings.gradle.kts` (the included build),
  `gradle.properties` (the group, the version and Dokka's mode), `gradle/libs.versions.toml` (the JUnit, Dokka and MockK
  entries and its header), `README.md` (Build & test, and Releasing step 1) and `CHANGELOG.md` (two entries).
- **Added:** the included `build-logic` build: its settings and build script, with a test task for each test set, the
  three conventions, four plain Kotlin files and six test classes, one in the component set, three in the integration set
  and two in the deterministic set ([The layout](plan.md#the-layout)).
- **Kept as they were:** CI (`.github/workflows/Build.yml`), the Gradle wrapper, `.gitignore` (it already ignores
  `build-logic/build/` and the rehearsal directory), `.gitattributes`, the library's sources and tests, their KDoc
  included, `api/` and `kotlin-js-store/`. The architecture's section 3.1 still describes the baseline's one build script
  and stays as written, as the record of that state.
- **The state board** of the build, `docs/dashboards/gradle-build/`, is generated from the landed build, not edited.

## Adoption

- The architecture's [section 8.2](../architecture.md#82-adoption-verdicts), "The one build script": all five verdicts are
  carried out. The pins, targets, `explicitApi()`, `abiValidation()`, the stdlib split and the test dependencies go to the
  multiplatform-library convention, while kotlin-logging, slf4j-api and commons-io stay in the module's script; the
  `-PtestLevel` block goes to the test-set convention, with the parsing as a plain function; `mavenPublishing {}` is split
  between the publishing convention, the library convention and the module; Dokka's output replaces `JavadocJar.Empty()`;
  the comment on `kotlin-dsl` is dropped.
- The same section, "Version literals": the group and the version move to `gradle.properties`, and `jvmFloor` becomes
  `GeneralToolsBuild.JAVA_FLOOR` in `build-logic`, driving the same three settings as before. The toolchain resolver's
  version and the workflow's JDK 17 keep their verdicts, not adopted.
- The parent record's adoption rows "The one build script" and "The empty javadoc jars"
  ([`impact.md` section 2](../impact.md#2-adoption-in-this-repository)) are the ones this unit carries out.

## Sibling units

Each contract is pinned in the plan's [Interfaces with sibling units](plan.md#interfaces-with-sibling-units).

- **`java-floor` (#23), next.** It starts from this unit's landing. The floor is one constant,
  `GeneralToolsBuild.JAVA_FLOOR`, and its three uses sit in the multiplatform convention. `java-floor` adds its
  registration entry point and `verifyJavaFloor` to `build-logic`, and removes the toolchain resolver from
  `settings.gradle.kts`, where the `pluginManagement` block stays first. A test it adds to `build-logic` goes in the
  package of its set, where that set's task and `check` run it with no change to the build; one outside every set's
  package fails `TestSetPackagesTest`.
- **`module-split` (#21).**
  - **One shared cleanup task for all three modules.** The rehearsal repository is one directory under the root project's
    build directory, and every module publishes into it. The task that empties it, `deleteRehearsalRepository`, is
    registered once, on the root project, by the first project that applies the publishing convention, and every
    publish-to-rehearsal task of every module depends on it. It stays one task: a task per module would empty the
    directory while another module's publications were already in it. Two integration tests of `build-logic` hold the
    build to this on a root project with two child projects. Two more cover a root project that applies the publishing
    convention itself, the shape this build has until the split; they build projects of their own, so the split leaves
    them passing.
  - The JVM-library convention joins the other three with the same composition, its `kotlin-jvm` alias and marker line
    beside the existing ones; the root becomes the aggregator, with its own Dokka aggregate and `failOnWarning`; the
    umbrella names `GeneralToolsBuild.DOKKA_PUBLICATION_TASK` as the source of its javadoc jar; the release set joins
    `GeneralToolsBuild`; the component-set assertion reads the rehearsal directory through
    `GeneralToolsBuild.REHEARSAL_DIRECTORY`.
  - Both library conventions apply the test-set convention, so the line `Test levels selected: [...]` is printed once for
    each library module, and each module's `check` depends on the same tasks of `build-logic`: `:build-logic:test`, or
    the task of each selected set.
- **`built-units-review` (#30).** It audits `build-logic`'s six test classes against the named test sets (component,
  integration and deterministic, each run by its own task), and the KDoc and comments of the new `build-logic` files.
- **`release` (#31).** It rehearses with `publishAllPublicationsToRehearsalRepository`, rewrites the README's Releasing
  section beyond the step this unit corrects, and folds this unit's two CHANGELOG entries into `[3.0.0]`.
- **`version-catalog` (#24), landed.** The follow-ups it named for this unit are taken in: the `dokka` version and plugin
  alias, the string-API reads of `kotlin-floor`, `kotlin-stdlib-floor` and `logback-classic`, and the language pin's
  derivation, moved with the pins ([`impact.md` section 4.1](../impact.md#41-in-this-repository)).
- **`jvm-logging` (#20), landed.** Its KDoc is the first that Dokka reads under `failOnWarning` (the architecture's
  assumption A24).
- **`kotlin-logging-version` (#26), landed.** Unaffected: its dependency line stays in the module's script.

## Neighbouring issues

- [#19](https://github.com/SpartanLaboratories/GeneralTools/issues/19), open: this unit lands its javadoc-jar part, Dokka's
  output in every component's javadoc jar under `failOnWarning`. The rest stays with #19 (see Follow-ups) and builds on the
  publishing convention's Dokka and on `GeneralToolsBuild.DOKKA_PUBLICATION_TASK`.
- [#22](https://github.com/SpartanLaboratories/GeneralTools/issues/22), open: the new `build-logic` files follow the
  organization's import grouping from the start; the existing files keep theirs for #22's one regrouping.
- [#12](https://github.com/SpartanLaboratories/GeneralTools/issues/12), open: it tracks a Gradle TestKit test for a minor
  release after 3.0.0. This unit adds no TestKit harness: the publication comparison proves the published shape, and
  tests on Gradle's project model cover the helpers and the rehearsal wiring ([Non-goals](plan.md#non-goals)).

## Follow-ups

- **#19:** the Dokka job in CI, the GitHub Pages site and its workflow, and the branding, after 3.0.0. The branding, the
  organization's theme for the API reference, goes into the publishing convention's `dokka {}` block, which configures
  the pages of each module that publishes and so its javadoc jar, and not only into the root aggregate that #21 adds for
  the site. Until #19, a KDoc warning fails only the tasks that build a javadoc jar, which CI does not run.
- **#23:** the Java floor's mechanics: `-Xjdk-release`, `verifyJavaFloor`, and the removal of `jvmToolchain` and of the
  toolchain resolver.
- **#21:** the JVM-library convention, the root aggregator and its Dokka aggregate, the two page-count checks, the release
  set, the component-set assertion, and one home for the pins' derivation once the two library conventions both read it.
- **#31:** fold this unit's two CHANGELOG entries into `[3.0.0]`, and rewrite the README's Releasing section beyond its
  first step.

## Known gaps

- **The seven set names are in two lists.** `testLevels` in `TestLevels.kt` is the one the test-set convention and two
  tests read, and `build-logic/build.gradle.kts` lists the names again, because a build script cannot read its own
  build's sources; the comment beside each names the other. No test compares them. A set added to `testLevels` alone
  fails every run that selects it, with `Task with path ':<set>Test' not found in project ':build-logic'.`; one added to
  the build script alone is a task that no selection reaches ([Risks](plan.md#risks--edge-cases)).
- **`check`'s wiring to the set tasks is pinned by no test.** `buildLogicTestTasks`, the mapping from a selection to
  tasks, is tested; the test-set convention's dependency of `check` on those tasks is not, because a project that
  `ProjectBuilder` builds includes no other build and so cannot apply the convention. Checks I3 and J3 read it by hand
  ([What cannot be automated](plan.md#what-cannot-be-automated)).
- **MockK's agent is loaded dynamically.** On JDK 23 the test JVM that runs `CatalogTest` writes to its standard error
  that MockK's agent was loaded dynamically and that a future release will disallow it by default; the tests pass. A JDK
  that disallows it fails `CatalogTest` until the test tasks load the agent at start
  ([Risks](plan.md#risks--edge-cases)).
- **WebTools and this build put `ProjectBuilder` tests in different sets.** WebTools, at `3cbbd37`, keeps its
  `build-logic` tests that run on `ProjectBuilder` projects in the component set (`RegisterLevelTasksComponentTest`,
  `RegisterVerifyJavaFloorComponentTest`, `VerifyJavaFloorComponentTest`). This build keeps its own in the integration
  set, since they run on Gradle's own project model rather than on mocks of it
  ([the build's own tests](plan.md#the-builds-own-tests-step-3)). Aligning the two repositories is left to the
  maintainer; no issue tracks it.

## The plan's assumptions and follow-ups, as they came out

No assumption of the plan failed ([Assumptions](plan.md#assumptions); the readings are in
[the measurements](final-implementation.md#3-measurements)). Dokka's first run reported no KDoc warning (1), so the
library's KDoc is unchanged. The web test tasks run 354 tests each, and `-PtestLevel` selects on them (2). The conventions
compile against `build-logic`'s `internal` declarations and the generated `mavenPublishing {}`, `publishing {}` and
`dokka {}` accessors (3, 4). Dokka read the one project's sources beside the Kotlin plugin, so every javadoc jar holds the
pages (5). The rehearsal's javadoc jars are named `<component>-3.0.0-javadoc.jar`, and Dokka's pages sit under one
directory named after the module, the second form check J2 reads (6). CI's Linux and Temurin 17 built `build-logic` and
ran its tests on the pushes of steps 2 and 3 (7).

The follow-ups the plan names are all still open: #19, #23, #21 and #31
([Sequencing & follow-ups](plan.md#sequencing--follow-ups)), and #22 ([Non-goals](plan.md#non-goals)).
