let inputBar = document.querySelector('#search-input');
const tshirts = document.querySelector('#T-shirts');
const pants = document.querySelector('#Pants');
const shoes = document.querySelector('#Products');


const validValuesPants = ["trousers", "trouser", "pants", "pant", "pantalones", "pantalon"];
const validValuesTshirts = ["t-shirt", "t-shirts", "tshirt", "tshirts", "shirt", "shirts", "remera", "remeras", "camisa", "camisas"]
const validValuesProducts = ["shoe", "shoes", "zapatillas", "zapatilla", "calzado", "tenis","bags", "bag", "backpack", "backpacks", "mochila", "mochilas", "bolso", "handbag"];


inputBar.addEventListener('keydown', function(e) {
    
    //si la tecla es enter tomo el value y lo pongo en minusculas
    if (e.key === 'Enter') {
        let value = e.target.value;
        let validValue = value.toLowerCase();

        //comparo valor en minuscula con algun resultado valido de las opciones que tengo
        //si la palabra fue alguna relacionada con remeras
        if (validValuesTshirts.includes(validValue) ){
            tshirts.scrollIntoView();
        }
        //si la palabra fue alguna relacionada con pantalones
        if (validValuesPants.includes(validValue) ){
            pants.scrollIntoView();
        }
        //si la palabra fue alguna relacionada con otro producto
        if (validValuesProducts.includes(validValue) ){
            shoes.scrollIntoView();
        }
    }
})