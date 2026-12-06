let total = 0
let items = []


const form = document.querySelector('.form')
const inputText = document.querySelector('.inputText')
const inputNumber = document.querySelector('.inputNumber')
const purchases = document.querySelector('ul')
const spent = document.querySelector('.totalSpent')


form.addEventListener('submit', (event) => {
    event.preventDefault()
    const text = inputText.value.trim()
    const textNumber = inputNumber.value.trim()

    const purchase = {
        id: Date.now(),
        name: text,
        price: +textNumber,
    }

    if (text && textNumber !== '') {
        items.push(purchase)
    }
    render()
    let itemsAsString = JSON.stringify(items)
    localStorage.setItem('purchases', itemsAsString)
    inputText.value = ''
    inputNumber.value = ''

    console.log(+total)
    console.log(items)
})
const data = localStorage.getItem('purchases')
items = data ? JSON.parse(data) : []

render()

function render() {
    purchases.innerHTML = ''
    total = 0
    items.forEach((item) => {
        const li = document.createElement('li')
        const deleteButton = document.createElement('button')
        deleteButton.textContent = 'del'
        deleteButton.classList.add('del-btn')
        li.textContent = `${item.name} — ${item.price} руб`
        li.append(deleteButton)
        purchases.append(li)
        total += item.price

        deleteButton.addEventListener('click', () => {
            items = items.filter((el) => el.id !== item.id)
            localStorage.setItem('purchases', JSON.stringify(items))
            render()
        })
    })
    spent.textContent = total
}


