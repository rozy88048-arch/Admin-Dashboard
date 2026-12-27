document.addEventListener("DOMContentLoaded", function () {

    const openFormBtn = document.getElementById("openFormBtn");
    const userDialog = document.getElementById("userDialog");
    const closeDialog = document.getElementById("closeUserDialog");
    const userForm = document.getElementById("userForm");
    const tableBody = document.getElementById("userTableBody");

    // Load saved users
    let users = JSON.parse(localStorage.getItem("users")) || [
        {
            id: 1,
            name: "Rahul",
            email: "rahul@gmail.com",
            status: "Active"
        },
        {
            id: 2,
            name: "Sara",
            email: "sara@gmail.com",
            status: "Pending"
        },
        {
            id: 3,
            name: "Ali",
            email: "ali@gmail.com",
            status: "Active"
        }
    ];

    // Display users in table
    function displayUsers() {
        tableBody.innerHTML = "";

        users.forEach(function (user) {
            const row = document.createElement("tr");

            [user.id, user.name, user.email, user.status]
                .forEach(function (value) {
                    const cell = document.createElement("td");
                    cell.textContent = value;
                    row.appendChild(cell);
                });

            tableBody.appendChild(row);
        });
    }

    displayUsers();

    // Open popup
    openFormBtn.addEventListener("click", function () {
        userDialog.showModal();
    });

    // Close popup
    closeDialog.addEventListener("click", function () {
        userDialog.close();
    });

    // Add new user
    userForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();

        if (!name || !email) {
    alert("Please enter name and email.");
    return;
}

        const newUser = {
            id: users.length ? Math.max(...users.map(user => user.id)) + 1 : 1,
            name: name,
            email: email,
            status: "Active"
        };

        users.push(newUser);

        // Save users in browser
        localStorage.setItem("users", JSON.stringify(users));

        // Update table
        displayUsers();

        alert("User added and saved successfully!");

        userForm.reset();
        userDialog.close();
    });

});