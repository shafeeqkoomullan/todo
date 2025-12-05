import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/auth/register/",
        { username, email, password }
      );

      console.log("Register successful:", response.data);
      navigate("/login");
    } catch (err) {
      console.log(err);
      setError("Registration failed. Try again.");
    }
  };

  const styles = {
    // This style ensures the whole viewport is covered and centers content
    page: {
      width: "100%",
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(135deg, #2c3e50, #000000)",
      padding: 0,
      margin: 0,
      fontFamily: "Segoe UI, sans-serif",
    },
    // Updated card style for a wider, full-page feel
    card: {
      width: "90%", // Takes up 90% of the screen width
      maxWidth: "800px", // Increased max-width for a full-page look (adjust as needed)
      minHeight: "80vh", // Added a minimum height to make it feel full-page vertically
      background: "#1f2937",
      padding: "50px", // Increased padding for more space
      borderRadius: "18px",
      boxShadow: "0 8px 25px rgba(0,0,0,0.4)",
      border: "1px solid #374151",
      color: "white",
      display: "flex", // Added flex for internal alignment if needed
      flexDirection: "column",
      justifyContent: "center", // Center content vertically within the card
    },
    title: {
      textAlign: "center",
      fontSize: "36px", // Slightly larger title
      fontWeight: "800",
      marginBottom: "35px", // More space below title
      color: "white",
    },
    errorText: {
      color: "#f87171",
      textAlign: "center",
      marginBottom: "20px",
      fontWeight: "500",
    },
    input: {
      width: "100%",
      padding: "15px 18px",
      background: "#374151",
      border: "1px solid #4b5563",
      color: "white",
      borderRadius: "12px",
      marginBottom: "20px",
      fontSize: "18px",
      outline: "none",
      transition: "0.3s",
    },
    button: {
      width: "100%",
      padding: "16px",
      backgroundColor: "#2563eb",
      color: "white",
      border: "none",
      borderRadius: "12px",
      fontSize: "19px",
      fontWeight: "bold",
      cursor: "pointer",
      marginTop: "10px",
      transition: "0.3s",
      boxShadow: "0 4px 12px rgba(37,99,235,0.4)",
    },
    loginText: {
      color: "#9ca3af",
      textAlign: "center",
      marginTop: "25px",
      fontSize: "16px",
    },
    link: {
      color: "#60a5fa",
      fontWeight: "600",
      cursor: "pointer",
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Create a Full-Page Account</h1>

        {error && <p style={styles.errorText}>{error}</p>}

        <form onSubmit={handleRegister}>
          <input
            type="text"
            placeholder="Username"
            style={styles.input}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Email Address"
            style={styles.input}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            style={styles.input}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" style={styles.button}>
            Register
          </button>
        </form>

        <p style={styles.loginText}>
          Already have an account?{" "}
          <span
            style={styles.link}
            onClick={() => navigate("/login")}
          >
            Login here
          </span>
        </p>
      </div>
    </div>
  );
}