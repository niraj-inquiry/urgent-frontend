import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Objective from "./Objective";
import Assessment from "./Assessment";
import Plan from "./Plan";
import SurgeryReport from "./SurgeryReport";
import DischargeSummary from "./DischargeSummary";
import SurgeryVisit from "./SurgerVisit";
import { useGetPatientByIdQuery } from "../../../store/services/patientApi";

const Subjective = () => {
  const [param] = useSearchParams();
  const patientId = param.get("patientId");
  const { data: getPatient } = useGetPatientByIdQuery(patientId, {
    skip: !patientId,
  });
  const [textValue, setTextValue] = useState("");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("PatientVisitForm"));
    if (saved?.reason_for_visit) {
      setTextValue(saved.reason_for_visit);
    }
  }, []);

  const handleChange = (e) => {
    setTextValue(e.target.value);
  };

  const handleNext = () => {
    const existing = JSON.parse(localStorage.getItem("PatientVisitForm")) || {};
    const updated = {
      ...existing,
      reason_for_visit: textValue,
    };
    localStorage.setItem("PatientVisitForm", JSON.stringify(updated));
  };

  const goToTab = (tabId) => {
    const tabTrigger = document.querySelector(
      `[data-bs-toggle="pill"][href="#${tabId}"]`
    );
    if (tabTrigger) {
      tabTrigger.click(); // triggers Bootstrap's tab behavior
    }
  };

  return (
    <>
      <div style={{ marginTop: "70px" }}>
        <div className="d-flex justify-content-between">
          <h4>Surgery Management</h4>
          <Link to="/admin/surgery-management">
            <button
              className="btn"
              style={{
                height: "fit-content",
                backgroundColor: "#b8b9b9",
                color: "#fff",
              }}
            >
              <i className="fa-solid fa-arrow-left me-2" />
              Back
            </button>
          </Link>
        </div>
        {/* Navigation */}
        <div className="row my-4">
          <div className="col-md-8 d-flex align-items-center">
            {getPatient?.data?.pet_image ? (
              <img
                src={getPatient?.data?.pet_image}
                alt="Max"
                className="pet-avatar1 border"
              />
            ) : (
              <img
                src="https://i.ibb.co/kgTXVmpz/download.jpg"
                alt="Max"
                className="pet-avatar1 border"
              />
            )}

            <div className="info ms-3">
              <h5 className="mb-1">{getPatient?.data?.pet_name || "N/A"}</h5>
              <p className="text-muted mb-2">
                ID: {getPatient?.data?.id} • {getPatient?.data?.pet_gender} •
                {getPatient?.data?.pet_species} • {getPatient?.data?.pet_age}{" "}
                years
              </p>
            </div>
          </div>
          <div className="col-md-4 d-flex align-items-end justify-content-end">
            <button
              type="button"
              className="btn text-white"
              style={{ backgroundColor: "#4a90a4" }}
              data-bs-toggle="modal"
              data-bs-target="#surgeryvisit"
            >
              <i className="fa-solid fa-plus me-1" />
              <span className="fw-semibold">Add New Surgery Visit</span>
            </button>
          </div>
        </div>

        {/* <!-- Surgery Visit Modal --> */}
        <div
          class="modal fade"
          id="surgeryvisit"
          tabindex="-1"
          aria-labelledby="exampleModalLabel"
          aria-hidden="true"
        >
          <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
              <div class="modal-header">
                <h5 class="modal-title" id="exampleModalLabel">
                  Add New Surgery Visit
                </h5>
                <button
                  type="button"
                  class="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                ></button>
              </div>
              <div class="modal-body">
                <form>
                  <div class="mb-3">
                    <label for="name" class="form-label">
                      Patient
                    </label>
                    <input
                      type="text"
                      class="form-control"
                      id="name"
                      aria-describedby="name"
                      value="Max"
                    />
                  </div>
                  <div class="mb-3">
                    <label for="date" class="form-label">
                      Date
                    </label>
                    <input
                      type="date"
                      class="form-control"
                      id="date"
                      aria-describedby="date"
                    />
                  </div>
                  <div class="mb-3">
                    <label for="file" class="form-label">
                      Attachment
                    </label>
                    <input
                      type="file"
                      class="form-control"
                      id="file"
                      aria-describedby="file"
                    />
                  </div>
                  <div class="mb-3">
                    <label for="date" class="form-label">
                      Note
                    </label>
                    <textarea
                      class="form-control"
                      placeholder="Leave a note here"
                      id="floatingTextarea2"
                    ></textarea>
                  </div>
                </form>
              </div>
              <div class="modal-footer">
                <button
                  type="button"
                  class="btn text-white"
                  data-bs-dismiss="modal"
                  style={{ backgroundColor: "#b8b9b9" }}
                >
                  Close
                </button>
                <button
                  type="button"
                  class="btn text-white"
                  style={{ backgroundColor: "#4a90a4" }}
                >
                  Add
                </button>
              </div>
            </div>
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
                  href="#subjective"
                >
                  Subjective
                </a>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link text-secondary"
                  id="historic-tab"
                  data-bs-toggle="pill"
                  href="#objective"
                >
                  Objective
                </a>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link text-secondary"
                  id="medications-tab"
                  data-bs-toggle="pill"
                  href="#assessment"
                >
                  Assessment
                </a>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link text-secondary"
                  id="notes-tab"
                  data-bs-toggle="pill"
                  href="#plan"
                >
                  Plan
                </a>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link text-secondary"
                  id="information-tab"
                  data-bs-toggle="pill"
                  href="#surgeryreport"
                >
                  Surgery Report
                </a>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link text-secondary"
                  id="recommendations-tab"
                  data-bs-toggle="pill"
                  href="#dischargesummary"
                >
                  Discharge Summary
                </a>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link text-secondary"
                  id="surgeryvisit1-tab"
                  data-bs-toggle="pill"
                  href="#surgeryvisit1"
                >
                  Surgery History
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div class="tab-content">
          {/* Subjective Tab Content */}
          <div className="tab-pane fade show active" id="subjective">
            <div className="container my-4">
              <div className="card p-4 shadow-sm border-0">
                <div className="row mb-3">
                  <div className="col-md-3">
                    <small className="text-muted">Pet Name</small>
                    <p className="mb-2 fw-semibold">
                      {getPatient?.data?.pet_name || "N/A"}
                    </p>
                    <small className="text-muted">Vaccine Status</small>
                    <p className="mb-2 fw-semibold text-success">
                      {getPatient?.data?.vaccine_status || "N/A"}
                    </p>
                  </div>
                  <div className="col-md-3">
                    <small className="text-muted">Species / Breed</small>
                    <p className="mb-2 fw-semibold">
                      {getPatient?.data?.pet_species || "N/A"} /{" "}
                      {getPatient?.data?.pet_breed || "N/A"}
                    </p>
                    <small className="text-muted">Owner</small>
                    <p className="mb-2 fw-semibold">
                      {getPatient?.data?.name || "N/A"}
                    </p>
                  </div>
                  <div className="col-md-3">
                    <small className="text-muted">Age / Gender</small>
                    <p className="mb-2 fw-semibold">
                      {getPatient?.data?.pet_age} years /{" "}
                      {getPatient?.data?.pet_gender} (
                      {getPatient?.data?.pet_reproduction_status || "N/A"})
                    </p>
                    <small className="text-muted">Patient ID</small>
                    <p className="mb-2 fw-semibold">{getPatient?.data?.id}</p>
                  </div>
                  <div className="col-md-3">
                    <small className="text-muted">Weight</small>
                    <p className="mb-2 fw-semibold">
                      {getPatient?.data?.pet_weight} kg
                    </p>
                    <small className="text-muted">Last Visit</small>
                    <p className="mb-2 fw-semibold">2025-03-15</p>
                  </div>
                </div>
                <div className="mb-4">
                  <label className="form-label fw-semibold">
                    Reason for Visit
                  </label>
                  <textarea
                    className="form-control"
                    value={textValue}
                    onChange={handleChange}
                  />
                </div>
                <div className="d-flex justify-content-end">
                  <button
                    className="btn fw-semibold"
                    style={{ backgroundColor: "#4a90a4", color: "#fff" }}
                    onClick={handleNext}
                    // onClick={() => goToTab("medications")}
                  >
                    Next <i className="fa-solid fa-arrow-right ms-1" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Objective Tab Content */}
          <div class="tab-pane fade" id="objective">
            <Objective />
          </div>

          {/* Assessment Tab Content */}
          <div class="tab-pane fade" id="assessment">
            <Assessment />
          </div>

          {/* Plan Tab Content */}
          <div class="tab-pane fade" id="plan">
            <Plan />
          </div>

          {/* Surgeryreport Tab Content */}
          <div class="tab-pane fade" id="surgeryreport">
            <SurgeryReport />
          </div>

          {/* Dischargesummary Tab Content */}
          <div class="tab-pane fade" id="dischargesummary">
            <DischargeSummary />
          </div>

          {/* Surgeryvisit1 Tab Content */}
          <div className="tab-pane fade" id="surgeryvisit1">
            <SurgeryVisit />
          </div>
        </div>
      </div>
    </>
  );
};

export default Subjective;
