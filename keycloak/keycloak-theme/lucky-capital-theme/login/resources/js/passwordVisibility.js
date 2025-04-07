const toggle = (button) => {
    const passwordInput = document.getElementById(button.getAttribute('aria-controls'))

    if (passwordInput.type === "password") {
        passwordInput.type = "text"
        button.classList.remove("eye-close")
        button.classList.add("eye-open")
    } else {
        passwordInput.type = "password"
        button.classList.remove("eye-open")
        button.classList.add("eye-close")
    }
}

document.querySelectorAll('[data-password-toggle]')
    .forEach(button => button.onclick = () => toggle(button))