document.addEventListener("DOMContentLoaded", () => {
    // DOM Elements
    const loginForm = document.getElementById("login-form");
    const loginContainer = document.getElementById("login-container");
    const dashboardContainer = document.getElementById("dashboard-container");
    const errorMessage = document.getElementById("error-message");
    const logoutBtn = document.getElementById("logout-btn");

    // Login Form Submit Event
    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault(); // Prevent the page from refreshing

        // Get values and remove extra whitespace
        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value.trim();

        // 1. Basic Frontend Validation
        if (!username || !password) {
            errorMessage.textContent = "Please enter both username and password.";
            return;
        }

        errorMessage.textContent = "Connecting to server...";

        // 2. API Authentication
        try {
            const response = await fetch("http://203.94.72.18/trainee/api/auth/signin", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ username, password })
            });

            // 3. Handle the Response
            if (response.ok) {
                const data = await response.json();
                console.log("Authentication successful:", data);

                // Hide login, show dashboard
                loginContainer.classList.add("hidden");
                dashboardContainer.classList.remove("hidden");

                // Clear the form and errors for next time
                loginForm.reset();
                errorMessage.textContent = "";
            } else {
                // If API returns 401 Unauthorized or similar
                errorMessage.textContent = "Invalid username or password.";
            }
        } catch (error) {
            console.error("Fetch error:", error);
            errorMessage.textContent = "Network error. Make sure the API is running and CORS is allowed.";
        }
    });

    // Dashboard Actions
    document.getElementById("add-hall-btn").addEventListener("click", () => {
        // navigate to add hall page
        window.location.href = "add_hall.html";
    });

    document.getElementById("add-booking-btn").addEventListener("click", () => {
        alert("Navigating to Add Booking functionality...");
    });

    // Logout functionality
    logoutBtn.addEventListener("click", () => {
        // Switch view back to login screen without reloading the page
        dashboardContainer.classList.add("hidden");
        loginContainer.classList.remove("hidden");
        // Optionally clear any residual error messages
        errorMessage.textContent = "";
    });
});
