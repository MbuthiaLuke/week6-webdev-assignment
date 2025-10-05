const button = document.getElementById("myButton");

button.onclick = function() {
    alert("Button clicked! - DOM property method ");
};

let btn = document.getElementById("thirdButton");
let output = document.getElementById("output");

btn.addEventListener("click", function(){
    output.textContent = "Button clicked! - addEventListener method\n";
});

// Different event
let input = document.getElementById("inputBox");

// Keydown event
input.addEventListener("keydown", function(){
    console.log("You pressed this key: ", event.key);
});

// focus event
input.addEventListener("focus", function(){
    input.style.backgroundColor = "lightblue";
});

// blur event
input.addEventListener("blur", function(){
    input.style.backgroundColor = "lightyellow";
});

// Dark mode
function toggleTheme(){
    document.body.classList.toggle("dark-theme");
};

// drag & drop
let dragItem = document.getElementById("dragItem")
let dropZone = document.getElementById("dragZone")

dragItem.addEventListener("dragstart", function(event){
    event.dataTransfer.setData("id", event.target.id);
});

dropZone.addEventListener("dragover", function(event){
    event.preventDefault(); // Necessary to allow drop
});

dropZone.addEventListener("drop", function(event){
    event.preventDefault();
    let id = event.dataTransfer.getData("id");
    dropZone.appendChild(document.getElementById(id));
    dropZone.style.backgroundColor = "lightgreen";
}); 

function validateEmail(email){
    let format = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/; // regex pattern
    return format.test(email);
};

function validatePassword(password){
    // Minimum 8 characters, at least one uppercase letter, one lowercase letter, one number and one special character
    let format = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return format.test(password);
}
function validateSignUp(){
    let username = document.getElementById("username").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();

    if (!username || !email || !password) {
        alert("all fields required" );
    return false; // prevent form submission
    };

    if (!validateEmail(email)) {
        alert("Please enter a valid Email address");
        return false;
    };

    if (!validatePassword(password)) {
        alert("Password must be at least 8 characters long and include at least one uppercase letter, one lowercase letter, one number, and one special character.");
        return false;
    };

    alert("Sign-up successful!");
    return true; // allow form submission


};