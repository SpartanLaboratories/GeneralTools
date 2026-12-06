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
}
