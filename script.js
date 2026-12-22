
let from = document.getElementById("loginForm");


let email = document.getElementById("email");

let password = document.getElementById("password");

let message = document.getElementById("message");

from.addEventListener("submit", function(event) {

    event.preventDefault();
    if( email.value === "")  {
        message.textContent =" please enter your email ";
    }

    else if(password.value ==="") {
        message.textContent = " please enter your password"
     }
     else {
        message.textContent = "Login successful";
     } 
     
    
})

