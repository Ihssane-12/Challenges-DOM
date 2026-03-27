const toggleThemeButton = document.getElementById("toggle-theme-btn");
const themeCard = document.getElementById("theme-card");

if (toggleThemeButton && themeCard) {
	toggleThemeButton.addEventListener("click", () => {
		themeCard.classList.toggle("dark-mode");
		themeCard.classList.toggle("light-mode");
	});
}
