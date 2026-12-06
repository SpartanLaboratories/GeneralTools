package com.spartanlabs.generaltools.build

/**
 * The seven named test sets, in the order `-PtestLevel`'s failure message lists them. Each is a package segment,
 * `com.spartanlabs.testing.<set>`, under which a set's tests sit.
 *
 * build-logic's build script lists them again and registers a test task for each, because a build script cannot read
 * its own build's sources: a set added here is added there too.
 */
internal val testLevels: List<String> =
    listOf("gating", "component", "integration", "deterministic", "e2e", "nonfunctional", "uat")

/**
 * Parses `-PtestLevel`: a comma-separated subset of [known]. Entries are trimmed, blank entries are ignored, and
 * duplicates are dropped with the first occurrence's order kept. An unknown level is the failure.
 *
 * Pure: the same arguments always give the same result.
 *
 * @param raw the property's value, or `null` when it is not set.
 * @param known the names the property may hold, in the order the failure message lists them.
 * @return the requested names, empty when none is requested; or a failure holding an [IllegalArgumentException] that
 * names every requested name that is not in [known]. An unknown name is an expected failure of the caller's input, so it
 * is returned as a [Result], never thrown.
 */
internal fun parseTestLevels(raw: String?, known: List<String>): Result<List<String>> {
    val requested = raw.orEmpty().split(',').map(String::trim).filter(String::isNotEmpty).distinct()
    val unknown = requested.filterNot(known::contains)
    return if (unknown.isEmpty()) Result.success(requested)
    else Result.failure(IllegalArgumentException("Unknown -PtestLevel $unknown; expected a comma-separated subset of $known"))
}

/**
 * The test tasks of `build-logic` that `check` runs for a selection of test sets. `build-logic` registers `<set>Test`
 * for each named set, beside `test`, which runs every set.
 *
 * Pure: the same selection always gives the same tasks.
 *
 * @param selected the selected sets, as [parseTestLevels] returns them: known names without duplicates, empty when none
 * is selected.
 * @return the tasks' paths within `build-logic`: `:test` when [selected] is empty, else `:<set>Test` for each selected
 * set, in the order given.
 */
internal fun buildLogicTestTasks(selected: List<String>): List<String> =
    if (selected.isEmpty()) listOf(":test") else selected.map { ":${it}Test" }
