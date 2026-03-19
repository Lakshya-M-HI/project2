const menu = document.querySelector('.menu')
const allMenus = document.querySelector('.allMenus')
const navBar = document.querySelector('.navBar')
const visibleMenu = document.querySelector('.visibleMenu')
const close = document.querySelector('.close')
const dullOverlay = document.querySelector('.dullOverlay')
const GoToTop = document.querySelector('.top')
const body = document.body

menu.addEventListener('click', (e) => {
    visibleMenu.classList.add('open')
    body.classList.add('noScroll')
    dullOverlay.classList.remove('hide')
})

function closing() {
    visibleMenu.classList.remove('open')
    body.classList.remove('noScroll')
    dullOverlay.classList.add('hide')
}
// close.addEventListener('click', () => {
//     closing()
// })

dullOverlay.addEventListener('click', () => {
    closing()
})

navBar.addEventListener('click', (e) => {
    if (
        visibleMenu.classList.contains('open') &&
        !e.target.closest('.visibleMenu') &&
        !e.target.closest('.menu')
    ) {
        closing()
    }
})

visibleMenu.addEventListener('click', (e) => {
    if (e.target.closest('a') || e.target.closest('.close')) {
        closing()
    }
})

GoToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    })
})
