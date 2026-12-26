//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.generaltools.build.GeneralToolsBuild
import com.spartanlabs.generaltools.build.rehearsalDirectory
import com.spartanlabs.generaltools.build.sharedRehearsalCleanup
import com.spartanlabs.generaltools.build.uploadWithReleaseSet
//endregion

//region 3. Utility / Catch-all
// 3.3 Third party
import org.gradle.api.publish.maven.tasks.PublishToMavenRepository
//endregion

// The publishing convention: the publishing plugin, signing, the POM metadata every published component shares, the upload
// together with the rest of the release set, Dokka and the rehearsal repository. It is platform-neutral: it applies no
// Kotlin or Java plugin, and each library convention states its own platform and javadoc jar with configure(...), because
// that call needs the platform's plugin applied first.

plugins {
    id("org.jetbrains.dokka")
    id("com.vanniktech.maven.publish")
}

// Declared in the project, not the settings: the Kotlin plugin adds project repositories of its own (Node.js and Yarn),
// and a project that declares any repository ignores the settings' ones.
repositories {
    mavenCentral()
}

dokka {
    dokkaPublications.configureEach {
        failOnWarning.set(true)   // a broken KDoc link fails the build instead of passing as a warning
    }
}

mavenPublishing {
    // The upload's credentials and the signing key are Gradle properties of whoever publishes; none is in the repository.
    publishToMavenCentral()                     // upload only; releasing is the maintainer's explicit step
    signAllPublications()

    pom {
        inceptionYear.set("2026")
        url.set("https://github.com/SpartanLaboratories/GeneralTools")
        licenses {
            license {
                name.set("The Apache License, Version 2.0")
                url.set("http://www.apache.org/licenses/LICENSE-2.0.txt")
                distribution.set("http://www.apache.org/licenses/LICENSE-2.0.txt")
            }
        }
        developers {
            developer {
                id.set("SpaSinghOut")
                name.set("Spartak Singh")
                url.set("https://github.com/SpaSinghOut")
            }
        }
        scm {
            url.set("https://github.com/SpartanLaboratories/GeneralTools/")
            connection.set("scm:git:git://github.com/SpartanLaboratories/GeneralTools.git")
            developerConnection.set("scm:git:ssh://git@github.com/SpartanLaboratories/GeneralTools.git")
        }
    }
}

// The modules are released together: an upload asked of this one holds the others too.
uploadWithReleaseSet()

//region Rehearsal repository
// A file repository under the root project's build directory: a rehearsal publishes the signed set to it, in Maven
// layout. Its publications are signed like every publication (signAllPublications() above), so a rehearsal needs the
// signing properties, though it uploads nothing. One task empties it at the start of every invocation that publishes
// to it.
publishing {
    repositories {
        maven {
            name = GeneralToolsBuild.REHEARSAL_REPOSITORY_NAME
            url = uri(rehearsalDirectory.get().asFile)
        }
    }
}

val rehearsalCleanup = sharedRehearsalCleanup()

// Picked by name: the publishing plugin sets a task's repository in the task's own registration action, which runs after
// container-wide actions such as this one.
val rehearsalPublishTaskSuffix =
    "To" + GeneralToolsBuild.REHEARSAL_REPOSITORY_NAME.replaceFirstChar { it.uppercaseChar() } + "Repository"

tasks.withType<PublishToMavenRepository>().configureEach {
    if (name.endsWith(rehearsalPublishTaskSuffix)) dependsOn(rehearsalCleanup)
}
//endregion
