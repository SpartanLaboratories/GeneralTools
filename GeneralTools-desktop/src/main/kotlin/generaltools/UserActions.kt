package com.spartanlabs.generaltools

import io.github.oshai.kotlinlogging.KotlinLogging
import org.apache.commons.io.FileUtils
import java.awt.Desktop
import java.awt.Rectangle
import java.awt.Robot
import java.awt.Toolkit
import java.awt.event.InputEvent
import java.awt.event.KeyEvent
import java.awt.image.BufferedImage
import java.io.File
import java.net.URL
import javax.imageio.ImageIO

/** Logger used for diagnostic output from this file's functions. */
private val log = KotlinLogging.logger("com.spartanlabs.generaltools.UserActions")

/**
 * Crops the specified image to the desired dimensions
 *
 * Returns a new `TYPE_INT_ARGB` image of [width] x [height] taken from ([x], [y]) in [image]; [image] is not modified.
 * Logs the crop rectangle at DEBUG on the `com.spartanlabs.generaltools.UserActions` logger before it builds the image
 * (see the README's Logging section).
 *
 * @param image the image to crop from.
 * @param x the left edge of the crop rectangle in [image], in pixels.
 * @param y the top edge of the crop rectangle in [image], in pixels.
 * @param width the width of the crop rectangle and of the result, in pixels.
 * @param height the height of the crop rectangle and of the result, in pixels.
 * @return a new image holding the cropped area.
 * @throws IllegalArgumentException if [width] or [height] is not positive.
 */
public fun cropImage(image: BufferedImage, x: Int, y: Int, width: Int, height: Int): BufferedImage {
    log.debug { "Cropping image to x=$x, y=$y, width=$width, height=$height" }
    return BufferedImage(width,height, BufferedImage.TYPE_INT_ARGB).apply{
        graphics.drawImage(image,0,0,width,height,x,y,x+width,y+height,null)
    }
}
/**
 * Writes [image] to disk as a PNG file at `$filePath.png` and returns the resulting [File]
 */
private fun saveImage(image: BufferedImage, filePath:String): File {
    log.debug { "Saving image to '$filePath.png'" }
    return File("$filePath.png").apply{
        ImageIO.write(image, "png", this)
    }
}

/**
 * Writes the receiver image as a PNG file at `$fileName.png`, replacing any file already there, and returns that file.
 * The directory must exist: none is created.
 * Logs the path at DEBUG on the `com.spartanlabs.generaltools.UserActions` logger before it writes the file (see the
 * README's Logging section).
 *
 * @param fileName the path of the file without the `.png` extension, which is appended.
 * @return the file written, `$fileName.png`.
 * @throws java.io.IOException if the file cannot be created or written, as when its directory does not exist.
 */
public infix fun BufferedImage.to(fileName:String): File = saveImage(this, fileName)
/**
 * Copies the receiver file to `$fileName.png`
 *
 * The bytes are copied as they are, with no conversion to PNG. An existing destination is overwritten, missing parent
 * directories are created, and the destination keeps the receiver's last-modified time.
 * Logs the receiver's path and the destination at DEBUG on the `com.spartanlabs.generaltools.UserActions` logger before
 * it copies (see the README's Logging section).
 *
 * @param fileName the destination path without the `.png` extension, which is appended.
 * @throws java.io.FileNotFoundException if the receiver does not exist.
 * @throws java.io.IOException if the receiver is a directory, the destination is the receiver itself, a directory or
 *   read-only, its parent directory cannot be created, or the copy fails.
 */
public infix fun File.saveTo(fileName:String) {
    log.debug { "Copying file '${this.path}' to '$fileName.png'" }
    FileUtils.copyFile(this, File("$fileName.png"))
}
/**
 * Opens [address] in the system's default browser, waits a fixed 1.6 s on the calling thread, then captures the fixed
 * screen area x=40, y=100, 2520 x 1280 and returns it. It does not detect when the page has loaded, and the area is the
 * browser window's content area only for one screen size, window position and browser layout.
 * Logs the address at INFO on the `com.spartanlabs.generaltools.UserActions` logger before it opens the browser, which
 * logs its own DEBUG line (see the README's Logging section).
 *
 * @param address the address to open, as [openInBrowser] takes it.
 * @return the captured screen area.
 * @throws java.net.MalformedURLException if [address] does not parse as a URL.
 * @throws java.net.URISyntaxException if [address] does not parse as a URI.
 * @throws java.awt.HeadlessException if the JVM is headless.
 * @throws UnsupportedOperationException if the platform does not support the Desktop API or its browse action.
 * @throws java.io.IOException if the default browser is not found or fails to launch.
 * @throws InterruptedException if the calling thread is interrupted during the wait; the browser has already been
 *   opened and nothing is captured.
 * @throws java.awt.AWTException if the platform does not allow low-level input control.
 * @throws SecurityException if screen capture is not permitted, or access to the screen is denied.
 */
