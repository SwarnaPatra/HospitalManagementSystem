import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Patients from "./pages/Patients";
import PatientList from "./pages/PatientList";
import Doctors from "./pages/Doctors";
import Appointments from "./pages/Appointments";

function App() {
  return (
    <Router>
      <div className="app-container">

        <div className="sidebar">
          <h2>🏥 HMS</h2>
          <Link to="/">Dashboard</Link>
          <Link to="/patients">Add Patient</Link>
          <Link to="/patients/list">Patient List</Link>
          <Link to="/doctors">Doctors</Link>
          <Link to="/appointments">Appointments</Link>
        </div>

        <div className="main">
          <div className="header">
            Hospital Management System
          </div>

          <div className="content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/patients" element={<Patients />} />
              <Route path="/patients/list" element={<PatientList />} />
              <Route path="/doctors" element={<Doctors />} />
              <Route path="/appointments" element={<Appointments />} />
            </Routes>
          </div>
        </div>

      </div>
    </Router>
  );
}

export default App;