import { useNavigate } from "react-router-dom";

export default function HomePage() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const buttonStyles = {
    base: {
      padding: "12px 28px",
      fontSize: "17px",
      border: "none",
      color: "white",
      borderRadius: "10px",
      cursor: "pointer",
      transition: "0.3s ease",
      fontWeight: "bold",
      boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
    },
    login: { backgroundColor: "#3498db" },
    register: { backgroundColor: "#2ecc71" },
    todos: { backgroundColor: "#9b59b6" },
    addTodo: { backgroundColor: "#f39c12" },  // NEW BUTTON STYLE
    logout: { backgroundColor: "#e74c3c" }
  };

  const logoutUser = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #dfe9f3, #ffffff)",
        padding: "20px",
        fontFamily: "Segoe UI, sans-serif",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          textAlign: "center",
          maxWidth: "900px",
          width: "100%",
          padding: "40px",
          background: "white",
          borderRadius: "20px",
          boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
          margin: "auto",
        }}
      >
        <h1
          style={{
            fontSize: "48px",
            marginBottom: "20px",
            color: "#2c3e50",
            fontWeight: "800",
          }}
        >
          Welcome to Your Todo Manager
        </h1>

        <p
          style={{
            maxWidth: "700px",
            margin: "0 auto 40px auto",
            fontSize: "20px",
            color: "#4a5568",
            lineHeight: "1.6",
          }}
        >
          Organize your tasks with priorities, categories, and reminders.  
          Your productivity starts here!
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "25px",
            flexWrap: "wrap",
          }}
        >
          {!token && (
            <>
              <button
                onClick={() => navigate("/login")}
                style={{ ...buttonStyles.base, ...buttonStyles.login }}
                onMouseOver={(e) =>
                  (e.target.style.backgroundColor = "#2980b9")
                }
                onMouseOut={(e) =>
                  (e.target.style.backgroundColor = "#3498db")
                }
              >
                Login
              </button>

              <button
                onClick={() => navigate("/register")}
                style={{ ...buttonStyles.base, ...buttonStyles.register }}
                onMouseOver={(e) =>
                  (e.target.style.backgroundColor = "#27ae60")
                }
                onMouseOut={(e) =>
                  (e.target.style.backgroundColor = "#2ecc71")
                }
              >
                Register
              </button>
            </>
          )}

          {token && (
            <>
              <button
                onClick={() => navigate("/todos")}
                style={{ ...buttonStyles.base, ...buttonStyles.todos }}
                onMouseOver={(e) =>
                  (e.target.style.backgroundColor = "#8e44ad")
                }
                onMouseOut={(e) =>
                  (e.target.style.backgroundColor = "#9b59b6")
                }
              >
                Go to Todos
              </button>

              {/* ⭐ NEW ADD TODO BUTTON */}
              <button
                onClick={() => navigate("/todos")}
                style={{ ...buttonStyles.base, ...buttonStyles.addTodo }}
                onMouseOver={(e) =>
                  (e.target.style.backgroundColor = "#d68910")
                }
                onMouseOut={(e) =>
                  (e.target.style.backgroundColor = "#f39c12")
                }
              >
                Add Todo
              </button>

              <button
                onClick={logoutUser}
                style={{ ...buttonStyles.base, ...buttonStyles.logout }}
                onMouseOver={(e) =>
                  (e.target.style.backgroundColor = "#c0392b")
                }
                onMouseOut={(e) =>
                  (e.target.style.backgroundColor = "#e74c3c")
                }
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
