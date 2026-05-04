/*
 * employee-form.js
 * Handles adding a new employee or editing an existing one based on URL parameters.
 */
// Wait for the DOM to fully load before running the script
document.addEventListener('DOMContentLoaded', () => {
    // Get the employee form element by its ID
    const form = document.getElementById('empForm');
    // If the form doesn't exist on this page, stop execution immediately
    if (!form) return;

    // Create a new URLSearchParams object to parse the query string (e.g., ?id=123)
    const urlParams = new URLSearchParams(window.location.search);
    // Extract the 'id' parameter value from the URL to determine if we are editing
    const empId = urlParams.get('id');

    // Grab the header title element to change its text if we are editing
    const formTitle = document.getElementById('formTitle');
    
    // Populate role dropdown dynamically
    const roleSelect = document.getElementById('role');
    const roles = getRoles();
    roles.forEach(role => {
        const option = document.createElement('option');
        option.value = role.name;
        option.textContent = role.name;
        roleSelect.appendChild(option);
    });

    // If an employee ID was found in the URL, we are in 'Edit' mode
    if (empId) {
        // Update the form title to reflect that we are editing an employee
        formTitle.textContent = 'Edit Employee';
        // Fetch the existing employee data from local storage using their ID
        const emp = getEmployeeById(empId);
        
        // If an employee with that ID was successfully found
        if (emp) {
            // Populate the hidden ID field (important for saving updates later)
            document.getElementById('empId').value = emp.id;
            // Pre-fill the Name input field with the employee's existing name
            document.getElementById('name').value = emp.name;
            // Pre-fill the Email input field
            document.getElementById('email').value = emp.email;
            // Set the Role dropdown to the employee's existing role
            document.getElementById('role').value = emp.role;
            // Pre-fill the Salary input field
            document.getElementById('salary').value = emp.salary;
        } else {
            // If the ID in the URL is invalid or the employee was deleted, show an error
            alert('Employee not found!');
            // Redirect the user safely back to the main dashboard
            window.location.href = 'index.html';
        }
    }

    // Add an event listener to intercept the form submission
    form.addEventListener('submit', (e) => {
        // Prevent the page from refreshing, which is the default form behavior
        e.preventDefault();

        // Grab the ID from the hidden input. Empty if new, populated if editing.
        const id = document.getElementById('empId').value;
        // Construct an employee object using the values typed in the form
        const employeeData = {
            id: id, // Will be empty string for new employees
            name: document.getElementById('name').value.trim(),
            email: document.getElementById('email').value.trim(),
            role: document.getElementById('role').value,
            salary: document.getElementById('salary').value
        };

        // Check if an ID exists. If true, we are updating an existing record
        if (id) {
            // Call the storage function to update the employee in local storage
            updateEmployee(employeeData);
            // Notify the user of success
            alert('Employee updated successfully!');
        } else {
            // If no ID exists, we are creating a brand new record
            // Call the storage function to add the new employee
            addEmployee(employeeData);
            // Notify the user of success
            alert('Employee created successfully!');
        }

        // Once saved, redirect the user back to the main dashboard to see changes
        window.location.href = 'index.html';
    });
});
