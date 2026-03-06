const products = [
{ id: 1, name: "Bánh Chưng", price: 150000 },
{ id: 2, name: "Giò Lua", price: 180000 },
{ id: 3, name: "Canh Đào", price: 500000 },
{ id: 4, name: "Mứt Tết", price: 120000 },
{ id: 5, name: "Bao Li Xi", price: 25000 },
{ id: 6, name: "Dưa Hấu Tết", price: 80000 },
];
let form = document.getElementById("product-form");

form.addEventListener("submit", (e)=>{

    e.preventDefault();

    let name = document.getElementById("product-name").value;
    let price = document.getElementById("product-price").value;

    let newProduct = {
        name: name,
        price: price
    };

    let li = document.createElement("li");
    li.classList.add("product-item");

    li.innerHTML = `${newProduct.name} - ${newProduct.price} VNĐ`;

    let productList = document.getElementById("product-list");

    productList.appendChild(li);

    document.getElementById("product-name").value = "";
    document.getElementById("product-price").value = "";

});