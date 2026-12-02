/* =====================================
   STEPORA - MY PROFILE
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const SESSION_KEY = "steporaCurrentUser";
    const USERS_KEY = "steporaUsers";

    const profileForm = document.getElementById("profileForm");
    const nameInput = document.getElementById("profileName");
    const emailInput = document.getElementById("profileEmail");
    const phoneInput = document.getElementById("profilePhone");

    const sidebarName = document.getElementById("sidebarName");
    const sidebarEmail = document.getElementById("sidebarEmail");
    const profileAvatar = document.getElementById("profileAvatar");
    const profileMessage = document.getElementById("profileMessage");

    // GET LOGGED-IN USER
    let currentUser;

    try {
        currentUser = JSON.parse(localStorage.getItem(SESSION_KEY));
    } catch (error) {
        currentUser = null;
    }

    // CHECK LOGIN
    if (!currentUser || !currentUser.id) {
        window.location.href = "login.html";
        return;
    }

    // SHOW USER INFORMATION
    function displayProfile() {

        nameInput.value = currentUser.name || "";
        emailInput.value = currentUser.email || "";
        phoneInput.value = currentUser.phone || "";

        sidebarName.textContent = currentUser.name || "User";
        sidebarEmail.textContent = currentUser.email || "";

        profileAvatar.textContent =
            (currentUser.name || "U").trim().charAt(0).toUpperCase();
    }

    displayProfile();

    // SAVE PROFILE
    profileForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const updatedName = nameInput.value.trim();
        const updatedPhone = phoneInput.value.trim();

        if (!updatedName) {
            profileMessage.textContent = "Please enter your name.";
            profileMessage.style.color = "#873b4e";
            return;
        }

        if (updatedPhone && !/^[0-9]{10}$/.test(updatedPhone)) {
            profileMessage.textContent =
                "Please enter a valid 10-digit mobile number.";
            profileMessage.style.color = "#873b4e";
            return;
        }

        // UPDATE CURRENT USER
        currentUser.name = updatedName;
        currentUser.phone = updatedPhone;

        localStorage.setItem(
            SESSION_KEY,
            JSON.stringify(currentUser)
        );

        // ALSO UPDATE REGISTERED USER RECORD
        try {
            let users = JSON.parse(
                localStorage.getItem(USERS_KEY)
            ) || [];

            const userIndex = users.findIndex(function (user) {
                return currentUser.id
                    ? user.id === currentUser.id
                    : user.email === currentUser.email;
            });

            if (userIndex !== -1) {
                users[userIndex].name = updatedName;
                users[userIndex].phone = updatedPhone;

                localStorage.setItem(
                    USERS_KEY,
                    JSON.stringify(users)
                );
            }

        } catch (error) {
            console.error("Could not update registered user:", error);
        }

        displayProfile();

        profileMessage.textContent =
            "Your profile has been updated successfully!";

        profileMessage.style.color = "#34734a";

    });

});
