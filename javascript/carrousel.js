
function createCarousel(selector, images, hoverImages) {
    const root = document.querySelector(selector);
    if (!root) return;

    const btnNext = root.querySelector('.next');
    const btnPrev = root.querySelector('.prev');
    const cards   = root.querySelectorAll('.card');

    let startIndex = 0;

    function renderizarCarousel() {
        for (let i = 0; i < cards.length; i++) {
            const imgIndex = (startIndex + i) % images.length; // 1 % 8 = 1/ 2 % 8 = 2/ 8 % 8 = 0

            const card = cards[i];

            // Imagen actual
            card.dataset.imageIndex = imgIndex; // guardo el valor para coincidirlo con el hover y volver a la imagen original
            card.style.backgroundImage = `url('${images[imgIndex]}')`;

            card.style.backgroundRepeat = 'no-repeat'// background-repeat: no-repeat;
            card.style.backgroundSize = 'cover'// background-size: cover;
            card.style.backgroundPosition = 'center'// background-position: center;

        }
    }

    function setearHover() {
        cards.forEach(card => {
            card.addEventListener("mouseenter", () => {
                //Tomo el valor guardado en dataset y seteo ese index como hover
                const imgIndex = Number(card.dataset.imageIndex); 
                card.style.backgroundImage = `url('${hoverImages[imgIndex]}')`;
            });
            
            card.addEventListener("mouseleave", () => {
                //Tomo el valor guardado en dataset y seteo la imagen original
                const imgIndex = Number(card.dataset.imageIndex);
                card.style.backgroundImage = `url('${images[imgIndex]}')`;
            });
        });
    }

   
    renderizarCarousel();
    setearHover();

    btnNext.addEventListener('click', () => {
        startIndex = (startIndex + 1) % images.length;
        renderizarCarousel();
    });

    btnPrev.addEventListener('click', () => {
        startIndex = (startIndex - 1 + images.length) % images.length;
        renderizarCarousel();
    });
}

createCarousel('.shirts-carrousel',
    [
        "./imgs/index/T-shirts/products1.avif",
        "./imgs/index/T-shirts/products2.avif",
        "./imgs/index/T-shirts/products3.avif",
        "./imgs/index/T-shirts/products4.avif",
        "./imgs/index/T-shirts/products5.avif",
        "./imgs/index/T-shirts/products6.avif",
        "./imgs/index/T-shirts/products7.avif",
        "./imgs/index/T-shirts/products8.avif",
        "./imgs/index/T-shirts/products9.avif",
        "./imgs/index/T-shirts/products10.avif",
    ],
    [
        "./imgs/index/T-shirts/products1-hover.avif",
        "./imgs/index/T-shirts/products2-hover.avif",
        "./imgs/index/T-shirts/products3-hover.avif",
        "./imgs/index/T-shirts/products4-hover.avif",
        "./imgs/index/T-shirts/products5-hover.avif",
        "./imgs/index/T-shirts/products6-hover.avif",
        "./imgs/index/T-shirts/products7-hover.avif",
        "./imgs/index/T-shirts/products8-hover.avif",
        "./imgs/index/T-shirts/products9-hover.avif",
        "./imgs/index/T-shirts/products10-hover.avif",
    ]
);

createCarousel('.trousers-carrousel', 
    [
        "./imgs/index/Trousers/products-1.avif",
        "./imgs/index/Trousers/products-2.avif",
        "./imgs/index/Trousers/products-3.avif",
        "./imgs/index/Trousers/products-4.jpg",
        "./imgs/index/Trousers/products-5.jpg",
        "./imgs/index/Trousers/products-6.jpg",
        "./imgs/index/Trousers/products-7.jpg",
        "./imgs/index/Trousers/products-8.avif",
        "./imgs/index/Trousers/products-9.jpg",
    ],
    [
        "./imgs/index/Trousers/products-1-hover.avif",
        "./imgs/index/Trousers/products-2-hover.jpg",
        "./imgs/index/Trousers/products-3-hover.avif",
        "./imgs/index/Trousers/products-4-hover.jpg",
        "./imgs/index/Trousers/products-5-hover.jpg",
        "./imgs/index/Trousers/products-6-hover.jpg",
        "./imgs/index/Trousers/products-7-hover.jpg",
        "./imgs/index/Trousers/products-8-hover.avif",
        "./imgs/index/Trousers/products-9-hover.jpg",
    ]
)