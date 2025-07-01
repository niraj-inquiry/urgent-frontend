import React, { useState } from "react";
import Medications from "./Medications";
import DoctorNotes from "./DoctorNotes";
import PetInformation from "./PetInformation";
import RecheckRecommendation from "./RecheckRecommendation";
import "./diagnosistabs.css";
import { Link, useSearchParams } from "react-router-dom";
import { useCreateDiagnosisMutation, useGetAllDiagnosisQuery } from "../../../store/services/dignosisApi";

const Diagnosis = () => {
  const [param] = useSearchParams();
  const patientId = param.get("patientId");

  // Fetch diagnoses data using RTK Query
  const {
    data: diagnoses,
    isLoading,
    isError,
    refetch
  } = useGetAllDiagnosisQuery();
  
  const [createDiagnosis] = useCreateDiagnosisMutation();

  // Form state
  const [bodyPart, setBodyPart] = useState("");
  const [diagnosisName, setDiagnosisName] = useState("");
  const [diagnosisNames, setDiagnosisNames] = useState([]);
  const [notes, setNotes] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const diagnosis = diagnoses?.data || [];
  const filteredDiagnosis = diagnosis.filter((item) => {
    const term = searchTerm.toLowerCase();
    return (
      item?.diagnosis_body_part?.toLowerCase().includes(term) ||
      item?.diagnosis_name?.some(d =>
        d?.toLowerCase().includes(term)
      )
    );
  });

  // Add diagnosis name to the list
  const addDiagnosisName = (e) => {
    e.preventDefault();
    if (diagnosisName.trim() !== "") {
      setDiagnosisNames([...diagnosisNames, diagnosisName.trim()]);
      setDiagnosisName("");
    }
  };

  // Remove diagnosis name
  const removeDiagnosisName = (index) => {
    const newNames = [...diagnosisNames];
    newNames.splice(index, 1);
    setDiagnosisNames(newNames);
  };

  // Submit diagnosis form
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!bodyPart || diagnosisNames.length === 0) {
      alert("Body part and at least one diagnosis name are required");
      return;
    }

    try {
      await createDiagnosis({
        diagnosis_body_part: bodyPart,
        diagnosis_name: diagnosisNames,
        notes: notes,
        user_id: patientId ? Number(patientId) : null,
      }).unwrap();

      // Reset form
      setBodyPart("");
      setDiagnosisName("");
      setDiagnosisNames([]);
      setNotes("");

      // Refetch diagnoses
      refetch();
    } catch (err) {
      console.error("Failed to create diagnosis:", err);
      alert("Failed to create diagnosis. Please try again.");
    }
  };

  return (
    <>
      <div style={{ marginTop: "70px" }}>
        {/* Navigation */}
        <div className="d-flex justify-content-between">
          <h4>Diagnosis Management</h4>
          <Link to="/admin/diagonosis-management">
            <button
              className="btn text-white"
              style={{ height: "fit-content", backgroundColor: "#b8b9b9" }}
            >
              <i className="fa-solid fa-arrow-left me-2" />
              Back
            </button>
          </Link>
        </div>
        <div className="row my-4">
          <div className="col-md-8 d-flex align-items-center">
            <img
              src="https://i.ibb.co/yFYxCzRM/download.jpg"
              alt="Max"
              className="pet-avatar1 border"
            />
            <div className="info ms-3">
              <h5 className="mb-1">Max</h5>
              <p className="text-muted mb-2">ID: P-12345</p>
            </div>
          </div>
          <div className="col-md-4 d-flex align-items-end justify-content-end">
            <Link to="/admin/communication">
              <button
                type="button"
                className="btn text-white"
                style={{ backgroundColor: "#4a90a4" }}
              >
                <i className="fa-solid fa-phone-flip me-1" />
                <span className="fw-semibold">Contact</span>
              </button>
            </Link>
          </div>
        </div>

        <div className="pet-details-nav mb-4">
          <div className="d-flex flex-wrap">
            <ul className="nav nav-pills">
              <li className="nav-item">
                <a
                  className="nav-link text-secondary active"
                  id="diagnosis-tab"
                  data-bs-toggle="pill"
                  href="#diagnosis"
                >
                  Diagnosis
                </a>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link text-secondary"
                  id="medications-tab"
                  data-bs-toggle="pill"
                  href="#medications"
                >
                  Medications
                </a>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link text-secondary"
                  id="notes-tab"
                  data-bs-toggle="pill"
                  href="#notes"
                >
                  Doctor's Notes
                </a>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link text-secondary"
                  id="information-tab"
                  data-bs-toggle="pill"
                  href="#information"
                >
                  Discharge Summary
                </a>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link text-secondary"
                  id="recommendations-tab"
                  data-bs-toggle="pill"
                  href="#recommendations"
                >
                  Recheck Recommendations
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="tab-content">
          {/* Diagnosis Tab Content */}
          <div className="tab-pane fade show active" id="diagnosis">
            <div className="container py-4">
              <div className="row g-3 mb-4">
                {/* <div className="col-md-4">
                  <label className="fw-semibold mb-2">Date Range</label>
                  <input type="date" className="form-control" />
                </div>
                <div className="col-md-4">
                  <label className="fw-semibold mb-2">Appointment Type</label>
                  <select className="form-select">
                    <option selected="">All Appointment Types</option>
                    <option value="regular">Regular Checkup</option>
                    <option value="emergency">Emergency Visit</option>
                    <option value="followup">Follow-up</option>
                  </select>
                </div> */}
               
              </div>
              <div className="row">
                <div className="col-lg-8">
                  {/* Add Diagnosis Form */}
                  <div className="card p-4 mb-4">
                    <h5 className="section-title">Add Diagnosis</h5>
                    <form onSubmit={handleSubmit}>
                      <div className="mb-3">
                        <label className="form-label fw-bold">Body Part</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="e.g. Chest or Throat"
                          value={bodyPart}
                          onChange={(e) => setBodyPart(e.target.value)}
                          required
                        />
                      </div>
                      <div className="mb-3">
                        <label className="form-label fw-bold">
                          Diagnosis Name
                        </label>
                        <div className="input-group">
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Enter diagnosis name..."
                            value={diagnosisName}
                            onChange={(e) => setDiagnosisName(e.target.value)}
                          />
                          <button
                            className="btn btn-primary"
                            type="button"
                            onClick={addDiagnosisName}
                          >
                            Add
                          </button>
                        </div>
                        {/* Badge display list */}
                        <div className="mt-2">
                          {diagnosisNames.map((name, index) => (
                            <span
                              key={index}
                              className="badge bg-primary me-1 mb-1"
                            >
                              {name}
                              <button
                                type="button"
                                className="btn-close btn-close-white btn-sm ms-1"
                                onClick={() => removeDiagnosisName(index)}
                                aria-label="Remove"
                              />
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="mb-3">
                        <label className="form-label fw-bold">Notes</label>
                        <textarea
                          className="form-control"
                          placeholder="Enter Note"
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                        />
                      </div>
                      <div className="d-flex gap-2">
                        <button
                          type="submit"
                          className="btn btn-custom fw-semibold"
                          disabled={!bodyPart || diagnosisNames.length === 0}
                        >
                          + Add Custom
                        </button>
                      </div>
                    </form>
                  </div>

                  {/* Current Diagnoses Card */}
                   <div className="col-md-4 mb-3">
                        <label className="fw-semibold mb-2">Search Diagnosis</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Search by diagnosis name..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                  {/* <div className="card p-4 mb-4">
                    
                    <h5 className="section-title">Current Diagnoses</h5>
                    {isLoading ? (
                      <p>Loading diagnosis...</p>
                    ) : isError ? (
                      <p>Error loading diagnoses</p>
                    ) : !filteredDiagnosis ||
                    filteredDiagnosis.length === 0 ? (
                      <p>No diagnoses found</p>
                    ) : (
                      filteredDiagnosis.map((diagnosis) => (
                        <div
                          key={diagnosis.id}
                          className="bg-light p-2 rounded border mt-3"
                        >
                          <h6 className="fw-bold mb-2">
                            {diagnosis.diagnosis_body_part}
                          </h6>
                          {diagnosis.diagnosis_name.map((name, index) => (
                            <span
                              key={index}
                              className="badge rounded-pill text-bg-secondary m-1"
                              style={{ color: "#000" }}
                            >
                              {name}
                            </span>
                          ))}
                          {diagnosis.notes && (
                            <p className="fw-lighter mt-2">
                              Note - {diagnosis.notes}
                            </p>
                          )}
                          <p className="text-muted mt-1 mb-0">
                            <small>
                              Created:{" "}
                              {new Date(diagnosis.created_at).toLocaleString()}
                            </small>
                          </p>
                        </div>
                      ))
                    )}
                  </div> */}
                  <div className="card p-4 mb-4">
                    <h5 className="section-title">Current Diagnoses</h5>

                    {isLoading ? (
                      <p>Loading diagnosis...</p>
                    ) : isError ? (
                      <p className="text-danger">Error loading diagnoses</p>
                    ) : filteredDiagnosis?.length === 0 ? (
                      <p>No diagnoses found</p>
                    ) : (
                      filteredDiagnosis.map((diagnosis) => (
                        <div
                          key={diagnosis.id}
                          className="bg-light p-2 rounded border mt-3"
                        >
                          <h6 className="fw-bold mb-2">{diagnosis.diagnosis_body_part}</h6>

                          {Array.isArray(diagnosis.diagnosis_name) &&
                            diagnosis.diagnosis_name.map((name, index) => (
                              <span
                                key={index}
                                className="badge rounded-pill text-bg-secondary m-1"
                                style={{ color: "#000" }}
                              >
                                {name}
                              </span>
                            ))}

                          {diagnosis.notes && (
                            <p className="fw-lighter mt-2">Note - {diagnosis.notes}</p>
                          )}

                          <p className="text-muted mt-1 mb-0">
                            <small>
                              Created:{" "}
                              {new Date(diagnosis.created_at).toLocaleString()}
                            </small>
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
                {/* Sidebar */}
                <div className="col-lg-4">
                  {/* Related Information Card */}
                  <div className="card p-4 mb-4">
                    <h5 className="section-title">Related Information</h5>
                    <div className="bg-light p-2 rounded border mt-2">
                      <h6 className="fw-bold mb-2">Medications</h6>
                      <ul className="list-unstyled mb-3">
                        <li>
                          <i className="fa-solid fa-pills text-danger me-2" />
                          Paracetamol
                        </li>
                        <li>
                          <i className="fa-solid fa-pills text-danger me-2" />
                          Ibuprofen
                        </li>
                        <li>
                          <i className="fa-solid fa-pills text-danger me-2" />
                          Amoxicillin
                        </li>
                      </ul>
                    </div>
                    <div className="bg-light p-2 rounded border mt-3">
                      <h6 className="fw-bold mb-2">Recent Lab Results</h6>
                      <ul className="list-unstyled">
                        <li>
                          <i
                            className="fa-solid fa-flask me-2"
                            style={{ color: "purple" }}
                          />
                          Blood Test
                        </li>
                        <li>
                          <i
                            className="fa-solid fa-flask me-2"
                            style={{ color: "purple" }}
                          />
                          X-Ray
                        </li>
                        <li>
                          <i
                            className="fa-solid fa-flask me-2"
                            style={{ color: "purple" }}
                          />
                          Urine Test
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Medications Tab Content */}
          <div className="tab-pane fade" id="medications">
            <Medications />
          </div>

          {/* Doctor Notes Tabs Content */}
          <div className="tab-pane fade" id="notes">
            <DoctorNotes />
          </div>

          {/* Pet Information Tab Content */}
          <div className="tab-pane fade" id="information">
            <PetInformation />
          </div>

          <div className="tab-pane fade" id="recommendations">
            <RecheckRecommendation />
          </div>
        </div>
      </div>
    </>
  );
};

export default Diagnosis;