import { useEffect, useState } from "react";

function Home() {
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/patients")
      .then(res => res.json())
      .then(setPatients);

    fetch("http://localhost:5000/api/doctors")
      .then(res => res.json())
      .then(setDoctors);

    fetch("http://localhost:5000/api/appointments")
      .then(res => res.json())
      .then(setAppointments);
  }, []);

  return (
    <div>
      <h1>Dashboard</h1>

      <div className="dashboard-cards">
        <div className="stat-card blue">
          <h2>{patients.length}</h2>
          <p>Patients</p>
        </div>

        <div className="stat-card green">
          <h2>{doctors.length}</h2>
          <p>Doctors</p>
        </div>

        <div className="stat-card purple">
          <h2>{appointments.length}</h2>
          <p>Appointments</p>
        </div>
      </div>
    </div>
  );
}

export default Home;