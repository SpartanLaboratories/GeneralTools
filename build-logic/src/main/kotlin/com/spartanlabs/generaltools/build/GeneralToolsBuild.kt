package com.spartanlabs.generaltools.build

/**
 * The values the build's conventions share, written once: constants that the conventions and module scripts can read.
 * Internal tooling: not part of the library's API.
 */
object GeneralToolsBuild {
    /**
     * The release set: the modules that reach Maven Central together, in one upload. Each is a project name, which is
     * also the module's artifact id. Every module that applies the publishing convention is listed. Immutable.
     */
    val RELEASE_SET: List<String> = listOf("GeneralTools-core", "GeneralTools-desktop", "GeneralTools")

    /**
     * The oldest Java release every JVM artifact runs on: the class-file target of the `jvm` target and its published
     * `org.gradle.jvm.version`.
     */
    const val JAVA_FLOOR: Int = 17

    /** The Gradle task whose output every javadoc jar holds: Dokka's HTML publication of a module. */
    const val DOKKA_PUBLICATION_TASK: String = "dokkaGeneratePublicationHtml"

    /** The name of the file repository that a rehearsal publishes to. */
    const val REHEARSAL_REPOSITORY_NAME: String = "rehearsal"

    /** The rehearsal repository's directory, relative to the root project's build directory. */
    const val REHEARSAL_DIRECTORY: String = "rehearsal-repo"

    /** The one task of a build that empties the rehearsal repository. */
    const val REHEARSAL_CLEANUP_TASK: String = "deleteRehearsalRepository"

    /** The root project's task that compares what the modules publish with their listing. Every upload waits for it. */
    const val COMPONENT_SET_TASK: String = "verifyComponentSet"
}
