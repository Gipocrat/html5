document.addEventListener("DOMContentLoaded", () => {
    let headerSearch = document.querySelector(".header__search")
    let headerTextField = document.querySelector(".header__text-field")
    let headerBurger = document.querySelector(".header__burger")
    let headerLogo = document.querySelector(".header__top").querySelector(".header__logo")
    let headerSelect = document.querySelector(".header__select")
    let headerCloseBtn = document.querySelector(".header__close-btn")
    let headerMobile = document.querySelector(".header__mobile")
    let headerMobileCross = document.querySelector(".header__mobile-cross")
    headerSearch.addEventListener("click", () => {
        headerTextField.classList.toggle("active")
    })
    let header = document.querySelector(".header")
    let headerHeight = header.clientHeight
    let screenWidth = document.documentElement.clientWidth
    if(screenWidth > 1024) {
        window.onscroll = changeHeader
        let lastScroll = 0
        function changeHeader() {
            let top = document.documentElement.scrollTop
            if(lastScroll > top) {
                header.style.top = '0'
            }
            else {
                if(window.pageYOffset > 200) {
                    header.style.top = `-${headerHeight}px`
                }
            }
            lastScroll = top
        }
    }
    function openBurgerMenu() {
        
        headerMobile.classList.add("active")
        headerLogo.classList.add("active")
        document.body.classList.add("active")
        document.addEventListener("click", (e) => {
            const withinBoundaries = e.composedPath().includes(headerMobile);
            const withinButton = e.composedPath().includes(headerBurger);
            if(! withinBoundaries && ! withinButton){
                closeBurgerMenu()
            }
        })
    }
    headerBurger.addEventListener("click", () => {
        openBurgerMenu()
    })
    function closeBurgerMenu() {
        headerMobile.classList.remove("active")
        headerLogo.classList.remove("active")
        document.body.classList.remove("active")
        
    }
    headerMobileCross.addEventListener("click", () => {
        closeBurgerMenu()
    })

})
