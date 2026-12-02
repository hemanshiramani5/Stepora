
/* =====================================
   STEPORA - CONTACT FORM AUTHENTICATION
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const SESSION_KEY = "steporaCurrentUser";

    const form = document.getElementById("contactForm");
    const status = document.getElementById("contactFormStatus");

    if (!form || !status) return;

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        status.textContent = "";
        status.style.color = "red";

        // Check login session
        const currentUser = localStorage.getItem(SESSION_KEY);

        if (!currentUser) {

            status.textContent =
                "Please login to your STEPORA account before sending a message.";

            status.style.color = "red";

            // Redirect to login page after showing message
            setTimeout(function () {
                window.location.href =
                    "login.html?returnTo=contact.html";
            }, 1800);

            return;
        }

        // Validate form
        if (!form.reportValidity()) {
            return;
        }

        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const subject = document.getElementById("contactSubject").value;
        const message = document.getElementById("contactMessage").value.trim();

        if (name.length < 2) {
            status.textContent = "Please enter a valid name.";
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            status.textContent = "Please enter a valid email address.";
            return;
        }

        if (!subject) {
            status.textContent = "Please select a subject.";
            return;
        }

        if (message.length < 10) {
            status.textContent =
                "Message must contain at least 10 characters.";
            return;
        }

        // Verify logged-in user
        let user;

        try {
            user = JSON.parse(currentUser);
        } catch (error) {
            localStorage.removeItem(SESSION_KEY);

            status.textContent =
                "Your login session is invalid. Please login again.";

            return;
        }

        if (!user || !user.id) {
            status.textContent =
                "Please login to your STEPORA account.";

            return;
        }

        // Login and form validation successful
        status.style.color = "green";

        status.textContent =
            "Thank you, " + user.name +
            "! Your message has been submitted successfully.";

        form.reset();

    });

});
