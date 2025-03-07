class Screen {
    constructor(firstscreen){
        this.menu = new Menu()
        this.countdown = new Countdown()
        this.gameboard = new Gameboard()
        this.character = new Character()

        this.currentScreen = null
        this.init(firstscreen)
    }

    init(screen){
        this.changeScreen(screen)
    }

    changeScreen(screen){
        if(this.currentScreen) this.currentScreen.unMount()

        this.currentScreen = this[screen]
        this.currentScreen.mount()
    }
}

const useScreen = new Screen('gameboard')