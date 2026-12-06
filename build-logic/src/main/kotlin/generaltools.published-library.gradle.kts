// The publishing convention: the publishing plugin, signing, and the POM metadata every published component shares. It is
// platform-neutral: it applies no Kotlin or Java plugin, and each library convention states its own platform and
// javadoc jar with configure(...), because that call needs the platform's plugin applied first.

plugins {
    id("com.vanniktech.maven.publish")
}

// Declared in the project, not the settings: the Kotlin plugin adds project repositories of its own (Node.js and Yarn),
// and a project that declares any repository ignores the settings' ones.
repositories {
    mavenCentral()
}

mavenPublishing {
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
