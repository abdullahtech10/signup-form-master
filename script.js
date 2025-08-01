const form = document.querySelector('form')

form.addEventListener('submit', (e) => {
    e.preventDefault()

    const fName = form.elements.fName.value.trim()
    const fNameInput = document.querySelector('.fName-box')
    const fNameErrorElement = document.getElementById('fName-image');


    const lName = form.elements.lName.value.trim()
    const lNameInput = document.querySelector('.lName-box')
    const lNameErrorElement = document.getElementById('lName-image');


    const email = form.elements.email.value.trim()
    const emailInput = document.querySelector('.email-box')
    const emailErrorElement = document.getElementById('email-image');


    const password = form.elements.password.value.trim()
    const passwordInput = document.querySelector('.password-box')
    const passwordErrorElement = document.getElementById('password-image');



    let hasError = false

    //first name validation
    let fNameError = ''
    if (!fName) {
        fNameError = 'First name cannot be empty'
        fNameInput.classList.add('input-error')
        fNameErrorElement.style.display = 'block'

        hasError = true
    } else {
        fNameInput.classList.add('success')
        fNameErrorElement.style.display = 'none'

    }
    document.getElementById('fName-error').textContent = fNameError

    // last name validation

    let lNameError = ''
    if (!lName) {
        lNameError = 'Last name cannot be empty'
        lNameInput.classList.add('input-error')
        lNameErrorElement.style.display = 'block'
        hasError = true

    } else {
        lNameInput.classList.add('success')
        lNameErrorElement.style.display = 'none'
    }

    document.getElementById('lName-error').textContent = lNameError


    //email
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,6}$/i;
    let emailError = ''
    if (!email) {
        emailError = 'Email cannot be empty'
        emailErrorElement.style.display = 'block'
        emailInput.classList.add('input-error')
        hasError = true
    } else if (!emailPattern.test(email)) {
        emailError = 'Looks like this is not an email'
        emailInput.classList.add('input-error')
        hasError = true
        emailErrorElement.style.display = 'block'
    } else {
        emailErrorElement.style.display = 'none'
        emailInput.classList.add('success')
    }

    document.getElementById('email-error').textContent = emailError


    //password

    let passwordError = ''
    if (!password) {
        passwordError = 'Password cannot be empty'
        passwordErrorElement.style.display = 'block'
        passwordInput.classList.add('input-error')
        hasError = true

    } else if (password.length < 8) {
        passwordError = 'password must be atleast 8 characters'
        passwordErrorElement.style.display = 'block'
        passwordInput.classList.add('input-error')
        hasError = true
    } else {
        passwordErrorElement.style.display = 'none'
        passwordInput.classList.add('success')
    }

    document.getElementById('password-error').textContent = passwordError

    if(!hasError){
        alert('you have succesfully claim ur free trial')
        form.reset()
    }

})

