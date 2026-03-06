console.log("hello world");

let todos = [
    { id: 0, name: "chơi game", isDone: true },
    { id: 1, name: "nghe nhạc", isDone: false },
    { id: 2, name: "xem phim", isDone: true },
];

// READ
const renderData = () => {

    let listElement = document.getElementsByClassName("listMenu")[0];

    listElement.innerHTML = "";

    todos.forEach((todo) => {

        let itemElement = document.createElement("li");

        itemElement.innerHTML = `
        <div>
            ${todo.name}
            <button onclick="handleUpdateTodo(${todo.id})">Chỉnh sửa</button>
            <button onclick="handleDeleteTodo(${todo.id})">Delete</button>
        </div>
        `;

        listElement.appendChild(itemElement);

    });

};

renderData();


// CREATE
const handleAddTodo = () => {

    let inputElement = document.getElementById("input_todo");

    let newName = inputElement.value;

    if (newName === "") {
        alert("Vui lòng nhập công việc");
        return;
    }

    let newTodo = {
        id: Date.now(),
        name: newName,
        isDone: false,
    };

    todos.push(newTodo);

    renderData();

    inputElement.value = "";

};


// EVENT BUTTON ADD
let buttonAddElement = document.getElementById("btn_add");

buttonAddElement.addEventListener("click", handleAddTodo);


// ENTER KEY
let inputElement = document.getElementById("input_todo");

inputElement.addEventListener("keydown", (e) => {

    if (e.key === "Enter") {
        handleAddTodo();
    }

});


// UPDATE
const handleUpdateTodo = (idTodo) => {

    let newName = prompt("Nhập tên công việc mới:");

    if (newName === null || newName === "") return;

    let todo = todos.find((t) => t.id === idTodo);

    if (todo) {
        todo.name = newName;
    }

    renderData();

};


// DELETE
const handleDeleteTodo = (idTodo) => {

    let confirmDelete = confirm("Bạn có chắc muốn xóa?");

    if (!confirmDelete) return;

    todos = todos.filter((todo) => todo.id !== idTodo);

    renderData();

};