import React from "react";

import styles from '../css/Button.module.css'

const Button = ({ children, onClick, variant = "primary", type = "button" }) => {
  const baseStyles =
    "w-full h-[36px] mb-[10px] cursor-pointer  text-center rounded-md transition  duration-200 font-[var(--font-rubik)]";

  const variants = {
    primary:` ${styles.primaryBtn}`,          // Blue background + white text
    primaryV2:` ${styles.primaryBtnV2}`,          // Blue background + white text
    login:`${styles.loginBtn}`,
    secondary: `${styles.secondaryBtn}`,    // Purple background + dark text
    outline: "border border-blue text-blue bg-white", // Outline style
    danger: "bg-red-500 text-white",        // Extra variant if needed
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={` ${variants[variant]}`}
    >
      {children}
    </button>
  );
};

export default Button;
