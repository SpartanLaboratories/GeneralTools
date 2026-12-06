package com.spartanlabs.generaltools.build

/**
 * The values the build's conventions share, written once. Internal tooling: it is not part of the library's API, and it
 * is public only because module scripts, which compile as another Kotlin module, read these constants.
 */
object GeneralToolsBuild {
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
}
