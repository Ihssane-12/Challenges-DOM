const changeColorButton = document.getElementById("change-color-btn");

function getRandomChannelValue() {
	return Math.floor(Math.random() * 256);
}

function getRandomRgbColor() {
	const red = getRandomChannelValue();
	const green = getRandomChannelValue();
	const blue = getRandomChannelValue();

	return `rgb(${red}, ${green}, ${blue})`;
}

if (changeColorButton) {
	changeColorButton.addEventListener("click", () => {
		document.body.style.backgroundColor = getRandomRgbColor();
	});
}
