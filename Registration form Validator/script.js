// Regex patterns
const userRegex = /^[a-zA-Z0-9]{5,15}$/;
const passRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/;
const phoneRegex = /^\+234\d{10}$/;

// Elements
const username = document.getElementById("username");
const password = document.getElementById("password");
const phone = document.getElementById("phone");

const userMsg = document.getElementById("userMsg");
const passMsg = document.getElementById("passMsg");
const phoneMsg = document.getElementById("phoneMsg");

const submitBtn = document.getElementById("submitBtn");

// Validation function
function validateForm(){

    let uValid = userRegex.test(username.value);
    let pValid = passRegex.test(password.value);
    let phValid = phoneRegex.test(phone.value);

    // Username validation
    if(username.value === ""){
        userMsg.textContent = "";
    }else if(uValid){
        userMsg.textContent = "Valid username";
        userMsg.className = "msg valid";
    }else{
        userMsg.textContent = "5–15 letters/numbers only";
        userMsg.className = "msg invalid";
    }

    // Password validation
    if(password.value === ""){
        passMsg.textContent = "";
    }else if(pValid){
        passMsg.textContent = "Strong password";
        passMsg.className = "msg valid";
    }else{
        passMsg.textContent =
        "Min 8 chars, 1 uppercase, 1 number, 1 symbol";
        passMsg.className = "msg invalid";
    }

    // Phone validation
    if(phone.value === ""){
        phoneMsg.textContent = "";
    }else if(phValid){
        phoneMsg.textContent = "Valid Nigerian number";
        phoneMsg.className = "msg valid";
    }else{
        phoneMsg.textContent = "Must be +234 followed by 10 digits";
        phoneMsg.className = "msg invalid";
    }

    // Enable button only if all valid
    if(uValid && pValid && phValid){
        submitBtn.disabled = false;
    }else{
        submitBtn.disabled = true;
    }
}

// Live validation (DOM events)
username.addEventListener("input", validateForm);
password.addEventListener("input", validateForm);
phone.addEventListener("input", validateForm);

submitBtn.addEventListener("click", function(){
    alert("Registration Successful!");
});
