# Final implementation: split the library into a core module, a desktop module and an umbrella (#21)

The as-built record of
[SpartanLaboratories/GeneralTools#21](https://github.com/SpartanLaboratories/GeneralTools/issues/21). It states what was
built, where the build departs from [`plan.md`](plan.md), the measurements that show it holds, and the acceptance of each
requirement. What the change does to its surroundings and what it leaves open is in [`consequences.md`](consequences.md);
this record does not repeat it.

The branch is `feat/issue-21-module-split`, which lands into `feat/issue-7-kotlin-multiplatform`. The split is one commit,
`f14e21d`, on the source tree of the baseline, `56d93e9`. Two merges then brought `master` in, `d5a9f3d` into the
integration branch and `73c439d` into this one: a newer `setup-java` in `Build.yml`, the `Release` workflow, and a README
whose Releasing section describes the organization's workflows. `1a04a3f` fits the `Release` workflow to the three
modules. The comments and KDoc of sections 2.2 and 2.3 came after it.

## 1. What was built

At `f14e21d` every file is as [`plan.md`](plan.md#file-by-file-changes) gives it: each file the plan shows whole matches
its text line for line, and each it shows as a change took that change without an adjustment. Section 2 says what differs
since.

- **The moves.** 75 files moved with their content unchanged. Of the 72 below `src/`, 71 are as they were, and
  `LogCapture.kt` says more in its comments (section 2.3). The two API dumps and the library's build script are edited
  after the move.
- **The build's conventions.** `generaltools.kotlin-jvm-library` and `generaltools.release-set` are new, the multiplatform
  and the publishing convention are extended, and `ReleaseSet.kt`, `Archives.kt` and `ComponentSet.kt` hold their helpers.
- **The modules.** `GeneralTools-core`, `GeneralTools-desktop` and the umbrella `GeneralTools`, with the root project
  `GeneralTools-build` as the aggregator and `gradle/component-set.txt` as the list of what they publish.
- **The jars.** Every component has a sources jar and a javadoc jar. The umbrella's sources jar is folded from those of the
  two modules and counted against their source folders. Its javadoc jar holds Dokka's aggregate of both modules, and the
  root makes the same aggregate in `build/dokka/html`; either fails without a page of each module. Why there are two is in
  [Known gaps](consequences.md#known-gaps).
- **The upload.** Asked of any one module, it stages all three, and stages nothing before `verifyComponentSet` has found
  that they publish what `gradle/component-set.txt` states. Before its first task the build refuses an upload of a part of
  the set, one that leaves a task out with `--exclude-task`, and one with `--no-rebuild`, which would take what an earlier
  build left of the modules. When Gradle reuses the configuration cache entry of the same command without that option, it
  ignores the option instead and builds everything.
- **The release workflow.** `.github/workflows/release.yml` rehearses the three modules (section 2.1).
- **The tests of the build.** Six new classes and two changed ones; `build-logic` has 69 tests in 12 classes:

  | Set | Class | Tests |
  |---|---|---|
  | component | `CatalogTest` (changed) | 8 |
  | deterministic | `BuildLogicTestTasksTest` | 3 |
  | deterministic | `DocumentedFoldersTest` (new) | 3 |
  | deterministic | `ParseTestLevelsTest` | 10 |
  | deterministic | `RequireWholeUploadTest` (new) | 6 |
  | integration | `ArchivesTest` (new) | 5 |
  | integration | `ComponentSetTest` (new) | 13 |
  | integration | `LibraryConventionsTest` (new) | 3 |
  | integration | `RehearsalWiringTest` (changed) | 4 |
  | integration | `ReleaseSetWiringTest` (new) | 8 |
  | integration | `SharedRehearsalCleanupTest` | 5 |
  | integration | `TestSetPackagesTest` | 1 |

- **The documents.** `README.md` and `CHANGELOG.md`, as [Documentation impact](plan.md#documentation-impact) gives them.

## 2. Deviations

The build departs from the plan in three places. None changes the library or what it publishes.

### 2.1 The release workflow names the three modules

- **Plan:** [Sequencing & follow-ups](plan.md#sequencing--follow-ups), which has `master`'s release workflow among the
  follow-ups outside this change.
- **What differs:** in `.github/workflows/release.yml`, `modules` is
  `":GeneralTools-core :GeneralTools-desktop :GeneralTools"`, and on a pull request the workflow starts for
  `GeneralTools*/build.gradle.kts` and `gradle.properties` too.
- **Why:** the branch has taken `master` in, and the workflow with it. With no module named, the workflow asks the root
  project for `publishToMavenLocal`, a task it does not have, so every rehearsal would fail. And what is published now
  stands in the modules' scripts, for which a pull request did not start it.
- **Based on:** the architecture's [section 8.1](../architecture.md#81-this-repository), whose CI is `Build.yml` alone, and
  its [section 11.4](../architecture.md#114-release-in-detail), whose release uses no workflow. Each has a dated note.

### 2.2 The build's files say more in comments and KDoc

- **Plan:** [File-by-file changes](plan.md#file-by-file-changes), which gives each file with its comments.
- **What differs:**
  - The scripts of the core and of the desktop module open with a comment on what the module holds and who declares it. The
    umbrella's says which variants publish the sources jars, why the folded jar has no `META-INF` of theirs, what its files
    are counted against, and that `assemble` runs the count while `check` by itself would not.
  - The KDoc of `Archives.kt` and `ComponentSet.kt` adds what is thrown when a file cannot be read or parsed, that the
    calling thread does the reading, and every fact a component's lines state, with their order. Three lines of
    `ComponentSet.kt` have a comment on what they keep or leave out. In `ReleaseSet.kt` a sentence of the KDoc now
    stands beside the line it explains.
  - The library conventions say why they opt in to the Kotlin plugin's experimental parts, and the publishing convention
    whose properties the credentials and the key are. `marker()` in `build-logic/build.gradle.kts` states what it returns.
  - `ComponentSet.kt`, `ComponentSetTest` and `ReleaseSetWiringTest` are divided into named regions, and the texts of
    `ComponentSetTest`'s probe are kept from the formatter. In `ReleaseSetWiringTest` two comments say that Gradle wraps
    the convention's exception, and why the test runs the task's actions itself.

  Only comments, KDoc and markers changed.
- **Why:** a KDoc states all that a caller relies on, failures and threads among it, and a comment says what its line does
  not show.
- **Based on:** the organization's
  [documentation levels](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/README.md),
  level 1.

### 2.3 `LogCapture.kt` says more in both modules

- **Plan:** [Documentation impact](plan.md#documentation-impact) and [Non-goals](plan.md#non-goals), by which no file that
  moves has its documentation changed, and [the desktop module](plan.md#desktop-the-desktop-module-and-its-test-support),
  whose copy equals the core's.
- **What differs:** both copies put their imports in a region, say "integration tests" in place of "level-3 tests", state
  that `events` is a live record which is not synchronized, and name what `attach` takes and returns. The two are still
  equal.
- **Why:** the desktop module's copy is a new file, which the documentation standard holds for in full, and the core's
  changes with it so that the two stay equal.
- **Based on:** the architecture's verdict on the core's JVM tests in
  [section 8.2](../architecture.md#82-adoption-verdicts), "The single-module shape", which moves them with their
  `LogCapture` unchanged.

## 3. Measurements

Taken on Windows 11 with Gradle 9.0.0 on JDK 23.0.2 and the JDK 17 toolchain, with signed publications. Nothing was
uploaded. The checks of [the proof](plan.md#the-proof) read the tree of `f14e21d`:

| Check | Result |
|---|---|
| `full-build` | the dry run holds no upload task; the build passes from a reused configuration cache entry, with every API dump equal to the code, both reference checks and the count of 19 sources passed, and the publications equal to the listing |
| `api-dumps` | the two JVM dumps together are the former dump; the klib dump differs in the library's unique name alone; the full build compared both modules' dumps with their code |
| `publications` | the core's metadata differs from the single module's by its name and description, the added constraint, and commons-io, which left the JVM artifact |
| `jars` | the two JVM jars together hold the former jar's class and source files, by name; `UserActions.kt` is under `generaltools/` in place of `jvmMain/generaltools/`; the Kotlin metadata of all 32 classes, 31 in the core and 1 in the desktop module, is of version 2.2.0 |
| `tests` | the same library tests as before, none skipped or failed: 391 on the core's JVM and 15 in the desktop module (406 before), 354 on JS and 354 on Wasm/JS; and `build-logic`'s 69 |
| `uploads` | asked of any one module, an upload runs `verifyComponentSet` first, then registers three modules, stages six publications and uploads once; `publish`, one module's staging task alone, an upload that excludes one publication's task and one with `--no-rebuild` are refused; from a reused configuration cache entry `--no-rebuild` is not refused, and the dry run holds the same 110 tasks as without it |
| `levels` | on the desktop module the set `component` runs no test and passes, and `integration` runs all 15 |
| `resolve` | each coordinate, alone and beside `GeneralTools:2.2.0`, resolves as the plan lists it, from module files and from POMs alone |
| `probes` | each of the three wirings, broken on purpose, fails with its own message, and a declaration of the desktop module without its visibility does not compile |
| `change-set` | 72 files moved unchanged, 20 added, 2 removed and 11 changed, as the plan lists them |

- **The class files.** The content of the 32 class files was compared with the former jar's as `javap` prints it: members,
  instructions and annotations are equal, and each file differs only in the Kotlin module name it carries, which follows
  the artifact. The source files in the two JVM sources jars are equal in content to the former ones.
- **The tree as it stands,** with the comments and KDoc of section 2: the same 1183 tests pass, none skipped.
- **CI.** The `CI` workflow, `./gradlew build` on Linux with Temurin 17.0.21, passed on the pushes of all four commits. In
  the runs of `f14e21d` and `1a04a3f` all 75 tasks ran, among them the tests of every module and of `build-logic`, both
  `checkKotlinAbi`, and the umbrella's `sourcesJar` with its count. No Dokka task ran.
- **The release workflow.** A dry run of its build command, `build` and `publishToMavenLocal` of each module it names,
  finds no `:publishToMavenLocal` when it names none, and holds the tasks of all six publications with the three. The six
  components of the signed rehearsal have what the workflow's check asks of each POM and each jar.
- **Not measured:** an upload to Maven Central, a consumer compiled against the three modules, `verifyComponentSet` with a
  throwaway signing key in CI, and a run of the `Release` workflow with three modules. Where each is settled is in
  [`consequences.md`](consequences.md#the-plans-assumptions-and-follow-ups-as-they-came-out).

## 4. Acceptance

Each requirement is that of [`plan.md`](plan.md#requirements), and each check one of section 3.

| # | Requirement | Result |
|---|---|---|
| 1 | Three modules | Met. Each stands in a folder and a project of its artifact's name, and the listing, which `full-build` found equal to what they publish, names the six components. |
| 2 | A 2.x consumer keeps its one dependency line | Met in what Gradle and a reader of POMs resolve: `GeneralTools` brings both JVM jars, and a web build gets its klib from `GeneralTools-core` (`resolve`). |
| 3 | The library does not change | Met. `api-dumps`, `publications`, `jars`, `tests` and `change-set`, with the comparison of the class files. |
| 4 | One copy of the classes | Met. A Gradle build that holds `GeneralTools:2.2.0` beside `GeneralTools-core` or `GeneralTools-desktop` selects the umbrella of 3.0.0 (`resolve`). |
| 5 | Whole releases | Met for every upload of this build (`uploads`, `RequireWholeUploadTest`, `ReleaseSetWiringTest`). The organization's publish workflow uploads in another way, and `release` runs the comparison before it ([Sibling units](consequences.md#sibling-units)). |
| 6 | Jars | Met. `full-build` passed the count and both page checks, `probes` shows each of them fail, and the listing names each component's two jars and the modules that the umbrella's reference documents. |
| 7 | Not part of this change | Met. No guard on the Java floor and no rewritten root POM is here, and the toolchain and its resolver are as they were. |

Of the architecture's [assumptions](../architecture.md#4-assumptions), what the modules publish confirms five:

- **A8,** for `GeneralTools-core-jvm`: kotlin-logging stands in the runtime variant alone, slf4j-api in the API variant,
  and `kotlin-stdlib` is asked for at 2.2.0.
- **A17:** the desktop module asks for `kotlin-stdlib` 2.2.0.
- **A18:** the umbrella's POM and module file and the desktop module's module file name the core's root,
  `GeneralTools-core`, and the desktop module's POM names `GeneralTools-core-jvm`.
- **A19:** the constraint is in both variants of `GeneralTools-core-jvm`, and reaches a build that resolves through the
  root's module file.
- **A21:** the umbrella's sources jar is folded from the core's JVM sources variant, common sources included, and the
  desktop module's.

A28 is confirmed on the task graph of a dry run, as far as anything short of an upload shows it.
