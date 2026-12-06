package com.spartanlabs.generaltools.build

//region 3. Utility / Catch-all
// 3.3 Third party
import org.gradle.api.Project
import org.gradle.api.file.Directory
import org.gradle.api.provider.Provider
import org.gradle.api.tasks.Delete
import org.gradle.api.tasks.TaskProvider
import org.gradle.kotlin.dsl.register
//endregion

/**
 * The rehearsal repository's directory: under the root project's build directory, so that every project writes into one
 * tree whichever project applies the publishing convention.
 */
internal val Project.rehearsalDirectory: Provider<Directory>
    get() = rootProject.layout.buildDirectory.dir(GeneralToolsBuild.REHEARSAL_DIRECTORY)

/**
 * The task that empties [rehearsalDirectory], so a rehearsal holds only the publications of its own invocation. It is
 * one task for the whole build, registered on the root project by the first project that asks and returned unchanged to
 * every later one: a task for each project would empty the shared directory while another project's publications were
 * already in it. Running it deletes the directory, and nothing else, and logs one lifecycle line.
 *
 * @return the shared task; a task of another type already holding its name is a programmer error that Gradle rejects.
 */
internal fun Project.sharedRehearsalCleanup(): TaskProvider<Delete> {
    val tasks = rootProject.tasks
    val taskName = GeneralToolsBuild.REHEARSAL_CLEANUP_TASK
    if (taskName in tasks.names) return tasks.named(taskName, Delete::class.java)
    return tasks.register<Delete>(taskName) {
        val repository = rehearsalDirectory.get().asFile
        group = "publishing"
        description = "Empties the rehearsal repository, so that a rehearsal holds only the publications of its own run."
        delete(repository)
        doLast { logger.lifecycle("Rehearsal repository emptied: $repository") }
    }
}
