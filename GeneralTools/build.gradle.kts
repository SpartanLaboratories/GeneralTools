//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.generaltools.build.GeneralToolsBuild
import com.spartanlabs.generaltools.build.requireFoldedSources
import com.spartanlabs.generaltools.build.requireReferenceOf
//endregion

//region 2. Intended Function
import com.vanniktech.maven.publish.JavaLibrary
import com.vanniktech.maven.publish.JavadocJar
import com.vanniktech.maven.publish.SourcesJar
import org.jetbrains.kotlin.gradle.plugin.KotlinPlatformType
//endregion

//region 3. Utility / Catch-all
// 3.3 Third party
import org.gradle.jvm.tasks.Jar
//endregion

// The umbrella: no source of its own. It brings every module a JVM consumer uses, on the one dependency line that a 2.x
// consumer already has, and its sources and javadoc jars are folded from theirs.

plugins {
    `java-library`
    id("generaltools.published-library")
}

java {
    // Nothing compiles here; the toolchain's release is the org.gradle.jvm.version its variants publish.
    toolchain { languageVersion.set(JavaLanguageVersion.of(GeneralToolsBuild.JAVA_FLOOR)) }
}

// JVM only, stated the way a Kotlin/JVM module states it: a web build that asks for the umbrella is refused here, and not
// at one of the modules behind it.
listOf(configurations.apiElements, configurations.runtimeElements).forEach { variant ->
    variant { attributes { attribute(KotlinPlatformType.attribute, KotlinPlatformType.jvm) } }
}

/** The sources jars of the modules, each the archive the module itself publishes. */
val moduleSources: Configuration = configurations.create("moduleSources") {
    isCanBeConsumed = false
    isTransitive = false
}

dependencies {
    api(project(":GeneralTools-core"))
    api(project(":GeneralTools-desktop"))

    // The variants that publish the sources jars. A multiplatform module has one for each target, named after it: here
    // the JVM's, which holds the common sources too. A Kotlin/JVM module has a single one.
    moduleSources(project(path = ":GeneralTools-core", configuration = "jvmSourcesElements"))
    moduleSources(project(path = ":GeneralTools-desktop", configuration = "sourcesElements"))

    dokka(project(":GeneralTools-core"))
    dokka(project(":GeneralTools-desktop"))
}

mavenPublishing {
    configure(
        JavaLibrary(
            javadocJar = JavadocJar.Dokka(GeneralToolsBuild.DOKKA_PUBLICATION_TASK),
            sourcesJar = SourcesJar.Sources(),
        ),
    )
    coordinates(project.group.toString(), "GeneralTools", project.version.toString())

    pom {
        name.set("General Tools")
        description.set("A set of generic functions.")
    }
}

dokka {
    moduleName.set("GeneralTools")
}

//region Folded jars
// Below mavenPublishing, whose configure(...) registers both tasks.
tasks.named<Jar>("sourcesJar") {
    dependsOn(moduleSources)   // the closure below resolves the jars and does not carry the tasks that build them
    // Without META-INF: each module's describes that module's jar alone, and this jar writes a manifest of its own. Any
    // other file that two modules hold at one path would fail this task.
    from({ moduleSources.map { zipTree(it) } }) { exclude("META-INF/**") }

    // The Kotlin files of the modules, taken from their source folders and not from their jars, so that a file missing
    // from one of those jars is noticed too. No web source set is named: the umbrella is for the JVM, and the core's
    // JVM sources jar holds the common and the JVM sources alone.
    val sources = files(
        fileTree(rootDir.resolve("GeneralTools-core/src")) { include("commonMain/kotlin/**/*.kt", "jvmMain/kotlin/**/*.kt") },
        fileTree(rootDir.resolve("GeneralTools-desktop/src")) { include("main/kotlin/**/*.kt") },
    )
    inputs.files(sources).withPropertyName("moduleSourceFiles").withPathSensitivity(PathSensitivity.RELATIVE)
    val jar = archiveFile
    doLast { requireFoldedSources(jar.get().asFile, sources.files.size) }
}

// The count of the sources is a check. `assemble` builds the jar and so runs it; `check` by itself would not.
tasks.check { dependsOn("sourcesJar") }

tasks.named<Jar>("dokkaJavadocJar") {
    val jar = archiveFile
    doLast { requireReferenceOf(jar.get().asFile, listOf("GeneralTools-core", "GeneralTools-desktop")) }
}
//endregion
