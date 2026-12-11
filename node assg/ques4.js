const products = new Map();

products.set("Laptop", 50000);
products.set("Mobile", 20000);
products.set("Mouse", 500);
products.set("Keyboard", 1000);
products.set("Monitor", 12000);

products.set("Microphone",2500)
console.log("After adding a new product",products)

products.set("Keyboard",1500)

for(let[name,price]of products){
    console.log("Product:",name)
    console.log("price:",price)
}