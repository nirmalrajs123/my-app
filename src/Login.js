import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // API request
    try {
      const response = await fetch("https://your-api-url.com/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        // Login success
        setMessage("Login successful!");
        console.log("User data:", data);
        // You can save token in localStorage/sessionStorage if returned
        localStorage.setItem("token", data.token);
      } else {
        // Login failed
        setMessage(data.message || "Login failed!");
      }
    } catch (error) {
      console.error("Error:", error);
      setMessage("Something went wrong!");
    }
  };

  return (
    
    <div style={styles.container}>
     
      <form onSubmit={handleSubmit} style={styles.form}>
        <h2 style={{ textAlign: "center" }}>Login</h2>
        
        <input 
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
        />
        <PersonOutlineIcon/>
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />
        
        <Link to="/forget" style={styles.link}>Forgot Password?</Link>
            
        <button type="submit" style={styles.button}>
          Login
        </button>
      </form>
    </div>
    //-----
  );
};

const styles = {
  container: {
    position: "absolute", // must be a string
    left: "50%",          // string with units
    top: "30%",          // string with units
    width: "100%",        // optional: make it span the page width
    display: "flex",      // center form vertically and horizontally if needed
    justifyContent: "flex-start", // aligns children to left
    alignItems: "flex-start",
    padding: "20px",
    boxSizing: "border-box",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    padding: "30px",
    borderRadius: "8px",
    background: "#f7c4c4ff",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
    width: "300px",
  },
  input: {
    paddingLeft: "35px",
    marginBottom: "15px",
    padding: "10px",
    fontSize: "16px",
    borderRadius: "4px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "10px",
    fontSize: "16px",
    background: "#007BFF",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  error: {
    color: "red",
    marginBottom: "10px",
    textAlign: "center",
  },
};


export default Login;
