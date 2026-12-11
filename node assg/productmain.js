import products from "./product.js";


console.log("All Products");

for (let [id, p] of products) {
    console.log(id, p);
}

console.log("Total product entry value");

for (let [id, p] of products) {
    let value = p.price * p.quantity;
    console.log(p.name, value);
}


let total = 0;

for (let [id, p] of products) {
    total = total + (p.price * p.quantity);
}

console.log("Total Value:", total);


products.set(6, {name: "Webcam", price: 1500, quantity: 10});

products.get(1).quantity = 5;


console.log(" products whose quantity is less than 10");

for (let [id, p] of products) {
    if (p.quantity < 10) {
        console.log(p.name, p.quantity);
    }
}

let highest = 0;
let productName = "";

for (let [id, p] of products) {
    let value = p.price * p.quantity;

    if (value > highest) {
        highest = value;
        productName = p.name;
    }
}

console.log("Highest Value Product:", productName);
console.log("highest inventory Value:", highest);