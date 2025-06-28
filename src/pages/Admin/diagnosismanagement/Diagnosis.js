import React from "react";
import HistoricDiagnosis from "./HistoricDiagnosis";
import Medications from "./Medications";
import DoctorNotes from "./DoctorNotes";
import PetInformation from "./PetInformation";
import RecheckRecommendation from "./RecheckRecommendation";
import "./diagnosistabs.css"
import { Link, useSearchParams } from "react-router-dom";

const Diagnosis = () => {
  const [param] = useSearchParams();
  const patientId = param.get("patientId");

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
            <a href="/admin/comminucation">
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
            </a>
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
                  id="historic-tab"
                  data-bs-toggle="pill"
                  href="#historic"
                >
                  Historic Diagnosis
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
                  Pet Information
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
        <div class="tab-content">
          {/* Diagnosis Tab Content */}
          <div className="tab-pane fade show active" id="diagnosis">
            <div className="container py-4">
              <div className="row">
                <div className="col-lg-8">
                  {/* Add Diagnosis Form */}
                  <div className="card p-4 mb-4">
                    <h5 className="section-title">Add Diagnosis</h5>
                    <form>
                      <div className="mb-3">
                        <label className="form-label fw-bold">Body Part</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="e.g. Chest or Throat"
                        />
                      </div>
                      <div className="mb-3">
                        <label className="form-label fw-bold">
                          Diagnosis Name
                        </label>
                        <input
                          type="text"
                          className="form-control mb-2"
                          placeholder="Enter diagnosis name..."
                        />
                        {/* Badge display list */}
                        <div className="mt-2">
                          <span className="badge bg-primary me-1">
                            Flu
                            <button
                              type="button"
                              className="btn-close btn-close-white btn-sm ms-1"
                            />
                          </span>
                          <span className="badge bg-primary me-1">
                            Cough
                            <button
                              type="button"
                              className="btn-close btn-close-white btn-sm ms-1"
                            />
                          </span>
                        </div>
                      </div>
                      <div className="mb-3">
                        <label className="form-label fw-bold">Notes</label>
                        <textarea
                          className="form-control"
                          placeholder="Enter Note"
                          defaultValue={""}
                        />
                      </div>
                      <div className="d-flex gap-2">
                        <button
                          type="submit"
                          className="btn btn-custom fw-semibold"
                        >
                          + Add Custom
                        </button>
                      </div>
                    </form>
                  </div>
                  {/* Current Diagnoses Card */}
                  <div className="card p-4 mb-4">
                    <h5 className="section-title">Current Diagnoses</h5>
                    <div className="bg-light p-2 rounded border mt-3">
                      <h6 className="fw-bold mb-2">Chest</h6>
                      <span className="badge rounded-pill text-bg-secondary m-1">
                        Flu
                      </span>
                      <span className="badge rounded-pill text-bg-secondary m-1">
                        Cough
                      </span>
                      <p className="fw-lighter">
                        Note - Requires follow-up in 3 days
                      </p>
                    </div>
                    <div className="bg-light p-2 rounded border mt-3">
                      <h6 className="fw-bold mb-2">Throat</h6>
                      <span className="badge rounded-pill text-bg-secondary m-1">
                        Infection
                      </span>
                      <p className="fw-lighter">
                        Note - Prescribed antibiotics
                      </p>
                    </div>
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

          {/* Historic Diagnosis Tab Content */}
          <div className="tab-pane fade" id="historic">
            <HistoricDiagnosis />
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

          {/* Recheck Recommendations Tab Content */}
          <div className="tab-pane fade" id="recommendations">
            <RecheckRecommendation />
          </div>
        </div>
      </div>
    </>
  );
};

export default Diagnosis;
