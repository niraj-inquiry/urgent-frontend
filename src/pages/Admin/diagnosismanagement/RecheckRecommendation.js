import React from "react";
import "./diagnosistabs.css";

const RecheckRecommendation = () => {
  return (
    <>
      {/* Referrals Tab Content */}
      <div className="container">
        <div className="card p-3">
          {/* Header */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h5 className="fw-bold">Recheck Recommendations</h5>
              <p className="mb-0 text-muted">
                Manage and track patient recheck schedules and recommendations
              </p>
            </div>
            <div className="d-flex gap-2">
              <button className="btn btn-outline-dark">
                <i className="fa-solid fa-print me-1" /> Print
              </button>
              <button className="btn btn-outline-dark mx-1">
                <i className="fa-solid fa-download me-1" /> Download
              </button>
              <button className="btn btn-dark">
                <i className="fa-solid fa-pen-to-square me-1" /> Edit
              </button>
            </div>
          </div>
          {/* Pet Info */}
          <div className="border rounded p-3 mb-4 bg-white">
            <div className="row g-3">
              <div className="col-md-3">
                <strong>Pet Name</strong>
                <br />
                Bruno
              </div>
              <div className="col-md-3">
                <strong>Recheck Date</strong>
                <br />
                February 15, 2024
              </div>
              <div className="col-md-3">
                <strong>Species</strong>
                <br />
                Dog
              </div>
              <div className="col-md-3">
                <strong>Pet Breed</strong>
                <br />
                Labrador
              </div>
              <div className="col-md-3">
                <strong>Pet Gender / Age</strong>
                <br />
                Male / 4 years
              </div>
              <div className="col-md-3">
                <strong>Owner Name</strong>
                <br />
                John Doe
              </div>
              <div className="col-md-3">
                <strong>Owner Contact</strong>
                <br />
                +91 9876543210
              </div>
              <div className="col-md-3">
                <strong>Owner Email</strong>
                <br />
                john.doe@email.com
              </div>
            </div>
          </div>
          {/* Upcoming Rechecks */}
          <div className="border rounded p-3 mb-4 bg-light">
            <h6 className="fw-bold mb-3">Upcoming Rechecks</h6>
            <div className="card p-3 mb-3">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <p className="mb-1 fw-bold">Max Brown</p>
                  <p className="mb-1 text-muted">Dental Follow-up</p>
                </div>
                <span className="badge text-bg-warning">Due Tomorrow</span>
              </div>
            </div>
            <div className="card p-3 mb-3">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <p className="mb-1 fw-bold">Luna Smith</p>
                  <p className="mb-1 text-muted">Vaccination Booster</p>
                </div>
                <span className="badge text-bg-danger">Overdue</span>
              </div>
            </div>
            <div className="card p-3">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <p className="mb-1 fw-bold">Charlie Davis</p>
                  <p className="mb-1 text-muted">Post-Surgery Check</p>
                </div>
                <span className="badge text-bg-success">Next Week</span>
              </div>
            </div>
          </div>
          {/* Recheck Categories */}
          <div className="border rounded p-3 mb-4 bg-light">
            <h6 className="fw-bold mb-3">Recheck Categories</h6>
            <div className="row g-3">
              <div className="col-md-3">
                <div className="border p-3 text-center rounded bg-white">
                  <i className="fa-solid fa-heart-pulse text-danger" /> Urgent
                  Follow-ups
                  <br />
                  <small>5 patients</small>
                </div>
              </div>
              <div className="col-md-3">
                <div className="border p-3 text-center rounded bg-white">
                  <i className="fa-solid fa-syringe text-primary" /> Vaccination
                  Due
                  <br />
                  <small>12 patients</small>
                </div>
              </div>
              <div className="col-md-3">
                <div className="border p-3 text-center rounded bg-white">
                  <i className="fa-solid fa-stethoscope text-success" /> Routine
                  Checkups
                  <br />
                  <small>8 patients</small>
                </div>
              </div>
              <div className="col-md-3">
                <div className="border p-3 text-center rounded bg-white">
                  <i className="fa-solid fa-pills text-warning" /> Medication
                  Review
                  <br />
                  <small>3 patients</small>
                </div>
              </div>
            </div>
          </div>
          {/* Recent Recheck Completions */}
          <div className="border rounded p-3 mb-4 bg-white">
            <h6 className="fw-bold mb-3">Recent Recheck Completions</h6>
            <div className="mb-2 d-flex justify-content-between align-items-center">
              <div className="d-flex align-items-center">
                <img
                  src="doctor1.jpg"
                  alt="Max"
                  className="doctor-avatar1 border"
                />
                <p className="ms-2">
                  <strong>Dr. Smith</strong>
                  <br />
                  Completed 3 rechecks today
                </p>
              </div>
              <small className="text-muted">Date - 2025-06-25 10:00 AM</small>
            </div>
            <div className="mb-2 d-flex justify-content-between align-items-center">
              <div className="d-flex align-items-center">
                <img
                  src="doctor2.jpg"
                  alt="Emily"
                  className="doctor-avatar1 border"
                />
                <p className="ms-2">
                  <strong>Dr. Emily</strong>
                  <br />
                  Completed 2 rechecks today
                </p>
              </div>
              <small className="text-muted">Date - 2025-06-24 04:30 PM</small>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default RecheckRecommendation;
