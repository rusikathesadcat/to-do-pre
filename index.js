const items = [
    "Сделать проектную работу",
    "Полить цветы",
    "Пройти туториал по Реакту",
    "Сделать фронт для своего проекта",
    "Прогуляться по улице в солнечный день",
    "Помыть посуду",
];

const toDoElement = document.querySelector(".to-do");

const listElement = toDoElement.querySelector(".to-do__list");
const formElement = toDoElement.querySelector(".to-do__form");
const inputElement = toDoElement.querySelector(".to-do__input");
const templateElement = toDoElement.querySelector("#to-do__item-template");

function loadTasks() {
  const savedTasks = localStorage.getItem("tasks");

  if (savedTasks === null) {
    return items;
  }

  try {
    const parsedTasks = JSON.parse(savedTasks);

    if (
      Array.isArray(parsedTasks) &&
      parsedTasks.every((item) => typeof item === "string")
    ) {
      return parsedTasks;
    }
  } catch (error) {
    return items;
  }

  return items;
}

function createItem(item) {
  const template = document.getElementById("to-do__item-template");
  const clone = template.content.querySelector(".to-do__item").cloneNode(true);
  const textElement = clone.querySelector(".to-do__item-text");
  const deleteButton = clone.querySelector(".to-do__item-button_type_delete");
  const duplicateButton = clone.querySelector(".to-do__item-button_type_duplicate");
  const editButton = clone.querySelector(".to-do__item-button_type_edit");
  textElement.textContent = item;
  deleteButton.addEventListener("click", () => {
    clone.remove();
    saveTasks(getTasksFromDOM());
  });
  duplicateButton.addEventListener("click", () => {
    const itemName = textElement.textContent;
    const newItem = createItem(itemName);
    listElement.prepend(newItem);
    saveTasks(getTasksFromDOM());
  });
  editButton.addEventListener("click", () => {
    textElement.setAttribute("contenteditable", "true");
    textElement.focus();
  });
  textElement.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      textElement.blur();
    }
  });
  textElement.addEventListener("blur", () => {
    textElement.setAttribute("contenteditable", "false");
    const editedText = textElement.textContent.trim();
    if (editedText === "") {
      clone.remove();
    } else {
      textElement.textContent = editedText;
    }
    saveTasks(getTasksFromDOM());
  });
  return clone;
}

function getTasksFromDOM() {
  const itemsNamesElements = listElement.querySelectorAll(".to-do__item-text");
  const tasks = [];
  itemsNamesElements.forEach((itemElement) => {
    tasks.push(itemElement.textContent);
  });
  return tasks;
}

function saveTasks(tasks) {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

formElement.addEventListener("submit", (event) => {
  event.preventDefault();
  const item = inputElement.value.trim();
  if (item === "") {
    return;
  }
  const newItem = createItem(item);
  listElement.prepend(newItem);
  saveTasks(getTasksFromDOM());
  inputElement.value = "";
});
const loadedItems = loadTasks();
loadedItems.forEach((item) => {
  const newItem = createItem(item);
  listElement.append(newItem);
});