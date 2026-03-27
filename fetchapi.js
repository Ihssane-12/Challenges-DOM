const loadUsersButton = document.getElementById("load-users-btn");
const usersStatus = document.getElementById("users-status");
const userCardsContainer = document.getElementById("user-cards");

function setUsersStatus(message) {
	if (usersStatus) {
		usersStatus.textContent = message;
	}
}

function renderUserCards(users) {
	if (!userCardsContainer) {
		return;
	}

	userCardsContainer.innerHTML = "";

	users.forEach((user) => {
		const card = document.createElement("div");
		card.className = "user-card";
		card.innerHTML = `
			<h4>${user.name}</h4>
			<p><strong>Email:</strong> ${user.email}</p>
			<p><strong>Phone:</strong> ${user.phone}</p>
			<p><strong>Company:</strong> ${user.company.name}</p>
		`;
		userCardsContainer.appendChild(card);
	});
}

async function loadUsers() {
	setUsersStatus("Loading users...");

	try {
		const response = await fetch("https://jsonplaceholder.typicode.com/users");

		if (!response.ok) {
			throw new Error("Could not fetch users");
		}

		const users = await response.json();
		renderUserCards(users);
		setUsersStatus(`Loaded ${users.length} users.`);
	} catch (error) {
		setUsersStatus("Failed to load users.");
	}
}

if (loadUsersButton) {
	loadUsersButton.addEventListener("click", loadUsers);
}
