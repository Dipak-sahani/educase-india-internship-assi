import React from "react";
import { Link } from "react-router-dom";
import Button from "../components/Button.jsx";
import styles from '../css/LandingPage.module.css'

const LandingPage = () => {
  return (
    <div className={styles.screen}>
      
        <h1 className={styles.headingline}>Welcome to PopX</h1>
        <p className={styles.subheading}>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit.
        </p>

        <div className="">
          <Link to="/register">
            <Button variant="primary"><h1 className={styles.creatAccBtnText}>Create Account</h1></Button>
          </Link>
          <Link to="/login">
            <Button variant="secondary"> <h1 className={styles.loginAccBtnText}> Already Registered? Login </h1></Button>
          </Link>
        </div>
      
    </div>
  );
};

export default LandingPage;
