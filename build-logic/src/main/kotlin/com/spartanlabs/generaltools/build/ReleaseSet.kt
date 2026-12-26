package com.spartanlabs.generaltools.build

//region 3. Utility / Catch-all
// 3.3 Third party
import org.gradle.api.GradleException
import org.gradle.api.Project
//endregion

// Tasks the publishing plugin registers on every module that publishes to Maven Central. A module takes part in the
// upload at the end of the build when its registration task ran, which every one of its staging tasks depends on.
private const val REGISTRATION_TASK = "prepareMavenCentralPublishing"
private const val STAGING_TASK = "publishAllPublicationsToMavenCentralRepository"
private val uploadTasks = listOf("publishToMavenCentral", "publishAndReleaseToMavenCentral")

/**
 * Makes each task that uploads this module stage the other modules of [GeneralToolsBuild.RELEASE_SET] too, which
 * registers them for the same upload. It depends on their staging tasks and never on their upload tasks: those depend
 * on this module's staging task in turn, so no task waits on itself.
 *
 * This module is registered, and so staged, only once the root project's [GeneralToolsBuild.COMPONENT_SET_TASK] has
 * found that the modules publish what their listing states.
 *
 * @throws GradleException when this module is not in the release set: it would be left out of every upload that is asked
 * of another module.
 */
internal fun Project.uploadWithReleaseSet() {
    val releaseSet = GeneralToolsBuild.RELEASE_SET
    if (name !in releaseSet) {
        throw GradleException("$path publishes and is not in the release set $releaseSet; add it to GeneralToolsBuild.")
    }
    val others = releaseSet.filterNot { it == name }.map { ":$it:$STAGING_TASK" }
    uploadTasks.forEach { task -> tasks.named(task) { dependsOn(others) } }
    tasks.named(REGISTRATION_TASK) { dependsOn(":${GeneralToolsBuild.COMPONENT_SET_TASK}") }
}

/**
 * Checks that an invocation uploads all of [GeneralToolsBuild.RELEASE_SET], built from its sources, or nothing.
 *
 * The upload holds what was staged of each module that was registered. So an invocation that registers a module has to
 * run the task that stages every publication of each module, and to leave no task out. Gradle runs what depends on a
 * missing task without it, and nothing fails: with `--exclude-task` one publication's staging, a module's registration
 * or the comparison with the listing would be missing, and with `--no-rebuild` the umbrella's jars would be made of
 * what an earlier build left of the other modules.
 *
 * Pure: the same arguments always pass, or fail with the same text.
 *
 * @param scheduled the paths of the tasks the invocation runs.
 * @param excluded the tasks it leaves out with `--exclude-task`, as it names them.
 * @param rebuildsDependencies whether it builds what its projects take from one another; `--no-rebuild` turns that off.
 * @throws GradleException when an invocation that registers a module leaves a task out, rebuilds no dependencies, or
 * lacks a module's staging task; the message names those tasks, the option, or those modules in the set's order.
 */
internal fun requireWholeUpload(
    scheduled: Collection<String>,
    excluded: Collection<String>,
    rebuildsDependencies: Boolean,
) {
    val paths = scheduled.toSet()
    if (paths.none { it.endsWith(":$REGISTRATION_TASK") }) return
    if (excluded.isNotEmpty()) {
        throw GradleException(
            "This invocation uploads to Maven Central and leaves out $excluded. A release holds all that its modules " +
                "publish: run it without --exclude-task.",
        )
    }
    if (!rebuildsDependencies) {
        throw GradleException(
            "This invocation uploads to Maven Central without rebuilding what its modules take from one another. A " +
                "release is built from its sources: run it without --no-rebuild.",
        )
    }
    val missing = GeneralToolsBuild.RELEASE_SET.filterNot { ":$it:$STAGING_TASK" in paths }
    if (missing.isNotEmpty()) {
        throw GradleException(
            "This invocation uploads to Maven Central without the task that stages every publication of $missing. The " +
                "modules are released together: run publishToMavenCentral on any one of them.",
        )
    }
}
