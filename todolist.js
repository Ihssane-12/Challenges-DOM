const todoInput = document.getElementById("todo-input");
const addTaskButton = document.getElementById("add-task-btn");
const todoList = document.getElementById("todo-list");

function createTaskItem(taskText) {
	const listItem = document.createElement("li");
	listItem.textContent = taskText;

	listItem.addEventListener("click", () => {
		listItem.remove();
	});

	return listItem;
}

if (todoInput && addTaskButton && todoList) {
	addTaskButton.addEventListener("click", () => {
		const taskText = todoInput.value.trim();

		if (!taskText) {
			return;
		}

		todoList.appendChild(createTaskItem(taskText));
		todoInput.value = "";
		todoInput.focus();
	});
}
