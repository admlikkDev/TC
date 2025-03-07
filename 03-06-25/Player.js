class Player {
    constructor(characters) {
        this.el = document.createElement('div')
        this.board = document.querySelector('.board')

        this.c = characters

        this.speed = 30
        this.onJump = false

        this.ground = null

        this.make()
    }

    make() {
        this.el.style.position = 'absolute'
        this.el.classList.add('chara')
        this.el.style.width = '50px'
        this.el.style.height = '60px'
        this.el.style.top = '300px'
        this.el.style.left = '70px'
        this.el.style.background = `url("Characters/${this.c}/Idle (1).png")`
        this.el.style.backgroundSize = 'cover'
        this.el.style.backgroundRepeat = 'no-repeat'

        this.board.appendChild(this.el)
        console.log(this.el)

        this.move()
    }

    move() {
        window.addEventListener('keydown', (e) => {
            switch (e.key) {
                case 'a':
                    this.moveLeft()
                    this.toGround()
                    break;
                case 'd':
                    this.moveRight()
                    this.toGround()
                    break;
                case 'w':
                    this.jump()
                    break;
                case 'Escape':
                    useScreen.gameboard.isPlaying = !useScreen.gameboard.isPlaying
                    break;
            }
        })
    }

    moveLeft() {
        if (!useScreen.gameboard.isPlaying) return false

        let canMove = true
        useScreen.gameboard.groundContainers.forEach(ground => {
            if (useScreen.gameboard.collisions(ground, this.el) && ground !== this.ground) {
                canMove = false
            }
        });

        if(!canMove) return false

        let left = this.el.offsetLeft
        if (left > 0) {
            this.el.animate({
                left: left - this.speed + 'px'
            }, {
                fill: 'forwards',
                duration: 60
            })
        }

        this.el.style.transform = 'scaleX(-1)'
    }

    moveRight() {
        if (!useScreen.gameboard.isPlaying) return false

        let canMove = true
        useScreen.gameboard.groundContainers.forEach(ground => {
            if (useScreen.gameboard.collisions(ground, this.el) && ground !== this.ground) {
                canMove = false
            }
        });

        if(!canMove) return false

        let left = this.el.offsetLeft
        if (left < 710) {
            this.el.animate({
                left: left + this.speed + 'px'
            }, {
                fill: 'forwards',
                duration: 30
            })
        }

        this.el.style.transform = 'scaleX(1)'
    }

    jump() {
        if (!useScreen.gameboard.isPlaying) return false

        if (this.onJump) return false

        this.onJump = true

        let top = this.el.offsetTop
        this.el.animate({
            top: top - 120 + 'px'
        }, {
            fill: 'forwards',
            duration: 200
        })

        setTimeout(() => {
            this.toGround()
        }, 200);
    }

    toGround() {
        if (!useScreen.gameboard.isPlaying) return false

        let canDown = false
        let interval = setInterval(() => {
            useScreen.gameboard.groundContainers.forEach(ground => {
                if (useScreen.gameboard.collisions(ground, this.el)) {
                    clearInterval(interval)
                    this.onJump = false
                    this.ground = ground
                    canDown = true
                }
            });

            if(canDown) return clearInterval(interval)

            let top = this.el.offsetTop
            this.el.animate({
                top: top + 5 + 'px'
            }, {
                fill: 'forwards'
            })
        }, 30);


        // setTimeout(() => {
        // }, 200);
    }
}