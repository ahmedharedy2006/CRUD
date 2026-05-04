# HR Data Studio - Local Storage CRUD App

A simple, purely client-side human resources management application built using vanilla HTML, CSS, and JavaScript. This app utilizes HTML5 `localStorage` to persist data directly in the browser without the need for a backend server or database.

## 🚀 Features

### Authentication Module

- **User Registration:** Create a new user account. Prevents duplicate usernames.
- **User Login:** Authenticate using registered credentials.
- **Route Guarding:** Protects dashboard pages from unauthenticated users. Redirects logged-in users away from auth pages.

### Employee Management (HR Module)

- **CRUD Operations:** Create, Read, Update, and Delete employee records.
- **Employee Details:** Dedicated view for presenting complete details of an individual employee.
- **Dynamic Filtering:** Instantly filter the employee table by typing a name or email, or by selecting a specific job role.
- **Data Cascading:** Automatic synchronization of an employee's role when the global role name changes.

### Role Management

- **Dynamic Roles:** Add, edit, and delete job roles used across the application.
- **Auto-increment IDs:** Clean, sequentially assigned role IDs.
- **Cascade Deletion:** Warning system that safely removes all employees associated with a role if that role is deleted.
- **Cascade Updates:** Updating a role's name automatically updates all employees who currently hold that role.

### UI/UX

- **Modern Design:** Clean, responsive, SaaS-like UI using a custom CSS stylesheet with variables for theming.
- **Inter Font:** Integrated with Google Fonts for premium typography.
- **Interactive Elements:** Soft animations, hover states, and color-coded action buttons.

## 📁 Project Structure

```
CRUD/
├── index.html              # Main HR dashboard (Employee List)
├── login.html              # User login page
├── register.html           # User registration page
├── employee-form.html      # Shared form for creating/editing employees
├── employee-details.html   # Detailed view for a single employee
├── roles.html              # Role management dashboard
├── css/
│   └── style.css           # Global stylesheet containing all UI theme settings
└── js/
    ├── storage.js          # Core database module interacting with localStorage
    ├── auth.js             # Authentication logic and route protection
    ├── hr.js               # Logic for the main employee dashboard and table rendering
    ├── employee-form.js    # Logic for handling employee insert/update forms
    ├── employee-details.js # Logic for fetching and presenting single employee data
    └── roles.js            # Logic for managing, rendering, and mutating roles
```

## 🛠️ How to Run

Because this project relies entirely on client-side technologies, no server installation or Node.js environment is required.

1. **Clone or Download** this repository to your local machine.
2. Open the folder in your file explorer.
3. Double-click on `login.html` (or `index.html`) to open it in your preferred web browser (Chrome, Firefox, Edge, Safari, etc.).
4. **Register** a new account from the login screen to begin.

## 📝 Usage Details & Technical Notes

### Storage (`storage.js`)

All data is stored in the browser's `localStorage` as JSON strings.

- `users`: Array of registered credentials.
- `currentUser`: The currently active session object.
- `employees`: Array of all created employee objects.
- `roles`: Array of available job roles. Defaults to Manager, Developer, and Designer if empty.

### Code Documentation

Every JavaScript file, HTML structure, and CSS block in this project is exhaustively commented line-by-line. This makes it an excellent resource for beginners trying to understand DOM manipulation, event listeners, array filtering, and localStorage operations.

## 💻 Built With

- **HTML5:** Semantic architecture and native form validation.
- **CSS3:** Custom properties (variables), flexbox layouts, UI transitions.
- **Vanilla JavaScript (ES6+):** Arrow functions, array methods (`filter`, `find`, `forEach`), template literals, and DOM manipulation.
