/*
 * employee-details.js
 * Fetches and displays a specific employee's details.
 */
// Listen for the DOMContentLoaded event to ensure the HTML is fully parsed before executing
document.addEventListener('DOMContentLoaded', () => {
    // Parse the query string parameters from the current URL (e.g., ?id=123)
    const urlParams = new URLSearchParams(window.location.search);
    
    // Retrieve the value of the 'id' parameter from the parsed URL parameters
    const empId = urlParams.get('id');
    
    // Get a reference to the HTML element where the details will be injected
    const detailsContainer = document.getElementById('detailsContainer');

    // Check if the 'id' parameter is missing or evaluates to falsy
    if (!empId) {
        // If missing, display a fallback message informing the user
        detailsContainer.innerHTML = '<p>No Employee ID provided.</p>';
        
        // Stop further execution since there's no ID to look up
        return;
    }

    // Call the helper function (from storage.js) to find the employee by their ID
    const employee = getEmployeeById(empId);

    // Check if an employee object was successfully returned
    if (employee) {
        // Use backticks (template literals) to create dynamic HTML with the employee's properties
        detailsContainer.innerHTML = `
            <!-- Display the unique ID -->
            <p><strong>ID:</strong> ${employee.id}</p>
            <!-- Display the employee's full name -->
            <p><strong>Name:</strong> ${employee.name}</p>
            <!-- Display the employee's email address -->
            <p><strong>Email:</strong> ${employee.email}</p>
            <!-- Display the employee's job role -->
            <p><strong>Role:</strong> ${employee.role}</p>
            <!-- Display the employee's annual salary -->
            <p><strong>Salary (Annual):</strong> $${employee.salary}</p>
        `;
    } else {
        // If the ID was present but no matching employee was found, display an error message
        detailsContainer.innerHTML = '<p>Employee not found.</p>';
    }
});
