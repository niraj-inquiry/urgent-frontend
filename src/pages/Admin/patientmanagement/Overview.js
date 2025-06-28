import React from "react";
import History from "./History";
import Medication from "./Medication";
import OcularExamFinding from "./OcularExamFinding";
import AdditionalDiagnosis from "./AdditionalDiagnosis";
import Refferals from "./Refferals";
import { Link, useSearchParams } from "react-router-dom";
import { useGetPatientByIdQuery } from "../../../store/services/patientApi";

const Overview = () => {
  const [param] = useSearchParams();
  const patientId = param.get("patientId");
  const { data: getPatient } = useGetPatientByIdQuery(patientId, {
    skip: !patientId,
  });
  console.log({ data: getPatient?.data?.data });

  return (
    <>
      <div style={{ marginTop: "70px" }}>
        {/* Tabs and Modal Trigger */}
        <div className="pet-details-nav mb-4">
          <div className=" d-flex justify-content-between align-items-center">
            <h3 className="mb-0">Patient Details</h3>
            <div>
              {/* Trigger Modal */}
              <button
                data-bs-toggle="modal"
                data-bs-target="#newVisit"
                className="btn me-2"
                style={{ backgroundColor: "#4a90a4", color: "#fff" }}
              >
                New Visit
              </button>
              {/* Back Button */}
              <Link to="/admin/patient-management">
                <button
                  className="btn"
                  style={{ backgroundColor: "#b8b9b9", color: "#fff" }}
                >
                  <i className="fa-solid fa-arrow-left" /> Back
                </button>
              </Link>
            </div>
          </div>
          {/* Tab Navigation */}
          <div className="d-flex flex-wrap mt-3">
            <ul className="nav nav-pills">
              <li className="nav-item">
                <a
                  className="nav-link text-secondary active"
                  data-bs-toggle="pill"
                  href="#overview"
                >
                  Overview
                </a>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link text-secondary"
                  data-bs-toggle="pill"
                  href="#history"
                >
                  History
                </a>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link text-secondary"
                  data-bs-toggle="pill"
                  href="#ocularexamfinding"
                >
                  Ocular Exam Findings
                </a>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link text-secondary"
                  data-bs-toggle="pill"
                  href="#additionaldiagnosis"
                >
                  Additional Diagnostics
                </a>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link text-secondary"
                  data-bs-toggle="pill"
                  href="#medications"
                >
                  Diagnosis
                </a>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link text-secondary"
                  data-bs-toggle="pill"
                  href="#medications"
                >
                  Doctor’s Notes
                </a>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link text-secondary"
                  data-bs-toggle="pill"
                  href="#medications"
                >
                  Medications
                </a>
              </li>

              <li className="nav-item">
                <a
                  className="nav-link text-secondary"
                  data-bs-toggle="pill"
                  href="#referrals"
                >
                  Referrals
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Modal */}
        <div
          className="modal fade"
          id="newVisit"
          tabIndex={-1}
          aria-labelledby="exampleModalLabel"
          aria-hidden="true"
        >
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h1 className="modal-title fs-5" id="exampleModalLabel">
                  Add New Visit
                </h1>
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                />
              </div>
              <div className="modal-body">
                <form>
                  <div className="row">
                    <div className="col-md-6">
                      <label htmlFor="visitDate">Visit Date</label>
                      <input
                        type="date"
                        className="form-control"
                        id="visitDate"
                        defaultValue="2025-06-26"
                      />
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="visitTime">Visit Time</label>
                      <input
                        type="time"
                        className="form-control"
                        id="visitTime"
                        defaultValue="10:30"
                      />
                    </div>
                  </div>
                  <div className="row mt-2">
                    <div className="col-md-6">
                      <label htmlFor="visitType">Visit Type</label>
                      <input
                        type="text"
                        className="form-control"
                        id="visitType"
                        defaultValue="Follow-up"
                      />
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="visitReason">Visit Reason</label>
                      <textarea
                        className="form-control"
                        id="visitReason"
                        defaultValue={"Routine vaccination"}
                      />
                    </div>
                  </div>
                </form>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  data-bs-dismiss="modal"
                >
                  Close
                </button>
                <button
                  type="button"
                  className="btn"
                  style={{ backgroundColor: "#4a90a4", color: "#fff" }}
                >
                  Save changes
                </button>
              </div>
            </div>
          </div>
        </div>

        <div class="tab-content">
          {/* overview Tab Content */}
          <div className="tab-pane fade show active" id="overview">
            <div className="row">
              {/* Left Column */}
              <div className="col-md-4">
                <div className="card">
                  <div className="pet-details-profile mt-5 text-center">
                    <img
                      src="https://i.ibb.co/dYW4rvc/51-Vx-Ll-Jsf6-L.jpg"
                      alt="Pet Image"
                      className="pet-details-avatar border"
                    />
                    <h5 className="mb-1">Max</h5>
                    <p className="text-muted mb-2">
                      Patient ID: <span>PT-00123</span>
                    </p>
                    <span className="pet-details-badge pet-details-badge-success fw-semibold">
                      Active
                    </span>
                  </div>
                  <hr />
                  <div className="pet-info mx-3">
                    <h6 className="mb-3">Pet Information</h6>
                    <div className="d-flex justify-content-between mb-2">
                      <span className="text-muted">Pet Name:</span>
                      <strong>Max</strong>
                    </div>
                    <div className="d-flex justify-content-between mb-2">
                      <span className="text-muted">Pet Age:</span>
                      <strong>5 years</strong>
                    </div>
                    <div className="d-flex justify-content-between mb-2">
                      <span className="text-muted">Weight:</span>
                      <strong>12.5 kg</strong>
                    </div>
                    <div className="d-flex justify-content-between mb-2">
                      <span className="text-muted">DOB:</span>
                      <strong>01-02-2020</strong>
                    </div>
                    <div className="d-flex justify-content-between mb-2">
                      <span className="text-muted">Gender:</span>
                      <strong>Male</strong>
                    </div>
                    <div className="d-flex justify-content-between mb-2">
                      <span className="text-muted">Species:</span>
                      <strong>Dog</strong>
                    </div>
                    <div className="d-flex justify-content-between mb-2">
                      <span className="text-muted">Breed:</span>
                      <strong>Labrador</strong>
                    </div>
                    <div className="d-flex justify-content-between mb-2">
                      <span className="text-muted">Reproduction Status:</span>
                      <strong>Neutered</strong>
                    </div>
                  </div>
                  <hr />
                  <div className="mx-3 mb-3">
                    <h6 className="mb-3">Owner Information</h6>
                    <p className="d-flex justify-content-between">
                      <span className="text-muted">Name:</span>
                      <strong>John Doe</strong>
                    </p>
                    <p className="d-flex justify-content-between">
                      <span className="text-muted">Phone:</span>
                      <strong>+91-9876543210</strong>
                    </p>
                    <p className="d-flex justify-content-between">
                      <span className="text-muted">Email:</span>
                      <strong>john@example.com</strong>
                    </p>
                  </div>
                  <hr />
                  <div className="accordion" id="vetAccordion">
                    <div className="accordion-item">
                      <h2 className="accordion-header" id="vetHeading">
                        <button
                          className="accordion-button fw-semibold"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#vetCollapse"
                        >
                          Primary Veterinarian Information
                        </button>
                      </h2>
                      <div
                        id="vetCollapse"
                        className="accordion-collapse collapse show"
                        data-bs-parent="#vetAccordion"
                      >
                        <div className="accordion-body">
                          <p className="d-flex justify-content-between">
                            <span className="text-muted">Name:</span>
                            <strong>Dr. Emily Smith</strong>
                          </p>
                          <p className="d-flex justify-content-between">
                            <span className="text-muted">Phone:</span>
                            <strong>+91-9123456789</strong>
                          </p>
                          <p className="d-flex justify-content-between">
                            <span className="text-muted">Email:</span>
                            <strong>emily@clinic.com</strong>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Right Column */}
              <div className="col-md-8">
                {/* Quick Actions */}
                <div className="card mb-4">
                  <div className="card-body">
                    <h6 className="card-title mb-4">Quick Actions</h6>
                    <div className="pet-details-action-grid">
                      <a
                        routerlink="/admin/appointment"
                        className="pet-details-action-card pet-details-action-blue"
                      >
                        <div className="pet-details-action-icon">
                          <i className="bi bi-calendar-plus-fill" />
                        </div>
                        <div>Schedule Appointment</div>
                      </a>
                      <a
                        className="pet-details-action-card pet-details-action-green"
                        style={{ cursor: "pointer" }}
                      >
                        <div className="pet-details-action-icon">
                          <i className="bi bi-journal-plus" />
                        </div>
                        <div>Add Medical Note</div>
                      </a>
                      <a
                        className="pet-details-action-card pet-details-action-purple"
                        style={{ cursor: "pointer" }}
                      >
                        <div className="pet-details-action-icon">
                          <i className="bi bi-file-medical" />
                        </div>
                        <div>Prescription</div>
                      </a>
                      <a
                        routerlink="/admin/laboratory_mangement"
                        className="pet-details-action-card pet-details-action-yellow"
                      >
                        <div className="pet-details-action-icon">
                          <i className="bi bi-file-earmark-text" />
                        </div>
                        <div>Request Lab Test</div>
                      </a>
                      <a
                        routerlink="/admin/comminucation"
                        className="pet-details-action-card pet-details-action-red"
                      >
                        <div className="pet-details-action-icon">
                          <i className="fa-solid fa-truck-medical" />
                        </div>
                        <div>Emergency Contact</div>
                      </a>
                      <a
                        className="pet-details-action-card pet-details-action-history"
                        style={{ cursor: "pointer" }}
                      >
                        <div className="pet-details-action-icon">
                          <i className="fa-solid fa-clock-rotate-left" />
                        </div>
                        <div>View History</div>
                      </a>
                      <a
                        className="pet-details-action-card pet-details-action-records"
                        style={{ cursor: "pointer" }}
                      >
                        <div className="pet-details-action-icon">
                          <i className="fa-solid fa-share-nodes" />
                        </div>
                        <div>Share Records</div>
                      </a>
                      <a
                        className="pet-details-action-card pet-details-action-cyan"
                        style={{ cursor: "pointer" }}
                      >
                        <div className="pet-details-action-icon">
                          <i className="fa-solid fa-print" />
                        </div>
                        <div>Print Report</div>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Medical History */}
                <div className="card p-3">
                  <h6 className="fw-bold mb-3">Medical History</h6>
                  <h6 className="fw-semibold">Paracetamol</h6>
                  <p>Take twice daily after meals</p>
                  <hr />
                  <h6 className="fw-semibold">Amoxicillin</h6>
                  <p>5-day course, morning and night</p>
                </div>
                {/* Recent Visits */}
                <div className="card p-3 mt-4">
                  <h6 className="fw-bold mb-3">Recent Visits</h6>
                  <div className="bg-light p-3 rounded mb-3">
                    <div className="d-flex justify-content-between">
                      <strong>General Checkup</strong>
                      <small className="text-muted">June 20, 2025</small>
                    </div>
                    <hr />
                    <p className="text-muted mb-1">Visit ID: VT-00045</p>
                    <p className="text-muted mb-1">Type: Routine</p>
                    <p>
                      <strong>Notes:</strong> Pet was healthy, slight fever
                      observed.
                    </p>
                  </div>
                  <div className="bg-light p-3 rounded">
                    <div className="d-flex justify-content-between">
                      <strong>Lab Test - Blood</strong>
                      <small className="text-muted">June 18, 2025</small>
                    </div>
                    <p className="text-muted mb-1">Dr. Emily Smith</p>
                    <span className="badge bg-success">Completed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Historic Diagnosis Tab Content */}
          <div className="tab-pane fade" id="history">
            <History />
          </div>

          {/* Medications Tab Content */}
          <div className="tab-pane fade" id="medications">
            <Medication />
          </div>

          {/* OcularExamFinding Tabs Content */}
          <div className="tab-pane fade" id="ocularexamfinding">
            <OcularExamFinding />
          </div>

          {/* Pet Information Tab Content */}
          <div className="tab-pane fade" id="additionaldiagnosis">
            <AdditionalDiagnosis />
          </div>

          {/* Recheck Recommendations Tab Content */}
          <div className="tab-pane fade" id="referrals">
            <Refferals />
          </div>
        </div>
      </div>
    </>
  );
};

export default Overview;
