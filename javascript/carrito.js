const carritoBtn = document.querySelector("#carrito");
const cartContainer = document.querySelector("#cart-container");
const cartOverlay = document.querySelector("#cart-overlay");
const cartCloseBtn = document.querySelector(".btn-close-cart");

// console.log(carritoBtn)

carritoBtn.addEventListener("click", () => {
    cartContainer.classList.toggle("open");
    cartOverlay.classList.toggle("open");
});


cartOverlay.addEventListener("click", () => {
    cartContainer.classList.remove("open");
    cartOverlay.classList.remove("open");
});


cartCloseBtn.addEventListener("click", () => {
    cartContainer.classList.remove("open");
    cartOverlay.classList.remove("open");
});


