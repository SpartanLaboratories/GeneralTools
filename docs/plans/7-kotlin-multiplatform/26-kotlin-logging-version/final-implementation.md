# Final implementation: depend on kotlin-logging 8.0.7 (#26)

The as-built record of
[SpartanLaboratories/GeneralTools#26](https://github.com/SpartanLaboratories/GeneralTools/issues/26). It states what was
built, where the build departs from [`plan.md`](plan.md), the measurements that show it holds, and the acceptance of
each requirement.

The change moves a dependency that the `logging` unit of the parent issue built, so what it made no longer current, the
follow-up it leaves and what it closed are in the parent's [`impact.md`](../impact.md), sections
[4.1](../impact.md#41-in-this-repository) and
[5.1](../impact.md#51-unit-1-kotlin-logging-version-26). This record does not repeat them.

The branch is `fix/issue-26-depend-on-kotlin-logging-8-0-7`, cut from `feat/issue-7-kotlin-multiplatform` at
`36713b5`, and it lands into that branch.

## 1. What was built

Three files changed, each as [`plan.md`](plan.md#fix) gives it.

- **The dependency.** `build.gradle.kts:74` is
  `implementation("io.github.oshai:kotlin-logging:8.0.7")` in `commonMain`, with its trailing comment unchanged: an
  exact version, never `api`. It is the only line of the build that changed. The comment on `:73` stays true at 8.0.7,
  whose JVM artifact still declares no slf4j.
- **The README.** `README.md:269` names 8.0.7, in the same place and with the same number of characters, so the
  wrapping of the paragraph holds. The rest of the Logging section is as it was.
- **The CHANGELOG.** `CHANGELOG.md` is new at the repository root: 12 lines, the content of the plan's
  [Changelog](plan.md#changelog) word for word. Its `[Unreleased]` section holds one entry, under `Changed`: kotlin-logging
  is 8.0.7, the organization's one kotlin-logging version, in place of 8.0.4, an internal dependency that consumers get
  at run time only, with no public API change (Issue #26).

The change set is those three files and `plan.md`. No source file, test, API dump, Yarn lock or workflow changed, and no
version moved: `3.0.0` is unchanged and the CHANGELOG entry stays under `[Unreleased]`.

## 2. Deviations

None. Each file is as [`plan.md`](plan.md#fix) gives it, and the change set is the four files that
[Requirements](plan.md#requirements), item 8, names.

## 3. Measurements

Each reading was taken with the baseline build file (`36713b5`) and with the committed one, in one checkout, in sequence,
on Windows 11 with Gradle 9.0.0 launched on JDK 23.0.2 and the 17 toolchain compiling. The checks are those of
[The proof](plan.md#the-proof).

- **A, the resolved version.** `dependencyInsight` on `jvmCompileClasspath`, `jvmRuntimeClasspath`,
  `jvmTestRuntimeClasspath`, `jsCompileClasspath`, `jsRuntimeClasspath`, `wasmJsCompileClasspath` and
  `wasmJsRuntimeClasspath` printed `io.github.oshai:kotlin-logging:8.0.4` on all seven at the baseline, and
  `io.github.oshai:kotlin-logging:8.0.7` on all seven now.
- **B, the publication comparison.** At the baseline, `grep -rn '8\.0\.4' build/publications` printed six lines:
  `js/module.json:97`, `js/pom-default.xml:52`, `jvm/module.json:92`, `jvm/pom-default.xml:57`, `wasmJs/module.json:83` and
  `wasmJs/pom-default.xml:46`. Now it prints none, and the diff of the eight generated files against the baseline's is
  exactly those six lines, each changing `8.0.4` to `8.0.7`. `kotlinMultiplatform/` is identical, and no `files` entry
  (size or digest) changed, so the root publication, the JVM jar, the two klibs, the metadata jar and the sources jars are
  byte-identical. kotlin-logging appears in six lines, all in the three target publications.
- **Assumption A8.** It holds for the single module's publications ([`architecture.md`](../architecture.md#4-assumptions)).
  In the `jvm` publication, `GeneralTools-jvm`, kotlin-logging is in `jvmRuntimeElements-published` and the `runtime`-scope
  POM entry only; `jvmApiElements-published` lists `slf4j-api` 2.0.16 and `kotlin-stdlib` 2.2.0, as at the baseline, and no
  hunk touches them. The `js` and `wasmJs` publications carry it in their runtime variants only too. `module-split`
  repeats the reading for `GeneralTools-core-jvm`.
- **C, the API dumps.** `checkKotlinAbi` passed as part of `build`, and `api/` and `kotlin-js-store/` are as committed.
- **D, the build.** `./gradlew build` ended `BUILD SUCCESSFUL`, with `jvmTest` at 392 tests, `jsNodeTest` at 354 and
  `wasmJsNodeTest` at 354, none failing, erroring or skipped.
- **E, the change set.** The four files above, and `git diff --stat` shows one line changed each in `build.gradle.kts`
  and `README.md`.
- **CI.** The `CI` workflow (`./gradlew build` on Linux with Temurin 17) passed on the commit that carries the change,
  `91d893f`, so the build holds off Windows and on the floor JDK as well, as the plan's
  [Risks](plan.md#risks) expected.

## 4. Acceptance

Each requirement is that of [`plan.md`](plan.md#requirements).

| # | Requirement | Result |
|---|---|---|
| 1 | The dependency | Met. `build.gradle.kts:74` is `implementation`, exact, in `commonMain`, and the only build line changed. |
| 2 | Resolution | Met. Check A: 8.0.7 on all seven classpaths. |
| 3 | Published output | Met. Check B: six version-only hunks, nothing under `kotlinMultiplatform/`, no size or digest line changed, kotlin-logging in the runtime variants and runtime-scope POM entries only. |
| 4 | API | Met. Check C: `checkKotlinAbi` passed, and both dumps and the Yarn lock are unchanged. |
| 5 | Build | Met. Check D: green, 392, 354 and 354 tests, none failing or skipped. |
| 6 | Floors | Met. No hunk touches `org.gradle.jvm.version` or the `kotlin-stdlib` requirement, and 8.0.7's published files and jar are as the plan's [Root cause](plan.md#root-cause) states. |
| 7 | Documents | Met. `README.md:269` and the new `CHANGELOG.md`, as section 1 gives them. |
| 8 | Nothing else | Met. Check E: the four files. |
