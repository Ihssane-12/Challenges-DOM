const scrollProgressFill = document.getElementById("scroll-progress-fill");

function updateScrollProgress() {
	if (!scrollProgressFill) {
		return;
	}

	const scrollTop = window.scrollY;
	const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
	const progress = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;

	scrollProgressFill.style.width = `${progress}%`;
}

window.addEventListener("scroll", updateScrollProgress);
window.addEventListener("resize", updateScrollProgress);

updateScrollProgress();
