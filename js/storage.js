/*
 * storage.js
 * Handles all interactions with localStorage.
 * Keeps data access separated from UI logic.
 */

// --- User Management Storage ---

// Retrieve the list of all registered users from local storage
function getUsers() {
    // Parse the JSON string stored under 'users', or return an empty array if none exists
    return JSON.parse(localStorage.getItem('users')) || [];
}

// Add a new user object to the list of users in local storage
function saveUser(user) {
    // Get the current array of users
    const users = getUsers();
    // Append the new user to the array
    users.push(user);
    // Convert the updated array back to a JSON string and store it
    localStorage.setItem('users', JSON.stringify(users));
}

// Save the currently logged-in user in local storage
function setCurrentUser(user) {
    // Store the user object as a JSON string under the key 'currentUser'
    localStorage.setItem('currentUser', JSON.stringify(user));
}

// Retrieve the currently logged-in user from local storage
function getCurrentUser() {
    // Parse and return the JSON string stored under 'currentUser'
    return JSON.parse(localStorage.getItem('currentUser'));
}

// Log out the user by removing their session data from local storage
function logoutUser() {
    // Remove the 'currentUser' key from local storage entirely
    localStorage.removeItem('currentUser');
}

// --- Employee Management Storage ---

// Retrieve the list of all employees from local storage
function getEmployees() {
    // Parse the JSON string stored under 'employees', or return an empty array if it doesn't exist
    return JSON.parse(localStorage.getItem('employees')) || [];
}

// Save the complete array of employees to local storage
function saveEmployees(employees) {
    // Convert the array of employee objects into a JSON string and save it
    localStorage.setItem('employees', JSON.stringify(employees));
}

// Create a new employee and add them to the storage
function addEmployee(employee) {
    // Get the current array of employees
    const employees = getEmployees();
    // Generate a simple unique ID for the new employee using the current timestamp
    employee.id = Date.now().toString(); 
    // Append the new employee to the array
    employees.push(employee);
    // Update local storage with the new array
    saveEmployees(employees);
}

// Update an existing employee's details in storage
function updateEmployee(updatedEmployee) {
    // Get the current array of employees
    let employees = getEmployees();
    // Find the array index of the employee that matches the updated employee's ID
    const index = employees.findIndex(emp => emp.id === updatedEmployee.id);
    // If the employee exists (index is not -1)
    if (index !== -1) {
        // Replace the old employee object with the updated one at that index
        employees[index] = updatedEmployee;
        // Save the modified array back to local storage
        saveEmployees(employees);
    }
}

// Delete an employee from storage using their unique ID
function deleteEmployee(id) {
    // Get the current array of employees
    let employees = getEmployees();
    // Filter out the employee whose ID matches the parameter, keeping all others
    employees = employees.filter(emp => emp.id !== id);
    // Save the new filtered array back to local storage
    saveEmployees(employees);
}

// Find and return a specific employee object by their unique ID
function getEmployeeById(id) {
    // Get the current array of employees
    const employees = getEmployees();
    // Search the array and return the first employee whose ID matches the requested ID
    return employees.find(emp => emp.id === id);
}

// --- Role Management Storage ---

// Retrieve the list of all roles from local storage
function getRoles() {
    // Parse the JSON string stored under 'roles'
    const roles = JSON.parse(localStorage.getItem('roles'));
    // If no roles exist yet, seed with some defaults
    if (!roles || roles.length === 0) {
        const defaultRoles = [
            { id: '1', name: 'Manager' },
            { id: '2', name: 'Developer' },
            { id: '3', name: 'Designer' }
        ];
        saveRoles(defaultRoles);
        return defaultRoles;
    }
    return roles;
}

// Save the complete array of roles to local storage
function saveRoles(roles) {
    // Convert the array of role objects into a JSON string and save it
    localStorage.setItem('roles', JSON.stringify(roles));
}

// Create a new role and add it to the storage
function addRole(roleName) {
    // Get the current array of roles
    const roles = getRoles();
    
    // Find the highest existing ID to auto-increment
    let maxId = 0;
    roles.forEach(role => {
        const currentId = parseInt(role.id);
        if (!isNaN(currentId) && currentId > maxId) {
            maxId = currentId;
        }
    });
    
    // Create role object with an auto-incremented ID
    const newRole = { id: (maxId + 1).toString(), name: roleName };
    // Append the new role to the array
    roles.push(newRole);
    // Update local storage with the new array
    saveRoles(roles);
}

// Delete a role from storage using its unique ID
function deleteRole(id) {
    // Get the current array of roles
    let roles = getRoles();
    
    // Find the role to be deleted so we know its name
    const roleToDelete = roles.find(role => role.id === id);
    
    if (roleToDelete) {
        // Find and delete all employees associated with this role
        let employees = getEmployees();
        employees = employees.filter(emp => emp.role !== roleToDelete.name);
        saveEmployees(employees);
    }
    
    // Filter out the role whose ID matches the parameter
    roles = roles.filter(role => role.id !== id);
    // Save the new filtered array back to local storage
    saveRoles(roles);
}

// Update a role's name and cascade the change to all associated employees
function updateRole(id, newRoleName) {
    let roles = getRoles();
    const roleIndex = roles.findIndex(role => role.id === id);
    
    if (roleIndex !== -1) {
        const oldRoleName = roles[roleIndex].name;
        
        // Update the role name
        roles[roleIndex].name = newRoleName;
        saveRoles(roles);
        
        // Cascade the name change to all existing employees that had the old role name
        let employees = getEmployees();
        let changed = false;
        employees.forEach(emp => {
            if (emp.role === oldRoleName) {
                emp.role = newRoleName;
                changed = true;
            }
        });
        
        // If any employees were updated, save the employees array
        if (changed) {
            saveEmployees(employees);
        }
    }
}
