const openModalButton = document.getElementById("open-modal-btn");
const closeModalButton = document.getElementById("close-modal-btn");
const modalOverlay = document.getElementById("modal-overlay");

function openModal() {
	if (modalOverlay) {
		modalOverlay.classList.add("open");
	}
}

function closeModal() {
	if (modalOverlay) {
		modalOverlay.classList.remove("open");
	}
}

if (openModalButton && closeModalButton && modalOverlay) {
	openModalButton.addEventListener("click", openModal);
	closeModalButton.addEventListener("click", closeModal);

	modalOverlay.addEventListener("click", (event) => {
		if (event.target === modalOverlay) {
			closeModal();
		}
	});
}
