class Box{
    constructor() {
        this.el = document.createElement('div')
        this.board = document.querySelector('.board')

        this.make()
    }

    getRandomLeft() {
        let random = Math.floor(Math.random() * 700)
        return random
    }

    randomBox(){
        let box = ['orangebox', 'redbox', 'bluebox', 'greenbox']
        let randomIndex = box[Math.floor(Math.random() * box.length)]
        return randomIndex
    }

    make(){
        this.el.style.position = 'absolute'
        this.el.style.width = '50px'
        this.el.style.height = '50px'
        this.el.style.top = '-50px'
        this.el.style.left = this.getRandomLeft() + 'px'
        this.el.style.backgroundImage = `url(Elements/${this.randomBox()}.png)`
        this.el.style.backgroundSize = 'contain'
        this.el.style.zIndex = 1

        setInterval(() => this.update(), 30)

        this.board.appendChild(this.el)
    }

    update(){
        if(!useScreen.gameboard.isPlaying) return false

        let top = this.el.offsetTop
        let a = false
        useScreen.gameboard.groundContainers.forEach(ground => {
            let collided = useScreen.gameboard.collisions(ground, this.el)
            if(collided) a = true
        });

        if(!a) top += 2

        this.el.style.top = top + 'px'
        if(top > 500){
            this.el.remove()
        }
    }
}