# ASK Project - Authentication System

This project provides a basic authentication flow using **Node.js**, **Express.js**, **Joi** for validation, and **JWT (JSON Web Token)** for secure login sessions.

---

## 🚀 Features
- **User Sign Up**: New users can register with validation using **Joi**.
- **User Login**: Credentials are checked, and on success a **JWT** is generated.
- **Protected Profile Page**: Only accessible with a valid JWT token.
- **Error Handling**: Invalid credentials or expired tokens are properly handled.

---

## 📂 Project Flow
1. **Sign Up (Register)**
   - User enters details (e.g., name, email, password).
   - Input is validated using **Joi**.
   - If valid, the user is saved in the database.

2. **Login**
   - User enters email and password.
   - Server checks credentials.
   - If correct, a **JWT token** is generated and sent back.

3. **Profile Page**
   - User must provide the JWT token (usually stored in cookies or headers).
   - Server verifies the token before giving access.

---
