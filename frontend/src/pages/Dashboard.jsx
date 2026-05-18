import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api";

function Dashboard() {
  const [employees, setEmployees] = useState([]);
  const [department, setDepartment] = useState("");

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
    <div className="container">
      <h2>Employee List</h2>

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
            <h3>{index + 1}. {emp.name}</h3>
            <p><b>Email:</b> {emp.email}</p>
            <p><b>Department:</b> {emp.department}</p>
            <p><b>Skills:</b> {emp.skills.join(", ")}</p>
            <p><b>Score:</b> {emp.performanceScore}</p>
            <p><b>Experience:</b> {emp.experience} years</p>

            <Link to={`/edit/${emp._id}`}>
              <button>Edit</button>
            </Link>

            <button onClick={() => deleteEmployee(emp._id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;