const inputBox = document.getElementById("task");
const addBtn = document.getElementById("btn");
const list = document.getElementById("list");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

renderTodo();

function saveTodo() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

function addTodo() {

    let task = inputBox.value.trim();

    if(task === ""){
        alert("Please enter a task.");
        return;
    }

    todos.push({
        text: task,
        completed: false
    });

    inputBox.value = "";

    saveTodo();
    renderTodo();
}

function renderTodo(){

    list.innerHTML = "";

    todos.forEach((todo,index)=>{

        const li = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = todo.completed;

        checkbox.addEventListener("change",function(){

            todos[index].completed = checkbox.checked;

            saveTodo();
            renderTodo();

        });

        const span = document.createElement("span");
        span.innerText = todo.text;

        if(todo.completed){
            span.classList.add("completed");
        }

        const editBtn = document.createElement("button");
        editBtn.innerText = "Edit";
        editBtn.className = "edit-btn";

        editBtn.addEventListener("click",function(){

            let newTask = prompt("Edit Task",todo.text);

            if(newTask !== null && newTask.trim() !== ""){

                todos[index].text = newTask.trim();

                saveTodo();
                renderTodo();

            }

        });

        const deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click",function(){

            todos.splice(index,1);

            saveTodo();
            renderTodo();

        });

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);

        list.appendChild(li);

    });

}

addBtn.addEventListener("click",addTodo);

inputBox.addEventListener("keypress",function(e){

    if(e.key === "Enter"){
        addTodo();
    }

});