//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.generaltools.build.GeneralToolsBuild
import com.spartanlabs.generaltools.build.rehearsalDirectory
import com.spartanlabs.generaltools.build.requireComponentSet
import com.spartanlabs.generaltools.build.requireWholeUpload
//endregion

// The release-set convention, for the root project: the modules reach Maven Central together or not at all, and only once
// a rehearsal of their publication matches the listing of what they publish.

//region Whole uploads only
// Runs when the tasks of an invocation are known and before the first of them: one that uploads a part of the set, such
// as one module's staging task called by its own name, stops here. A reused configuration cache entry skips this: its tasks
// passed when it was stored, and Gradle then ignores --no-rebuild.
gradle.taskGraph.whenReady {
    requireWholeUpload(
        scheduled = allTasks.map { it.path },
        excluded = gradle.startParameter.excludedTaskNames,
        rebuildsDependencies = gradle.startParameter.isBuildProjectDependencies,
    )
}
//endregion

//region Component set
tasks.register(GeneralToolsBuild.COMPONENT_SET_TASK) {
    group = "verification"
    description = "Publishes every module to the rehearsal repository and compares it with gradle/component-set.txt."
    dependsOn(GeneralToolsBuild.RELEASE_SET.map { ":$it:publishAllPublicationsToRehearsalRepository" })
    // The action holds values of its own, not the script, which the configuration cache could not store.
    val repository = rehearsalDirectory
    val listing = layout.projectDirectory.file("gradle/component-set.txt").asFile
    val publishedGroup = project.group.toString()
    val publishedVersion = project.version.toString()
    doLast { requireComponentSet(repository.get().asFile, listing, publishedGroup, publishedVersion) }
}
//endregion
