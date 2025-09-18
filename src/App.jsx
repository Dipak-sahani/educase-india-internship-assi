import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import CreateAccountForm from "./pages/Register";
import Login from "./pages/LoginPage";
import Profile from "./pages/ProfilePage";

function App() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-white ">
      {/* Mobile container */}
      <div className="w-[375px] h-[812px] bg-white">
        <Router>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/register" element={<CreateAccountForm />} />
            <Route path="/login" element={<Login />} />
            <Route path="/profile" element={<Profile />} />

            
          </Routes>
        </Router>
      </div>
    </div>
  );
}

export default App;
