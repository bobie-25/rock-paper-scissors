let a = 0
input.onButtonPressed(Button.A, function () {
    let drag_sten_sax_påse: string[] = []
    a = 0
    drag_sten_sax_påse.push(".STEN")
    drag_sten_sax_påse.push(".SAX")
    drag_sten_sax_påse.push(".PAPER")
    basic.showLeds(`
        . # # . .
        . . . # .
        . # # . .
        . . . # .
        . # # . .
        `)
    basic.pause(200)
    basic.showLeds(`
        . # # . .
        . . . # .
        . . # . .
        . # . . .
        . # # # .
        `)
    basic.pause(200)
    basic.showLeds(`
        . . # . .
        . # # . .
        . . # . .
        . . # . .
        . # # # .
        `)
    basic.pause(200)
    a = randint(1, 6)
})
basic.forever(function () {
    if (a == 1 || a == 6) {
        basic.showLeds(`
            . # # # .
            # # # # #
            # # # # #
            # # # # #
            . # # # .
            `)
    } else if (a == 2 || a == 5) {
        basic.showLeds(`
            . . # . .
            . # . # .
            # # # # #
            # . . . #
            # # # # #
            `)
    } else if (a == 3 || a == 4) {
        basic.showLeds(`
            # # . . .
            # # # . #
            . . . # .
            # # # . #
            # # . . .
            `)
    } else {
    	
    }
})
