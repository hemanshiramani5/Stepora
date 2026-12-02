document.getElementById("forgotForm").addEventListener("submit", function (e) {
    e.preventDefault();

    var email = document.getElementById("email").value.trim();
    var newPassword = document.getElementById("newPassword").value;
    var confirmPassword = document.getElementById("confirmPassword").value;
    var message = document.getElementById("message");

    if (newPassword !== confirmPassword) {
        message.textContent = "Passwords do not match!";
        message.style.color = "red";
        return;
    }

    if (newPassword.length < 6) {
        message.textContent = "Password must be at least 6 characters!";
        message.style.color = "red";
        return;
    }

    // Get registered users
    var users = JSON.parse(localStorage.getItem("steporaUsers")) || [];

    // Find user by email
    var user = users.find(function (u) {
        return u.email.toLowerCase() === email.toLowerCase();
    });

    if (!user) {
        message.textContent = "Email not registered!";
        message.style.color = "red";
        return;
    }

    // Update password
    user.password = newPassword;

    // Save updated users
    localStorage.setItem("steporaUsers", JSON.stringify(users));

    message.textContent = "Password changed successfully!";
    message.style.color = "green";

    document.getElementById("forgotForm").reset();
});