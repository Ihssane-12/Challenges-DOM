const quotes = [
	"The best way to get started is to quit talking and begin doing.",
	"Success is the sum of small efforts repeated day in and day out.",
	"Do not wait for opportunity. Create it.",
	"Believe you can and you are halfway there.",
	"Great things are done by a series of small things brought together."
];

const quoteButton = document.getElementById("quote-btn");
const quoteOutput = document.getElementById("quote-output");

if (quoteButton && quoteOutput) {
	quoteButton.addEventListener("click", () => {
		const randomIndex = Math.floor(Math.random() * quotes.length);
		quoteOutput.textContent = quotes[randomIndex];
	});
}
