const products = [
{ id: 1, name: "Bánh Chưng", price: 150000 },
{ id: 2, name: "Giò Lua", price: 180000 },
{ id: 3, name: "Canh Đào", price: 500000 },
{ id: 4, name: "Mứt Tết", price: 120000 },
{ id: 5, name: "Bao Li Xi", price: 25000 },
{ id: 6, name: "Dưa Hấu Tết", price: 80000 },
];
// truy xuất phần tử product-list
let listProduct=document.getElementById("product-list");
console.log(listProduct);
// duyệt qua  mảng products
for(let i=0;i<products.length;i++){
   let div=document.createElement("div");
   div.classList.add("product");

div.innerHTML=`${products[i].name} - ${products[i].price} VNĐ`
// chèn vào html
listProduct.appendChild(div);
}