// для регистрации

const form = document.querySelector('form')

const reg_button = document.querySelector('.reg_button')

let user = {
    "Логин": reg_login.value,
    "Пароль": reg_password.value,
    "ФИО": reg_fio.value,
    "Телефон": reg_phone.value,
    "Почта": reg_email.value
}

// для авторизации

const au_login = document.querySelector('#au_login')
const au_password = document.querySelector('#au_password')

const au_button = document.querySelector('.button_au')


// кнопка выводит успешную регистрацию при корректном вводе

form.addEventListener('submit', function(i){
    i.preventDefault()
    if (reg_login.value && reg_password.value && reg_fio.value && reg_phone.value && reg_email.value) {
        alert(`Вы успешно зарегистрировались, ${reg_fio.value}!`)
        let user = {
            "Логин": reg_login.value,
            "Пароль": reg_password.value,
            "ФИО": reg_fio.value,
            "Телефон": reg_phone.value,
            "Почта": reg_email.value
        }
        console.log(user)
    }
})
