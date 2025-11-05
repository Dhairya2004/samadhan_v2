import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";
import NavBar from "./components/NavBar";
import CitizenPortal from "./pages/CitizenPortal";
import MyComplaints from "./pages/MyComplaints";
import AdminDashboard from "./pages/AdminDashboard";

function App() {
  const [complaints, setComplaints] = useState(
    JSON.parse(localStorage.getItem("complaints") || "[]")
  );

  const updateComplaints = (list) => {
    setComplaints(list);
    localStorage.setItem("complaints", JSON.stringify(list));
  };

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          {/* Citizen side */}
          <Route
            path="/"
            element={
              <>
                <NavBar onNavigate={() => {}} />
                <CitizenPortal
                  complaints={complaints}
                  setComplaints={updateComplaints}
                />
              </>
            }
          />
          <Route
            path="/complaints"
            element={<MyComplaints complaints={complaints} />}
          />

          {/* Admin side */}
          <Route
            path="/admin"
            element={<AdminDashboard complaints={complaints} setComplaints={updateComplaints} />}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
