async function main() {
    try {
        // Inicializacao de bebidas e botoes
        const res = await fetch('https://api.jsonbin.io/v3/b/69d64173aaba882197d7779a')
        if (!res.ok) { // tratamento no erro de requisicao
            throw new Error('Erro de requisição')
        }
        const data = await res.json() // conversao em objeto
        const drinks = data.record.bebidas

        // obtencao de elementos da maquina
        const drinks_shelf = document.getElementById('machine-drinks')
        for (let drink of drinks) {
            // elemento de imagem da bebida
            const drink_img = document.createElement('img')
            drink_img.classList.add('shelf-drink')
            drink_img.src = drink.imagem

            drinks_shelf.appendChild(drink_img)
        }

        // escolha de bebidas
        const shelf_drinks = document.getElementsByClassName('shelf-drink')
        const machine_bin = document.getElementById('machine-bin')
        for (let shelf_drink of shelf_drinks) {
            shelf_drink.addEventListener('click', e => {
                
                const bebida = drinks.find(item => item.imagem == e.target.src)
                machine.click_drink(bebida.preco, bebida.sabor)
                
                if(machine.bought != null) {
                    machine_bin.style.display = 'flex'
                    
                    const drink = document.createElement('img')
                    drink.classList.add('drink')
                    drink.id = crypto.randomUUID()
                    drink.src = bebida.imagem
                    machine_bin.appendChild(drink)

                    machine.bought = null

                    drink.draggable = true
                    drink.addEventListener('dragstart', (e) => e.dataTransfer.setData('drink.id', e.target.id))
                }
            })
        }

        // insercao de moedas
        const coins = document.getElementsByClassName('coin')
        for(let coin of coins) {
            coin.draggable = true
            coin.addEventListener('dragstart', (e) => e.dataTransfer.setData('coin.id', e.target.id))
        }

        const coin_collector = document.getElementById('machine-coins')
        coin_collector.addEventListener('dragover', (e) => e.preventDefault())
        coin_collector.addEventListener('drop', (e) => {
                const coin_id = e.dataTransfer.getData('coin.id')
                const coin = document.getElementById(coin_id)
                const value = parseFloat(coin.dataset.value)
                machine.add_coin(value)
        })

        // configuracao da lixeira - inicializacao de troco
        const trash = document.getElementById('trash')
        trash.addEventListener('dragover', (e) => e.preventDefault())
        trash.addEventListener('drop', (e) => {
                const drink_id = e.dataTransfer.getData('drink.id')
                const drink = document.getElementById(drink_id)
                drink.remove()
                machine_bin.style.display = 'none'

                machine.drink_collected()
                if (machine.change > 0) {
                    const change_area = document.getElementById('change')
                    const change_coin = create_change(change_area)
                    change_coin.draggable = true
                    change_coin.addEventListener('dragstart', (e) => e.dataTransfer.setData('coin.id', e.target.id))
                }
        })

        // configuracao da carteira (receber troco)
        const wallet = document.getElementById('wallet')
        wallet.addEventListener('dragover', (e) => e.preventDefault())
        wallet.addEventListener('drop', (e) => {
            const coin_id = e.dataTransfer.getData('coin.id')
            const coin = document.getElementById(coin_id)
            if (!coin.classList.contains('wallet-coin')){
                coin.remove()

                if (machine.change > 0) { // Se ainda houver troco para dar
                    const change_area = document.getElementById('change')
                    const change_coin = create_change(change_area)
                    change_coin.draggable = true
                    change_coin.addEventListener('dragstart', (e) => e.dataTransfer.setData('coin.id', e.target.id))
                } else {
                    const change_area = document.getElementById('change')
                    change_area.style.display = 'none'
                    machine.display.msg()
                }
            }
        })

    } catch (err) {
        console.log(err)
    }
}


const machine = {
    balance: 0,
    bought: null,
    display: 'Clique uma bebida',
    change: 0,
    add_coin: function (value) {
        this.balance += value
        this.display_balance()
    },
    click_drink: function (price, drink) {
        if (price <= this.balance) {
            if (price < this.balance) {
                this.change = this.balance - price
            }
            this.balance = 0
            this.bought = drink
            this.display_liberado(drink)
        } else {
            this.display_price(price, drink)
        }
    },
    drink_collected: function () {
        if(this.change > 0) {
            this.display_change() // troco
        } else {
            this.display_msg() // Clique em uma bebida
        }
    },
    get_change_coin: function () {
        if (this.change >= 1) {
            this.change -= 1
            return '1r'
        } else if (this.change >= 0.5) {
            this.change -= 0.5
            return '50c'
        } else if (this.change >= 0.25) {
            this.change -= 0.25
            return '25c'
        }
    },
    display_change: function () {
        const display = document.getElementById('machine-display')
        display.innerHTML = ''
        
        const p1 = document.createElement('p')
        p1.innerText = 'Troco:'
        display.appendChild(p1)

        const p2 = document.createElement('p')
        p2.innerText = `R$ ${this.change.toFixed(2)}`
        display.appendChild(p2)
    },
    display_msg: function () {
        const display = document.getElementById('machine-display')
        display.innerHTML = ''
        
        const p = document.createElement('p')
        p.innerText = 'Clique em uma bebida'
        display.appendChild(p)
    },
    display_price: function (price, drink) {
        const display = document.getElementById('machine-display')
        display.innerHTML = ''
        
        const p1 = document.createElement('p')
        p1.innerText = drink
        display.appendChild(p1)

        const p2 = document.createElement('p')
        p2.innerText = `R$ ${price.toFixed(2)}`
        display.appendChild(p2)
    },
    display_liberado: function (drink) {
        const display = document.getElementById('machine-display')
        display.innerHTML = ''
        
        const p1 = document.createElement('p')
        p1.innerText = 'Refrigerante'
        display.appendChild(p1)

        const p2 = document.createElement('p')
        p2.innerText = drink
        display.appendChild(p2)

        const p3 = document.createElement('p')
        p3.innerText = 'liberado'
        display.appendChild(p3)
    },
    display_balance: function () {
        const display = document.getElementById('machine-display')
        display.innerHTML = ''
        
        const p1 = document.createElement('p')
        p1.innerText = 'Saldo:'
        display.appendChild(p1)

        const p2 = document.createElement('p')
        p2.innerText = `R$ ${this.balance.toFixed(2)}`
        display.appendChild(p2)
    },
}


const create_change = function (change_area) {
    const change_type = machine.get_change_coin()
    console.log(change_type)
    const change_coin = document.createElement('img')

    change_coin.src = coin_imgs[change_type]
    change_coin.id = crypto.randomUUID()

    change_coin.classList.add('coin')
    change_area.appendChild(change_coin)

    change_area.style.display = 'flex'
    return change_coin
}



const coin_imgs = {
    '1r' : './assets/images/1r.webp',
    '50c' : './assets/images/50c.webp',
    '25c' : './assets/images/25c.webp'
}

main()


