import axios from "axios";
import { useEffect, useState } from "react";

function Dashboard({ isAdmin }) {

  const token = localStorage.getItem("access");

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("pending");

  // ---------------- GET TASKS ----------------
  async function getTasks() {

    try {

      const response = await axios.get(
        "http://127.0.0.1:8000/api/tasks/",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTasks(response.data);

    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getTasks();
  }, []);

  // ---------------- CREATE TASK (USER + ADMIN) ----------------
  async function createTask() {

    try {

      await axios.post(
        "http://127.0.0.1:8000/api/tasks/",
        {
          title,
          description,
          status,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTitle("");
      setDescription("");
      setStatus("pending");

      getTasks();

      alert("Task created");

    } catch (error) {
      alert("Failed");
    }
  }

  // ---------------- DELETE TASK ----------------
  async function deleteTask(id) {

    try {

      await axios.delete(
        `http://127.0.0.1:8000/api/tasks/${id}/`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      getTasks();

    } catch (error) {
      alert("Delete failed");
    }
  }

  return (
    <div style={{ padding: "20px" }}>

      {/* HEADER */}
      <h1>
        {isAdmin ? "Admin Dashboard 🧑‍💼" : "User Dashboard 👤"}
      </h1>

      <button
        onClick={() => {
          localStorage.removeItem("access");
          window.location.reload();
        }}
      >
        Logout
      </button>

      <hr />

      {/* CREATE TASK */}
      <h2>Create Task</h2>

      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <br /><br />

      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="pending">Pending</option>
        <option value="in_progress">In Progress</option>
        <option value="completed">Completed</option>
      </select>

      <br /><br />

      <button onClick={createTask}>
        Create Task
      </button>

      <hr />

      {/* TASK LIST */}
      <h2>
        {isAdmin ? "All Users Tasks" : "My Tasks"}
      </h2>

      {tasks.length === 0 && <p>No tasks found</p>}

      {tasks.map((task) => (
        <div key={task.id} style={{
          border: "1px solid gray",
          marginBottom: "10px",
          padding: "10px"
        }}>

          <h3>{task.title}</h3>
          <p>{task.description}</p>
          <p>Status: {task.status}</p>

          {isAdmin && (
            <p style={{ color: "blue" }}>
              Admin View (can see all users)
            </p>
          )}

          <button onClick={() => deleteTask(task.id)}>
            Delete
          </button>

        </div>
      ))}

    </div>
  );
}

export default Dashboard;