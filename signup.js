const signupForm = document.getElementById("signup-form");

signupForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const fullName = document.getElementById("fullname").value.trim();
    const email = document.getElementById("signup-email").value.trim();
    const password = document.getElementById("signup-password").value;
    const confirmPassword = document.getElementById("confirm-password").value;

    // Password Match Check
    if(password !== confirmPassword){
        alert("Passwords do not match.");
        return;
    }

    // Existing Users
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Email Already Exists?
    const existingUser = users.find(function(user){
        return user.email === email;
    });

    if(existingUser){
        alert("Email already registered.");
        return;
    }

    // Create New User
    const newUser = {
        fullName: fullName,
        email: email,
        password: password
    };

    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));

    alert("Account created successfully!");

    window.location.href = "index.html";

});