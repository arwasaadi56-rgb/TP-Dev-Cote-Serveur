// function sum(a,b){
//     return a+b;
// }
// console.log(sum(5,10));


// const add=(a,b) => a+b;
// console.log(add(5,6));

let products=[{
    name:"fraise",
    price:100,
    quantity:100,
}, {
    name:"banane",
    price:200,
    quantity:200,
},{
    name:"pomme",
    price:300,
    quantity:300,
}];
products.map(product=>(product.price=product.price + 5 ))
    console.log(products);
    
    products.forEach(products =>{console.log(products.name)});

    const somme= products.reduce((acc, products) => acc = acc + products.price, 0);
    console.log("reduce (somme)", somme);

    const foundproduct = products.find((product)=> product.name === "banane");
    console.log("find(banane)", foundproduct);


    const filteredproducts = products.filter((product)=> product.price > 200);
    console.log("filter(price>200)", filteredproducts);
