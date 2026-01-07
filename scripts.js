const form = document.querySelector(".form-contato")
const mask = document.querySelector(".mascara-form")

function clickOnButton() {
    form.style.left = "50%"
    form.style.transform = "translateX(-50%)"
    mask.style.visibility = "visible"
}

function backToBeginning() {
    form.style.left = "-200px"
    form.style.transform = "translateX(0)"
    mask.style.visibility = "hidden"
}