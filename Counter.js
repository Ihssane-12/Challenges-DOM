const counterValueElement = document.getElementById("counter-value");
const incrementButton = document.getElementById("increment-btn");
const decrementButton = document.getElementById("decrement-btn");
const resetButton = document.getElementById("reset-btn");

let count = 0;

function renderCount() {
	if (counterValueElement) {
		counterValueElement.textContent = String(count);
	}
}

if (incrementButton) {
	incrementButton.addEventListener("click", () => {
		count += 1;
		renderCount();
	});
}

if (decrementButton) {
	decrementButton.addEventListener("click", () => {
		if (count > 0) {
			count -= 1;
			renderCount();
		}
	});
}

if (resetButton) {
	resetButton.addEventListener("click", () => {
		count = 0;
		renderCount();
	});
}

renderCount();
