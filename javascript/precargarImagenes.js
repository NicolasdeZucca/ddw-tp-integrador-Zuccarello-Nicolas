const img = [
    "./imgs/index/Bags/Travel-bag.webp",
     "./imgs/index/Bags/Outdoor.webp",
     "./imgs/index/Bags/Packing-Cubes.webp",
     "./imgs/index/Shoes/shoes-1.avif",
     "./imgs/index/T-shirts/products1.avif",
     "./imgs/index/Trousers/products-9.jpg",


];





function loadProductImages(images) {
    const container = document.querySelector('.products-container');
    const cards     = container.querySelectorAll(".card-product");

    cards.forEach((card, index) => {
        const imgIndex = index % images.length;
        card.style.backgroundImage = `url('${images[imgIndex]}')`;

        card.style.backgroundRepeat = 'no-repeat'
        card.style.backgroundSize = 'cover'
        card.style.backgroundPosition = 'center'
    });
}


    

loadProductImages(img)