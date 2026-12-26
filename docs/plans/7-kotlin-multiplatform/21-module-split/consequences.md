# Consequences: split the library into a core module, a desktop module and an umbrella (#21)

What [SpartanLaboratories/GeneralTools#21](https://github.com/SpartanLaboratories/GeneralTools/issues/21) does to its
surroundings and what it leaves behind. The design is [`plan.md`](plan.md); this file links to it and does not repeat it.

## Published artifacts

- **Six components in place of four:** `GeneralTools`, `GeneralTools-core`, `GeneralTools-core-jvm`,
  `GeneralTools-core-js`, `GeneralTools-core-wasm-js` and `GeneralTools-desktop` ([Requirements](plan.md#requirements), 1).
  The branch's former `GeneralTools-jvm`, `GeneralTools-js` and `GeneralTools-wasm-js` are gone. No release has carried
  them.
- **`GeneralTools` changes its kind.** It was the multiplatform root, and becomes an umbrella: an empty jar that brings the
  core and the desktop module to a JVM build. The files, variants and dependencies of every component are listed in
  `gradle/component-set.txt` ([the component listing](plan.md#the-component-listing)).
- **What they hold is the same.** The two JVM jars together hold the classes of the former single jar, and the two JVM API
  dumps its declarations. The web libraries differ in their unique name ([the checks](plan.md#the-checks), `jars` and
  `api-dumps`).
- **No version moves.** `3.0.0` is unreleased, nothing is released from the integration branch, and the two CHANGELOG
  entries wait in its section of unreleased work.

## What a consumer sees

- **Nothing before `3.0.0` is published.** What each coordinate then brings to a Gradle and to a Maven build is in
  [What a consumer resolves](plan.md#what-a-consumer-resolves). The README's migration notes hold each symptom and its fix.
- **A 2.x consumer keeps its dependency line** on the JVM. Common code and web builds declare `GeneralTools-core`.
- **No downstream repository changes for this unit.** MyGameTools builds against `2.2.0`, and MyGameClient gets that version
  through it. What they do at `3.0.0` is in the parent's record, [section 3.2](../impact.md#32-consumers-source).

## What the maintainer sees

- **Tests by module.** `./gradlew jvmTest` runs the core's JVM tests alone; those of `UserActions` run with
  `./gradlew :GeneralTools-desktop:test`. `./gradlew build` runs every module's.
- **A written list of what is published.** A new dependency, jar, variant or component, and a new Kotlin version, make
  `./gradlew verifyComponentSet` fail until `gradle/component-set.txt` says the same. The task publishes to
  `build/rehearsal-repo`, signed, so it needs the signing properties and stands outside `check`.
- **One upload from any module.** `publishToMavenCentral` uploads all three modules, whichever of them it is asked of.
  `publish`, which would upload and rehearse in one run, is refused
  ([One upload of the whole set](plan.md#one-upload-of-the-whole-set)). `dropMavenCentralDeployment` is asked of one module
  by its path.
- **A new module that publishes** fails its configuration until it is in `RELEASE_SET`, and `verifyComponentSet` until its
  components are listed.
- **CI also counts the umbrella's sources,** since `check` builds that jar. The API reference and its page checks run with
  a rehearsal, an upload or `dokkaGeneratePublicationHtml`.

## Blast radius in this repository

- **Moved:** the 72 files below `src/`, unchanged, and the two API dumps and the library's build script, which change after
  the move ([the moves](plan.md#the-moves)).
- **Changed:** `settings.gradle.kts`, `gradle/libs.versions.toml`, `.gitattributes`, `README.md`, `CHANGELOG.md`, and in
  `build-logic` its build script, the multiplatform and the publishing convention, `Catalog.kt`, `GeneralToolsBuild.kt` and
  two test classes. The root's `build.gradle.kts` is a new script, the aggregator's.
- **Added:** the scripts of the desktop module and the umbrella, `gradle/component-set.txt`, two conventions, three helper
  files and five test classes in `build-logic`, and the desktop module's API dump, `LogCapture.kt` and `logback-test.xml`.
- **Kept as they were:** every library source with its KDoc, CI (`.github/workflows/Build.yml`), `gradle.properties`, the
  Gradle wrapper, `.gitignore` and `kotlin-js-store/`.
- **Files that name the old paths.** The state boards below `docs/dashboards/` name each source file by its path and source
  set, so those of all nine systems are generated again from the landed code, not the build's alone. The documents of the
  landed units keep the paths of their time.
- **The parent's design** states the remaining units in their new order, this one first and the move onto the build
  framework after it: [`architecture.md`](../architecture.md), whose former version is
  [superseded](../superseded/architecture-2026-12-25.md), and [`impact.md`](../impact.md).

## Adoption

- The architecture's [section 8.2](../architecture.md#82-adoption-verdicts), "The single-module shape": all eight verdicts
  are carried out, `kotlin-js-store/yarn.lock` staying at the root among them.
- The same section, "The floor's users": the desktop module and the umbrella are built at Java 17 from
  `GeneralToolsBuild.JAVA_FLOOR`, the constant the core uses. The other three verdicts there are `build-framework`'s.
- The parent record's adoption row "The single-module shape" ([section 2](../impact.md#2-adoption-in-this-repository)) is
  the one this unit carries out.

## Sibling units

Each contract is pinned in the plan's [Interfaces with sibling units](plan.md#interfaces-with-sibling-units).

- **`build-framework` (#41), next.** What it replaces and what stays the library's own is one table in the plan,
  [What stands here and what the build framework replaces](plan.md#what-stands-here-and-what-the-build-framework-replaces).
  - Until it lands, the branch has no guard on the Java floor, and a plain Maven build that declares `GeneralTools-core`
    alone gets one jar without a class ([Non-goals](plan.md#non-goals)). No check of this unit asks for what only
    `build-framework` brings.
  - It edits the listing: nine lines name Kotlin 2.4.21, the version of the web libraries' standard library and of
    `kotlin-dom-api-compat`; the one dependency of `GeneralTools-core`'s POM changes with #17; and `markers-core` joins the
    core's dependencies.
  - The upload's wiring knows the publishing plugin's tasks by name, in `ReleaseSet.kt` alone.
- **`built-units-review` (#30).** It finds the library's files at the paths they are released from. Its audit takes in
  `build-logic`'s 52 tests and the two copies of `LogCapture`, and the first follow-up below is its to weigh.
- **`release` (#31).**
  - It rehearses with `verifyComponentSet`, and its smoke matrix needs a Maven project on `GeneralTools-core` alone, which
    is what #17 is for.
  - **The organization now publishes through a workflow of its `.github` repository** (`library-publish.yml`). It builds the
    modules it is given, makes their files with `publishToMavenLocal`, and signs and uploads those files. The architecture's
    release ([section 11.4](../architecture.md#114-release-in-detail), step 8, and assumption A15) has one
    `publishAndReleaseToMavenCentral` run upload the set, which is now the way to publish from a computer, so that step is to
    be settled anew. Given the three modules and the six coordinates, the workflow's build command makes the six
    components, and they pass its check of POMs and jars. The build's own upload guard does not see that route.
  - It folds this unit's two CHANGELOG entries into `[3.0.0]`.
- **Landed units, whose follow-ups for this one are taken in.**
  - `convention-plugins` (#25): the JVM-library convention, the root aggregator with its API reference and page check, the
    umbrella's page check, the release set, the component listing, and one home for the language pin's derivation.
  - `jvm-logging` (#20): the desktop module's `LogCapture`, its `logback-test.xml` and its run-time kotlin-logging. The
    guard it left to be weighed here goes on to `built-units-review`.
  - `version-catalog` (#24): the `kotlin-jvm` plugin alias.
  - `kotlin-logging-version` (#26): unaffected. kotlin-logging stays a run-time dependency, now of two JVM artifacts.

## Neighbouring issues

- [#23](https://github.com/SpartanLaboratories/GeneralTools/issues/23),
  [#17](https://github.com/SpartanLaboratories/GeneralTools/issues/17) and
  [#40](https://github.com/SpartanLaboratories/GeneralTools/issues/40), open: untouched, and settled with
  `build-framework`. A Maven build that declares `GeneralTools` gets every class with this unit; the artifact without
  classes that #17 is about is now `GeneralTools-core`.
- [#14](https://github.com/SpartanLaboratories/GeneralTools/issues/14),
  [#28](https://github.com/SpartanLaboratories/GeneralTools/issues/28),
  [#34](https://github.com/SpartanLaboratories/GeneralTools/issues/34) and
  [#35](https://github.com/SpartanLaboratories/GeneralTools/issues/35), open: `UserActions.kt` and its tests now stand in
  `GeneralTools-desktop`, which already has the core's types that #14 needs.
  [#36](https://github.com/SpartanLaboratories/GeneralTools/issues/36) concerns that file and the core's `MiscJvm.kt`.
- [#19](https://github.com/SpartanLaboratories/GeneralTools/issues/19), open: a project site can publish the root's
  aggregate, `build/dokka/html`, which covers both modules and fails on an empty reference.
- [#22](https://github.com/SpartanLaboratories/GeneralTools/issues/22), open: the new files follow the import grouping, and
  the moved ones keep their imports for its one regrouping.
- [#12](https://github.com/SpartanLaboratories/GeneralTools/issues/12), open: no TestKit harness is added here.

## Follow-ups

- **#30:** a test that keeps slf4j's `LoggerFactory` out of the main classes of both JVM modules and does not depend on the
  file layout.
- **When the branch takes `master` in, or #31:** `master`'s `.github/workflows/release.yml` names no module, so on this
  layout it asks the root project for `publishToMavenLocal`, a task it does not have. On a pull request it starts only for
  the root `build.gradle.kts` and for itself. It has to name the three modules and to start for what they publish. The
  README's Releasing section is changed on both sides, since `master`'s describes the organization's workflows.
- **#31:** the release step and assumption A15 of the architecture, as above.

## Known gaps

- **The upload guard's hook is held by no committed test.** The question it asks, which modules an upload lacks, is tested;
  that the root's convention asks it of a real task graph is read once, by the proof's check `uploads`. The projects of
  Gradle's `ProjectBuilder` never run a task graph, and a harness that runs sample builds is left to #12.
- **The wiring of the three jar and page checks is held by no committed test.** Each check is tested on real files, and the
  proof's check `probes` breaks each wiring once. A later edit that unhooks one would pass `check`.
- **CI does not compare what is published.** `verifyComponentSet` signs, so a change to a published dependency or variant
  that the listing does not name shows on the maintainer's machine and not on a push.
- **The listing leaves out what describes a component:** a POM's name, description, licence and addresses, and the content
  of the jars beyond what [its table](plan.md#the-component-listing) names.
- **`LogCapture` and `logback-test.xml` exist twice,** once in each module's tests, and a change to one has to be made to
  both ([Logging](plan.md#logging)).
- **The two JVM jars share a package,** so a consumer on the Java module path uses one of them and not both
  ([Risks](plan.md#risks--edge-cases)).
