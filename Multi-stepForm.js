const formSteps = Array.from(document.querySelectorAll(".form-step"));
const nextStepButton = document.getElementById("next-step-btn");
const prevStepButton = document.getElementById("prev-step-btn");

let currentStepIndex = 0;

function updateFormSteps() {
	formSteps.forEach((step, index) => {
		step.classList.toggle("active", index === currentStepIndex);
	});

	if (prevStepButton) {
		prevStepButton.disabled = currentStepIndex === 0;
	}

	if (nextStepButton) {
		nextStepButton.disabled = currentStepIndex === formSteps.length - 1;
	}
}

if (formSteps.length > 0 && nextStepButton && prevStepButton) {
	nextStepButton.addEventListener("click", () => {
		if (currentStepIndex < formSteps.length - 1) {
			currentStepIndex += 1;
			updateFormSteps();
		}
	});

	prevStepButton.addEventListener("click", () => {
		if (currentStepIndex > 0) {
			currentStepIndex -= 1;
			updateFormSteps();
		}
	});

	updateFormSteps();
}
