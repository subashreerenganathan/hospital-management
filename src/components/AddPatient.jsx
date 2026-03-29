import { useState } from "react";
import { addPatient } from "../services/PatientService";

function AddPatient({ onPatientAdded }) {
  const [patient, setPatient] = useState({
    name: "",
    age: "",
    gender: "",
    phone: "",
    disease: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setPatient({ ...patient, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await addPatient(patient);
      onPatientAdded(res.data); // update parent table
      setPatient({ name: "", age: "", gender: "", phone: "", disease: "" });
    } catch (err) {
      console.error(err);
      setError(err.response?.data || "Failed to add patient");
    }
  };

  return (
    <div className="card p-4 shadow mb-4">
      <h2>Add Patient</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" className="form-control mb-2" value={patient.name} onChange={handleChange} />
        <input name="age" type="number" placeholder="Age" className="form-control mb-2" value={patient.age} onChange={handleChange} />
        <input name="gender" placeholder="Gender" className="form-control mb-2" value={patient.gender} onChange={handleChange} />
        <input name="phone" placeholder="Phone" className="form-control mb-2" value={patient.phone} onChange={handleChange} />
        <input name="disease" placeholder="Disease" className="form-control mb-2" value={patient.disease} onChange={handleChange} />
        <button className="btn btn-primary">Add Patient</button>
      </form>
    </div>
  );
}

export default AddPatient;