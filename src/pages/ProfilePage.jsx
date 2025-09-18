import React from "react";
import styles from '../css/LandingPage.module.css'
import styles2 from '../css/Profile.module.css'



export default function Profile() {
  return (
    <div className={`${styles.screen}`}>
      <div className="">
        
        {/* Heading */}
        <div className={styles2.header}>
             <h1 className={styles2.heading}>
          Account Setting
        </h1>
        </div>
       

        {/* Profile Section */}
        
          <img
            src="im3.png" 
            alt="Profile"
            className={styles2.proImg}
          />
          <img
            src="im4.png" 
            alt="Profile"
            className={styles2.imgBtn}
          />
          <h2 className={`${styles2.proName}`}>
            Marry Doe
          </h2>
          <p className={`${styles2.email}`}>Marry@gmail.com</p>
        

        {/* Bio */}
        <div className="">
          <p className={`${styles2.des}`}>
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
          </p>

          <hr  className={`${styles2.hrl1}`}/>
          <hr  className={`${styles2.hrl2}`}/>
        </div>
      </div>
    </div>
  );
}
