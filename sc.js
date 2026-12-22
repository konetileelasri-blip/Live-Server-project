console.log("JavaScript connected!");

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const results = document.getElementById("results");
const message = document.getElementById("message");

async function searchUsers() {

    console.log("Search button clicked!");

    const name = searchInput.value.trim();

    results.innerHTML = "";
    message.textContent = "";

    if (name === "") {
        message.textContent = "Please enter a user name!";
        return;
    }

    try {
        message.textContent = "Loading users...";
        searchBtn.disabled = true;

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("API request failed");
        }

        const users = await response.json();

        const filteredUsers = users.filter(user =>
            user.name.toLowerCase().includes(name.toLowerCase())
        );

        if (filteredUsers.length === 0) {
            message.textContent = "No users found!";
            return;
        }

        message.textContent = "Users found: " + filteredUsers.length;

        filteredUsers.forEach(user => {

            const card = document.createElement("div");

            card.className = "user-card";

            card.innerHTML = `
                <h3>${user.name}</h3>
                <p>Email: ${user.email}</p>
                <p>City: ${user.address.city}</p>
                <p>Company: ${user.company.name}</p>
            `;

            results.appendChild(card);

        });

    } catch (error) {

        console.error(error);

        message.textContent =
            "Unable to load data. Check your internet connection.";

    } finally {

        searchBtn.disabled = false;

    }
}

searchBtn.addEventListener("click", searchUsers);

searchInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        searchUsers();
    }
});