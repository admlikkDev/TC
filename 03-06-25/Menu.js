class Menu {
    constructor() {
        this.el = document.querySelector('.screen.menu')
        this.form = document.querySelector('.menuForm')
    }

    mount() {
        this.el.classList.add('active')

        this.form.addEventListener('submit', this.onSubmit.bind(this))

        setInterval(() => {
            const btn = document.querySelector('.submit')
            const usn = document.querySelector('#username')

            if(!usn) return
            btn.disabled = !usn.value 
        });
    }

    unMount(){
        this.el.classList.remove('active')
    }

    onSubmit(e){
        e.preventDefault()

        let usn = document.querySelector('#username').value
        let lv = document.querySelector('#level').value
        useScreen.gameboard.username = usn
        useScreen.gameboard.level = lv 
        useScreen.changeScreen('character')
    }
}