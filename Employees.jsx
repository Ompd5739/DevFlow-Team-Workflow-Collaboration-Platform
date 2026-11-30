import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getEmployees,
  createEmployee,
  deleteEmployee
} from "../api/employeeApi";

function Employees() {

  const navigate = useNavigate();

  const role = localStorage.getItem("role");

  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "",
    designation: ""
  });


  // =============================
  // LOAD EMPLOYEES
  // =============================

  const loadEmployees = async () => {

    try {

      setLoading(true);
      setError("");

      const data = await getEmployees();

      console.log("Employees:", data);

      setEmployees(data);

    } catch (error) {

      console.error(error);

      setError(
        "Unable to load employees."
      );

    } finally {

      setLoading(false);

    }
  };


  useEffect(() => {
    loadEmployees();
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
  // CREATE EMPLOYEE
  // =============================

  const handleCreate = async (e) => {

    e.preventDefault();

    try {

      await createEmployee(formData);

      alert("Employee created successfully!");

      setFormData({
        name: "",
        email: "",
        department: "",
        designation: ""
      });

      setShowForm(false);

      loadEmployees();

    } catch (error) {

      console.error(error);

      alert(
        "Failed to create employee."
      );

    }
  };


  // =============================
  // DELETE EMPLOYEE
  // =============================

  const handleDelete = async (id) => {

    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this employee?"
      );

    if (!confirmDelete) {
      return;
    }

    try {

      await deleteEmployee(id);

      alert("Employee deleted successfully!");

      loadEmployees();

    } catch (error) {

      console.error(error);

      alert(
        "Failed to delete employee."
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
            className="nav-item active"
            onClick={() =>
              navigate("/employees")
            }
          >
            👥 Employees
          </button>

          <button
            className="nav-item"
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
              Employees
            </h1>

            <p>
              Manage your development team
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
                : "+ Add Employee"}
            </button>

          )}

        </header>


        {/* ================= CREATE FORM ================= */}

        {showForm && role === "ADMIN" && (

          <section className="welcome-section">

            <h2>
              Add New Employee
            </h2>

            <form
              onSubmit={handleCreate}
              style={{
                marginTop: "20px"
              }}
            >

              <div className="form-group">

                <label>
                  Name
                </label>

                <input
                  type="text"
                  name="name"
                  placeholder="Employee name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />

              </div>


              <div className="form-group">

                <label>
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  placeholder="Employee email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />

              </div>


              <div className="form-group">

                <label>
                  Department
                </label>

                <input
                  type="text"
                  name="department"
                  placeholder="Department"
                  value={formData.department}
                  onChange={handleChange}
                  required
                />

              </div>


              <div className="form-group">

                <label>
                  Designation
                </label>

                <input
                  type="text"
                  name="designation"
                  placeholder="Designation"
                  value={formData.designation}
                  onChange={handleChange}
                  required
                />

              </div>


              <button
                type="submit"
              >
                Create Employee
              </button>

            </form>

          </section>

        )}


        {/* ================= ERROR ================= */}

        {error && (

          <div className="error-message">
            {error}
          </div>

        )}


        {/* ================= EMPLOYEE LIST ================= */}

        <section
          className="welcome-section"
          style={{
            marginTop: "25px"
          }}
        >

          <h2>
            Team Members
          </h2>


          {loading ? (

            <p style={{ marginTop: "20px" }}>
              Loading employees...
            </p>

          ) : employees.length === 0 ? (

            <p style={{ marginTop: "20px" }}>
              No employees found.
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
                  borderCollapse: "collapse"
                }}
              >

                <thead>

                  <tr>

                    <th style={tableHeader}>
                      ID
                    </th>

                    <th style={tableHeader}>
                      Name
                    </th>

                    <th style={tableHeader}>
                      Email
                    </th>

                    <th style={tableHeader}>
                      Department
                    </th>

                    <th style={tableHeader}>
                      Designation
                    </th>

                    {role === "ADMIN" && (
                      <th style={tableHeader}>
                        Action
                      </th>
                    )}

                  </tr>

                </thead>


                <tbody>

                  {employees.map((employee) => (

                    <tr key={employee.id}>

                      <td style={tableCell}>
                        {employee.id}
                      </td>

                      <td style={tableCell}>
                        {employee.name}
                      </td>

                      <td style={tableCell}>
                        {employee.email}
                      </td>

                      <td style={tableCell}>
                        {employee.department}
                      </td>

                      <td style={tableCell}>
                        {employee.designation}
                      </td>

                      {role === "ADMIN" && (

                        <td style={tableCell}>

                          <button
                            onClick={() =>
                              handleDelete(
                                employee.id
                              )
                            }
                            style={{
                              width: "auto",
                              background: "#dc2626",
                              padding: "8px 12px"
                            }}
                          >
                            Delete
                          </button>

                        </td>

                      )}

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
  borderBottom: "1px solid #e2e8f0"
};

const tableCell = {
  padding: "14px",
  borderBottom: "1px solid #e2e8f0",
  color: "#475569"
};


export default Employees;