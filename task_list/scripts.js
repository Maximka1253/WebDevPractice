const ICONS = {
    bolt: `images/bolt.svg`,
    edit: `images/edit.svg`,
    delete: `images/delete.svg`,
};

const taskList = document.querySelector(".task_list");
const addBtn = document.querySelector(".add_btn");
const card = document.querySelector(".card");
const form = document.querySelector(".card_form");
const textInput = document.querySelector(".card_input");
const priorityInput = document.getElementById("task-priority");
const cancelBtn = document.querySelector(".btn_secondary");

// Данные (при загрузке список пуст)
let tasks = [];
let nextId = 1;
let editingId = null;

// Карточка задачи
function openCard(task) {
    if (task) {
        editingId = task.id;
        textInput.value = task.text;
        priorityInput.checked = task.priority;
    } else {
        editingId = null;
        textInput.value = "";
        priorityInput.checked = false;
    }
    card.hidden = false;
    textInput.focus();
}

function closeCard() {
    card.hidden = true;
    editingId = null;
}

// Построение списка через DOM
function createIconBtn(src, label, disabled, onClick) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "icon_btn";
    btn.disabled = disabled;
    btn.setAttribute("aria-label", label);

    const img = document.createElement("img");
    img.src = src;
    img.alt = "";
    btn.append(img);

    btn.addEventListener("click", onClick);
    return btn;
}

function createTaskItem(task) {
    const item = document.createElement("li");
    item.className = "task";
    if (task.done) item.classList.add("task_done");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "checkbox";
    checkbox.checked = task.done;
    checkbox.setAttribute("aria-label", "Задача выполнена");
    checkbox.addEventListener("change", () => toggleDone(task.id));
    item.append(checkbox);

    if (task.priority) {
        const bolt = document.createElement("img");
        bolt.className = "bolt";
        bolt.src = ICONS.bolt;            // было "images/bolt.svg"
        bolt.alt = "Высокий приоритет";
        item.append(bolt);
    }

    const text = document.createElement("span");
    text.className = "task_text";
    text.textContent = task.text;
    item.append(text);

    item.append(
        createIconBtn(ICONS.edit, "Редактировать", task.done, ()=> openCard(task)),
        createIconBtn(ICONS.delete,"Удалить", task.done, () => deleteTask(task.id))
    );

    return item;
}

function renderTasks() {
    taskList.replaceChildren(...tasks.map(createTaskItem));
}

// Действия над задачами
function toggleDone(id) {
    const task = tasks.find((t) => t.id === id);
    task.done = !task.done;
    if (task.done && editingId === id) closeCard();
    renderTasks();
}

function deleteTask(id) {
    tasks = tasks.filter((t) => t.id !== id);
    if (editingId === id) closeCard();
    renderTasks();
}

// События
addBtn.addEventListener("click", () => openCard(null));

cancelBtn.addEventListener("click", closeCard);

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const text = textInput.value.trim();
    if (!text) {
        textInput.focus();
        return;
    }
    const priority = priorityInput.checked;

    if (editingId === null) {
        tasks.push({ id: nextId++, text, priority, done: false });
    } else {
        const task = tasks.find((t) => t.id === editingId);
        task.text = text;
        task.priority = priority;
    }

    renderTasks();
    closeCard();
});