import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "../api/axios";

export default function AdminUserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [todos, setTodos] = useState([]);

  const getUserDetails = async () => {
    try {
      const res = await axios.get(`/api/auth/admin/users/${id}/`);
      setUser(res.data.user);
      setTodos(res.data.todos);
    } catch (err) {
      console.error("Error fetching user details:", err);
    }
  };

  const toggleBlock = async () => {
    try {
      await axios.post(`/api/auth/admin/users/${id}/toggle-block/`);
      getUserDetails();
    } catch (err) {
      console.error("Block/unblock failed:", err);
    }
  };

  useEffect(() => {
    getUserDetails();
  }, []);

  if (!user) return <h2>Loading user details...</h2>;

  return (
    <div style={{ padding: 20 }}>
      <button onClick={() => navigate("/admin-dashboard")} style={styles.backBtn}>
        ← Back
      </button>

      <h1>User Details</h1>
      <p><strong>Username:</strong> {user.username}</p>
      <p><strong>Role:</strong> {user.role}</p>

      <p>
        <strong>Status:</strong>{" "}
        <span style={{ color: user.is_blocked ? "red" : "green" }}>
          {user.is_blocked ? "Blocked" : "Active"}
        </span>
      </p>

      <button
        style={{
          ...styles.blockBtn,
          backgroundColor: user.is_blocked ? "#4CAF50" : "red",
        }}
        onClick={toggleBlock}
      >
        {user.is_blocked ? "Unblock User" : "Block User"}
      </button>

      <h2 style={{ marginTop: 30 }}>User Todos</h2>

      <ul>
        {todos.map((t) => (
          <li key={t.id}>
            <strong>{t.title}</strong> — {t.description}
          </li>
        ))}
      </ul>
    </div>
  );
}

const styles = {
  backBtn: {
    padding: "6px 14px",
    marginBottom: "20px",
    backgroundColor: "#888",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  blockBtn: {
    padding: "8px 18px",
    border: "none",
    color: "white",
    borderRadius: "6px",
    cursor: "pointer",
  },
};
