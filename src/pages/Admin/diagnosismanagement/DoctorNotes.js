import React, { useState } from "react";
import "./diagnosistabs.css";
import { useSearchParams } from "react-router-dom";
import { useGetPatientByIdQuery } from "../../../store/services/patientApi";
import { useGetAllInventoryQuery } from "../../../store/services/inventoryApi";
import { useCreateDoctorNoteMutation, useGetDoctorNotesQuery } from "../../../store/services/doctornotesApi";

const DoctorNotes = () => {
  const [param] = useSearchParams();
  const patientId = param.get("patientId");
  const { data: getPatient } = useGetPatientByIdQuery(patientId, {
    skip: !patientId,
  });

  const { data: inventoryData, isLoading } = useGetAllInventoryQuery();
  const [createDoctorNote] = useCreateDoctorNoteMutation();
  const { data: doctorNotes, refetch } = useGetDoctorNotesQuery(patientId, {
    skip: !patientId,
  });

  const [diagnoses, setDiagnoses] = useState([]); 
  const [showDiagnosisInputs, setShowDiagnosisInputs] = useState(false); 

  const [medications, setMedications] = useState([]);
  const [currentMedication, setCurrentMedication] = useState({
    name: "",
    dosage: "1 tab",
    frequency: "Twice a day",
    duration: "5 days"
  });

  const [formData, setFormData] = useState({
    clinical_notes: "Patient shows signs of fatigue and dry cough.",
    diagnosis_information: "Symptoms consistent with canine flu. Prescribed medication for 5 days.",
    recheck_recommendations: "7-10 days",
    additional_instruction: "Schedule blood test follow-up.",
    attachments: null
  });

  const handleDiagnosisChange = (index, field, value) => {
    const updatedDiagnoses = [...diagnoses];
    updatedDiagnoses[index][field] = value;
    setDiagnoses(updatedDiagnoses);
  };

  const addDiagnosis = () => {
    if (!showDiagnosisInputs) {
      setShowDiagnosisInputs(true);
    }
    setDiagnoses([...diagnoses, { name: "", code: "" }]);
  };

  const removeDiagnosis = (index) => {
    const updatedDiagnoses = diagnoses.filter((_, i) => i !== index);
    setDiagnoses(updatedDiagnoses);
    if (updatedDiagnoses.length === 0) {
      setShowDiagnosisInputs(false);
    }
  };

  const handleMedicationChange = (field, value) => {
    setCurrentMedication(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const addMedication = () => {
    if (currentMedication.name) {
      setMedications([...medications, currentMedication]);
      setCurrentMedication({
        name: "",
        dosage: "1 tab",
        frequency: "Twice a day",
        duration: "5 days"
      });
    }
  };

  const removeMedication = (index) => {
    const updatedMedications = medications.filter((_, i) => i !== index);
    setMedications(updatedMedications);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e) => {
    setFormData(prev => ({
      ...prev,
      attachments: e.target.files[0]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const formPayload = new FormData();
      formPayload.append('patient_id', patientId);
      formPayload.append('clinical_notes', formData.clinical_notes);
      
      const diagnosisString = diagnoses.map(d => `${d.name} (${d.code})`).join(", ");
      formPayload.append('diagnosis', diagnosisString);
      
      formPayload.append('diagnosis_information', formData.diagnosis_information);
      
      const prescriptionString = medications.map(m => 
        `${m.name} — ${m.dosage}, ${m.frequency}, ${m.duration}`
      ).join("; ");
      formPayload.append('prescription', prescriptionString);
      
      formPayload.append('recheck_recommendations', formData.recheck_recommendations);
      formPayload.append('additional_instruction', formData.additional_instruction);
      if (formData.attachments) {
        formPayload.append('attachments', formData.attachments);
      }

      await createDoctorNote(formPayload).unwrap();
      refetch(); 
      alert("Doctor notes saved successfully!");
    } catch (error) {
      console.error("Error saving doctor notes:", error);
      alert("Failed to save doctor notes");
    }
  };

  return (
    <>
      {/* Doctor Notes Tab Content */}
      <div className="container">
        <div className="ocular-exam-container card p-3 my-4">
          <div className="row g-4">
            <div className="col-lg-8">
              {/* Patient Info */}
              <div className="row mb-3">
                <div className="col-md-3 mb-4">
                  <strong>Patient Name</strong>
                  <br />
                  {getPatient?.data?.pet_name || "N/A"}
                </div>
                <div className="col-md-3 mb-4">
                  <strong>Owner Name</strong>
                  <br />
                  {getPatient?.data?.name || "N/A"}
                </div>
                <div className="col-md-3 mb-4">
                  <strong>Patient ID</strong>
                  <br />
                  {getPatient?.data?.id || "N/A"}
                </div>
                <div className="col-md-3 mb-4">
                  <strong>Age/Gender</strong>
                  <br />
                  {getPatient?.data.pet_age || "N/A"} /{" "}
                  {getPatient?.data?.pet_gender}
                </div>
                <div className="col-md-3 mb-2">
                  <strong>Pet Species</strong>
                  <br />
                  {getPatient?.data?.pet_species || "N/A"}
                </div>
                <div className="col-md-3 mb-2">
                  <strong>Pet Breed</strong>
                  <br />
                  {getPatient?.data?.pet_breed || "N/A"}
                </div>
              </div>
              {/* Doctor Notes Form */}
              <form onSubmit={handleSubmit}>
                {/* Clinical Notes */}
                <div className="mb-3">
                  <label className="form-label fw-bold">Clinical Notes</label>
                  <textarea
                    className="form-control"
                    name="clinical_notes"
                    rows={5}
                    placeholder="Enter your clinical notes here..."
                    value={formData.clinical_notes}
                    onChange={handleChange}
                  />
                </div>
                {/* Diagnosis */}
                <div className="row g-3 mb-3">
                  <div className="col-md-12">
                    <label className="form-label fw-bold">Diagnosis</label>
                    {showDiagnosisInputs && diagnoses.map((diagnosis, index) => (
                      <div key={index} className="row g-2 align-items-center mb-2">
                        <div className="col">
                          <input
                            type="text"
                            className="form-control"
                            value={diagnosis.name}
                            onChange={(e) => handleDiagnosisChange(index, 'name', e.target.value)}
                            placeholder="Enter diagnosis"
                          />
                        </div>
                        <div className="col">
                          <input
                            type="text"
                            className="form-control"
                            value={diagnosis.code}
                            onChange={(e) => handleDiagnosisChange(index, 'code', e.target.value)}
                            placeholder="ICD-10 Code"
                          />
                        </div>
                        <div className="col-auto">
                          <button 
                            className="btn btn-danger btn-sm" 
                            type="button"
                            onClick={() => removeDiagnosis(index)}
                          >
                            <i className="fa fa-times" />
                          </button>
                        </div>
                      </div>
                    ))}
                    <button
                      className="btn btn-outline-primary btn-sm mt-2"
                      type="button"
                      onClick={addDiagnosis}
                    >
                      + Add Diagnosis
                    </button>
                  </div>
                </div>
                {/* Diagnosis Information */}
                <label className="form-label fw-bold mt-3">
                  Diagnosis Information
                </label>
                <textarea
                  className="form-control"
                  name="diagnosis_information"
                  rows={5}
                  placeholder="Enter diagnosis information here..."
                  value={formData.diagnosis_information}
                  onChange={handleChange}
                />
                {/* Prescription */}
                <label className="form-label fw-bold mt-3">Prescription</label>
                <div className="row g-2 mb-2">
                  <div className="col-md-3">
                    <select 
                      className="form-select"
                      value={currentMedication.name}
                      onChange={(e) => handleMedicationChange('name', e.target.value)}
                    >
                      <option value="">Select Medication</option>
                      {!isLoading &&
                        inventoryData?.data?.map((item) => (
                          <option key={item.id} value={item.item_name}>
                            {item.item_name}
                          </option>
                        ))}
                    </select>
                  </div>
                  <div className="col-md-2">
                    <input
                      type="text"
                      className="form-control"
                      value={currentMedication.dosage}
                      onChange={(e) => handleMedicationChange('dosage', e.target.value)}
                      placeholder="Dosage"
                    />
                  </div>
                  <div className="col-md-2">
                    <input
                      type="text"
                      className="form-control"
                      value={currentMedication.frequency}
                      onChange={(e) => handleMedicationChange('frequency', e.target.value)}
                      placeholder="Frequency"
                    />
                  </div>
                  <div className="col-md-2">
                    <input
                      type="text"
                      className="form-control"
                      value={currentMedication.duration}
                      onChange={(e) => handleMedicationChange('duration', e.target.value)}
                      placeholder="Duration"
                    />
                  </div>
                  <div className="col-md-3">
                    <button
                      type="button"
                      className="btn w-100"
                      style={{ backgroundColor: "#4a90a4", color: "white" }}
                      onClick={addMedication}
                    >
                      + Add Medication
                    </button>
                  </div>
                </div>
                {/* Added Medications */}
                {medications.length > 0 && (
                  <div className="mt-3">
                    <h6 className="fw-bold">Added Medications</h6>
                    <ul className="list-group">
                      {medications.map((med, index) => (
                        <li key={index} className="list-group-item d-flex justify-content-between align-items-center">
                          {med.name} — {med.dosage}, {med.frequency}, {med.duration}
                          <button 
                            className="btn btn-sm btn-danger"
                            onClick={() => removeMedication(index)}
                          >
                            Remove
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {/* Recheck Recommendations */}
                <label className="form-label fw-bold mt-3">
                  Recheck Recommendations
                </label>
                <div className="row g-2 mb-2">
                  <div className="col-md-6">
                    <select 
                      className="form-select p-2"
                      name="recheck_recommendations"
                      value={formData.recheck_recommendations}
                      onChange={handleChange}
                    >
                      <option value="7-10 days">7-10 days</option>
                      <option value="2 weeks">2 weeks</option>
                      <option value="1 month">1 month</option>
                      <option value="3 months">3 months</option>
                    </select>
                  </div>
                  <div className="col-md-6">
                    <div className="form-floating">
                      <textarea
                        className="form-control"
                        placeholder="Leave a comment here"
                        id="floatingTextarea"
                        name="additional_instruction"
                        value={formData.additional_instruction}
                        onChange={handleChange}
                      />
                      <label htmlFor="floatingTextarea">
                        Additional recheck instructions...
                      </label>
                    </div>
                  </div>
                </div>
                {/* Attachments */}
                <div className="mb-4">
                  <label className="form-label fw-bold mt-3">Attachments</label>
                  <div
                    className="notes-upload-box p-3 border rounded text-center"
                    style={{
                      cursor: "pointer",
                      backgroundColor: "#f8f9fa",
                      minHeight: 120,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <i className="fa-solid fa-cloud-arrow-up fs-2 mb-2" />
                    <input
                      className="form-control form-control-sm"
                      type="file"
                      onChange={handleFileChange}
                    />
                  </div>
                </div>
                {/* Buttons */}
                <div className="d-flex gap-2">
                  <button
                    className="btn"
                    style={{ backgroundColor: "#b8b9b9", color: "white" }}
                    type="button"
                  >
                    <i className="fa-solid fa-print me-1" /> Print
                  </button>
                  <button
                    className="btn"
                    style={{ backgroundColor: "#b8b9b9", color: "white" }}
                    type="button"
                  >
                    <i className="fa-solid fa-share-nodes me-1" /> Share
                  </button>
                  <button
                    className="submit btn fw-bold text-white"
                    style={{ backgroundColor: "#4a90a4" }}
                    type="submit"
                  >
                    <i className="fa-solid fa-floppy-disk me-1" /> Save &amp;
                    Submit to Invoice
                  </button>
                </div>
              </form>
            </div>
            {/* Right Side Panel */}
            <div className="col-lg-4">
              <div className="card p-3">
                <div className="row">
                  <div className="col-md-6">
                    <h6 className="fw-bold mb-3">Previous Notes</h6>
                  </div>
                </div>
                {doctorNotes?.data?.map((note) => (
                  <div key={note.id} className="mb-3 p-2 border-bottom">
                    <p className="mb-1">
                      <strong>Date - {new Date(note.created_at).toLocaleDateString()} {new Date(note.created_at).toLocaleTimeString()}</strong>
                      <br />
                      Notes - {note.clinical_notes}
                    </p>
                    <p className="mb-1">
                      <strong>Diagnosis:</strong> {note.diagnosis}
                    </p>
                    <p className="mb-1">
                      <strong>Prescription:</strong> {note.prescription}
                    </p>
                  </div>
                ))}
                {!doctorNotes?.data?.length && (
                  <p>No previous notes found</p>
                )}
              </div>
            </div>
            {/* End Right Side */}
          </div>
        </div>
      </div>
    </>
  );
};

export default DoctorNotes;