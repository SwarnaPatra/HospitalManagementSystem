import { useState } from "react";

function Patients() {
  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",
    disease: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:5000/api/patients", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(form)
    });

    alert("Patient Added");
  };

  return (
    <div className="form-card">
      <h2>Add Patient</h2>

      <form onSubmit={handleSubmit}>
        <input placeholder="Name" onChange={e => setForm({...form, name: e.target.value})}/>
        <input placeholder="Age" onChange={e => setForm({...form, age: e.target.value})}/>
        <input placeholder="Gender" onChange={e => setForm({...form, gender: e.target.value})}/>
        <input placeholder="Disease" onChange={e => setForm({...form, disease: e.target.value})}/>
        <button>Add Patient</button>
      </form>
    </div>
  );
}

export default Patients;