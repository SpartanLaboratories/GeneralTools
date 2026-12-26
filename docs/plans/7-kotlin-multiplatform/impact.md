# Impact: GeneralTools 3.0.0 on Kotlin Multiplatform

- **Covers:**
  - [SpartanLaboratories/GeneralTools#7](https://github.com/SpartanLaboratories/GeneralTools/issues/7)
  - [SpartanLaboratories/GeneralTools#8](https://github.com/SpartanLaboratories/GeneralTools/issues/8)
  - the issues of the units after the baseline, each a sub-issue of #7:
    [#26](https://github.com/SpartanLaboratories/GeneralTools/issues/26),
    [#20](https://github.com/SpartanLaboratories/GeneralTools/issues/20),
    [#24](https://github.com/SpartanLaboratories/GeneralTools/issues/24) and
    [#25](https://github.com/SpartanLaboratories/GeneralTools/issues/25), which have landed;
    [#21](https://github.com/SpartanLaboratories/GeneralTools/issues/21), the module split;
    [#41](https://github.com/SpartanLaboratories/GeneralTools/issues/41), the build's move onto the
    organization's build framework, which also settles
    [#23](https://github.com/SpartanLaboratories/GeneralTools/issues/23),
    [#17](https://github.com/SpartanLaboratories/GeneralTools/issues/17) and
    [#40](https://github.com/SpartanLaboratories/GeneralTools/issues/40);
    [#30](https://github.com/SpartanLaboratories/GeneralTools/issues/30), the review of the built units;
    and [#31](https://github.com/SpartanLaboratories/GeneralTools/issues/31), the release.

  All of them are released together as `3.0.0`.
- **Design:** [`architecture.md`](architecture.md). The seven built units' plans, in landing order:
  1. [`plan-kmp-build.md`](plan-kmp-build.md)
  2. [`plan-explicit-api.md`](plan-explicit-api.md)
  3. [`plan-logging.md`](plan-logging.md)
  4. [`plan-commonize.md`](plan-commonize.md)
  5. [`plan-two-doubles.md`](plan-two-doubles.md)
  6. [`plan-box-model.md`](plan-box-model.md)
  7. [`plan-generaltools-breaks.md`](plan-generaltools-breaks.md)

  What was built against them is in [`final-implementation.md`](final-implementation.md). The eight
  units after them (`architecture.md` §11.2), of which four have landed, are each planned in a folder
  of their own beside these files. The earlier release plan is kept as
  [`superseded/plan-release-2026-11-22.md`](superseded/plan-release-2026-11-22.md).
- **Evidence:** [`research/README.md`](research/README.md). The downstream detail is in
  [`research/downstream-under-mutable-model.md`](research/downstream-under-mutable-model.md) and
  [`research/downstream-blast-radius.md`](research/downstream-blast-radius.md); the published shape
  after the module split in
  [`research/published-shape-after-the-split.md`](research/published-shape-after-the-split.md).

This file covers what 3.0.0 does to the code around it:
- what in this repository moves onto the new mechanisms;
- what breaks or changes for consumers;
- the work it leaves behind.

The `release` unit brings it up to date with what was actually built and published, at the release
landing.

---

## 1. Who is affected

| Consumer | Builds with | Reaches GeneralTools through | Effect of 3.0.0 |
|---|---|---|---|
| MyGameTools (`SpartanLabsGaming`) | Kotlin 2.2.0 | an `api` dependency on `GeneralTools` `2.2.0` | Its coordinate keeps working: `GeneralTools:3.0.0` resolves to the umbrella, and through it to the core JVM jar and the desktop jar. It does not compile until migrated: 39 lines in 14 files name `Square`, and `VisibleObject` assigns `area.dimensions`. Its 40 in-place `Point`/`Dimensions` mutations and every `Color(...)` call keep compiling. |
| MyGameClient | Kotlin 2.1.20 | `gametools` 5.0.0 | Unaffected until it moves to a MyGameTools release built on 3.0.0. By then it compiles with Kotlin 2.2.0 or later, since a 2.1.20 compiler cannot read what 3.0.0 requires (section 3.4), and 27 lines in 8 files name `Square`. |
| MyGameServer | declared Kotlin 1.9.24 | `gametools` 5.0.0 | Nothing. |
| WebTools | – | – | Nothing. |
| SpartanGraphics | Kotlin 2.4.21 | nothing today | Nothing until its common code takes `GeneralTools-core`, once 3.0.0 is published. Its `js` target needs Kotlin 2.5 for that. |
| Any build that resolves a published `gametools` (5.0.0 or 5.1.0) beside a GeneralTools 3.0.0 artifact | – | – | In Gradle, and in Maven when `GeneralTools` 3.0.0 itself is declared, one copy of the classes and a `NoClassDefFoundError: com/spartanlabs/geometry/Square` at run time (section 3.3). In Maven, with only `GeneralTools-core` or `GeneralTools-desktop` declared, two copies of every class until `GeneralTools` 2.2.0 is excluded. |
| Plain Maven consumers | – | `GeneralTools` | They keep their declaration and get real classes: the umbrella depends on the core and desktop modules, and the core's root POM points at `GeneralTools-core-jvm`. |
| Consumers on JDK 17 to 22 | – | – | New: they can resolve and run 3.0.0. The 2.2.0 artifacts needed JDK 23. |
| JS and Wasm consumers | Kotlin 2.5 or newer | `GeneralTools-core` | New: the library is usable from `js` and `wasmJs`. The `GeneralTools` umbrella is JVM-only, so common code declares `GeneralTools-core`. |
| Consumers on the Java module path | – | – | New limit: the core JVM jar and the desktop jar share a package, so they cannot be resolved together there. Each works alone, under its `Automatic-Module-Name`. No such consumer is known. |

A consumer that keeps its `2.x` dependency sees no change. The `3.0.0` artifacts reach only the builds
that ask for them, or a Gradle build that also asks for a new artifact, whose published constraint
raises `GeneralTools` to 3.0.0.

---

## 2. Adoption in this repository

Every class or file that uses a mechanism 3.0.0 replaces gets a verdict. The full tables are in
[`architecture.md`](architecture.md) §8.2.

| Replaced mechanism | Where | Verdict | Unit |
|---|---|---|---|
| slf4j loggers in code that became common | `TwoDoubles.kt`, `Point.kt`, `Segment.kt`, `Vectors.kt`, `Intersections.kt` | kotlin-logging, with the 2.x logger names | `logging` (built) |
| slf4j logger in `Misc` | `Misc.kt` | The common part logs through kotlin-logging, under the same name, for `evaluateList`. | `generaltools-breaks` (built) |
| slf4j loggers left in the JVM sources | `MiscJvm.kt`, `UserActions.kt` | kotlin-logging loggers with the same names, levels and message texts | `jvm-logging` (#20) |
| kotlin-logging 8.0.4 | the build | 8.0.7, the one version, still `implementation` only | `kotlin-logging-version` (#26) |
| `Result.failure` built at each site | 11 sites in `Point.kt`, `Segment.kt`, `Vectors.kt`, `Intersections.kt` | The internal failure helper. Exception texts stay byte-identical, and the WARN line keeps the 2.x diagnostics. | `logging` (built) |
| The throwing `divideBy` | `TwoDoubles.kt` | `Result<Unit>` through the same helper | `two-doubles` (built) |
| `com.spartanlabs.logging` | `logging/Logger.kt`, `logging/MessageBuilder.kt` | Deleted; there is no user anywhere | `logging` (built) |
| `javaClass` equality | `TwoDoubles.kt` | `this::class` with unchanged semantics, then the new equality contract | `commonize`, `two-doubles` (built) |
| `String.format` | `Color.toHex` | `toString(16).padStart(2, '0').uppercase()` | `commonize` (built) |
| `java.util.function.Predicate` | `evaluateList` | `(T) -> Boolean` | `generaltools-breaks` (built) |
| `String.capitalize()` | `capitalizeEveryWord` | `replaceFirstChar` | `generaltools-breaks` (built) |
| `Square` | `CenteredBox.kt` conversions, KDoc in three files, four test classes, the README | `Rectangle` | `box-model` (built) |
| Allocating box reads | `segmentIntersectsBox`, `rayIntersectsBox`, `boxProblem`, `AxisAlignedBox.contains` | The primitive accessors | `box-model` (built) |
| Version literals in the build script | `build.gradle.kts` | `gradle/libs.versions.toml` | `version-catalog` (#24) |
| The one build script | `build.gradle.kts` | Convention plugins in an included `build-logic` build; each module's script holds only what is its own | `convention-plugins` (#25) |
| The empty javadoc jars | the publication | Dokka output, generated with `failOnWarning` | `convention-plugins` (#25) |
| The single-module shape | the build, `src/`, `api/`, the coordinates | Three modules: `GeneralTools-core`, `GeneralTools-desktop` and the `GeneralTools` umbrella | `module-split` (#21) |
| The conventions in `build-logic` | the build | The plugins of the organization's build framework. The umbrella, the constraint, the module names, the release set, the rehearsal repository and the component-set assertion stay this repository's own | `build-framework` (#41) |
| The floor tied to the toolchain | `jvmToolchain(jvmFloor)` | The framework's one floor setting, its toolchain and its guard, `verifyJavaFloor`, in `check` | `build-framework` (#41, with #23) |
| The root POM as the Kotlin plugin generates it | the core module's publication | One compile dependency, on `GeneralTools-core-jvm`, so that a Maven build on `GeneralTools-core` alone gets classes | `build-framework` (#41, with #17) |
| The library's own `SupportedExtension` | `SupportedExtension.kt`, `Arithmetic.kt` | `markers-core`'s annotation of the same name, in `com.spartanlabs.annotation` | `build-framework` (#41) |

Not adopted, by design:
- `CenteredBox`, `Segment` and `Ray` keep their mutable parts and their "treat as immutable" KDoc.
- `Logger.time` keeps its slf4j receiver: it is the public JVM contract, and a twin on
  kotlin-logging's logger would put an internal dependency in the public API.
- The log-capture tests keep reading events at the logback backend, where a consumer's rules apply.
- `UserActions.kt` keeps its `java.awt.Rectangle` import.
- The throwing members keep reporting by exception: `/=`, the arithmetic `div`, `Color.fromHex` and
  `trimIfLongerThan`.
- No library file imports `com.spartanlabs.geometry.arithmetic`.

---

## 3. Blast radius

### 3.1 This repository

- **Sources.** Every main source file is touched.
  - The built units moved each one to `src/jvmMain/kotlin`, then everything but `UserActions.kt` and
    `MiscJvm.kt` on to `src/commonMain/kotlin`, gave each explicit-API modifiers, and added
    `Failure.kt`, `ComponentEquality.kt`, `ImmutableRectangle.kt`, `Arithmetic.kt`, the opt-in
    marker and `SupportedExtension`; `Square.kt` became `Rectangle.kt`.
  - `module-split` moves the common and JVM sources, unchanged, into the core module's folder, and
    `UserActions.kt` into the desktop module's.
  - `jvm-logging` changes the loggers of `MiscJvm.kt` and `UserActions.kt`.
  - `build-framework` takes `SupportedExtension.kt` out, changes the import that `Arithmetic.kt` has of
    it, and fixes what the framework's checks find in the sources.
- **Tests.**
  - Every test class sits in `com.spartanlabs.testing.<set>.<package>`.
  - `MiscTest` was split into common and JVM classes, `MiscKtTest` deleted, and the stray `Point`
    test class folded into `PointTest`. Eight backtick names changed: the seven that named `Square`
    or `toSquare`, and the inverted `Color` constructor test.
  - `jvm-logging` adds log-capture tests for `asURL`, `read` and the `UserActions` functions that run
    headless. `module-split` moves the desktop tests into the desktop module, with their own
    `logback-test.xml` and capture helper.
  - `built-units-review` audits the whole suite against the named test sets.
- **Build and CI.**
  - New: `gradle/libs.versions.toml`; the `build-logic/` build with its convention plugins;
    `gradle.properties` entries for the group, the version and Dokka's mode; a root aggregator
    script; one script per module. `build-framework` puts the framework's plugins in the
    conventions' place, imports its catalog, and moves the Gradle wrapper to the release the
    framework is tested on.
  - `settings.gradle.kts` includes `build-logic` and the three modules and gives the root project its
    own name (`GeneralTools-build`). Whether the toolchain resolver stays is `build-framework`'s to
    settle.
  - The dumps move into module folders: `GeneralTools-core/api/GeneralTools-core.api`,
    `GeneralTools-core/api/GeneralTools-core.klib.api` and
    `GeneralTools-desktop/api/GeneralTools-desktop.api`. `.gitattributes` keeps them at LF, and its
    comment says what `checkKotlinAbi` compares. `kotlin-js-store/yarn.lock` stays at the root.
  - `check` gains the count of the umbrella's sources with `module-split`, and with `build-framework`
    the framework's checks: `verifyJavaFloor` on every module, static analysis, and the API
    reference. Until then the root Dokka task is not part of `check`, and each unit runs it among its
    own checks.
  - CI builds on Temurin 17, the floor JDK, until `build-framework` moves it with the framework's
    toolchain. Its time grows by the two web test runs and the ABI checks, and then by the
    framework's checks.
- **README.** Every section has changed or changes: the compilers a consumer needs, the coordinates
  (six artifacts; `GeneralTools` for JVM builds in Gradle and Maven, `GeneralTools-core` for common
  code and the web), Modules, Build & test, the Java requirement, Logging, Releasing (the standing
  automatic release after a rehearsal), and the `3.0.0 migration notes`.
- **CHANGELOG.** `CHANGELOG.md` is new, in the Keep a Changelog layout. Each remaining landing adds
  its entry to the section of the branch's unreleased work, `[Unmerged: #7]`, the review adds the built
  units' entries, and the release turns the section into `[3.0.0] - <date>`, linking the README's
  migration notes.
- **Earlier plans.** `docs/plans/1-color-methods/plan.md` and `docs/plans/3-geometry-primitives/plan.md`
  each carry a dated pointer to this folder. Their bodies stay as they were.

### 3.2 Consumers: source

- **MyGameTools.** Its migration is about 17 files and 45 lines:
  - the rename in 14 files;
  - `VisibleObject`'s `area.dimensions = value`, which becomes `area.dimensions.setTo(value)`;
  - the dependency line: `GeneralTools` keeps working, and its release takes `GeneralTools-core`;
  - two README diagram lines;
  - a CHANGELOG entry.

  `Square` is in MyGameTools' public API (`VisibleObject.area`, `Space.bounds`, `TiledMap.bounds`,
  `Zone.bounds`), so the migration is a major release for its own consumers. No MyGameTools `var`
  holder uses a compound operator, so it can import the arithmetic package without that package's
  ambiguity cost.
- **MyGameClient.** After MyGameTools releases on 3.0.0, MyGameClient's own 27 lines in 8 files
  follow the rename.
- **Silent behaviour changes.** The migration notes state each one:
  - `VisibleObject.dimensions = d`, migrated to `setTo`, copies the values rather than adopting the
    instance.
  - `Actor.isAtDestination` changes only for NaN positions.
  - `Rectangle.toString()` prints `Rectangle(...)`.
  - A `Color` built from out-of-range values now throws. MyGameClient's `Portrait` builds one from
    network values, which belong with `Color.of`.
  - `Color.fromHex` given a sign character now throws.
  - `trimIfLongerThan` with a negative length throws a plain `IndexOutOfBoundsException` on the JVM,
    where 2.x threw its subtype `StringIndexOutOfBoundsException`.
  - `divideBy` results can differ by one unit in the last place.
  - An expected failure logs one WARN line; the throwing `divideBy` logged ERROR.
  - kotlin-logging 8 prints one startup line per process unless
    `-Dkotlin-logging.logStartupMessage=false` is set.

### 3.3 Consumers: binary

- **Published `gametools`.** Every published `gametools` (5.0.0 and 5.1.0) references
  `com/spartanlabs/geometry/Square`.
  - Resolved beside GeneralTools 3.0.0, it fails with `NoClassDefFoundError` at the first `new Square`:
    on constructing an `Actor` or `Alive` (through `VisibleObject`'s constructor), a `TiledMap` or a
    `ZoneGrid`. The error is derived from the bytecode references; the release rehearsal loads
    `gametools-core` 5.1.0 once so that the notes quote the real one.
  - Every `Point`, `Dimensions`, `TwoDoubles` and `Color` reference in it keeps linking.
  - The release notes say that no published `gametools` runs beside 3.0.0.
- **Mixed builds.**
  - In Gradle, a build that declares `GeneralTools` 3.0.0 resolves it over 2.2.0. A build that
    declares only `GeneralTools-core` or `GeneralTools-desktop` 3.0.0 beside a transitive
    `GeneralTools:2.2.0` meets the constraint both publish, which raises `GeneralTools` to the
    3.0.0 umbrella. Either way the build holds one copy of every class and fails at run time, not
    at resolution.
  - In Maven, a build that declares `GeneralTools` 3.0.0 gets one version of it, with the same
    outcome. A build that declares only a new artifact beside `GeneralTools:2.2.0` holds both jars,
    with two copies of every class, until it excludes `GeneralTools`. The migration notes show the
    `<exclusion>`.
- **Where a class ships.** `MiscKt` (with `read`, `asURL` and `Logger.time`) is in
  `GeneralTools-core-jvm`; `UserActionsKt` is in `GeneralTools-desktop`; both stay in the package
  `com.spartanlabs.generaltools`, so every import and linked call keeps working on the class path.
  Each jar carries its own `.kotlin_module` file.
- **Compiler-version changes outside the API dump.** Compiled by Kotlin 2.4.21, the class-side
  `contains(Point)` of `Rectangle` (2.x `Square`) and of `CenteredBox` carries `ACC_BRIDGE`, which
  2.x did not set, and the jars' Kotlin module files are named after their modules (2.x:
  `META-INF/GeneralTools.kotlin_module`). Callers link by name and descriptor, so no call site
  changes; reflection sees `Method.isBridge()` return `true` for those two methods.

### 3.4 Platform floors

- **JVM.** Bytecode 17, against the Java 17 API, on every JVM artifact, and `org.gradle.jvm.version`
  17 on every published JVM variant. The 2.2.0 artifacts were bytecode for Java 23 and declared 23,
  so 3.0.0 lowers the JDK a consumer needs. A consumer compiles against them with Kotlin 2.2.0 or
  later. The core module's API carries an annotation of `markers-core`, which requires
  `kotlin-stdlib` 2.3.0: a Kotlin 2.2.0 compiler reads that, and a 2.1.20 compiler does not. A
  consumer that has to stay on Kotlin 2.1 stays on 2.2.0; none is known that has to.
- **JS and Wasm.** Kotlin 2.5 or newer, because a klib carries the ABI version of the compiler that
  built it, and Kotlin 2.5.0 writes the released ones. Kotlin/Wasm is Beta, and klib
  binary-compatibility guarantees are not final, so the web artifacts carry a weaker practical
  promise than the JVM ones. The `js` variant also brings
  `org.jetbrains.kotlin:kotlin-dom-api-compat`, at the Kotlin plugin's version, which the plugin adds
  to every Kotlin/JS compilation by default; a Kotlin/JS consumer's own plugin adds the same artifact,
  so the consumer resolves one version of it.
- **Before `build-framework`** the branch asks less: no `markers-core`, a `kotlin-stdlib` requirement of
  2.2.0 on every JVM artifact, and web artifacts written by Kotlin 2.4.21. Nothing is released from it
  in that state, so the README states the floors of the release.

---

## 4. Follow-ups

### 4.1 In this repository

- [SpartanLaboratories/GeneralTools#11](https://github.com/SpartanLaboratories/GeneralTools/issues/11):
  make `EPSILON` a parameter of the geometry functions that use it. Additive overloads default to
  `EPSILON`, in a minor release after 3.0.0.
- [SpartanLaboratories/GeneralTools#12](https://github.com/SpartanLaboratories/GeneralTools/issues/12):
  a Gradle TestKit compile-fail test, in the integration set, for `TwoDoubles`' subclassing opt-in,
  in a minor release after 3.0.0. The same harness can hold the arithmetic package's `+=` ambiguity,
  which only the release smoke project checks today.
- [SpartanLaboratories/GeneralTools#13](https://github.com/SpartanLaboratories/GeneralTools/issues/13):
  `toImmutable()` for every `AxisAlignedBox`, not only `Rectangle`, so a consumer can hand out a
  `CenteredBox` without converting it first.
- [SpartanLaboratories/GeneralTools#14](https://github.com/SpartanLaboratories/GeneralTools/issues/14):
  a `screenshotArea` overload in `UserActions` that takes an `AxisAlignedBox`. It belongs to
  `GeneralTools-desktop`, whose API dependency on the core already brings that type.
- [SpartanLaboratories/GeneralTools#15](https://github.com/SpartanLaboratories/GeneralTools/issues/15):
  immutable counterparts for `Point` and `Segment`, the part of #8 that 3.0.0 leaves to a later release.
- [SpartanLaboratories/GeneralTools#16](https://github.com/SpartanLaboratories/GeneralTools/issues/16):
  a `Color` factory that returns a `Result`, beside the validating constructor.
- [SpartanLaboratories/GeneralTools#18](https://github.com/SpartanLaboratories/GeneralTools/issues/18):
  Node and Yarn caching in CI, which downloads both on every run.
- [SpartanLaboratories/GeneralTools#19](https://github.com/SpartanLaboratories/GeneralTools/issues/19),
  after 3.0.0 on `master`: the rest of the API-documentation standard, namely the project site, the
  Pages workflow, the branding, and the Dokka job in CI as far as the build framework's `check` does
  not make the reference already. 3.0.0 ships the Dokka javadoc jars only.
- [SpartanLaboratories/GeneralTools#22](https://github.com/SpartanLaboratories/GeneralTools/issues/22),
  after 3.0.0 on `master`: the existing Kotlin files' imports regrouped, as one change with no other
  edit. The files the remaining units add follow the grouping from the start. `jvm-logging` (#20) leaves the
  imports of `MiscJvm.kt` and `UserActions.kt` as they were and groups those of its three test files; see
  [the unit's neighbouring issues](20-jvm-logging/consequences.md#neighbouring-issues).
- [SpartanLaboratories/GeneralTools#26](https://github.com/SpartanLaboratories/GeneralTools/issues/26),
  at the release landing: the CHANGELOG's `[3.0.0]` section words the logging dependency for a reader who
  has never seen kotlin-logging 8.0.4. The unit's entry records the move from 8.0.4 to 8.0.7, and 8.0.4
  never shipped, because 2.2.0 has no kotlin-logging. `built-units-review` adds the logging entries and
  `release` turns the unreleased section into `[3.0.0]`; the entry of #26 is folded into them there, so the
  released section does not mention 8.0.4. See
  [the unit's plan](26-kotlin-logging-version/plan.md#risks), "The CHANGELOG wording".
- [SpartanLaboratories/GeneralTools#28](https://github.com/SpartanLaboratories/GeneralTools/issues/28):
  `screenshotBrowser` captures a fixed area after a fixed delay. `jvm-logging` (#20) states that behaviour in
  its KDoc and leaves the change to #28. See
  [the unit's neighbouring issues](20-jvm-logging/consequences.md#neighbouring-issues).
- [SpartanLaboratories/GeneralTools#34](https://github.com/SpartanLaboratories/GeneralTools/issues/34):
  remove or expose the five unused private input helpers of `UserActions`, three of whose log calls
  (`jvm-logging`, #20) no test pins. See [the unit's follow-ups](20-jvm-logging/consequences.md#follow-ups).
- [SpartanLaboratories/GeneralTools#35](https://github.com/SpartanLaboratories/GeneralTools/issues/35):
  `UserActionsTest` leaves three temporary base files behind on every run, which the capture tests of
  `jvm-logging` (#20) avoid for their own. See [the unit's follow-ups](20-jvm-logging/consequences.md#follow-ups).
- [SpartanLaboratories/GeneralTools#36](https://github.com/SpartanLaboratories/GeneralTools/issues/36):
  declare the checked exceptions of the JVM helpers with `@Throws`, so a Java caller can catch them by type;
  the KDoc `@throws` tags that `jvm-logging` (#20) adds state them. See
  [the unit's follow-ups](20-jvm-logging/consequences.md#follow-ups).
- At `built-units-review` (#30), from `jvm-logging` (#20): weigh a guard, independent of the file layout, that
  keeps slf4j's `LoggerFactory` out of the main sources. `module-split` (#21) changes the layout alone. See
  [the unit's follow-ups](20-jvm-logging/consequences.md#follow-ups).
- At the release landing, from `jvm-logging` (#20): the CHANGELOG's `[3.0.0]` section folds the unit's entry
  into the logging wording. See [the unit's follow-ups](20-jvm-logging/consequences.md#follow-ups).
- At `convention-plugins` (#25) and `module-split` (#21), from `version-catalog` (#24): the build units that follow read
  the catalog by the entry names the unit built. `convention-plugins` adds the `dokka` version and plugin alias, reads
  `kotlin-floor`, `kotlin-stdlib-floor` and `logback-classic`, and takes the derivation of the language pin into the
  convention with the pins; `module-split` adds the `kotlin-jvm` plugin alias. See
  [the unit's plan](24-version-catalog/plan.md#what-later-units-read).
- At `build-framework` (#41), from `version-catalog` (#24): the toolchain resolver's plugin version, in
  `settings.gradle.kts`, is the one version outside the catalog, because a settings file cannot use a catalog's plugins.
  `build-framework` settles whether the resolver stays. If it goes, the comment above it and the README sentence that
  names the exception go with it; if it stays, the build framework's own version joins it there. See
  [the unit's plan](24-version-catalog/plan.md#what-later-units-read).
- **Device-family modules.** `-android` and `-web` modules join beside `GeneralTools-desktop` when
  those families exist, each as a new artifact that depends on the core in API scope. A web or
  Android family does not join the JVM-only umbrella.
- **The `TwoDoubles` subclassing seam** graduates from Experimental to Supported Extension
  (`@SupportedExtension`) once a consumer builds on it. That release's notes record the promotion.
- **Keeping the build current:**
  - A Kotlin Gradle plugin bump re-reads the Experimental `abiValidation()` DSL and runs
    `./gradlew kotlinUpgradeYarnLock`. Each version moves in one catalog entry.
  - Kotlin 2.5 deprecates 2.2 as a language version, so `build-framework` settles the language and API
    pins anew, at a level a Kotlin 2.2.0 compiler reads. After it they rise only together with the
    consumers' own Kotlin.
  - `-Xjdk-release` is an unstable compiler flag; if a later Kotlin drops or renames it, the floor
    guard still holds the class-file version and the published attribute.

### 4.2 In other repositories (notes only; nothing is filed or changed from here)

The order of these repositories' work and this one's is the roadmap's
([sections 10.1 and 10.3](https://github.com/SpartanLaboratories/SpartanGraphics/blob/main/docs/plans/22-split-game-client/architecture.md#101-the-units-in-order)).

- **SpartanLaboratories/SpartanLabsBuildFramework.** `build-framework` waits for three of its units and
  for their releases:
  [#68](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/68) (the consumer
  floor), [#20](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/20)
  (`markers-core` for `js` and `wasmJs`) and
  [#15](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/15) (the plugin for
  multiplatform modules).
- **SpartanLaboratories/.github.** Its release process has to recognise a module that the framework's
  publishing plugin publishes before it releases this one
  ([#36](https://github.com/SpartanLaboratories/.github/issues/36)).
- **SpartanLabsGaming/MyGameTools.** After 3.0.0 is published, it migrates and releases a major
  (section 3.2), on `GeneralTools-core`. Its `bounds` properties can move to the new types at the
  same time:
  - `Zone.bounds` and `TiledMap.bounds` to `ImmutableRectangle`;
  - `Space.bounds` to `AxisAlignedBox`;
  - `ZoneGrid`'s origin taken from one `space.bounds.toImmutable()` at construction.

  See [`research/downstream-under-mutable-model.md`](research/downstream-under-mutable-model.md) §3.4.
- **SpartanLabsGaming/MyGameClient.** It follows MyGameTools' release.
  - Its `Portrait` builds the subject's `Color` with `Color.of`, so a bad network value is clamped
    instead of throwing in the frame loop.
  - Its own `Color.lightened` extension has been shadowed by the GeneralTools member since 2.1.0, and
    can go.
- **`gametools` 5.1.0 on Maven Central** was not built from the git tag `v5.1.0` (`8938004`). The tag
  has no `gametools-world` module and pins GeneralTools `2.0.1`; the published artifacts require
  `2.2.0`.
- **SpartanLabsGaming/MyGameServer** declares `kotlin("jvm") 1.9.24`, while its build output comes
  from a Kotlin 2.2.x compiler.
- **SpartanLaboratories/SpartanGraphics.** It declares `GeneralTools-core` in its common code once
  3.0.0 is published, on Kotlin 2.5 or later; beside its own planned `Rectangle`, a file that needs
  both aliases one import.
- **Credential in history.** `src/test/resources/keys.txt` held a credential-like value in this public
  repository. `master` deletes the file (PR #10), but the value remains in the history, so rotating
  the credential is the remedy. The 3.0.0 work never moves, modifies or quotes the file.

---

## 5. Units landed since this record was written

Each unit's own plan and as-built record are in its folder beside this file. This section records, per unit,
what the unit made no longer current in this folder's documents, which stay as written as the record of the
state they describe, and what it closed. The follow-ups a unit leaves are in section 4, each naming the unit.
The statements and line numbers of `architecture.md` that sections 5.1 to 5.3 name are those of the design as
it stood at the commit named there, kept as
[`superseded/architecture-2026-12-25.md`](superseded/architecture-2026-12-25.md).

### 5.1 Unit 1, `kotlin-logging-version` (#26)

[SpartanLaboratories/GeneralTools#26](https://github.com/SpartanLaboratories/GeneralTools/issues/26) moved the
kotlin-logging dependency from 8.0.4 to 8.0.7, named the new version in the README's Logging section and
created `CHANGELOG.md`. Its plan is [`26-kotlin-logging-version/plan.md`](26-kotlin-logging-version/plan.md)
and its as-built record is
[`26-kotlin-logging-version/final-implementation.md`](26-kotlin-logging-version/final-implementation.md).

**No longer current.** These statements describe the baseline `29dd4ff` and stay as written (line numbers as at
`36713b5`):

- [`architecture.md`](architecture.md) section 3.1: the dependency line (`:235`,
  `implementation(kotlin-logging:8.0.4)`), the Logging paragraph (`:257`, which names kotlin-logging 8.0.4; its
  sentence on the two files that still obtain an slf4j logger is still current) and the Documents paragraph
  (`:272-273`: the README names kotlin-logging 8.0.4, and there is no `CHANGELOG.md`). The build declares 8.0.7,
  the README names 8.0.7 and `CHANGELOG.md` exists.
- [`architecture.md`](architecture.md) section 8.1, "CHANGELOG" (`:1246`): "`CHANGELOG.md` does not exist". It
  exists, created by the unit; each later landing adds its entry to the unreleased section.

**Closed.** Nothing in section 4 is closed by the unit.

### 5.2 Unit 2, `jvm-logging` (#20)

[SpartanLaboratories/GeneralTools#20](https://github.com/SpartanLaboratories/GeneralTools/issues/20) moved the loggers of
`MiscJvm.kt` and `UserActions.kt` onto kotlin-logging, under the same names, levels and message texts, pinned their
events with log-capture tests, documented the functions that log, and updated the README's Logging section and
`CHANGELOG.md`. Its plan is [`20-jvm-logging/plan.md`](20-jvm-logging/plan.md), its as-built record is
[`20-jvm-logging/final-implementation.md`](20-jvm-logging/final-implementation.md), and what it leaves open and does to
its surroundings is in [`20-jvm-logging/consequences.md`](20-jvm-logging/consequences.md).

**No longer current.** These statements describe the baseline `29dd4ff` or what the unit would do, and stay as written
(line numbers as at `b8d2758`):

- [`architecture.md`](architecture.md) section 3.1, the Logging paragraph (`:257-260`): "Two files still obtain an slf4j
  logger". They no longer do; the paragraph stays as the record of the baseline.
- [`architecture.md`](architecture.md) section 11.2, row 2 (`:1582`): "The publication files are unchanged". The module
  file lists each jar's size and digests, so the `jvm` module file differs in the entries of the JVM jar and of its
  sources jar; the POMs and every dependency, variant and attribute line are unchanged
  ([the unit's check B](20-jvm-logging/final-implementation.md#3-measurements)).
- [`architecture.md`](architecture.md) S10 (`:790-792`), its section 11.2, row 2, and section 3.1 of this document (the
  `jvm-logging` bullet on the capture tests): the capture tests cover "the `UserActions` functions that run headless".
  The unit pins ten of the thirteen log calls, those of `asURL`, `read`, `cropImage`, `to`, `saveTo` and the four
  functions that drive the screen or the browser, the last four on inputs that fail after their log line, with a display
  and without one; only the calls of the three unused private helpers are unpinned.
- Section 5.1 above, in its note on section 3.1 of the architecture: that its "sentence on the two files that still
  obtain an slf4j logger is still current". It is not.
- [`final-implementation.md`](final-implementation.md) (`:148-149`): "the private slf4j logger and its class initializer
  live in the part class `MiscKt__MiscJvmKt`". The logger there is now a kotlin-logging logger; the class initializer
  still lives in that part class.

**Closed.** Nothing in section 4 is closed by the unit.

### 5.3 Unit 3, `version-catalog` (#24)

[SpartanLaboratories/GeneralTools#24](https://github.com/SpartanLaboratories/GeneralTools/issues/24) moved the version of
every dependency and plugin that `build.gradle.kts` declares into `gradle/libs.versions.toml`, with no value changing,
named the catalog in the README's Build & test section and added its entry to `CHANGELOG.md`. Its plan is
[`24-version-catalog/plan.md`](24-version-catalog/plan.md) and its as-built record is
[`24-version-catalog/final-implementation.md`](24-version-catalog/final-implementation.md). What it leaves open is in
section 4.1, each item naming the unit.

**No longer current.** These statements describe the baseline `29dd4ff` or what the unit would do, and stay as written
(line numbers as at `391938e`):

- [`architecture.md`](architecture.md) section 3.1, "Build" (`:224-244`): the plugins and every dependency "each with a
  literal version", the floors as "three values in the script", and "`gradle/` holds only the wrapper". The build reads
  each of those versions from the catalog, the script holds two floor values (`languageFloor`, derived from the catalog's
  `kotlin-floor`, and `jvmFloor`), and `gradle/` holds the catalog beside the wrapper.
- [`architecture.md`](architecture.md) S11, "Owns" (`:798-801`), and section 11.2, row 3 (`:1583`): the catalog owns Dokka
  2.3.0, and the unit adds "the version of every dependency and plugin". The catalog holds what the build uses today: the
  `dokka` version and plugin alias arrive with `convention-plugins` (#25), and the `kotlin-jvm` plugin alias with
  `module-split` (#21).
- [`architecture.md`](architecture.md) S11, "Not" (`:806-809`), and section 8.2, "Version literals" (`:1373`): "a settings
  file cannot read a catalog". The reason as built is the one Gradle documents, that a settings file cannot use a catalog's
  plugins, and the resolver is a plugin
  ([the unit's deviation](24-version-catalog/final-implementation.md#the-reason-the-resolvers-version-stays-outside-the-catalog)).
  The verdict stands: the version stays a literal as long as the resolver does.
- [`research/build-logic-and-version-catalog.md`](research/build-logic-and-version-catalog.md) section 6.2 (`:398-427`)
  sketches the catalog with `dokka`, `kotlin-jvm` and `foojay` entries and names the publishing plugin's alias
  `maven-publish`, with the version `vanniktech-publish`; [`research/README.md`](research/README.md), "Build structure"
  (`:1132-1135`), lists Dokka 2.3.0 among the catalog's versions. The built catalog has none of those three entries yet (the
  resolver's version stays in the settings file) and names the plugin and its version `vanniktech-maven-publish`, so that
  the alias is not read as Gradle's core `maven-publish` plugin.
- [`plan-kmp-build.md`](plan-kmp-build.md) (`:260`, `:273-274`, `:313`): the build script as the `kmp-build` unit wrote it,
  with the plugin versions and the floors as literals and `stdlibFloor`. It stays as the record of what that unit built.
- The plan of `kotlin-logging-version` ([`26-kotlin-logging-version/plan.md`](26-kotlin-logging-version/plan.md),
  `:99-102`) and its [as-built record](26-kotlin-logging-version/final-implementation.md#1-what-was-built) (`:20-21`,
  `:75`): `build.gradle.kts:74` as `implementation("io.github.oshai:kotlin-logging:8.0.7")`. The line reads
  `implementation(libs.kotlin.logging)`, and 8.0.7 is the catalog's `kotlin-logging` entry.

**Closed.** Nothing in section 4 is closed by the unit.

### 5.4 Unit 4, `convention-plugins` (#25)

What the unit changes for the units after it: [Sibling units](25-convention-plugins/consequences.md#sibling-units).

### 5.5 Unit 5, `module-split` (#21)

What the unit changes for the units after it: [Sibling units](21-module-split/consequences.md#sibling-units).
