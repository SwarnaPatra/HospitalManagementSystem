import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";

function PatientDetail() {
  const { id } = useParams();
  const [patient, setPatient] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/patients")
      .then(res => res.json())
      .then(data => setPatient(data.find(p => p.id == id)));
  }, [id]);

  if (!patient) return <p>Loading...</p>;

  return (
    <div>
      <Link to="/patients/list">Back</Link>
      <h2>{patient.name}</h2>
      <p>{patient.disease}</p>
    </div>
  );
}

export default PatientDetail;