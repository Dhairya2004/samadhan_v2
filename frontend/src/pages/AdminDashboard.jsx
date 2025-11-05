import { useState, useEffect } from "react";
import ComplaintTable from "../components/ComplaintTable";
import SeverityChart from "../components/SeverityChart";
import Header from "../components/Header";

export default function AdminDashboard() {
  const [department, setDepartment] = useState("");
  const [complaints, setComplaints] = useState([]);

  // Load from localStorage when dashboard opens
  useEffect(() => {
    const saved = localStorage.getItem("complaints");
    if (saved) setComplaints(JSON.parse(saved));
  }, []);

  const handleStatusUpdate = (id, newStatus) => {
    const updated = complaints.map((c) =>
      c.id === id ? { ...c, status: newStatus } : c
    );
    setComplaints(updated);
    localStorage.setItem("complaints", JSON.stringify(updated));
  };

  const departments = ["General", "Water", "Electricity", "Roads", "Health"];

  const filtered =
    department === "" ? complaints : complaints.filter((c) => c.department === department);

  return (
    <div className="min-h-screen bg-gray-100 pb-20">
      <Header />
      <div className="p-4 max-w-5xl mx-auto">
        <h2 className="text-xl font-semibold text-gray-800 mb-4 text-center">
          Admin Dashboard
        </h2>

        <select
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          className="border px-3 py-2 rounded-lg block mx-auto mb-4"
        >
          <option value="">Select Department</option>
          {departments.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>

        {filtered.length > 0 ? (
          <>
            <ComplaintTable complaints={filtered} onUpdate={handleStatusUpdate} />
            <SeverityChart complaints={filtered} />
          </>
        ) : (
          <p className="text-gray-500 text-center mt-10">
            {department
              ? `No complaints for ${department} department.`
              : "Select a department to view complaints."}
          </p>
        )}
      </div>
    </div>
  );
}
