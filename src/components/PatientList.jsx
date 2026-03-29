import { useEffect, useState } from "react";
import { getPatients } from "../services/PatientService";
import AddPatient from "./AddPatient";

function PatientList() {
  const [patients, setPatients] = useState([]);

  const fetchPatients = async () => {
    try {
      const res = await getPatients();
      setPatients(res.data);
    } catch (err) {
      console.error("Error fetching patients:", err);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  const handlePatientAdded = (newPatient) => {
    setPatients([...patients, newPatient]);
  };

  return (
    <div className="container mt-4">
      <AddPatient onPatientAdded={handlePatientAdded} />

      <h2>Patient List</h2>
      <table className="table table-bordered mt-2">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
            <th>Gender</th>
            <th>Phone</th>
            <th>Disease</th>
          </tr>
        </thead>
        <tbody>
          {patients.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{p.age}</td>
              <td>{p.gender}</td>
              <td>{p.phone}</td>
              <td>{p.disease}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PatientList;