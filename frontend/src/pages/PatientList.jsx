import { useEffect, useState } from "react";

function PatientList() {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/patients")
      .then(res => res.json())
      .then(setPatients);
  }, []);

  const deletePatient = async (id) => {
    await fetch(`http://localhost:5000/api/patients/${id}`, {
      method: "DELETE"
    });

    setPatients(patients.filter(p => p.id !== id));
  };

  return (
    <div style={{ width: "100%" }}>
      <h1>Patient List</h1>

      {patients.map(p => (
        <div key={p.id} className="list-card">

          {/* LEFT SIDE */}
          <div className="list-info">
            <h3>{p.name}</h3>
            <p>{p.disease}</p>
          </div>

          {/* RIGHT SIDE */}
          <button
            className="delete-btn"
            onClick={() => deletePatient(p.id)}
          >
            Delete
          </button>

        </div>
      ))}
    </div>
  );
}

export default PatientList;