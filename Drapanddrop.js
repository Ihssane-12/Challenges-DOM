const draggableItems = Array.from(document.querySelectorAll(".dnd-item"));
const dropColumns = Array.from(document.querySelectorAll(".dnd-column"));

draggableItems.forEach((item) => {
	item.addEventListener("dragstart", (event) => {
		if (event.dataTransfer) {
			event.dataTransfer.setData("text/plain", item.id);
			event.dataTransfer.effectAllowed = "move";
		}
	});
});

dropColumns.forEach((column) => {
	column.addEventListener("dragover", (event) => {
		event.preventDefault();
		column.classList.add("drag-over");
	});

	column.addEventListener("dragleave", () => {
		column.classList.remove("drag-over");
	});

	column.addEventListener("drop", (event) => {
		event.preventDefault();
		column.classList.remove("drag-over");

		if (!event.dataTransfer) {
			return;
		}

		const itemId = event.dataTransfer.getData("text/plain");
		const draggedItem = document.getElementById(itemId);

		if (draggedItem && draggedItem.classList.contains("dnd-item")) {
			column.appendChild(draggedItem);
		}
	});
});
