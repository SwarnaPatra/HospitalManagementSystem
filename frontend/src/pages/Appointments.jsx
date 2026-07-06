import { useEffect, useState } from "react";

function Appointments() {
  const [form, setForm] = useState({
    patient_id: "",
    doctor_id: "",
    appointment_date: ""
  });

  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);

  // Load data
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

  // Add appointment
  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/api/appointments", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(form)
    });

    const msg = await res.text();
    console.log("ADD RESPONSE:", msg);

    alert("Appointment Booked");

    // Refresh list
    fetch("http://localhost:5000/api/appointments")
      .then(res => res.json())
      .then(setAppointments);
  };

  // DELETE appointment (FIXED)
  const deleteAppointment = async (id) => {
    console.log("Deleting ID:", id);

    const res = await fetch(`http://localhost:5000/api/appointments/${id}`, {
      method: "DELETE"
    });

    const text = await res.text();
    console.log("DELETE RESPONSE:", text);

    if (res.ok) {
      setAppointments(appointments.filter(app => app.id !== id));
    } else {
      alert("Delete failed");
    }
  };

  return (
    <div>

      {/* FORM */}
      <div className="form-card">
        <h2>Book Appointment</h2>

        <form onSubmit={handleSubmit}>
          <select onChange={e => setForm({ ...form, patient_id: e.target.value })}>
            <option>Select Patient</option>
            {patients.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>

          <select onChange={e => setForm({ ...form, doctor_id: e.target.value })}>
            <option>Select Doctor</option>
            {doctors.map(d => (
              <option key={d.id} value={d.id}>{d.name}</option>
            ))}
          </select>

          <input
            type="date"
            onChange={e => setForm({ ...form, appointment_date: e.target.value })}
          />

          <button>Book Appointment</button>
        </form>
      </div>

      {/* LIST */}
      <h1>All Appointments</h1>

      {appointments.map(a => (
        <div key={a.id} className="list-card">

          <div className="list-info">
            <h3>{a.patient_name} → {a.doctor_name}</h3>
            <p>{new Date(a.appointment_date).toLocaleDateString()}</p>
          </div>

          <button
            className="delete-btn"
            onClick={() => deleteAppointment(a.id)}
          >
            Delete
          </button>

        </div>
      ))}

    </div>
  );
}

export default Appointments;