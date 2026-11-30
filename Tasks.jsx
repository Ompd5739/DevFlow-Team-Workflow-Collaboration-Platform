import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getTasks,
  createTask,
  updateTask,
  deleteTask
} from "../api/taskApi";

function Tasks() {

  const navigate = useNavigate();

  const role =
    localStorage.getItem("role") || "EMPLOYEE";

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "TODO",
    assignedEmployeeId: ""
  });


  // =============================
  // LOAD TASKS
  // =============================

  const loadTasks = async () => {

    try {

      setLoading(true);
      setError("");

      const data = await getTasks();

      console.log("Tasks:", data);

      setTasks(data);

    } catch (error) {

      console.error("TASK API ERROR:", error);

      setError(
        "Unable to load tasks."
      );

    } finally {

      setLoading(false);

    }
  };


  useEffect(() => {
    loadTasks();
  }, []);


  // =============================
  // FORM INPUT
  // =============================

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };


  // =============================
  // CREATE TASK
  // =============================

  const handleCreate = async (e) => {

    e.preventDefault();

    try {

      const taskData = {
        title: formData.title,
        description: formData.description,
        status: formData.status,
        assignedEmployeeId:
          formData.assignedEmployeeId
            ? Number(formData.assignedEmployeeId)
            : null
      };

      await createTask(taskData);

      alert("Task created successfully!");

      setFormData({
        title: "",
        description: "",
        status: "TODO",
        assignedEmployeeId: ""
      });

      setShowForm(false);

      loadTasks();

    } catch (error) {

      console.error(error);

      alert(
        "Failed to create task."
      );

    }
  };


  // =============================
  // UPDATE STATUS
  // =============================

  const handleStatusChange = async (
    task
  ) => {

    const newStatus =
      task.status === "TODO"
        ? "IN_PROGRESS"
        : task.status === "IN_PROGRESS"
        ? "COMPLETED"
        : "TODO";

    try {

      await updateTask(
        task.id,
        {
          ...task,
          status: newStatus
        }
      );

      loadTasks();

    } catch (error) {

      console.error(error);

      alert(
        "Failed to update task."
      );

    }
  };


  // =============================
  // DELETE TASK
  // =============================

  const handleDelete = async (id) => {

    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this task?"
      );

    if (!confirmDelete) {
      return;
    }

    try {

      await deleteTask(id);

      alert("Task deleted successfully!");

      loadTasks();

    } catch (error) {

      console.error(error);

      alert(
        "Failed to delete task."
      );

    }
  };


  return (
    <div className="dashboard">

      {/* ================= SIDEBAR ================= */}

      <aside className="sidebar">

        <div className="sidebar-logo">
          DevFlow
        </div>

        <nav>

          <button
            className="nav-item"
            onClick={() =>
              navigate("/dashboard")
            }
          >
            🏠 Dashboard
          </button>

          <button
            className="nav-item"
            onClick={() =>
              navigate("/employees")
            }
          >
            👥 Employees
          </button>

          <button
            className="nav-item active"
            onClick={() =>
              navigate("/tasks")
            }
          >
            📋 Tasks
          </button>

        </nav>

        <button
          className="logout-btn"
          onClick={() => {

            localStorage.removeItem("token");
            localStorage.removeItem("role");

            navigate("/");

          }}
        >
          🚪 Logout
        </button>

      </aside>


      {/* ================= MAIN ================= */}

      <main className="dashboard-content">

        <header className="dashboard-header">

          <div>

            <h1>
              Tasks
            </h1>

            <p>
              Manage development tasks
            </p>

          </div>

          {role === "ADMIN" && (

            <button
              onClick={() =>
                setShowForm(!showForm)
              }
              style={{
                width: "auto",
                padding: "12px 20px"
              }}
            >
              {showForm
                ? "Close"
                : "+ Create Task"}
            </button>

          )}

        </header>


        {/* ================= CREATE FORM ================= */}

        {showForm && role === "ADMIN" && (

          <section className="welcome-section">

            <h2>
              Create New Task
            </h2>

            <form
              onSubmit={handleCreate}
              style={{
                marginTop: "20px"
              }}
            >

              <div className="form-group">

                <label>
                  Title
                </label>

                <input
                  type="text"
                  name="title"
                  placeholder="Task title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />

              </div>


              <div className="form-group">

                <label>
                  Description
                </label>

                <input
                  type="text"
                  name="description"
                  placeholder="Task description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                />

              </div>


              <div className="form-group">

                <label>
                  Status
                </label>

                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    padding: "12px",
                    border:
                      "1px solid #d1d5db",
                    borderRadius: "7px",
                    fontSize: "15px"
                  }}
                >

                  <option value="TODO">
                    TODO
                  </option>

                  <option value="IN_PROGRESS">
                    IN_PROGRESS
                  </option>

                  <option value="COMPLETED">
                    COMPLETED
                  </option>

                </select>

              </div>


              <div className="form-group">

                <label>
                  Assigned Employee ID
                </label>

                <input
                  type="number"
                  name="assignedEmployeeId"
                  placeholder="Employee ID"
                  value={
                    formData.assignedEmployeeId
                  }
                  onChange={handleChange}
                />

              </div>


              <button type="submit">
                Create Task
              </button>

            </form>

          </section>

        )}


        {/* ================= ERROR ================= */}

        {error && (

          <div
            className="error-message"
            style={{
              marginTop: "20px"
            }}
          >
            {error}
          </div>

        )}


        {/* ================= TASK LIST ================= */}

        <section
          className="welcome-section"
          style={{
            marginTop: "25px"
          }}
        >

          <h2>
            All Tasks
          </h2>


          {loading ? (

            <p style={{ marginTop: "20px" }}>
              Loading tasks...
            </p>

          ) : tasks.length === 0 ? (

            <p style={{ marginTop: "20px" }}>
              No tasks found.
            </p>

          ) : (

            <div
              style={{
                overflowX: "auto",
                marginTop: "20px"
              }}
            >

              <table
                style={{
                  width: "100%",
                  borderCollapse:
                    "collapse"
                }}
              >

                <thead>

                  <tr>

                    <th style={tableHeader}>
                      ID
                    </th>

                    <th style={tableHeader}>
                      Title
                    </th>

                    <th style={tableHeader}>
                      Description
                    </th>

                    <th style={tableHeader}>
                      Status
                    </th>

                    <th style={tableHeader}>
                      Employee
                    </th>

                    <th style={tableHeader}>
                      Action
                    </th>

                  </tr>

                </thead>


                <tbody>

                  {tasks.map((task) => (

                    <tr key={task.id}>

                      <td style={tableCell}>
                        {task.id}
                      </td>

                      <td style={tableCell}>
                        {task.title}
                      </td>

                      <td style={tableCell}>
                        {task.description}
                      </td>

                      <td style={tableCell}>
                        {task.status}
                      </td>

                      <td style={tableCell}>

                        {task.employee?.name ||
                          task.employeeName ||
                          task.assignedEmployeeId ||
                          "Not Assigned"}

                      </td>

                      <td style={tableCell}>

                        <button
                          onClick={() =>
                            handleStatusChange(
                              task
                            )
                          }
                          style={{
                            width: "auto",
                            padding:
                              "8px 12px",
                            marginRight: "6px"
                          }}
                        >
                          Update Status
                        </button>


                        {role === "ADMIN" && (

                          <button
                            onClick={() =>
                              handleDelete(
                                task.id
                              )
                            }
                            style={{
                              width: "auto",
                              padding:
                                "8px 12px",
                              background:
                                "#dc2626"
                            }}
                          >
                            Delete
                          </button>

                        )}

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          )}

        </section>

      </main>

    </div>
  );
}


// =============================
// TABLE STYLES
// =============================

const tableHeader = {
  textAlign: "left",
  padding: "14px",
  background: "#f1f5f9",
  color: "#334155",
  borderBottom:
    "1px solid #e2e8f0"
};

const tableCell = {
  padding: "14px",
  borderBottom:
    "1px solid #e2e8f0",
  color: "#475569"
};

export default Tasks;