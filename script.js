let cart = [];

function addToCart(product) {
    cart.push(product);
    alert(product + " added to cart!");
}

function orderWhatsApp() {
    let message = "Order: " + cart.join(", ");
    window.open("https://wa.me/923312298149?text=" + encodeURIComponent(message));
}

function scrollToProducts() {
    document.getElementById("products").scrollIntoView({behavior:"smooth"});
}
function orderWhatsApp() {
    let msg = "Hello, I want to order chocolates from ZAIBO FRIENDS: " + cart.join(", ");
    window.open("https://wa.me/923312298149?text=" + encodeURIComponent(msg));
}