package com.spartanlabs.generaltools.build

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
