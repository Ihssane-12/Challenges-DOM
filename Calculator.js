const firstInput = document.getElementById("calc-first");
const secondInput = document.getElementById("calc-second");
const addButton = document.getElementById("calc-add");
const subtractButton = document.getElementById("calc-subtract");
const multiplyButton = document.getElementById("calc-multiply");
const divideButton = document.getElementById("calc-divide");
const resultElement = document.getElementById("calc-result");

function getInputNumbers() {
	if (!firstInput || !secondInput) {
		return null;
	}

	const firstValue = Number(firstInput.value);
	const secondValue = Number(secondInput.value);

	if (Number.isNaN(firstValue) || Number.isNaN(secondValue)) {
		return null;
	}

	return { firstValue, secondValue };
}

function showResult(text) {
	if (resultElement) {
		resultElement.textContent = text;
	}
}

function setupOperation(button, operation) {
	if (!button) {
		return;
	}

	button.addEventListener("click", () => {
		const values = getInputNumbers();

		if (!values) {
			showResult("Result: Please enter valid numbers");
			return;
		}

		const result = operation(values.firstValue, values.secondValue);
		showResult(`Result: ${result}`);
	});
}

setupOperation(addButton, (a, b) => a + b);
setupOperation(subtractButton, (a, b) => a - b);
setupOperation(multiplyButton, (a, b) => a * b);
setupOperation(divideButton, (a, b) => {
	if (b === 0) {
		return "Cannot divide by zero";
	}

	return a / b;
});
