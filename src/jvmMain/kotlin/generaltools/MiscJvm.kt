@file:JvmMultifileClass
@file:JvmName("MiscKt")
// Shares the JVM facade class MiscKt with Misc.kt; keep the two file annotations in step.

package com.spartanlabs.generaltools

import io.github.oshai.kotlinlogging.KotlinLogging
import java.io.BufferedReader
import java.io.File
import java.io.FileReader
import java.net.MalformedURLException
import java.net.URL
import kotlin.jvm.JvmMultifileClass
import kotlin.jvm.JvmName
import org.slf4j.Logger

/** Logger used for diagnostic output from this file's functions. */
private val log = KotlinLogging.logger("com.spartanlabs.generaltools.Misc")

/**
 * Takes a String that is supposed to be a valid URL and returns a URL.
 *
 * The text is only parsed: nothing is opened or fetched.
 * Logs the text at DEBUG on the `com.spartanlabs.generaltools.Misc` logger before it parses it (see the README's
 * Logging section).
 *
 * @return the URL the receiver describes.
 * @throws java.net.MalformedURLException if the receiver has no protocol or an unknown one, or does not parse as a URL.
 */
@Throws(MalformedURLException::class) public fun String.asURL(): URL {
    log.debug { "Parsing '$this' as a URL" }
    return URL(this)
}
/**
 * Reads the text file at the specified location and returns a list of
 * Strings designating each line in the file which was read
 *
 * The file is decoded with the JVM's default charset, which is UTF-8 by default only from Java 18; on Java 17 it is
 * the platform's default encoding. Line terminators are removed. The whole file is read into memory on the calling
 * thread, and the file is closed before the function returns.
 * Logs the path at DEBUG on the `com.spartanlabs.generaltools.Misc` logger before it opens the file, then the number
 * of lines read at DEBUG (see the README's Logging section).
 *
 * @param textFile the path of the file to read.
 * @return the file's lines, in order, without their line terminators.
 * @throws java.io.FileNotFoundException if the file does not exist, is a directory, or cannot be opened for reading.
 * @throws java.io.IOException if reading the file fails.
 */
public fun read(textFile:String): List<String> {
    log.debug { "Reading file at path '$textFile'" }
    val lines = BufferedReader(FileReader(File(textFile))).readLines()
    log.debug { "Read ${lines.size} line(s) from '$textFile'" }
    return lines
}
/**
 * Logs the action name and how long it took to execute it
 *
 * Runs [action] once on the calling thread, then logs `"<actionName> took <n>ms"` at INFO on the receiver, the
 * caller's own slf4j logger. If [action] throws, the exception propagates and nothing is logged.
 *
 * @param actionName the name the logged line starts with.
 * @param action the work to time.
 */
public fun Logger.time(actionName:String,action:()->Unit): Unit = info(profile(actionName,action))
