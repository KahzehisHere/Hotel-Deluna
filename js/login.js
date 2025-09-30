window.onload = init;

const userArray = [
    { name: "Ali", password: "4512" },
    { name: "Abu", password: "2222" }
];

function init() {

    const wrapper = document.querySelector('.wrapper');
    const loginLink = document.querySelector('.login-link');
    const registerLink = document.querySelector('.register-link');
    const btnPopup = document.querySelector('.btnLogin-popup');
    const iconClose = document.querySelector('.icon-close');

    registerLink.addEventListener('click', () => {
        wrapper.classList.add('active')
    });

    loginLink.addEventListener('click', () => {
        wrapper.classList.remove('active')
    });
}

function showPass1() {
    var x = document.getElementById("mypassword1");
    if (x.type === "password") {
        x.type = "text";
    } else {
        x.type = "password";
    }
}

function showPass2() {
    var x = document.getElementById("mypassword2");
    if (x.type === "password") {
        x.type = "text";
    } else {
        x.type = "password";
    }
}

function userLogin() {
    const invalidIcon = document.querySelector('.icon');


    const usernameInput = document.getElementById("nameEnter1").value;
    const passwordInput = document.getElementById("mypassword1").value;

    const user = userArray.find(user => user.name === usernameInput);

    if (!user) {
        showInvalidMessage("Invalid User Name");
        resetInputFields();
        invalidIcon.classList.add('icon-show');
    } else if (user.password === passwordInput) {
        sessionStorage.CurrentUser=usernameInput;
        invalidIcon.classList.remove('icon-show');
        document.loginForm.submit();
    } else {
        showInvalidMessage("Invalid password");
        document.getElementById("mypassword1").value = "";
        document.getElementById("mypassword1").focus();
        invalidIcon.classList.add('icon-show');
    }
}

function showInvalidMessage(message) {
    document.getElementById("invalid").innerHTML = message;
}

function resetInputFields() {
    document.getElementById('nameEnter1').focus();
    document.getElementById("nameEnter1").value = "";
    document.getElementById('mypassword1').value = "";
}



function userRegister() {
    const invalidIcon = document.querySelector('.icon2');
    const usernameInput = document.getElementById("nameEnter2").value;
    const passwordInput = document.getElementById("mypassword2").value;

    const userByName = userArray.find(user => user.name === usernameInput);

    if (userByName) {
        showInvalidMessage("User Name Taken");
        resetInputFields();
        invalidIcon.classList.add('icon2-show');
    } else if (usernameInput === "" || passwordInput === "") {
        showInvalidMessage("Field cannot be empty");
        invalidIcon.classList.add('icon2-show');
    } else {
        userArray.push({
            name: usernameInput,
            password: passwordInput
        });
        document.getElementById("invalid2").innerHTML = "Registration Successful";
        localStorage.setItem('CurrentStorage', usernameInput);
        invalidIcon.classList.remove('icon2-show');
    }

    function showInvalidMessage(message) {
        document.getElementById("invalid2").innerHTML = message;
    }

    function resetInputFields() {
        document.getElementById('nameEnter2').focus();
        document.getElementById("nameEnter2").value = "";
        document.getElementById('mypassword2').value = "";
    }
}

