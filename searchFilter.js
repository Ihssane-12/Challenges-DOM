const nameFilterInput = document.getElementById("name-filter-input");
const nameListItems = Array.from(document.querySelectorAll("#name-list li"));

if (nameFilterInput && nameListItems.length > 0) {
	nameFilterInput.addEventListener("input", () => {
		const query = nameFilterInput.value.trim().toLowerCase();

		nameListItems.forEach((item) => {
			const nameText = item.textContent ? item.textContent.toLowerCase() : "";
			const isMatch = nameText.includes(query);
			item.style.display = isMatch ? "list-item" : "none";
		});
	});
}
