
document.getElementById("loginForm").addEventListener("submit", function (event) {
    event.preventDefault(); // Prevent form from refreshing page

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
    const message = document.getElementById("message");

    if (username === "Michael" && password === "123456789") {
        message.style.color = "green";
        message.textContent = "Login successful!";
        // Redirect or load dashboard here
        // window.location.href = "dashboard.html";
    } else {
        message.style.color = "red";
        message.textContent = "Invalid username or password.";
    }
});
