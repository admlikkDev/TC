class Gameboard {
    constructor() {
        this.el = document.querySelector('.screen.gameboard')
        this.board = document.querySelector('.board')

        this.nameBoard = document.querySelector('.name')
        this.timeBoard = document.querySelector('.time')
        this.scoreBoard = document.querySelector('.score')

        this.username = 'test'
        this.character = 'dino'
        this.level = 'easy'
        this.stage = 'Stage_4'
        this.score = 0

        this.interval = null
        this.counter = 20

        this.groundContainers = []

        this.isPlaying = false

        this.grounds = {
            Stage_1: [
                {
                    x: 40,
                    y: 450,
                    row: 1,
                    tiles: [
                        { col: 1, row: 1, no: 13 },
                        { col: 2, row: 1, no: 14 },
                        { col: 3, row: 1, no: 15 },
                    ]
                },
                {
                    x: 60 + (50 * 7) + 120,
                    y: 390,
                    row: 1,
                    tiles: [
                        { col: 1, row: 1, no: 13 },
                        { col: 2, row: 1, no: 14 },
                        { col: 3, row: 1, no: 15 },
                    ]
                },
                {
                    x: 60 + (50 * 2) + 30,
                    y: 390,
                    row: 1,
                    tiles: [
                        { col: 1, row: 1, no: 13 },
                        { col: 2, row: 1, no: 14 },
                        { col: 3, row: 1, no: 14 },
                        { col: 4, row: 1, no: 15 },
                    ]
                },
                {
                    x: 60 + (50 * 5) + 50,
                    y: 450,
                    row: 1,
                    tiles: [
                        { col: 1, row: 1, no: 13 },
                        { col: 2, row: 1, no: 14 },
                        { col: 3, row: 1, no: 14 },
                        { col: 4, row: 1, no: 15 },
                    ]
                },
            ],
            Stage_2: [
                {
                    x: 40,
                    y: 450,
                    row: 1,
                    tiles: [
                        { col: 1, row: 1, no: 14 },
                        { col: 2, row: 1, no: 15 },
                        { col: 3, row: 1, no: 16 },
                    ]
                },
                {
                    x: 60 + (50 * 7) + 120,
                    y: 390,
                    row: 1,
                    tiles: [
                        { col: 1, row: 1, no: 14 },
                        { col: 2, row: 1, no: 15 },
                        { col: 3, row: 1, no: 16 },
                    ]
                },
                {
                    x: 60 + (50 * 2) + 30,
                    y: 390,
                    row: 1,
                    tiles: [
                        { col: 1, row: 1, no: 14 },
                        { col: 2, row: 1, no: 15 },
                        { col: 3, row: 1, no: 15 },
                        { col: 4, row: 1, no: 16 },
                    ]
                },
                {
                    x: 60 + (50 * 5) + 50,
                    y: 450,
                    row: 1,
                    tiles: [
                        { col: 1, row: 1, no: 14 },
                        { col: 2, row: 1, no: 15 },
                        { col: 3, row: 1, no: 15 },
                        { col: 4, row: 1, no: 16 },
                    ]
                },
            ],
            Stage_3: [
                {
                    x: 40,
                    y: 450,
                    row: 1,
                    tiles: [
                        { col: 1, row: 1, no: 14 },
                        { col: 2, row: 1, no: 15 },
                        { col: 3, row: 1, no: 16 },
                    ]
                },
                {
                    x: 60 + (50 * 7) + 120,
                    y: 390,
                    row: 1,
                    tiles: [
                        { col: 1, row: 1, no: 14 },
                        { col: 2, row: 1, no: 15 },
                        { col: 3, row: 1, no: 16 },
                    ]
                },
                {
                    x: 60 + (50 * 2) + 30,
                    y: 390,
                    row: 1,
                    tiles: [
                        { col: 1, row: 1, no: 14 },
                        { col: 2, row: 1, no: 15 },
                        { col: 3, row: 1, no: 15 },
                        { col: 4, row: 1, no: 16 },
                    ]
                },
                {
                    x: 60 + (50 * 5) + 50,
                    y: 450,
                    row: 1,
                    tiles: [
                        { col: 1, row: 1, no: 14 },
                        { col: 2, row: 1, no: 15 },
                        { col: 3, row: 1, no: 15 },
                        { col: 4, row: 1, no: 16 },
                    ]
                },
            ],
            Stage_4: [
                {
                    x: 40,
                    y: 450,
                    row: 1,
                    tiles: [
                        { col: 1, row: 1, no: 'Tile (14)' },
                        { col: 2, row: 1, no: 'Tile (15)' },
                        { col: 3, row: 1, no: 'Tile (16)' },
                    ]
                },
                {
                    x: 60 + (50 * 7) + 120,
                    y: 390,
                    row: 1,
                    tiles: [
                        { col: 1, row: 1, no: 'Tile (14)' },
                        { col: 2, row: 1, no: 'Tile (15)' },
                        { col: 3, row: 1, no: 'Tile (16)' },
                    ]
                },
                {
                    x: 60 + (50 * 2) + 30,
                    y: 390,
                    row: 1,
                    tiles: [
                        { col: 1, row: 1, no: 'Tile (14)' },
                        { col: 2, row: 1, no: 'Tile (15)' },
                        { col: 2, row: 1, no: 'Tile (15)' },
                        { col: 3, row: 1, no: 'Tile (16)' },
                    ]
                },
                {
                    x: 60 + (50 * 5) + 50,
                    y: 450,
                    row: 1,
                    tiles: [
                        { col: 1, row: 1, no: 'Tile (14)' },
                        { col: 2, row: 1, no: 'Tile (15)' },
                        { col: 2, row: 1, no: 'Tile (15)' },
                        { col: 3, row: 1, no: 'Tile (16)' },
                    ]
                },
            ]
        }
    }

    mount() {
        this.isPlaying = true
        this.el.classList.add('active')

        let image = `Stages/${this.stage}/BG.png`
        this.board.style.backgroundImage = `url(${image})`
        this.board.style.backgroundSize = '100% 100%'

        this.timer()
        setInterval(() => {
            if(!this.isPlaying) return false
            this.initMeteor()
        }, 1500);
        setInterval(() => this.initBox(), 2000)

        this.initPlayer()
        this.makeGrounds()
    }

    unMount() {
        this.el.classList.remove('active')
    }

    timer() {
        this.nameBoard.textContent = this.username
        this.timeBoard.textContent = this.counter

        setInterval(() => {
            this.scoreBoard.textContent = this.score
        })

        this.interval = setInterval(() => {
            if(!this.isPlaying) return false

            this.counter--
            this.timeBoard.textContent = this.counter.toString()
            // if(this.counter < 0){
            //     clearInterval(this.interval)
            //     alert('game over')
            //     setTimeout(() => {
            //         useScreen.changeScreen('menu')
            //     }, 1000);
            // }
        }, 1000)
    }

    initMeteor() {
        let lv = this.level == 'easy' ? 2 : 'medium' ? 3 : 4
        for (let i = 0; i < lv; i++) {
            new Meteor()
        }
    }

    // initCoins(){
    //     for(let i = 0; i < 3; i++){
    //         new Coin()
    //     }
    // }

    initBox() {
        new Box()
    }

    initPlayer() {
        
        new Player(this.character)
    }

    makeGrounds() {
        this.grounds[this.stage].forEach(grid => {
            let container = document.createElement('div')
            container.classList.add('tilesContainer')
            container.style.top = grid.y + 'px'
            container.style.left = grid.x + 'px'
            container.style.gridTemplateColumns = 'auto auto auto'
            container.style.gridTemplateRows = `repeat(${grid.row}, auto)`

            grid.tiles.forEach(tile => {
                let el = document.createElement('div')
                el.style.display = 'grid'
                el.style.width = '60px'
                el.style.height = '40px'
                el.style.gridColumn = tile.col
                el.style.gridRow = tile.row
                el.style.background = `url("Stages/${this.stage}/Tiles/${tile.no}.png")`
                el.style.backgroundSize = 'cover'
                el.style.backgroundRepeat = 'no-repeat'
                container.appendChild(el)
            })

            this.board.appendChild(container)
            this.groundContainers.push(container)
        });

        let containers = this.groundContainers.sort(() => {
            return (1.5 * Math.random()) + -(1.5 * Math.random())
        })

        for (let i = 0; i < 3; i++) {
            let container = containers[i]
            new Coin(container.offsetTop, container.offsetLeft + (container.offsetWidth / 2))
        }
    }

    collisions(a, b){
        let x = Math.max(0, Math.min(a.offsetLeft + a.offsetWidth, b.offsetLeft + b.offsetWidth) - Math.max(a.offsetLeft, b.offsetLeft))
        let y = Math.max(0, Math.min(a.offsetTop + a.offsetHeight, b.offsetTop + b.offsetHeight) - Math.max(a.offsetTop, b.offsetTop))

        return (x*y) > 0
    }
}