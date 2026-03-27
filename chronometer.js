const stopwatchDisplay = document.getElementById("stopwatch-display");
const startStopwatchButton = document.getElementById("start-stopwatch-btn");
const stopStopwatchButton = document.getElementById("stop-stopwatch-btn");
const resetStopwatchButton = document.getElementById("reset-stopwatch-btn");

let elapsedMilliseconds = 0;
let timerInterval = null;

function formatTime(totalMilliseconds) {
	const minutes = Math.floor(totalMilliseconds / 60000);
	const seconds = Math.floor((totalMilliseconds % 60000) / 1000);
	const milliseconds = totalMilliseconds % 1000;

	const paddedMinutes = String(minutes).padStart(2, "0");
	const paddedSeconds = String(seconds).padStart(2, "0");
	const paddedMilliseconds = String(milliseconds).padStart(3, "0");

	return `${paddedMinutes}:${paddedSeconds}:${paddedMilliseconds}`;
}

function renderStopwatch() {
	if (stopwatchDisplay) {
		stopwatchDisplay.textContent = formatTime(elapsedMilliseconds);
	}
}

if (stopwatchDisplay && startStopwatchButton && stopStopwatchButton && resetStopwatchButton) {
	startStopwatchButton.addEventListener("click", () => {
		if (timerInterval !== null) {
			return;
		}

		timerInterval = setInterval(() => {
			elapsedMilliseconds += 10;
			renderStopwatch();
		}, 10);
	});

	stopStopwatchButton.addEventListener("click", () => {
		if (timerInterval !== null) {
			clearInterval(timerInterval);
			timerInterval = null;
		}
	});

	resetStopwatchButton.addEventListener("click", () => {
		if (timerInterval !== null) {
			clearInterval(timerInterval);
			timerInterval = null;
		}

		elapsedMilliseconds = 0;
		renderStopwatch();
	});

	renderStopwatch();
}
