package com.spartanlabs.testing.integration.generaltools.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.generaltools.build.testLevels
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.DataInputStream
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.Test
//endregion

/**
 * Integration-set coverage of where build-logic's tests sit, read from the compiled test classes on disk: each test set's
 * task runs only the classes under `com.spartanlabs.testing.<set>.` and passes when it finds none, so a test class outside
 * every set's package would run under `test` alone.
 */
class TestSetPackagesTest {
    /** The directory that holds build-logic's compiled test classes: the one this class was loaded from. */
    private val testClassesDirectory: File =
        File(TestSetPackagesTest::class.java.protectionDomain.codeSource.location.toURI())

    /**
     * The name of every top-level class in [testClassesDirectory]: a nested or synthetic class has a `$` in its name. Each
     * name is the one the class file declares, not its path, because a file system that ignores case files a class of a
     * wrongly cased package into the directory of the rightly cased one.
     */
    private fun topLevelClassNames(): List<String> =
        testClassesDirectory.walk()
            .filter { it.isFile && it.extension == "class" }
            .map(::declaredClassName)
            .filter { '$' !in it }
            .toList()

    /** The binary name that [classFile] declares, its `this_class` entry, read from the class file's constant pool. */
    private fun declaredClassName(classFile: File): String =
        DataInputStream(classFile.inputStream().buffered()).use { input ->
            input.skipBytes(8)   // magic, minor and major version
            val poolCount = input.readUnsignedShort()
            val utf8 = arrayOfNulls<String>(poolCount)
            val classNameIndex = IntArray(poolCount)
            var index = 1
            while (index < poolCount) {
                when (val tag = input.readUnsignedByte()) {
                    1 -> utf8[index] = input.readUTF()   // CONSTANT_Utf8
                    7 -> classNameIndex[index] = input.readUnsignedShort()   // CONSTANT_Class
                    8, 16, 19, 20 -> input.skipBytes(2)   // String, MethodType, Module, Package: one u2
                    15 -> input.skipBytes(3)   // MethodHandle: u1 + u2
                    // Integer, Float, Fieldref, Methodref, InterfaceMethodref, NameAndType, Dynamic,
                    // InvokeDynamic: 4 bytes
                    3, 4, 9, 10, 11, 12, 17, 18 -> input.skipBytes(4)
                    5, 6 -> { input.skipBytes(8); index++ }   // a long or a double takes two entries
                    else -> error("Unknown constant-pool tag $tag in $classFile")
                }
                index++
            }
            input.skipBytes(2)   // access flags
            val thisClass = input.readUnsignedShort()
            checkNotNull(utf8[classNameIndex[thisClass]]) { "No class name in $classFile" }.replace('/', '.')
        }

    @Test
    fun `every test class sits under the package of one of the seven sets`() {
        val setPackages = testLevels.map { set -> "com.spartanlabs.testing.$set." }
        val classNames = topLevelClassNames()

        // The listing holds this class, so an empty or wrong directory cannot pass as a clean one.
        assertTrue(TestSetPackagesTest::class.java.name in classNames, testClassesDirectory.path)
        assertEquals(
            emptyList<String>(),
            classNames.filterNot { name -> setPackages.any(name::startsWith) },
            "test classes outside every set's package",
        )
    }
}
