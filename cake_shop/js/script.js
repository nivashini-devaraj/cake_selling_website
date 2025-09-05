const defaultcart=[
    {id: 6, name: "White Forest ", qty:1, cost: 800, image: "images/CAKE F5.jpg"},
    {id: 2, name: "Blueberry Cake", qty:1, cost: 800, image: "images/bd cake2.jpg"}
];
let shoppingcart = [];


function addtocart(newItem) {
    showModal();
    const existingItem = shoppingcart.find(item => item.id === newItem.id);
    if (existingItem) {
        existingItem.qty += newItem.qty || 1;
    } else {
        shoppingcart.push({
        ...newItem,
        qty: newItem.qty || 1   
        });
    }
    saveCart();
    displaycart();
}

function displaycart(){

    const cartContainer = document.getElementById("display");
    cartContainer.innerHTML = ""; 

    const total =document.getElementById('total')
    let grandTotal = 0;

    if (shoppingcart.length === 0) {
        total.innerHTML = "Grand Total: ₹0";
        cartContainer.innerHTML = "<p>Your cart is empty</p>";
        return; 
    }

    shoppingcart.forEach(item => {
        const div = document.createElement("div");
        div.className = "cart-items";

        const subtotal = item.qty * item.cost;
        grandTotal += subtotal;

        div.innerHTML = `
        <img src="${item.image}" class="cart-image" alt="${item.name}">
        <div class="cart-item-innerflex">
            <h4>${item.name}</h4>
            <div class="cart-qty">
                <button class="qty-btn" onclick="decrementQty(${item.id})">-</button>
                <span class="qty-number">${item.qty}</span>
                <button class="qty-btn" onclick="incrementQty(${item.id})">+</button>
            </div>
           
        </div>
        <div class="cart-item-innerflex">
            <p>Cost: ₹${item.cost * item.qty}</p>
            <button class="remove-btn" onclick="removeitem(${item.id})">Remove</button>
            <button type="button" class="cart-btn" onclick="">Buy Now</button>
        </div>
        `;

        cartContainer.appendChild(div);
    });
     total.innerHTML = `${grandTotal}`;
}
shoppingcart = loadCart();
displaycart();

function removeitem(id){
    const index = shoppingcart.findIndex(item => item.id === id);
    if (index > -1) {
        shoppingcart.splice(index, 1);
    }
    saveCart();
    displaycart();
    console.log("Stored cart:", localStorage.getItem("shoppingcart"));

}

function removeall(){
    shoppingcart.length = 0;
    shoppingcart = [];
    saveCart();
    displaycart();
    console.log("Stored cart:", localStorage.getItem("shoppingcart"));

}

function incrementQty(id) {
    const item = shoppingcart.find(i => i.id === id);
    if (item) {
        item.qty++;
        saveCart();
        displaycart();
    }
}

function decrementQty(id) {
    const item = shoppingcart.find(i => i.id === id);
    if (item && item.qty > 1) {
        item.qty--;
    } else if (item && item.qty === 1) {
        removeitem(id);
    }
    saveCart();
    displaycart();
}


function saveCart() {
     localStorage.setItem("shoppingcart", JSON.stringify(shoppingcart));
}

function loadCart() {
    const storedCart = localStorage.getItem("shoppingcart");
    console.log("Stored cart:", localStorage.getItem("shoppingcart"));

    if (storedCart !== null) {
        return JSON.parse(storedCart); 
    } else {
        localStorage.setItem("shoppingcart", JSON.stringify(defaultcart));
        return defaultcart;
    }
}

function showModal() {
    const modal = document.getElementById("cartModal");
    modal.style.display = "flex";

    setTimeout(() => {
        modal.style.display = "none";
    }, 2000);
}

function closeModal() {
    document.getElementById("cartModal").style.display = "none";
}

function showPaymentModal(event) {
    event.preventDefault();
    const modal = document.getElementById("paymentModal");
    modal.style.display = "flex";

    setTimeout(() => {
        modal.style.display = "none";
    }, 2000);
}
