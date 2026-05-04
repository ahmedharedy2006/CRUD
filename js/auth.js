/*
 * auth.js
 * Handles user registration, login, and authorization checks.
 */

// Listen for the DOMContentLoaded event to verify the HTML is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    // Get a reference to the login form element (if it exists on the page)
    const loginForm = document.getElementById('loginForm');
    // Get a reference to the registration form element (if it exists on the page)
    const registerForm = document.getElementById('registerForm');
    // Get a reference to the logout button element (if it exists on the page)
    const logoutBtn = document.getElementById('logoutBtn');

    // --- Handle Login Logic ---
    // If the login form exists on the current page
    if (loginForm) {
        // Listen for the form submission
        loginForm.addEventListener('submit', (e) => {
            // Prevent the default form submission which refreshes the page
            e.preventDefault();
            // Read and trim whitespace from the username input field
            const username = loginForm.username.value.trim();
            // Read and trim whitespace from the password input field
            const password = loginForm.password.value.trim();
            
            // Retrieve all registered users from local storage
            const users = getUsers();
            // Find a user that matches both the entered username and password
            const user = users.find(u => u.username === username && u.password === password);
            
            // If a matching user is found
            if (user) {
                // Set the current user session in local storage
                setCurrentUser(user);
                // Redirect the user to the main HR dashboard
                window.location.href = 'index.html';
            } else {
                // If no match is found, show an error alert
                alert('Invalid username or password!');
            }
        });
    }

    // --- Handle Registration Logic ---
    // If the registration form exists on the current page
    if (registerForm) {
        // Listen for the form submission
        registerForm.addEventListener('submit', (e) => {
            // Prevent the default form submission behavior
            e.preventDefault();
            // Read and trim whitespace from the username input field
            const username = registerForm.username.value.trim();
            // Read and trim whitespace from the password input field
            const password = registerForm.password.value.trim();
            
            // Retrieve all registered users from local storage
            const users = getUsers();
            // Check if the requested username already exists in the system
            if (users.find(u => u.username === username)) {
                // Alert the user and abort registration if the username is taken
                alert('Username already exists!');
                return;
            }
            
            // Save the new valid user object to local storage
            saveUser({ username, password });
            // Notify the user of successful registration
            alert('Registration successful! Please login.');
            // Redirect the user to the login page to sign in
            window.location.href = 'login.html';
        });
    }

    // --- Handle Logout Logic ---
    // If the logout button exists on the current page
    if (logoutBtn) {
        // Listen for click events on the logout button
        logoutBtn.addEventListener('click', () => {
            // Clear the user session from local storage
            logoutUser();
            // Redirect the unauthenticated user back to the login page
            window.location.href = 'login.html';
        });
    }

    // --- Auth Guard / Route Protection Logic ---
    // Check if the user is currently on an authentication page (login or register)
    const isAuthPage = window.location.pathname.includes('login.html') || window.location.pathname.includes('register.html');
    
    // If there is no logged-in user and they are NOT on an auth page
    if (!getCurrentUser() && !isAuthPage) {
        // Force redirect them to the login page to authenticate
        window.location.href = 'login.html';
    } 
    // If there IS a logged-in user and they ARE trying to visit login/register
    else if (getCurrentUser() && isAuthPage) {
        // Prevent them from viewing auth pages and redirect them to the dashboard
        window.location.href = 'index.html';
    }
});
