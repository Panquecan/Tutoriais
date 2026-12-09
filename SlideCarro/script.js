
let prevButton = document.getElementById('prev')
let nextButton = document.getElementById('next')

let container = document.querySelector('.container')
let items = document.querySelectorAll('.list .item')
let indicator = document.querySelector('.indicators')
let dots = document.querySelectorAll('.indicators ul li')

let active = 0
let firstPosition = 0
let lastPosition = items.length - 1

function setSlider() {

    // Remove a classe active de todos os carros
    items.forEach(item => item.classList.remove('active'))

    // Remove a classe active dos indicadores
    dots.forEach(dot => dot.classList.remove('active'))

    // Ativa o carro selecionado
    items[active].classList.add('active')

    // Ativa o indicador selecionado
    dots[active].classList.add('active')

    // Atualiza o número
    indicator.querySelector('.number').innerHTML =
        '0' + (active + 1)
}

nextButton.onclick = () => {
    active = active + 1 > lastPosition ? 0 : active + 1
    setSlider()
}

prevButton.onclick = () => {
    active = active - 1 < firstPosition ? lastPosition : active - 1
    setSlider()
}
