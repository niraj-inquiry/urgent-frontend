import React from "react";
import "./patientmanagement.css";

const History = () => {
  return (
    <div className="container py-4">
      <div className="row">
        {/* Left Column: Recent Visits */}
        <div className="col-md-6 mb-4">
          <div className="card p-3">
            <h6 className="mb-3">Recent Visits</h6>
            {/* Visit Card */}
            <div className="d-flex align-items-start bg-light p-3 rounded mb-3">
              <div
                className="pet-details-visit-icon"
                style={{ backgroundColor: "#4a90a4", color: "#fff" }}
              >
                <i className="fa-solid fa-stethoscope" />
              </div>
              <div className="flex-grow-1 ms-3">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <h6 className="mb-0">General Checkup</h6>
                  <span className="text-muted">26-06-2025</span>
                </div>
                <hr />
                <div className="row">
                  <div className="col-md-6">
                    <h6 className="text-muted fw-normal">Visit ID:</h6>
                    <h6>#VT-1234</h6>
                  </div>
                  <div className="col-md-6">
                    <h6 className="text-muted fw-normal">Visit Type:</h6>
                    <h6>Routine</h6>
                  </div>
                </div>
                <div className="mt-2">
                  <h6 className="text-muted fw-normal">Notes:</h6>
                  <small>Pet was healthy. Slight cough observed.</small>
                </div>
              </div>
            </div>
            {/* Test Card */}
            <div className="d-flex align-items-start bg-light p-3 rounded mx-3 mb-3">
              <div
                className="pet-details-visit-icon"
                style={{ backgroundColor: "#4a90a4", color: "#fff" }}
              >
                <i className="fa-solid fa-vial" />
              </div>
              <div className="flex-grow-1 ms-3">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <h6 className="mb-0">Blood Test</h6>
                  <span className="text-muted">26 Jun 2025, 10:45 AM</span>
                </div>
                <p className="mb-2 text-muted">Dr. Emily Smith</p>
                <span className="badge bg-success fw-semibold">Completed</span>
              </div>
            </div>
          </div>
        </div>
        {/* Right Column: Medical History */}
        <div className="col-md-6">
          <div className="card p-3">
            <h6 className="mb-3 fw-bold">Medical History</h6>
            {/* Medication 1 */}
            <div className="mb-3">
              <h6 className="fw-semibold">Paracetamol</h6>
              <p>Take 1 tablet every 6 hours after meals.</p>
            </div>
            {/* Medication 2 */}
            <div className="mb-3">
              <h6 className="fw-semibold">Amoxicillin</h6>
              <p>Prescribed for 5 days, twice daily.</p>
            </div>
            <hr />
          </div>
        </div>

        {/* Right Column: Medical Note */}
        <div className="col-md-6">
          <div className="card p-3">
            <h6 className="mb-3 fw-bold">Medical Notes</h6>

            {/* Medication 1 */}
            <div className="mb-3">
              <h6 className="fw-semibold">Paracetamol</h6>
              <p>Dosage: 500mg</p>
              <p>Instruction: Take 1 tablet every 6 hours after meals.</p>
              <p>Duration: 3 days</p>
            </div>

            {/* Medication 2 */}
            <div className="mb-3">
              <h6 className="fw-semibold">Amoxicillin</h6>
              <p>Dosage: 250mg</p>
              <p>Instruction: Twice daily after food</p>
              <p>Duration: 5 days</p>
            </div>

            {/* Medication 3 (Optional) */}
            <div className="mb-3">
              <h6 className="fw-semibold">Metronidazole</h6>
              <p>Dosage: 200mg</p>
              <p>Instruction: Once daily at bedtime</p>
              <p>Duration: 7 days</p>
            </div>

            <hr />
          </div>
        </div>

        {/* Right Column: Previous Note */}
        <div className="col-md-6">
          <div className="card p-3">
            <h6 className="mb-3 fw-bold">Previous Medical Notes</h6>

            {/* Medication 1 */}
            <div className="mb-3">
              <h6 className="fw-semibold">Paracetamol</h6>
              <p>Dosage: 500mg</p>
              <p>Instruction: Take 1 tablet every 6 hours after meals.</p>
              <p>Duration: 3 days</p>
            </div>

            {/* Medication 2 */}
            <div className="mb-3">
              <h6 className="fw-semibold">Amoxicillin</h6>
              <p>Dosage: 250mg</p>
              <p>Instruction: Twice daily after food</p>
              <p>Duration: 5 days</p>
            </div>

            {/* Medication 3 (Optional) */}
            <div className="mb-3">
              <h6 className="fw-semibold">Metronidazole</h6>
              <p>Dosage: 200mg</p>
              <p>Instruction: Once daily at bedtime</p>
              <p>Duration: 7 days</p>
            </div>

            <hr />
          </div>
        </div>

      </div>
    </div>
  );
};

export default History;
