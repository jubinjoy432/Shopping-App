# Dynamic Online Shopping Website

A fully functional responsive web application for an online shopping site using Bootstrap 5, Material Design styling, and JavaScript with LocalStorage.

## Features & Pages

### 1. Registration Page (`register.html`)
- **Purpose**: Allows new users to create an account.
- **Features**:
  - Material Design form inputs with floating labels.
  - Validation: Email format, Password length (>=6), Password matching.
  - **Logic**: Checks for duplicate emails in `localStorage` before saving.

### 2. Login Page (`login.html`)
- **Purpose**: User authentication.
- **Features**:
  - Login form with validation.
  - **Logic**: Verifies credentials against stored users. Sets a session flag in `localStorage`.
  - **Admin Access**: Hardcoded admin credentials (`admin@gmail.com` / `admin123`).

### 3. Home Page (`index.html`)
- **Purpose**: Landing page.
- **Features**:
  - Responsive Navbar (Home, Shop, Cart, Logout).
  - Hero Banner with "Start Shopping" call-to-action.
  - **Logic**: Redirects to Login page if user is not authenticated.

### 4. Shop Page (`shop.html`)
- **Purpose**: Product listing (READ operation).
- **Features**:
  - Grid layout of Product Cards.
  - **Admin Features**: "Edit" and "Delete" buttons appear only for the Admin user.
  - **User Features**: "Add to Cart" button for all users.

### 5. Add/Edit Product (`add-product.html`, `edit-product.html`)
- **Purpose**: Admin-only pages for CREATE and UPDATE operations.
- **Features**:
  - Forms to input/modify product details (Name, Price, Description, Image).
  - Pre-fills data for editing.

### 6. Shopping Cart (`cart.html`)
- **Purpose**: Manage selected items.
- **Features**:
  - View items, update quantities, remove items.
  - Real-time total price calculation.
  - Data stored per-user in `localStorage`.

## CRUD Operations
- **Create**: 
  - Users (Registration).
  - Products (Admin Add Product).
  - Cart Items (Add to Cart).
- **Read**: 
  - Login (Verify User).
  - Shop (List Products).
  - Cart (View Items).
- **Update**: 
  - Products (Admin Edit Product).
  - Cart (Update Quantity).
- **Delete**: 
  - Products (Admin Delete).
  - Cart (Remove Item).

## Technologies Used
- **Bootstrap 5**: Grid system, Navbar, Forms, Buttons, Utilities.
- **Material Design**: Custom CSS for Shadows, Cards, Floating Labels, Ripple-like buttons, Snackbars.
- **JavaScript**: DOM Manipulation, Event Handling, Logic.
- **LocalStorage**: Used as a client-side database for Users, Products, and Cart.

## Login/Registration Workflow
1.  **Register**: User enters details -> Validated -> Saved to `users` array in LocalStorage.
2.  **Login**: User enters credentials -> Checked against `users` array -> If match, `loggedInUser` is set in LocalStorage.
3.  **Session**: Pages check `loggedInUser`. If missing, redirect to Login.
4.  **Logout**: Clears `loggedInUser` and redirects to Login.

## Setup
1.  Open `index.html` (or any file) in a web browser.
2.  **First Time**: Go to Register to create a user, or use Admin credentials.
3.  **Admin Credentials**:
    - Email: `admin@gmail.com`
    - Password: `admin123`
