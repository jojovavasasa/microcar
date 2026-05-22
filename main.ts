input.onButtonPressed(Button.A, function () {
    maqueen.motorRun(maqueen.Motors.M2, maqueen.Dir.CW, 150)
    basic.pause(1150)
    maqueen.motorRun(maqueen.Motors.All, maqueen.Dir.CW, 0)
})
