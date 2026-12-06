package com.spartanlabs.testing.deterministic.generaltools.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.generaltools.build.buildLogicTestTasks
import com.spartanlabs.generaltools.build.testLevels
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Test
//endregion

/**
 * Deterministic-set coverage of [buildLogicTestTasks]: the same selection always names the same test tasks of
 * build-logic, and no selection names the task that runs every set.
 */
class BuildLogicTestTasksTest {
    @Test
    fun `no selection runs every set through test`() {
        assertEquals(listOf(":test"), buildLogicTestTasks(emptyList()))
    }

    @Test
    fun `each selected set runs its own task, in the order selected`() {
        assertEquals(
            listOf(":integrationTest", ":deterministicTest"),
            buildLogicTestTasks(listOf("integration", "deterministic")),
        )
    }

    @Test
    fun `every named set maps to the task named after it`() {
        assertEquals(testLevels.map { set -> ":${set}Test" }, buildLogicTestTasks(testLevels))
    }
}
