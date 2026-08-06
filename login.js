const loginForm = document.getElementById("login-form");

loginForm.addEventListener("submit", function(event){

    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(function(item){
        return item.email === email && item.password === password;
    });

    if(user){

        // Save currently logged-in user
        localStorage.setItem("currentUser", JSON.stringify(user));

        alert("Login Successful!");

        window.location.href = "dashboard.html";

    }
    else{

        alert("Invalid Email or Password");

    }

});