import React from "react";
import "./diagnosistabs.css";

const HistoricDiagnosis = () => {
  return (
    <>
      {/* Historic Tab Content */}
      <div className="container py-4">
        {/* Filter Section */}
        <div className="row g-3 mb-4">
          <div className="col-md-4">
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
          </div>
          <div className="col-md-4">
            <label className="fw-semibold mb-2">Search Diagnosis</label>
            <input
              type="text"
              className="form-control"
              placeholder="Search by diagnosis name..."
            />
          </div>
        </div>
        {/* Previous Diagnosis List */}
        <div className="card p-3 mb-3">
          <div className="d-flex justify-content-between">
            <div>
              <h6>
                Body Part - <span className="fw-bold">Chest</span>
              </h6>
              <small>
                Diagnosis Name -
                <span className="badge rounded-pill text-bg-secondary m-1">
                  Pneumonia
                </span>
              </small>
              <br />
            </div>
          </div>
          <small className="mt-2">Notes: Required extended antibiotics</small>
        </div>
        <div className="card p-3 mb-3">
          <div className="d-flex justify-content-between">
            <div>
              <h6>
                Body Part - <span className="fw-bold">Throat</span>
              </h6>
              <small>
                Diagnosis Name -
                <span className="badge rounded-pill text-bg-secondary m-1">
                  Tonsillitis
                </span>
              </small>
              <br />
            </div>
          </div>
          <small className="mt-2">Notes: Improved with treatment</small>
        </div>
        <div className="card p-3 mb-3">
          <div className="d-flex justify-content-between">
            <div>
              <h6>
                Body Part - <span className="fw-bold">Leg</span>
              </h6>
              <small>
                Diagnosis Name -
                <span className="badge rounded-pill text-bg-secondary m-1">
                  Fracture
                </span>
              </small>
              <br />
            </div>
          </div>
          <small className="mt-2">
            Notes: Cast removed, recovery in progress
          </small>
        </div>
      </div>
    </>
  );
};

export default HistoricDiagnosis;
