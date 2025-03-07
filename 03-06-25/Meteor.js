class Meteor {
    constructor() {
        this.el = document.createElement('div')
        this.board = document.querySelector('.board')

        this.make()
    }

    getRandomX(){
        let random = Math.floor(Math.random() * 730) 
        return random
    }

    make(){
        this.el.style.backgroundImage = 'url(Elements/meteor.png)'
        this.el.style.backgroundSize = '100%'
        this.el.style.width = '50px'
        this.el.style.height = '50px'
        this.el.style.position = 'absolute'
        this.el.style.top = '-50px'
        this.el.style.left = this.getRandomX() + 'px'

        setInterval(() => {
            this.update()
        });

        this.board.appendChild(this.el)
    }

    update(){
        if(!useScreen.gameboard.isPlaying) return false

        let y = this.el.offsetTop
        y++
        this.el.style.top = y + 'px'
        if(y > 550){
            this.el.remove()
        }
    }
}