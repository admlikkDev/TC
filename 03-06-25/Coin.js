class Coin {
    constructor(top, left){
        this.el = document.createElement('div')
        this.board = document.querySelector('.board')

        this.player = document.querySelector('.chara')

        this.top = top
        this.left = left

        this.get = false

        this.make()
    }

    getRandomTop(){
        let random = Math.floor(Math.random() * 530)
        return random
    }

    getRandomLeft() {
        let random = Math.floor(Math.random() * 700)
        return random
    }

    make(){
        this.el.style.position = 'absolute'
        this.el.style.backgroundImage = 'url(Elements/coin.png)'
        this.el.style.backgroundSize = '100% 100%'
        this.el.style.width = '35px'
        this.el.style.height = '35px'
        this.el.style.left = this.left - (35/2) + 'px'
        this.el.style.top = this.top - 35 + 'px'

        this.board.appendChild(this.el)
    }

    getCoin(){
       if(useScreen.gameboard.collisions(this.player, this.el)){
          
       }
    }
}