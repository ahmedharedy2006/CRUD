/*
 * hr.js
 * Handles the display of the HR dashboard, listing employees, filtering, and deleting.
 */

// Wait for the HTML document to fully parse before attaching events
document.addEventListener('DOMContentLoaded', () => {
    // Get the table body element where employee rows will be inserted
    const employeeTableBody = document.getElementById('employeeTableBody');
    // If the table body is missing (not on the dashboard page), exit the script early
    if (!employeeTableBody) return;

    // Get the text input used for filtering names and emails
    const filterInput = document.getElementById('filterInput');
    // Get the dropdown select used for filtering by job role
    const roleFilter = document.getElementById('roleFilter');

    // Populate role filter dropdown dynamically
    function populateRoles() {
        const roles = getRoles(); // Function from storage.js
        roles.forEach(role => {
            const option = document.createElement('option');
            option.value = role.name;
            option.textContent = role.name;
            roleFilter.appendChild(option);
        });
    }
    populateRoles();

    // Define a function that renders the list of employees to the table
    // It accepts optional filter strings for text (name/email) and role
    function renderEmployees(filterText = '', filterRole = '') {
        // Clear the existing contents of the table body before re-rendering
        employeeTableBody.innerHTML = '';
        // Fetch the full list of employees from local storage
        let employees = getEmployees();
        
        // If the user has typed something into the text filter input
        if (filterText) {
            // Filter the array: keep employees whose name OR email contains the typed text (case-insensitive)
            employees = employees.filter(emp => 
                emp.name.toLowerCase().includes(filterText.toLowerCase()) || 
                emp.email.toLowerCase().includes(filterText.toLowerCase())
            );
        }
        // If the user has selected a specific role from the dropdown
        if (filterRole) {
            // Filter the array: keep only employees whose role exactly matches the selection
            employees = employees.filter(emp => emp.role === filterRole);
        }

        // If the filtered array is empty, there is nothing to show
        if (employees.length === 0) {
            // Output a table row with a message spanning all 5 columns indicating no results
            employeeTableBody.innerHTML = '<tr><td colspan="5">No employees found.</td></tr>';
            // Exit early since there's no data to loop over
            return;
        }

        // Loop over the filtered array of employees to create table rows
        employees.forEach(emp => {
            // Create a brand new table row (<tr>) element
            const tr = document.createElement('tr');
            // Populate the inner HTML of the row using template literals injecting the employee's data
            tr.innerHTML = `
                <td>${emp.name}</td>
                <td>${emp.email}</td>
                <td>${emp.role}</td>
                <td>$${emp.salary}</td>
                <td>
                    <!-- Button triggering the global viewEmployee function passing the unique ID -->
                    <button onclick="viewEmployee('${emp.id}')">Details</button>
                    <!-- Button triggering the global editEmployee function passing the unique ID -->
                    <button onclick="editEmployee('${emp.id}')">Edit</button>
                    <!-- Button triggering the global removeEmployee function passing the unique ID -->
                    <button onclick="removeEmployee('${emp.id}')">Delete</button>
                </td>
            `;
            // Append the newly created row to the table body in the DOM
            employeeTableBody.appendChild(tr);
        });
    }

    // Call the render function immediately to paint the initial list on page load
    renderEmployees();

    // Listen for every keystroke typed into the text filter input
    filterInput.addEventListener('input', (e) => {
        // Re-render the table, passing the new text value and keeping the current role filter
        renderEmployees(e.target.value, roleFilter.value);
    });

    // Listen for any change event on the role dropdown select
    roleFilter.addEventListener('change', (e) => {
        // Re-render the table, keeping the current text filter and passing the new role selection
        renderEmployees(filterInput.value, e.target.value);
    });

    // --- Global functions for inline HTML event handlers (e.g. onclick="") ---
    
    // Attach the view function to the global window object so HTML buttons can see it
    window.viewEmployee = (id) => {
        // Redirect the browser to the details page, passing the specific employee ID via query string
        window.location.href = `employee-details.html?id=${id}`;
    };

    // Attach the edit function to the global window object
    window.editEmployee = (id) => {
        // Redirect the browser to the form page, passing the specific employee ID via query string
        window.location.href = `employee-form.html?id=${id}`;
    };

    // Attach the delete function to the global window object
    window.removeEmployee = (id) => {
        // Prompt the user with a browser confirmation dialog to prevent accidental deletion
        if (confirm('Are you sure you want to delete this employee?')) {
            // If they click 'OK', call the storage function to delete the record
            deleteEmployee(id);
            // Re-render the table immediately to reflect the deletion, preserving active filters
            renderEmployees(filterInput.value, roleFilter.value); 
        }
    };
});
