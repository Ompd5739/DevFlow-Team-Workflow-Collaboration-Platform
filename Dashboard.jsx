import { useNavigate } from "react-router-dom";

function Dashboard() {

  const navigate = useNavigate();

  const role = localStorage.getItem("role") || "EMPLOYEE";

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");

    navigate("/");
  };

  return (
    <div className="dashboard">

      {/* ================= SIDEBAR ================= */}

      <aside className="sidebar">

        <div className="sidebar-logo">
          DevFlow
        </div>

        <nav>

          {/* Dashboard */}
          <button
            className="nav-item active"
            onClick={() => navigate("/dashboard")}
          >
            🏠 Dashboard
          </button>

          {/* Employees */}
          <button
            className="nav-item"
            onClick={() => navigate("/employees")}
          >
            👥 Employees
          </button>

          {/* Tasks */}
          <button
            className="nav-item"
            onClick={() => navigate("/tasks")}
          >
            📋 Tasks
          </button>

        </nav>

        {/* Logout */}
        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          🚪 Logout
        </button>

      </aside>


      {/* ================= MAIN CONTENT ================= */}

      <main className="dashboard-content">

        {/* Header */}

        <header className="dashboard-header">

          <div>

            <h1>
              Dashboard
            </h1>

            <p>
              Welcome to DevFlow
            </p>

          </div>


          {/* User Information */}

          <div className="user-info">

            <div className="user-avatar">

              {role === "ADMIN"
                ? "A"
                : "E"}

            </div>

            <div>

              <strong>

                {role === "ADMIN"
                  ? "Administrator"
                  : "Employee"}

              </strong>

              <span>
                {role}
              </span>

            </div>

          </div>

        </header>


        {/* ================= DASHBOARD CARDS ================= */}

        <section className="dashboard-cards">


          {/* Employees Card */}

          <div
            className="dashboard-card"
            onClick={() => navigate("/employees")}
            style={{ cursor: "pointer" }}
          >

            <div className="card-icon">
              👥
            </div>

            <div>

              <h3>
                Employees
              </h3>

              <p>
                Manage team members
              </p>

            </div>

          </div>


          {/* Tasks Card */}

          <div
            className="dashboard-card"
            onClick={() => navigate("/tasks")}
            style={{ cursor: "pointer" }}
          >

            <div className="card-icon">
              📋
            </div>

            <div>

              <h3>
                Tasks
              </h3>

              <p>
                Track development tasks
              </p>

            </div>

          </div>


          {/* Role Card */}

          <div className="dashboard-card">

            <div className="card-icon">
              🔐
            </div>

            <div>

              <h3>
                Role
              </h3>

              <p>
                {role} Access
              </p>

            </div>

          </div>

        </section>


        {/* ================= WELCOME SECTION ================= */}

        <section className="welcome-section">

          <h2>
            Welcome to DevFlow 👋
          </h2>

          <p>
            Manage employees and track development
            tasks from one place.
          </p>


          {/* Quick Actions */}

          <div className="quick-actions">

            <button
              onClick={() => navigate("/employees")}
            >
              View Employees
            </button>

            <button
              onClick={() => navigate("/tasks")}
            >
              View Tasks
            </button>

          </div>

        </section>

      </main>

    </div>
  );
}

export default Dashboard;