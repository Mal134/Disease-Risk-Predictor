import React from "react";
import { motion } from "framer-motion";
import "./Login.css";

export default function Login() {
  return (
      <div>
      {/* Navbar*/}
      <motion.nav 
        className="navbar"
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="nav-logos">
          <img src="/sphurti-circle-logo.png" alt="Sphurti" className="nav-logo-sphurti" />
          <img src="/dit-logo.png" alt="DIT University" className="nav-logo-dit" />
        </div>
      </motion.nav>


      {/* Login Card */}
      <div className="login-container">
        <h1>Register</h1>

        <form className="login-form">
          <label>Team Name</label>
          <input type="text" placeholder="Enter team name" />

          <label>Captain Name</label>
          <input type="text" placeholder="Enter captain name" />

          <label>Phone Number</label>
          <input type="Number" placeholder="0000000000" />


          <label>Alternate Phone Number</label>
          <input type="Number" placeholder="0000000000" />

          <label>Vice Chancellor Name</label>
          <input type="text" placeholder="Enter Vice Chancellor Name " />


          <label>Sports Officer Name</label>
          <input type="text" placeholder="Enter Sports Officer Name " />

 
           
          <label>College Name</label>
          <input type="text" placeholder="Enter College name" />

          <label>College E-Mail</label>
          <input type="email" placeholder="Enter College E-mail" />

          <button type="submit">Sign-Up</button>
        </form>
      </div>
    </div>
  );
}
