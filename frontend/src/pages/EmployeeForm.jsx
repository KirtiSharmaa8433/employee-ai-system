import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api";

function EmployeeForm() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "",
    skills: "",
    performanceScore: "",
    experience: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const employeeData = {
      ...form,
      skills: form.skills.split(",").map((skill) => skill.trim()),
      performanceScore: Number(form.performanceScore),
      experience: Number(form.experience)
    };

    try {
      if (id) {
        await API.put(`/api/employees/${id}`, employeeData);
        alert("Employee updated successfully");
      } else {
        await API.post("/api/employees", employeeData);
        alert("Employee stored successfully");
      }

      navigate("/");
    } catch (error) {
      alert(error.response?.data?.message || "Operation failed");
    }
  };

  useEffect(() => {
    if (!id) return;

    const loadEmployee = async () => {
      try {
        setLoading(true);
        const res = await API.get(`/api/employees/${id}`);
        setForm({
          name: res.data.name || "",
          email: res.data.email || "",
          department: res.data.department || "",
          skills: (res.data.skills || []).join(", "),
          performanceScore: res.data.performanceScore ?? "",
          experience: res.data.experience ?? ""
        });
      } catch (error) {
        alert("Failed to load employee details");
      } finally {
        setLoading(false);
      }
    };

    loadEmployee();
  }, [id]);

  return (
    <div className="container">
      <h2>{id ? "Update Employee" : "Employee Registration Form"}</h2>

      <form onSubmit={handleSubmit} className="form">
        <input
          name="name"
          value={form.name}
          placeholder="Employee Name"
          onChange={handleChange}
          required
        />

        <input
          name="email"
          value={form.email}
          placeholder="Email"
          onChange={handleChange}
          required
        />

        <input
          name="department"
          value={form.department}
          placeholder="Department"
          onChange={handleChange}
          required
        />

        <input
          name="skills"
          value={form.skills}
          placeholder="Skills comma separated, e.g. React, Node.js"
          onChange={handleChange}
          required
        />

        <input
          name="performanceScore"
          type="number"
          value={form.performanceScore}
          placeholder="Performance Score"
          onChange={handleChange}
          required
        />

        <input
          name="experience"
          type="number"
          value={form.experience}
          placeholder="Years of Experience"
          onChange={handleChange}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Loading..." : id ? "Update" : "Add Employee"}
        </button>
      </form>
    </div>
  );
}

export default EmployeeForm;