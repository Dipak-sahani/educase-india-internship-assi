import React, { useState } from "react";
import Button from "../components/Button.jsx";
import styles2 from '../css/LandingPage.module.css'
import styles from '../css/Login.module.css'
import styles3 from '../css/Register.module.css'
import { Link } from "react-router-dom";

export default function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login Data:", formData);
    // you can store in state or navigate to dashboard
  };

  return (
    <div className={`${styles2.screen}`}>
      
        
        {/* Heading */}
        <div>
          <h1 className={styles.heading}>
            Signin to your <br /> PopX account
          </h1>
          <p className={styles.subheading}>
            Lorem ipsum dolor sit amet, <br /> consectetur adipiscing elit,
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
          {/* Email */}
          <div className="flex flex-col">
            <label className={`${styles3.labelText} top-[195px] w-[85px] `}>
              Email address<span className='text-red-700'>*</span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="marry@example.com"
              className={`${styles3.inputBrd} top-[204px] left-[20px]`}
              required
            />
          </div>

          {/* Password */}
          <div className="flex flex-col">
            <label className={`${styles3.labelText} top-[258px] w-[59px] `}>
              Password<span className='text-red-700'>*</span>
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              className={`${styles3.inputBrd} top-[267px] left-[20px]`}
              required
            />
          </div>

          {/* Button */}
          <Link to='/profile'>
          <Button
            variant="login"
          >
            <h1 className={` ${styles.loginBtnText} `}>Login</h1>
          </Button>
          </Link>
        </form>
      
    </div>
  );
}
