class Character {
    constructor() {
        this.el = document.querySelector('.screen.character')

        this.stage = document.querySelector('.stageName')
        this.char = document.querySelector('.charName')
        this.stageName = '--'
        this.charName = '--'

        this.form = document.querySelector('.formChar')
    }

    mount() {
        this.el.classList.add('active')

        document.querySelector('.randomChar').onclick = this.randomChar.bind(this)
        document.querySelector('.randomStage').onclick = this.randomStage.bind(this)

        setInterval(() => {
            this.stage.textContent = this.stageName
            this.char.textContent = this.charName
        }, 10);

        this.form.onsubmit = this.onSubmit.bind(this)
        this.form.onchange = this.onChange.bind(this)

        setInterval(() => {
            const btn = document.querySelector('.play')

            let value = Object.fromEntries(new FormData(this.form))
            btn.disabled = false
            if(!value?.char || !value?.stage) btn.disabled = true
        })

    }

    unMount() {
        this.el.classList.remove('active')
    }

    randomChar() {
        const char = [...document.querySelectorAll('input[name="char"]')]
        const randomChar = char[Math.floor(Math.random() * char.length)]

        randomChar.click()
        this.charName = randomChar.value
    }

    randomStage() {
        const stage = [...document.querySelectorAll('input[name="stage"]')]
        const randomStage = stage[Math.floor(Math.random() * stage.length)]

        randomStage.click()
        console.log(randomStage.value)
        this.stageName = randomStage.value
    }

    onSubmit(e) {
        e.preventDefault()

        useScreen.gameboard.character = this.charName
        useScreen.gameboard.stage = this.stage

        useScreen.changeScreen('countdown')
    }

    onChange(){
        let value = Object.fromEntries(new FormData(this.form))
        this.charName = value.char
        this.stageName = value.stage

        this.char.textContent = this.charName
        this.stage.textContent = this.stageName
    }
}