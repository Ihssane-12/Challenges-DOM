const tabButtons = Array.from(document.querySelectorAll(".tab-btn"));
const tabPanels = Array.from(document.querySelectorAll(".tab-panel"));

function setActiveTab(tabId) {
	tabButtons.forEach((button) => {
		button.classList.toggle("active", button.dataset.tab === tabId);
	});

	tabPanels.forEach((panel) => {
		panel.classList.toggle("active", panel.id === tabId);
	});
}

if (tabButtons.length > 0 && tabPanels.length > 0) {
	tabButtons.forEach((button) => {
		button.addEventListener("click", () => {
			const tabId = button.dataset.tab;

			if (tabId) {
				setActiveTab(tabId);
			}
		});
	});
}
