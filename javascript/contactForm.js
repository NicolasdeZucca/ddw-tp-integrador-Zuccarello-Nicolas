
const linkContactForm = document.querySelector('#contactForm');
const contenedor  = document.querySelector("#contact-container");
const overlay     = document.querySelector("#contact-overlay");


linkContactForm.addEventListener("click", function(){
    contenedor.classList.toggle("open");
    statusMsg.textContent = "";
    overlay.classList.toggle("open");
});


overlay.addEventListener("click", () => {
    contenedor.classList.remove("open");
    overlay.classList.remove("open");
});


// Validaciones de formulario: 

const form = document.querySelector("#form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#txt-area-msg");
const statusMsg = document.querySelector("#show-msg");


form.addEventListener("submit", function(e) {
    e.preventDefault(); 
    let isValid = true;

   
    // validar nombre
    if (nameInput.value.trim() === "") {
        showError(nameInput, "El nombre no puede estar vacío.");
        isValid = false;
    }else if(nameInput.value.length < 3){
        showError(nameInput, "El nombre debe contener al menos 3 caracteres.");
        isValid = false;
    }else{
        
        showSuccessMsg(nameInput)
    }

    // validar email
    if (!validateEmail(emailInput.value.trim())) {
        showError(emailInput, "Ingresa un email valido.");
        isValid = false;
    }else{
        showSuccessMsg(emailInput)
    }

    // validar mensaje
    if (messageInput.value.trim().length < 5) {
        showError(messageInput, "El mensaje debe tener al menos 5 caracteres.");
        isValid = false;
    }else{
        showSuccessMsg(messageInput)
    }

    if (!isValid) return;

    // todo OK
    statusOk()
    
});

// mostrar errores
function showError(input, message) {
    statusMsg.textContent = message;
    input.classList.add("error");
}

function showSuccessMsg(input){
    input.classList.remove("error");
    input.classList.add("success");
}

function statusOk() {
    nameInput.classList.remove("success");
    emailInput.classList.remove("success");
    messageInput.classList.remove("success");
    statusMsg.style.color = "green";
    statusMsg.textContent = "Mensaje enviado correctamente";

    form.reset();
}

// Regex de email
function validateEmail(email) {
    // Regex lo vimos en clase de Algortimos y Estructuras :) 
    // REGEX: (una o más letras sin espacios ni @) @ (una o más letras sin espacios ni @) . (una o más letras sin espacios ni @)
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

