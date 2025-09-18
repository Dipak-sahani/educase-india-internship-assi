# PopX UI – React + TailwindCSS

This project is a simple **React + TailwindCSS** application that demonstrates a mobile-first design for an authentication flow (Landing → Register/Login → Dashboard → Profile).  
The UI is designed to look like a **mobile app interface centered on the webpage**.

---

## 🚀 Features

- 🎨 Pixel-perfect, mobile-first UI with TailwindCSS  
- 📱 Mobile screen layout (375px container width)  
- 🔑 Authentication pages (Register, Login) stored in **React state**  
- 🏠 Landing page with navigation  
- 👤 Profile page with circular avatar, user details, and bio  
- ⚡ Seamless page routing with `react-router-dom`  
- 💾 State management with React Hooks  

---

## 📂 Pages

1. **Landing Page**  
   - Welcome message  
   - "Create Account" button (#6C25FF)  
   - "Already Registered? Login" button (#CEB9FA)  

2. **Register Page**  
   - User details form  
   - Stores account data in React state  

3. **Login Page**  
   - Email + Password form  
   - Authenticates from state and redirects to Dashboard  

4. **Dashboard**  
   - Shows logged-in user details  

5. **Profile Page**  
   - Account settings section  
   - Circular profile image, name, email, and bio  

---

## 🛠️ Tech Stack

- [React.js](https://react.dev/) – Frontend library  
- [TailwindCSS](https://tailwindcss.com/) – Styling  
- [React Router](https://reactrouter.com/) – Navigation  
- State management: React `useState`  

---

## 📦 Installation

1. Clone this repository:
   ```bash
   git clone https://github.com/your-username/popx-ui.git
   cd popx-ui
