const products = [
{ id: 1, name: "Bánh Chưng", price: 150000 },
{ id: 2, name: "Giò Lua", price: 180000 },
{ id: 3, name: "Canh Đào", price: 500000 },
{ id: 4, name: "Mứt Tết", price: 120000 },
{ id: 5, name: "Bao Li Xi", price: 25000 },
{ id: 6, name: "Dưa Hấu Tết", price: 80000 },
];
let form = document.getElementById("product-form");

form.addEventListener("submit", function(e){

    e.preventDefault();

    let name = document.getElementById("product-name").value;
    let price = document.getElementById("product-price").value;

    let li = document.createElement("li");
    li.classList.add("product-item");

    li.innerHTML = `
    ${name} - ${price} VNĐ
    <button class="delete-btn">Xóa</button>
    `;

    document.getElementById("product-list").appendChild(li);

    // bắt sự kiện nút xóa
    let deleteBtn = li.querySelector(".delete-btn");

    deleteBtn.addEventListener("click", function(){

        let check = confirm("Bạn có chắc muốn xóa sản phẩm này?");

        if(check){
            li.remove();
        }

    });

    // xóa input
    document.getElementById("product-name").value = "";
    document.getElementById("product-price").value = "";

});