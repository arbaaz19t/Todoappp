let todoList = JSON.parse(localStorage.getItem("todoList")) || [

];

DisplayItems();

// SAVE TO LOCAL STORAGE
function saveToLocalStorage() {
    localStorage.setItem("todoList", JSON.stringify(todoList));
}

// ADD TODO
function addtodO() {
    let inputElement = document.querySelector('#inputbox');
    let DateElement = document.querySelector('#todo-date');

    let todoItem = inputElement.value;
    let todoDate = DateElement.value;

    if (todoItem === '' || todoDate === '') {
        alert("Please enter todo and date");
        return;
    }

    todoList.push({ item: todoItem, dueDate: todoDate });

    saveToLocalStorage();

    inputElement.value = '';
    DateElement.value = '';
    DisplayItems();
}

// DISPLAY TODOS
function DisplayItems() {
    let containerElement = document.querySelector(".todo-container");
    let newHtml = '';

    for (let i = 0; i < todoList.length; i++) {
        let { item, dueDate } = todoList[i];

        newHtml += `
            <span>${item}</span>
            <span>${dueDate}</span>
            <button class="deletbtn" onclick="
                todoList.splice(${i},1);
                saveToLocalStorage();
                DisplayItems();
            ">Delete</button>
        `;
    }

    containerElement.innerHTML = newHtml;
}
