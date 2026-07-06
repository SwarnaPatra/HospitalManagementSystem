import { useEffect, useState } from "react";

function Doctors() {
  const [form, setForm] = useState({
    name: "",
    specialization: "",
    experience: ""
  });

  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/doctors")
      .then(res => res.json())
      .then(setDoctors);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:5000/api/doctors", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    alert("Doctor Added");

    fetch("http://localhost:5000/api/doctors")
      .then(res => res.json())
      .then(setDoctors);
  };

  return (
    <div>

      <div className="form-card">
        <h2>Add Doctor</h2>

        <form onSubmit={handleSubmit}>
          <input placeholder="Name" onChange={e => setForm({...form, name: e.target.value})}/>
          <input placeholder="Specialization" onChange={e => setForm({...form, specialization: e.target.value})}/>
          <input placeholder="Experience" onChange={e => setForm({...form, experience: e.target.value})}/>
          <button>Add Doctor</button>
        </form>
      </div>

      <h1>Doctor List</h1>

      {doctors.map(d => (
        <div key={d.id} className="list-card">

          <div className="list-info">
            <h3>{d.name}</h3>
            <p>{d.specialization}</p>
          </div>

          <button
            className="delete-btn"
            onClick={async () => {
              await fetch(`http://localhost:5000/api/doctors/${d.id}`, {
                method: "DELETE"
              });

              setDoctors(doctors.filter(doc => doc.id !== d.id));
            }}
          >
            Delete
          </button>

        </div>
      ))}
    </div>
  );
}

export default Doctors;