const products = [
{ id: 1, name: "Bánh Chưng", price: 150000 },
{ id: 2, name: "Giò Lua", price: 180000 },
{ id: 3, name: "Canh Đào", price: 500000 },
{ id: 4, name: "Mứt Tết", price: 120000 },
{ id: 5, name: "Bao Li Xi", price: 25000 },
{ id: 6, name: "Dưa Hấu Tết", price: 80000 },
];

let productList = document.getElementById("product-list");

for(let i = 0; i < products.length; i++){

    let li = document.createElement("li");
    li.classList.add("product-item");

    li.innerHTML = `
    ${products[i].name} - 
    <span class="price">${products[i].price.toLocaleString()} VND</span>
    <button class="edit-price-btn">Sửa giá</button>

    `;

    productList.appendChild(li);

    // sửa giá
    let editBtn = li.querySelector(".edit-price-btn");

    editBtn.addEventListener("click", function(){

        let newPrice = prompt("Nhập giá mới (VND):");

        if(newPrice !== null && newPrice !== ""){

            let priceSpan = li.querySelector(".price");

            priceSpan.textContent = Number(newPrice).toLocaleString() + " VND";

        }

    });


}