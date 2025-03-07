class Countdown {
    constructor() {
        this.el = document.querySelector('.screen.countdown')

        this.counter = 3
        this.interval = null
    }

    mount() {
        this.el.classList.add('active')
        this.el.textContent = this.counter
        this.interval = setInterval(() => this.time(), 1000)
    }

    unMount(){
        this.el.classList.remove('active')
    }

    time(){
        this.counter--
        this.el.textContent = this.counter
        if(this.counter <= 0){
            clearInterval(this.interval)
            useScreen.changeScreen('gameboard')
        }
    }
}