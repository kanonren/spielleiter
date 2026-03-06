input.onButtonEvent(Button.A, input.buttonEventClick(), function () {
    if (rundeAktiv == false) {
        rundestarten()
    }
})
function rundestarten () {
    rundeAktiv = true
    rundeGewonnenn = false
    AktuelleAufgabe = randint(1, 3)
    signalanzeigen()
    radio.sendNumber(AktuelleAufgabe)
    basic.pause(5000)
    if (rundeGewonnenn == false) {
        basic.showString("---")
        basic.setLedColor(0x000000)
    }
    rundeAktiv = false
}
function signalanzeigen () {
    if (AktuelleAufgabe == 1) {
        basic.setLedColor(0x00ff00)
        basic.showLeds(`
            # # # # #
            # . . . #
            # # # # #
            # . . . #
            # . . . #
            `)
        music.play(music.tonePlayable(262, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    } else if (AktuelleAufgabe == 2) {
        basic.setLedColor(0xff0000)
        basic.showLeds(`
            # # # . .
            # . . # .
            # # # . .
            # . . # .
            # # # . .
            `)
        music.play(music.tonePlayable(330, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    } else if (AktuelleAufgabe == 3) {
        basic.setLedColor(0x007fff)
        basic.showIcon(IconNames.SmallHeart)
        music.play(music.tonePlayable(392, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    }
}
let rundeGewonnenn = false
let rundeAktiv = false
let AktuelleAufgabe = 0
radio.setGroup(77)
let S2 = 0
let S1 = 0
let S3 = 0
let S4 = 0
AktuelleAufgabe = 0
rundeAktiv = false
rundeGewonnenn = false
basic.showIcon(IconNames.Yes)
basic.forever(function () {
	
})
