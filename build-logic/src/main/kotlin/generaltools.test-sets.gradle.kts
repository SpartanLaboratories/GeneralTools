//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.generaltools.build.parseTestLevels
//endregion

//region 3. Utility / Catch-all
// 3.3 Third party
import org.gradle.api.tasks.testing.AbstractTestTask
//endregion

// The test-set convention: -PtestLevel selects test sets on every test task, and `check` runs the tests of build-logic.

plugins {
    id("lifecycle-base")   // makes sure `check` exists, whatever applies this convention
}

//region -PtestLevel
val testLevels = listOf("gating", "component", "integration", "deterministic", "e2e", "nonfunctional", "uat")

val selectedTestLevels: List<String> =
    parseTestLevels(providers.gradleProperty("testLevel").orNull, testLevels)
        .getOrElse { throw GradleException(it.message ?: "Invalid -PtestLevel", it) }   // the one place the Result is unwrapped

if (selectedTestLevels.isNotEmpty()) logger.lifecycle("Test levels selected: $selectedTestLevels")

tasks.withType<AbstractTestTask>().configureEach {
    if (selectedTestLevels.isNotEmpty()) {
        filter.isFailOnNoMatchingTests = false   // a level with no tests on a target is a green no-op
        selectedTestLevels.forEach { level -> filter.includeTestsMatching("com.spartanlabs.testing.$level.*") }
    }
}
//endregion

//region The tests of build-logic
// build-logic's own tests are deterministic-set tests, so a run that selects other sets leaves them out, like every other
// test of the set. The included build is named by its directory, build-logic (settings.gradle.kts keeps it unrenamed).
val buildLogicTestSet = "deterministic"

if (selectedTestLevels.isEmpty() || buildLogicTestSet in selectedTestLevels) {
    tasks.named("check") { dependsOn(gradle.includedBuild("build-logic").task(":test")) }
}
//endregion
