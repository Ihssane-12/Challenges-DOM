const liveInput = document.getElementById("live-input");
const liveOutput = document.getElementById("live-output");

if (liveInput && liveOutput) {
	liveInput.addEventListener("input", (event) => {
		const target = event.target;

		if (target instanceof HTMLInputElement) {
			liveOutput.textContent = target.value;
		}
	});
}
