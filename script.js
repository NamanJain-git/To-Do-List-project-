const inputBox = document.querySelector("#input-box");
const addBtn = document.querySelector("#addBtn");
const todoList = document.querySelector("#todolist__ul");

let editTodo = null;

// adding event to Add btn 
addBtn.addEventListener('click', addTodo = () => {
    const inputText = inputBox.value.trim();
    // for empty todo list 
    if (inputText.length <= 0) {
        alert("You must add something in To-do")
        return false;
    }

    if (addBtn.value === "Edit") {
        editTodo.target.previousElementSibling.innerHTML = inputText;
        editLocalTodos(inputText);
        addBtn.value = "Add";
        inputBox.value = "";
    }
    else {
        // creating paragraph and list item 
        const li = document.createElement("li");
        const p = document.createElement("p");
        p.innerHTML = inputText;
        li.appendChild(p);

        // creating edit btn 
        const editBtn = document.createElement("button");
        editBtn.innerText = "Edit";
        editBtn.classList.add("todo__Btns", "todo_editBtn");
        li.appendChild(editBtn);

        // creating delete btn 
        const deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Remove";
        deleteBtn.classList.add("todo__Btns", "todo_deleteBtn");
        li.appendChild(deleteBtn);

        todoList.appendChild(li);
        inputBox.value = "";

        saveLocalTodos(inputText);
    }
});

// function for update todo 
todoList.addEventListener('click', updateTodo = (e) => {
    // console.log(e.target.innerHTML);
    if (e.target.innerHTML === "Remove") {
        // console.log(e.target.parentElement);
        todoList.removeChild(e.target.parentElement);
        deleteLocalTodos(e.target.parentElement);
    }

    if (e.target.innerHTML === "Edit") {
        inputBox.value = e.target.previousElementSibling.innerHTML;
        inputBox.focus();
        addBtn.value = "Edit";
        editTodo = e;
    }
});

const saveLocalTodos = (todo) => {
    let todos;
    if (localStorage.getItem("todos") === null) {
        todos = [];
    }
    else {
        todos = JSON.parse(localStorage.getItem("todos"));
    }
    todos.push(todo);
    localStorage.setItem("todos", JSON.stringify(todos));
    // console.log(todos);
}

const getLocalTodos = () => {
    let todos;
    if (localStorage.getItem("todos") === null) {
        todos = [];
    }
    else {
        todos = JSON.parse(localStorage.getItem("todos"));
        todos.forEach(todo => {
            // creating paragraph and list item 
            const li = document.createElement("li");
            const p = document.createElement("p");
            p.innerHTML = todo;
            li.appendChild(p);

            // creating edit btn 
            const editBtn = document.createElement("button");
            editBtn.innerText = "Edit";
            editBtn.classList.add("todo__Btns", "todo_editBtn");
            li.appendChild(editBtn);

            // creating delete btn 
            const deleteBtn = document.createElement("button");
            deleteBtn.innerText = "Remove";
            deleteBtn.classList.add("todo__Btns", "todo_deleteBtn");
            li.appendChild(deleteBtn);

            todoList.appendChild(li);
        });
    }
}

document.addEventListener('DOMContentLoaded', getLocalTodos);

const deleteLocalTodos = (todo)=>{
    let todos;
    if (localStorage.getItem("todos") === null) {
        todos = [];
    }
    else {
        todos = JSON.parse(localStorage.getItem("todos"));
    }
    let todoText= todo.children[0].innerHTML;
    let todoIndex = todos.indexOf(todoText);
    // Array function: slice / splice
    todos.splice(todoIndex,1);
    localStorage.setItem("todos",JSON.stringify(todos))
    console.log(todoIndex);
}

const editLocalTodos=(todo)=>{
    let todos =JSON.parse(localStorage.getItem("todos"));
    let todoIndex = todos.indexOf(todo);
    todos[todoIndex] = inputBox.value;
    localStorage.setItem("todos",JSON.stringify(todos));
}