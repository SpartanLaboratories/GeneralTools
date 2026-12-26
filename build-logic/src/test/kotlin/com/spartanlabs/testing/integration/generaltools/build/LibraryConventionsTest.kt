package com.spartanlabs.testing.integration.generaltools.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.generaltools.build.GeneralToolsBuild
//endregion

//region 2. Intended Function
import org.jetbrains.kotlin.gradle.dsl.ExplicitApiMode
import org.jetbrains.kotlin.gradle.dsl.HasConfigurableKotlinCompilerOptions
import org.jetbrains.kotlin.gradle.dsl.KotlinMultiplatformExtension
import org.jetbrains.kotlin.gradle.dsl.KotlinProjectExtension
import org.jetbrains.kotlin.gradle.dsl.KotlinVersion
import org.jetbrains.kotlin.gradle.targets.js.dsl.KotlinJsTargetDsl
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.util.Optional
// 3.3 Third party
import org.gradle.api.Project
import org.gradle.api.artifacts.MinimalExternalModuleDependency
import org.gradle.api.artifacts.VersionCatalog
import org.gradle.api.artifacts.VersionCatalogsExtension
import org.gradle.api.artifacts.VersionConstraint
import org.gradle.api.internal.GradleInternal
import org.gradle.api.plugins.JavaPluginExtension
import org.gradle.api.tasks.TaskReference
import org.gradle.internal.composite.IncludedBuildInternal
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import io.mockk.every
import io.mockk.mockk
import org.gradle.testfixtures.ProjectBuilder
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.BeforeEach
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.io.TempDir
//endregion

/**
 * Integration-set coverage of what the two library conventions set for the modules that apply them: the language floor
 * and the Java floor, the strict explicit API and the check of the API dump, the build's own tests as a part of
 * `check`, and the name of a web target's output.
 *
 * Each convention is applied by its id to a [ProjectBuilder] project named after its module. Mocks stand in for what it
 * takes from the build around it: the version catalog and the included `build-logic`. The second goes in through
 * [GradleInternal] and [IncludedBuildInternal], which are not Gradle's API: a new version of it can change them.
 */
class LibraryConventionsTest {
    @TempDir
    lateinit var directory: File

    private val ownTests = mockk<TaskReference>()
    private lateinit var core: Project
    private lateinit var desktop: Project

    @BeforeEach
    fun applyConventions() {
        val root = ProjectBuilder.builder().withProjectDir(directory).withName("root").build()
        val buildLogic = mockk<IncludedBuildInternal> {
            every { name } returns "build-logic"
            every { task(":test") } returns ownTests
        }
        (root.gradle as GradleInternal).setIncludedBuilds(listOf(buildLogic))

        core = root.module("GeneralTools-core", "generaltools.kotlin-multiplatform-library")
        desktop = root.module("GeneralTools-desktop", "generaltools.kotlin-jvm-library")
    }

    private fun Project.module(name: String, convention: String): Project {
        val module =
            ProjectBuilder.builder().withParent(this).withName(name).withProjectDir(File(directory, name)).build()
        module.extensions.add(VersionCatalogsExtension::class.java, "versionCatalogs", module.catalogs())
        module.pluginManager.apply(convention)
        return module
    }

    // The language floor is neither this build's nor its compiler's version, so a module that has it took it from here.
    private fun Project.catalogs(): VersionCatalogsExtension {
        val floor = mockk<VersionConstraint> { every { requiredVersion } returns "2.3.0" }
        val library = provider { mockk<MinimalExternalModuleDependency>() }
        val libs = mockk<VersionCatalog> {
            every { findVersion("kotlin-floor") } returns Optional.of(floor)
            every { findLibrary(any()) } returns Optional.of(library)
        }
        return mockk { every { find("libs") } returns Optional.of(libs) }
    }

    @Test
    fun `a library is built at both floors, with a strict explicit API and a checked API dump`() {
        listOf(core, desktop).forEach { module ->
            val kotlin = module.extensions.getByType(KotlinProjectExtension::class.java)
            val options = (kotlin as HasConfigurableKotlinCompilerOptions<*>).compilerOptions
            val java = module.extensions.getByType(JavaPluginExtension::class.java).toolchain.languageVersion

            assertEquals(KotlinVersion.KOTLIN_2_3, options.languageVersion.orNull, "language of ${module.name}")
            assertEquals(KotlinVersion.KOTLIN_2_3, options.apiVersion.orNull, "API of ${module.name}")
            assertEquals(GeneralToolsBuild.JAVA_FLOOR, java.orNull?.asInt(), "Java of ${module.name}")
            assertEquals(ExplicitApiMode.Strict, kotlin.explicitApi, "explicit API of ${module.name}")
            assertTrue("checkKotlinAbi" in module.tasks.names, "API dump of ${module.name}")
        }
    }

    @Test
    fun `the check of a library runs the build's own tests`() {
        listOf(core, desktop).forEach { module ->
            assertTrue(ownTests in module.tasks.getByName("check").dependsOn, "of ${module.name}")
        }
    }

    @Test
    fun `a web target names its output after the module`() {
        val targets = core.extensions.getByType(KotlinMultiplatformExtension::class.java).targets

        assertEquals(
            mapOf("js" to "GeneralTools-core", "wasmJs" to "GeneralTools-core"),
            targets.withType(KotlinJsTargetDsl::class.java).associate { it.name to it.outputModuleName.get() },
        )
    }
}
