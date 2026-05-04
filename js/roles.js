/*
 * roles.js
 * Handles the display of the Roles dashboard, adding new roles, and deleting existing ones.
 */

// Wait for the HTML document to fully parse before attaching events
document.addEventListener('DOMContentLoaded', () => {
    // Get the table body element where role rows will be inserted
    const rolesTableBody = document.getElementById('rolesTableBody');
    // If the table body is missing (not on the roles page), exit early
    if (!rolesTableBody) return;

    // Get the form for adding a new role
    const addRoleForm = document.getElementById('addRoleForm');
    const newRoleInput = document.getElementById('newRoleInput');

    // Define a function that renders the list of roles to the table
    function renderRoles() {
        // Clear the existing contents of the table body before re-rendering
        rolesTableBody.innerHTML = '';
        // Fetch the full list of roles from local storage
        const roles = getRoles();
        
        // If the roles array is empty, show empty state message
        if (roles.length === 0) {
            // Output a table row with a message indicating no results
            rolesTableBody.innerHTML = '<tr><td colspan="3">No roles found.</td></tr>';
            return;
        }

        // Loop over the array of roles to create table rows
        roles.forEach(role => {
            // Create a brand new table row (<tr>) element
            const tr = document.createElement('tr');
            // Populate the inner HTML of the row
            tr.innerHTML = `
                <td>${role.id}</td>
                <td><strong>${role.name}</strong></td>
                <td>
                    <!-- Button triggering the global editRole function passing the ID and Name -->
                    <button style="background-color: #d1fae5; color: #10b981;" onclick="editRole('${role.id}', '${role.name}')">Edit</button>
                    <!-- Button triggering the global removeRole function passing the unique ID -->
                    <button onclick="removeRole('${role.id}')">Delete</button>
                </td>
            `;
            // Append the newly created row to the table body in the DOM
            rolesTableBody.appendChild(tr);
        });
    }

    // Call the render function immediately to paint the initial list on page load
    renderRoles();

    // Listen for form submission to add a new role
    if (addRoleForm) {
        addRoleForm.addEventListener('submit', (e) => {
            // Prevent page refresh
            e.preventDefault();
            // Get text and trim whitespace
            const roleName = newRoleInput.value.trim();
            
            // Validate it's not empty
            if (roleName) {
                // Call storage function to insert the role
                addRole(roleName);
                // Clear the input
                newRoleInput.value = '';
                // Re-render table to immediately show new role
                renderRoles();
            }
        });
    }

    // --- Global functions for inline HTML event handlers ---

    // Attach the edit function to the global window object
    window.editRole = (id, currentName) => {
        // Prompt the user for a new name
        const newName = prompt('Enter a new name for this role:', currentName);
        
        // If the user didn't cancel and entered a non-empty string that differs from the old name
        if (newName !== null && newName.trim() !== '' && newName.trim() !== currentName) {
            // Call the storage function to update the role and cascade changes to employees
            updateRole(id, newName.trim());
            // Re-render table to display the changed name
            renderRoles();
        }
    };

    // Attach the delete function to the global window object
    window.removeRole = (id) => {
        // Prompt the user to confirm deletion
        if (confirm('Are you sure you want to delete this role? Warning: All employees associated with this role will be deleted as well!')) {
            // Call storage function
            deleteRole(id);
            // Re-render to reflect change
            renderRoles();
        }
    };
});
