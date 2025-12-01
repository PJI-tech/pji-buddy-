input.onPinPressed(TouchPin.P0, function () {
    music._playDefaultBackground(music.builtInPlayableMelody(Melodies.JumpUp), music.PlaybackMode.UntilDone)
})
input.onButtonPressed(Button.A, function () {
    music.play(music.stringPlayable("C - E - G - C5 - ", 500), music.PlaybackMode.UntilDone)
    basic.showLeds(`
        . . . . .
        . . . . .
        . . # . .
        . . . . .
        . . . . .
        `)
    basic.showIcon(IconNames.SmallDiamond)
    basic.showIcon(IconNames.Diamond)
    basic.showIcon(IconNames.Target)
    basic.showIcon(IconNames.Chessboard)
    basic.showIcon(IconNames.Target)
    basic.showIcon(IconNames.Chessboard)
    basic.showIcon(IconNames.Target)
    basic.showIcon(IconNames.Chessboard)
    basic.showIcon(IconNames.Target)
    basic.showIcon(IconNames.Chessboard)
    basic.showLeds(`
        . . # . .
        . . . # .
        # # # # #
        . . . # .
        . . # . .
        `)
})
input.onGesture(Gesture.FreeFall, function () {
    music.play(music.stringPlayable("C5 B A G F E D C ", 500), music.PlaybackMode.UntilDone)
    basic.showLeds(`
        . . . . .
        . # . # .
        . . . . .
        . # # # .
        # . . . #
        `)
})
input.onGesture(Gesture.TiltLeft, function () {
    basic.showLeds(`
        . . . . .
        . # . # .
        . . . . .
        # . . . #
        . # # # .
        `)
    basic.showLeds(`
        . . . # .
        . . . . .
        . # . . #
        . . . # .
        . # # . .
        `)
    basic.showLeds(`
        . . . # .
        . # . . #
        . . . . #
        . # . . #
        . . . # .
        `)
})
input.onGesture(Gesture.ScreenUp, function () {
    music.play(music.stringPlayable("F F G G C5 C5 - - ", 500), music.PlaybackMode.UntilDone)
})
input.onPinPressed(TouchPin.P2, function () {
    music._playDefaultBackground(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.UntilDone)
})
input.onGesture(Gesture.ScreenDown, function () {
    music.play(music.stringPlayable("F - F - F - F - ", 500), music.PlaybackMode.UntilDone)
})
input.onSound(DetectedSound.Loud, function () {
    basic.pause(2000)
    basic.showString("CHILL OUT!")
})
input.onButtonPressed(Button.AB, function () {
    input.calibrateCompass()
})
input.onButtonPressed(Button.B, function () {
    music._playDefaultBackground(music.builtInPlayableMelody(Melodies.Birthday), music.PlaybackMode.InBackground)
})
input.onPinPressed(TouchPin.P1, function () {
    music._playDefaultBackground(music.builtInPlayableMelody(Melodies.JumpDown), music.PlaybackMode.UntilDone)
})
input.onGesture(Gesture.Shake, function () {
    music.play(music.stringPlayable("C5 B A G F E D C ", 1000), music.PlaybackMode.UntilDone)
    basic.showString("WOAH!")
})
input.onGesture(Gesture.TiltRight, function () {
    basic.showLeds(`
        . . . . .
        . # . # .
        . . . . .
        # . . . #
        . # # # .
        `)
    basic.showLeds(`
        . # . . .
        . . . . .
        # . . # .
        . # . . .
        . . # # .
        `)
    basic.showLeds(`
        . # . . .
        # . . # .
        # . . . .
        # . . # .
        . # . . .
        `)
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    music.play(music.stringPlayable("C5 G C5 D A D C C ", 500), music.PlaybackMode.UntilDone)
    basic.showString("HAHA!")
})
music.play(music.stringPlayable("F F G G C5 C5 - - ", 500), music.PlaybackMode.UntilDone)
basic.showString("PJI")
basic.showString("HELLO!")
basic.showLeds(`
    . . . . .
    . # . # .
    . . . . .
    # . . . #
    . # # # .
    `)
basic.showLeds(`
    . . # . .
    . # . . .
    # # # # #
    . # . . .
    . . # . .
    `)
basic.forever(function () {
    basic.showLeds(`
        . . . . .
        . # . # .
        . . . . .
        # . . . #
        . # # # .
        `)
})
