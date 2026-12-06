//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.generaltools.build.buildLogicTestTasks
import com.spartanlabs.generaltools.build.parseTestLevels
import com.spartanlabs.generaltools.build.testLevels
//endregion

//region 3. Utility / Catch-all
// 3.3 Third party
import org.gradle.api.tasks.testing.AbstractTestTask
//endregion

// The test-set convention: -PtestLevel selects test sets on every test task, and `check` runs the tests of build-logic
// in the selected sets.

plugins {
    id("lifecycle-base")   // makes sure `check` exists, whatever applies this convention
}

//region -PtestLevel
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
// `check` runs build-logic's tests in the selected sets, through the task that build-logic's build script registers
// for each set, or in every set through its `test` when none is selected. The included build is named by its
// directory, build-logic (settings.gradle.kts keeps it unrenamed).
val buildLogic = gradle.includedBuild("build-logic")

tasks.named("check") {
    buildLogicTestTasks(selectedTestLevels).forEach { path -> dependsOn(buildLogic.task(path)) }
}
//endregion
