# Changelog

All notable changes to this project are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unmerged: #7]

### Added

- Each component's javadoc jar holds the API reference that Dokka generates from the KDoc, in place of an empty jar, and
  generating it fails on a KDoc warning. `publishAllPublicationsToRehearsalRepository` writes the signed set to
  `build/rehearsal-repo` for a rehearsal that uploads nothing (Issue #25).
- `verifyComponentSet` publishes the modules to the rehearsal repository and compares them with
  `gradle/component-set.txt`, the list of what they publish. `publishToMavenCentral` runs it first, and uploads every
  module or is refused (Issue #21).

### Changed

- The library is published as a core and a desktop module in place of one artifact. `GeneralTools-core` holds the common
  code, for the JVM, JS and Wasm/JS, and the JVM helpers `read`, `asURL` and `Logger.time`; `GeneralTools-desktop`
  holds `UserActions`, for the JVM. `GeneralTools` stays the one dependency of a JVM build: it holds no classes and
  brings both. Common code and web builds depend on `GeneralTools-core`. No package, class or function changes; the
  [migration notes](README.md#300-migration-notes) cover Maven and the Java module path (Issue #21).
- kotlin-logging is 8.0.7, the organization's one kotlin-logging version, in place of 8.0.4. It stays an internal
  dependency that consumers get at run time only, and no public API changes (Issue #26).
- `read`, `asURL` and `UserActions` log through kotlin-logging, as the rest of the library does, in place of slf4j
  directly. Logger names, levels and message texts are unchanged, and `Logger.time` keeps its slf4j receiver. A
  program that uses only `asURL`, `read` or `UserActions` now prints kotlin-logging's one startup line on first use;
  the [migration notes](README.md#300-migration-notes) give the switch that turns it off (Issue #20).
- The build keeps the version of every dependency and plugin in the version catalog `gradle/libs.versions.toml`, in
  place of literals in `build.gradle.kts`. No version changes, and no published file or API dump changes
  (Issue #24).
- The build keeps its shared configuration in convention plugins in the included `build-logic` build, and the group and the
  version in `gradle.properties`, in place of one script. `./gradlew build` also runs `build-logic`'s own tests, and
  `-PtestLevel` selects among them by level as it does among the library's, which it selects as before. No published
  file or API dump changes (Issue #25).
