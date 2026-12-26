# Consequences: split the library into a core module, a desktop module and an umbrella (#21)

What [SpartanLaboratories/GeneralTools#21](https://github.com/SpartanLaboratories/GeneralTools/issues/21) does to its
surroundings and what it leaves behind. The design is [`plan.md`](plan.md) and the as-built record is
[`final-implementation.md`](final-implementation.md); this file links to them and does not repeat them.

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
- **One upload from any module, after the comparison.** `publishToMavenCentral` uploads all three modules, whichever of them
  it is asked of. It runs `verifyComponentSet` first, so it empties and fills `build/rehearsal-repo`, and it uploads
  nothing when the list differs. `publish`, which would upload and rehearse in one run, and an upload with
  `--exclude-task` or `--no-rebuild` are refused; from a reused configuration cache entry `--no-rebuild` has no effect
  ([One upload of the whole set](plan.md#one-upload-of-the-whole-set)). `dropMavenCentralDeployment` is asked of one
  module by its path.
- **A new module that publishes** fails its configuration until it is in `RELEASE_SET`, and `verifyComponentSet` until its
  components are listed.
- **A new version of Gradle can ask for a change in two test classes** of `build-logic`, which use types internal to it
  ([Risks](plan.md#risks--edge-cases)).
- **CI counts the umbrella's sources,** since `assemble` builds that jar and CI runs `build`. `check` on its own counts them
  too. The API reference and its page checks run with a rehearsal, an upload or `dokkaGeneratePublicationHtml`, and not in
  `build`.
- **The `Release` workflow rehearses the three modules,** unsigned. It is started by hand, or by a pull request that changes
  the root's or a module's build script, `gradle.properties` or the workflow itself, so one that sets a release's version
  starts it. A change to `build-logic`, to the version catalog or to a source starts none. It makes every component's API
  reference, so a broken KDoc link fails it. It does not make the root's reference, and it does not compare what it made
  with the listing.

## Blast radius in this repository

- **Moved:** the 72 files below `src/`, all unchanged but the core's `LogCapture.kt`, whose comments say more
  ([as built](final-implementation.md#23-logcapturekt-says-more-in-both-modules)), and the two API dumps and the library's
  build script, which change after the move ([the moves](plan.md#the-moves)).
- **Changed:** `settings.gradle.kts`, `gradle/libs.versions.toml`, `.gitattributes`, `README.md`, `CHANGELOG.md`,
  `.github/workflows/release.yml` ([as built](final-implementation.md#21-the-release-workflow-names-the-three-modules)), and
  in `build-logic` its build script, the multiplatform and the publishing convention, `Catalog.kt`, `GeneralToolsBuild.kt`
  and two test classes. The root's `build.gradle.kts` is a new script, the aggregator's.
- **Added:** the scripts of the desktop module and the umbrella, `gradle/component-set.txt`, two conventions, three helper
  files and six test classes in `build-logic`, and the desktop module's API dump, `LogCapture.kt` and `logback-test.xml`.
- **Kept as they were:** every library source with its KDoc, CI (`.github/workflows/Build.yml`), `gradle.properties`, the
  Gradle wrapper, `.gitignore` and `kotlin-js-store/`.
- **Files that name the old paths.** The state boards below `docs/dashboards/` name each source file by its path and source
  set, so those of all nine systems are generated again from the landed code, not the build's alone. The documents of the
  landed units keep the paths of their time.
- **The parent's design** states the remaining units in their new order, this one first and the move onto the build
  framework after it: [`architecture.md`](../architecture.md), whose former version is
  [superseded](../superseded/architecture-2026-12-25.md), and [`impact.md`](../impact.md). Dated notes in the first say which
  assumptions this unit has confirmed, and what the release workflows change in it.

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
  `build-logic`'s 69 tests and the two copies of `LogCapture`, and three of the [follow-ups](#follow-ups) are its to weigh.
- **`release` (#31).**
  - It rehearses with `verifyComponentSet`, and its smoke matrix needs a Maven project on `GeneralTools-core` alone, which
    is what #17 is for.
  - **The organization now publishes through a workflow of its `.github` repository** (`library-publish.yml`), after a
    rehearsal by this repository's `Release` workflow. Both make the modules' files with `publishToMavenLocal`, and the
    publish signs and uploads those files. The architecture's release
    ([section 11.4](../architecture.md#114-release-in-detail), step 8, with requirement 17 and assumption A15) has one
    `publishAndReleaseToMavenCentral` run upload the set. An upload by the build itself is now only the way to publish from
    a computer, so that step is to be settled anew.
  - **What it gives the two workflows.** Both take the six coordinates, since a missing component is reported only when it is
    named. The `Release` workflow names the three modules itself, and the publish is given them, with the Java version
    of `release.yml`.
  - **What it runs before the publish.** The build's own upload guard and its comparison with the listing do not see that
    route, so `verifyComponentSet` is run on the same commit first.
  - **What is not confirmed.** No run of the `Release` workflow with three modules is recorded here. This change's pull
    request, which changes files that the workflow watches, is the first to start one. What its command makes of the modules
    is in [Measurements](final-implementation.md#3-measurements).
  - It folds this unit's two CHANGELOG entries into `[3.0.0]`.
- **Landed units, whose follow-ups for this one are taken in.**
  - `convention-plugins` (#25): the JVM-library convention, the root aggregator with its API reference and page check, the
    umbrella's page check, the release set, the component listing, and one home for the language pin's derivation. Its
    [known gap](../25-convention-plugins/consequences.md#known-gaps) on what `check` runs of `build-logic`'s tests is
    closed for a run without `-PtestLevel`: `LibraryConventionsTest` reads it for both library conventions. That a
    selection is passed on to those tests is still held by no test. The gap on MockK's agent now reaches that class and
    `ReleaseSetWiringTest` too.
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
- **#30:** the label of the library's test classes. The KDoc of all 49, 47 in the core and 2 in the desktop module, opens
  with an outdated one, such as "Level 2 (Isolated Component Behaviour)", where the standard names the test set, as
  `build-logic`'s tests do.
- **#30:** where the desktop module takes commons-io from. It depends on
  `org.apache.directory.studio:org.apache.commons.io:2.4`, a bundle that holds no class of its own: the classes come from
  `commons-io:commons-io:2.4`, which it depends on, and a program gets both jars. Nothing records why. Either the module
  depends on `commons-io:commons-io` itself, which changes its POM, its run-time variant and two lines of the listing, or the
  catalog states the reason. It has to be settled before `release`, since a published dependency cannot be taken back.
- **#19:** the branding of the API reference. Its pages have Dokka's own look, while the organization's
  [standard](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/dokka.md#branding) asks for a logo,
  a stylesheet and a theme, at the root and in each module. They belong in the root's script for the root, and in the
  publishing convention for the two modules and the umbrella. The repository holds no artwork yet.
- **#31:** the release step of the architecture, with its requirement 17 and assumption A15
  ([Sibling units](#sibling-units)).
- **#31:** `verifyComponentSet` in CI. The task only looks for a signature beside each file, and the publishing plugin takes
  a key in memory (`signingInMemoryKey`), so a throwaway key made for the run may do. Nobody has tried it. The `Release`
  workflow switches every signature off, so it cannot run the task as it stands. `release` comes after `build-framework`,
  which settles how the build signs.

## Known gaps

- **The wiring of the three jar and page checks, and the root's `failOnWarning`, are held by no committed test.** They stand
  in the scripts of the root and of the umbrella, which no test applies. Each check is tested on real files, and the proof's
  check `probes` breaks each wiring once. Nothing does so for `failOnWarning`, by which a warning fails the root's own API
  reference. A later edit that takes one of them out would pass `check`. For the umbrella's javadoc jar
  `verifyComponentSet` is a second guard, since the listing names both folders that jar documents. The root's pages, its
  `failOnWarning` and the count of the umbrella's sources have none.
- **This build cannot upload a `-SNAPSHOT` version.** A snapshot's files are named by the time they were published, so
  `verifyComponentSet` finds none that the listing names, and an upload stops there. Nothing publishes snapshots.
- **CI does not compare what is published.** `verifyComponentSet` publishes signed files, and CI has no signing key. So a
  change to a published dependency or variant that the listing does not name shows when the maintainer runs that task or an
  upload, and neither on a push nor in the `Release` workflow. A key made for the run may close this
  ([Follow-ups](#follow-ups)).
- **The umbrella makes an API reference of its own, beside the root's.** The organization's
  [standard](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/dokka.md#generating-the-documentation)
  asks for one aggregate, at the root. It also asks that a library's javadoc jar be Dokka's output and never an empty
  placeholder, and the umbrella has no source to make pages from, so an aggregate of the two modules fills its jar. The
  exception stands as long as the umbrella does. Both aggregates hold the same files, and the root's is the one to read and to
  publish on a site.
- **The KDoc of the listing's reader leaves one failure out.** A Gradle module file that is valid JSON but holds no object
  fails with a `ClassCastException`, which `requireComponentSet` and `componentSet` do not name. Gradle always writes an
  object, so only a file that something else wrote gets there.
- **The listing leaves out what describes a component:** a POM's name, description, licence and addresses, and the content
  of the jars beyond what [its table](plan.md#the-component-listing) names.
- **`LogCapture` and `logback-test.xml` exist twice,** once in each module's tests, and a change to one has to be made to
  both ([Logging](plan.md#logging)).
- **The two JVM jars share a package,** so a consumer on the Java module path uses one of them and not both
  ([Risks](plan.md#risks--edge-cases)).

## The plan's assumptions and follow-ups, as they came out

No assumption of the plan has failed ([Assumptions](plan.md#assumptions)). The readings behind the two that held are in
[Measurements](final-implementation.md#3-measurements).

| # | Assumption | Outcome |
|---|---|---|
| 1 | The listing holds with real signatures | Held. The full build signs, and what it published equals the listing. |
| 2 | CI's Linux with Temurin 17 builds and tests the three modules | Held, for `./gradlew build`. |
| 3 | The Central Portal accepts the five new artifact ids | Not confirmed. Nothing has been uploaded, and the upload of #31 is the first to show it. |
| 4 | A consumer compiles against the split artifacts | Not confirmed. Gradle and a reader of POMs resolve them as the plan lists it, and nothing has been compiled against the built modules. The smoke matrix of #31 does it. |

The follow-ups the plan names ([Sequencing & follow-ups](plan.md#sequencing--follow-ups)):

- **Done:** `master`'s release workflow names the three modules
  ([as built](final-implementation.md#21-the-release-workflow-names-the-three-modules)). Its first run with them is not
  confirmed yet ([Sibling units](#sibling-units), `release`).
- **Open:** the guard on `LoggerFactory` (#30) and `verifyComponentSet` in CI (#31), both under [Follow-ups](#follow-ups); and
  the Java floor's setting and guard (#23), the root POM for plain Maven (#17) and the annotation of `markers-core`, all
  three with #41 ([Sibling units](#sibling-units)).

What the plan leaves outside ([Non-goals](plan.md#non-goals)) is open where it was: the POM's repository address (#40), the
Gradle wrapper and the toolchain with its resolver, all with #41; the issues of `UserActions` (#14, #28, #34 and #35); the
import grouping (#22); the API reference in CI and the project site (#19); a harness that runs sample builds (#12); and the
rest of the README's Releasing section (#31).
