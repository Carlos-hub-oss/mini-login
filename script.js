function register(){

    let user = document.getElementById("regUser").value;
    let pass = document.getElementById("regPass").value;

    if(user == "" || pass == ""){
        showMessage("Completa todos los campos");
        return;
    }

    localStorage.setItem("user", user);
    localStorage.setItem("pass", pass);

    showMessage("Usuario registrado");
}

function login(){

    let user = document.getElementById("logUser").value;
    let pass = document.getElementById("logPass").value;

    let savedUser = localStorage.getItem("user");
    let savedPass = localStorage.getItem("pass");

    if(user == savedUser && pass == savedPass){
        showMessage("Login correcto");
    }else{
        showMessage("Usuario o contraseña incorrectos");
    }
}

function showMessage(text){
    document.getElementById("message").innerText = text;
}