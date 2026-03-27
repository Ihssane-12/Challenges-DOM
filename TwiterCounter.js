const tweetText = document.getElementById("tweet-text");
const tweetCount = document.getElementById("tweet-count");
const maxChars = 280;

if (tweetText && tweetCount) {
	tweetText.addEventListener("input", () => {
		const currentLength = tweetText.value.length;
		tweetCount.textContent = `${currentLength} / ${maxChars}`;
		tweetCount.classList.toggle("limit-exceeded", currentLength > maxChars);
	});
}
