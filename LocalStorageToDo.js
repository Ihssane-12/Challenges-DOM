const todoInput = document.getElementById("todo-input");
const addTaskButton = document.getElementById("add-task-btn");
const todoList = document.getElementById("todo-list");

const TODO_STORAGE_KEY = "todo-items";

function readTodos() {
	const storedValue = localStorage.getItem(TODO_STORAGE_KEY);

	if (!storedValue) {
		return [];
	}

	try {
		const parsedValue = JSON.parse(storedValue);
		return Array.isArray(parsedValue) ? parsedValue : [];
	} catch {
		return [];
	}
}

function saveTodos(todos) {
	localStorage.setItem(TODO_STORAGE_KEY, JSON.stringify(todos));
}

function createTaskItem(taskText) {
	const listItem = document.createElement("li");
	listItem.textContent = taskText;

	listItem.addEventListener("click", () => {
		const updatedTodos = readTodos();
		const todoIndex = updatedTodos.indexOf(taskText);

		if (todoIndex > -1) {
			updatedTodos.splice(todoIndex, 1);
			saveTodos(updatedTodos);
		}

		listItem.remove();
	});

	return listItem;
}

function renderTodos() {
	if (!todoList) {
		return;
	}

	todoList.innerHTML = "";
	const todos = readTodos();

	todos.forEach((todo) => {
		todoList.appendChild(createTaskItem(todo));
	});
}

if (todoInput && addTaskButton && todoList) {
	addTaskButton.addEventListener("click", () => {
		const taskText = todoInput.value.trim();

		if (!taskText) {
			return;
		}

		const todos = readTodos();
		todos.push(taskText);
		saveTodos(todos);
		todoInput.value = "";
		todoInput.focus();
		renderTodos();
	});

	renderTodos();
}