public fun screenshotBrowser(address:String): BufferedImage {
    log.info { "Screenshotting browser at address '$address'" }
    openInBrowser(address)
    // A fixed page-load allowance, and the browser's content area for one screen and browser layout.
    Thread.sleep(1600)
    return screenshotArea(x = 40, y = 100, width = 2520, height = 1280)
}
/**
 * Opens [address] in the system's default browser
 *
 * Any address that parses as a URL, whatever its protocol, is handed to the desktop's default handler without further
 * checks, so it should not come from untrusted input.
 * Logs the address at DEBUG on the `com.spartanlabs.generaltools.UserActions` logger before it opens the browser (see
 * the README's Logging section).
 *
 * @param address the URL to open.
 * @throws java.awt.HeadlessException if the JVM is headless.
 * @throws UnsupportedOperationException if the platform does not support the Desktop API or its browse action.
 * @throws java.net.MalformedURLException if [address] does not parse as a URL.
 * @throws java.net.URISyntaxException if [address] does not parse as a URI.
 * @throws java.io.IOException if the default browser is not found or fails to launch.
 */
public fun openInBrowser(address:String) {
    log.debug { "Opening browser at address '$address'" }
    Desktop.getDesktop().browse(URL(address).toURI())
}
/**
 * Takes a screenshot of the rectangular screen region described by the given
 * coordinates and dimensions
 *
 * Logs the region at DEBUG on the `com.spartanlabs.generaltools.UserActions` logger before it captures the screen (see
 * the README's Logging section).
 *
 * @param x the left edge of the region, in screen coordinates, in pixels.
 * @param y the top edge of the region, in screen coordinates, in pixels.
 * @param width the width of the region, in pixels.
 * @param height the height of the region, in pixels.
 * @return the captured region.
 * @throws IllegalArgumentException if [width] or [height] is not positive.
 * @throws java.awt.AWTException if the platform does not allow low-level input control, which is always the case on a
 *   headless JVM.
 * @throws SecurityException if screen capture is not permitted, or access to the screen is denied.
 */
public fun screenshotArea(x:Int, y:Int, width:Int, height:Int): BufferedImage {
    log.debug { "Taking screenshot of area x=$x, y=$y, width=$width, height=$height" }
    return screenshot(Rectangle().apply { this.x = x;this.y = y;this.width = width;this.height = height })
}
/**
 * Takes a screenshot of the entire screen
 *
 * On a system with several displays this is the primary screen, whose size the toolkit reports.
 * Logs at DEBUG on the `com.spartanlabs.generaltools.UserActions` logger before it captures the screen (see the
 * README's Logging section).
 *
 * @return the captured screen.
 * @throws java.awt.HeadlessException if the JVM is headless.
 * @throws java.awt.AWTException if the platform does not allow low-level input control.
 * @throws SecurityException if screen capture is not permitted, or access to the screen is denied.
 */
public fun screenshotFull(): BufferedImage {
    log.debug { "Taking full screen screenshot" }
    return screenshot(Rectangle(Toolkit.getDefaultToolkit().screenSize))
}
/**
 * Captures the given screen [area] using a [Robot]
 */
private fun screenshot(area: Rectangle) = Robot().createScreenCapture(area)!!
/**
 * Moves the mouse to the given coordinates and performs a left-click
 */
private fun click(x:Int, y:Int){
    log.trace { "Clicking at x=$x, y=$y" }
    Robot().apply {
        mouseMove(x,y)
        mousePress(InputEvent.BUTTON1_DOWN_MASK)
        mouseRelease(InputEvent.BUTTON1_DOWN_MASK)
    }
}
/**
 * Presses and releases the given key code
 */
private fun typeKey(key:Int){
    Robot().apply{
        keyPress(key)
        keyRelease(key)
    }
}
/**
 * Presses and releases the given key code while holding Shift
 */
private fun shiftType(key:Int){
    Robot().apply {
        keyPress(KeyEvent.VK_SHIFT)
        typeKey(key)
        keyRelease(KeyEvent.VK_SHIFT)
    }
}
/**
 * Types [text] as key presses, shifting each character's key code down by 32.
 *
 * Note: only lowercase ASCII letters produce the intended key (`'a'`, 97, becomes `VK_A`, 65); any other character
 * presses an unrelated key or fails.
 */
private fun typeText(text:String){
    log.trace { "Typing text of length ${text.length}" }
    for(c in text){
        typeKey(c.code - 32)
    }
}
/**
 * Types each character of [text] using its raw character code as the key code
 */
private fun typeCharacters(text:String){
    for(c in text){
        typeKey(c.code)
    }
}
/**
 * Types a single random uppercase letter key
 */
private fun typeRandomKey() = typeKey((Math.random() * 26).toInt() + 65)
/**
 * Types the given number of random uppercase letter keys
 */
private fun typeRandomKeys(amount:Int){
    log.trace { "Typing $amount random key(s)" }
    for (i in 1..amount)
        typeRandomKey()
}