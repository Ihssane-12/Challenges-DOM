const stars = Array.from(document.querySelectorAll("#star-list .star"));
const ratingOutput = document.getElementById("rating-output");

let savedRating = 0;

function paintStars(value) {
	stars.forEach((star, index) => {
		star.classList.toggle("active", index < value);
	});
}

if (stars.length > 0 && ratingOutput) {
	stars.forEach((star) => {
		star.addEventListener("mouseenter", () => {
			const hoverValue = Number(star.dataset.value);
			paintStars(hoverValue);
		});

		star.addEventListener("click", () => {
			savedRating = Number(star.dataset.value);
			paintStars(savedRating);
			ratingOutput.textContent = `Selected rating: ${savedRating}`;
		});

		star.addEventListener("keydown", (event) => {
			if (event.key === "Enter" || event.key === " ") {
				event.preventDefault();
				savedRating = Number(star.dataset.value);
				paintStars(savedRating);
				ratingOutput.textContent = `Selected rating: ${savedRating}`;
			}
		});
	});

	const starList = document.getElementById("star-list");

	if (starList) {
		starList.addEventListener("mouseleave", () => {
			paintStars(savedRating);
		});
	}

	paintStars(savedRating);
}
