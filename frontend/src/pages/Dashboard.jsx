import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api";

function Dashboard() {
  const [employees, setEmployees] = useState([]);
  const [department, setDepartment] = useState("");

  const performanceLabel = (score) => {
    if (score >= 90) return "Outstanding";
    if (score >= 75) return "Strong";
    if (score >= 60) return "Developing";
    return "Needs Improvement";
  };

  const topPerformersCount = employees.filter((emp) => emp.performanceScore >= 85).length;

  const fetchEmployees = async () => {
    try {
      const res = await API.get("/api/employees");
      setEmployees(res.data);
    } catch (error) {
      alert("Failed to fetch employees");
    }
  };

  const searchEmployees = async () => {
    try {
      if (!department) {
        fetchEmployees();
        return;
      }

      const res = await API.get(`/api/employees/search?department=${department}`);
      setEmployees(res.data);
    } catch (error) {
      alert("Search failed");
    }
  };

  const deleteEmployee = async (id) => {
    try {
      await API.delete(`/api/employees/${id}`);
      alert("Employee deleted");
      fetchEmployees();
    } catch (error) {
      alert("Delete failed");
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  return (
    <div className="container dashboard-page">
      <div className="dashboard-header">
        <div>
          <p className="eyebrow">Team performance overview</p>
          <h2>Employee performance and talent pipeline</h2>
          <p className="hero-copy">
            Manage employees with a polished dashboard built for HR decision-making. Filter by department, review rankings, and act on promotion and training recommendations.
          </p>
        </div>
        <div className="dashboard-summary">
          <div>
            <strong>{employees.length}</strong>
            <span>Employees</span>
          </div>
          <div>
            <strong>{topPerformersCount}</strong>
            <span>Top performers</span>
          </div>
        </div>
      </div>

      <div className="search-box">
        <input
          placeholder="Search by department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        />
        <button onClick={searchEmployees}>Search</button>
        <button onClick={fetchEmployees}>Reset</button>
      </div>

      <div className="grid">
        {employees.map((emp, index) => (
          <div className="card" key={emp._id}>
            <div className="card-header">
              <h3>{index + 1}. {emp.name}</h3>
              <span className={`badge badge-${performanceLabel(emp.performanceScore).toLowerCase().replace(" ", "-")}`}>
                {performanceLabel(emp.performanceScore)}
              </span>
            </div>
            <p><b>Email:</b> {emp.email}</p>
            <p><b>Department:</b> {emp.department}</p>
            <p className="skills"><b>Skills:</b> {emp.skills.join(", ")}</p>
            <div className="metric-row">
              <span><b>Score:</b> {emp.performanceScore}</span>
              <span><b>Experience:</b> {emp.experience} years</span>
            </div>

            <div className="card-actions">
              <Link to={`/edit/${emp._id}`}>
                <button>Edit</button>
              </Link>

              <button className="secondary" onClick={() => deleteEmployee(emp._id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;