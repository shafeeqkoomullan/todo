import { useEffect, useState } from "react";
import axios from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const getUsers = async () => {
    try {
      const res = await axios.get("/api/auth/admin/users/", {
        headers: {
          Authorization: `Token ${localStorage.getItem("token")}`,
        },
      });

      setUsers(res.data.data);
    } catch (err) {
      console.error("Error fetching users:", err);
    } finally {
      setLoading(false);
    }
  };

  const toggleBlock = async (id) => {
    try {
      await axios.post(
        `/api/auth/admin/users/${id}/toggle-block/`,
        {},
        {
          headers: {
            Authorization: `Token ${localStorage.getItem("token")}`,
          },
        }
      );
      getUsers();
    } catch (err) {
      console.error("Toggle block failed:", err);
    }
  };

  const viewUser = (id) => {
    navigate(`/admin/user/${id}`);
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  useEffect(() => {
    getUsers();
  }, []);

  if (loading) return <h2>Loading Admin Dashboard...</h2>;

  return (
    <div style={styles.container}>
      {/* Top Bar with Logout */}
      <div style={styles.topBar}>
        <h1 style={styles.heading}>Admin Dashboard</h1>
        <button style={styles.logoutBtn} onClick={logout}>Logout</button>
      </div>

      <h2 style={styles.subHeading}>User Management</h2>

      <table style={styles.table}>
        <thead>
          <tr>
            <th>#</th>
            <th>Username</th>
            <th>Status</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((u, index) => (
            <tr key={u.id}>
              <td>{index + 1}</td>
              <td>{u.username}</td>
              <td style={{ color: u.is_blocked ? "red" : "green" }}>
                {u.is_blocked ? "Blocked" : "Active"}
              </td>
              <td>{u.role}</td>
              <td style={styles.actionCol}>
                <button
                  style={styles.viewBtn}
                  onClick={() => viewUser(u.id)}
                >
                  View
                </button>

                <button
                  style={u.is_blocked ? styles.unblockBtn : styles.blockBtn}
                  onClick={() => toggleBlock(u.id)}
                >
                  {u.is_blocked ? "Unblock" : "Block"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
    maxWidth: "900px",
    margin: "0 auto",
    background: "#f7f7f7",
    borderRadius: "10px",
  },

  topBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },

  logoutBtn: {
    padding: "8px 16px",
    background: "#333",
    color: "white",
    border: "none",
    cursor: "pointer",
    borderRadius: "6px",
    fontWeight: "bold",
  },

  heading: {
    fontSize: "30px",
    marginBottom: "10px",
  },

  subHeading: {
    fontSize: "20px",
    marginBottom: "20px",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
    background: "white",
    borderRadius: "8px",
  },

  actionCol: {
    display: "flex",
    gap: "10px",
  },

  viewBtn: {
    padding: "6px 12px",
    border: "1px solid #007bff",
    background: "#007bff",
    color: "white",
    cursor: "pointer",
    borderRadius: "5px",
  },

  blockBtn: {
    padding: "6px 12px",
    background: "red",
    color: "white",
    cursor: "pointer",
    borderRadius: "5px",
  },

  unblockBtn: {
    padding: "6px 12px",
    background: "green",
    color: "white",
    cursor: "pointer",
    borderRadius: "5px",
  },
};
