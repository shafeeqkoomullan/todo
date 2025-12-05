import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../api/axios";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

export default function Todos() {
  const navigate = useNavigate();
  const [todos, setTodos] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "Work",
    priority: "Medium",
  });

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }
    fetchTodos();
  }, []);

  // FETCH ALL TODOS
  const fetchTodos = async () => {
    try {
      const res = await axios.get("/api/todo/", {
        headers: { Authorization: `Token ${token}` },
      });
      setTodos(res.data.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  // CREATE OR UPDATE TODO
  const handleAddOrUpdate = async () => {
    try {
      if (editingId) {
        // UPDATE
        await axios.put(`/api/todo/${editingId}/`, form, {
          headers: { Authorization: `Token ${token}` },
        });
        setEditingId(null);
      } else {
        // CREATE
        await axios.post("/api/todo/", form, {
          headers: { Authorization: `Token ${token}` },
        });
      }

      // RESET FORM
      setForm({
        title: "",
        description: "",
        category: "Work",
        priority: "Medium",
      });

      fetchTodos();
    } catch (err) {
      console.log(err);
    }
  };

  // DELETE TODO
  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/todo/${id}/`, {
        headers: { Authorization: `Token ${token}` },
      });
      fetchTodos();
    } catch (err) {
      console.log(err);
    }
  };

  const startEdit = (todo) => {
    setEditingId(todo.id);
    setForm({
      title: todo.title,
      description: todo.description,
      category: todo.category,
      priority: todo.priority,
    });
  };

  const logoutUser = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const handleDragEnd = (result) => {
    if (!result.destination) return;
    const items = Array.from(todos);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);
    setTodos(items);
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>Your Todos</h1>

      {/* FORM */}
      <div>
        <input
          type="text"
          placeholder="Todo Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <input
          type="text"
          placeholder="Todo Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <select
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        >
          <option>Work</option>
          <option>Personal</option>
          <option>Other</option>
        </select>

        <select
          value={form.priority}
          onChange={(e) => setForm({ ...form, priority: e.target.value })}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <button onClick={handleAddOrUpdate}>
          {editingId ? "Update Todo" : "Add Todo"}
        </button>
      </div>

      {/* LIST */}
      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="todos">
          {(provided) => (
            <div ref={provided.innerRef} {...provided.droppableProps}>
              {todos.map((todo, index) => (
                <Draggable
                  key={todo.id}
                  draggableId={String(todo.id)}
                  index={index}
                >
                  {(provided) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                      style={{
                        padding: "15px",
                        background: "#eef",
                        margin: "10px 0",
                        ...provided.draggableProps.style,
                      }}
                    >
                      <h3>{todo.title}</h3>
                      <p>{todo.description}</p>

                      <button onClick={() => startEdit(todo)}>Edit</button>
                      <button onClick={() => handleDelete(todo.id)}>
                        Delete
                      </button>
                    </div>
                  )}
                </Draggable>
              ))}

              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>

      <button onClick={logoutUser}>Logout</button>
    </div>
  );
}
