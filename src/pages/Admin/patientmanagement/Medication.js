import React from "react";
import "./patientmanagement.css";

const Medication = () => {
  return (
    <>
      <div className="container mt-4">
        <div className="medications-container card bg-white p-3 rounded">
          {/* Header with "Add Medication" Button */}
          <div className="d-flex justify-content-between">
            <h5>Current Medications</h5>
            <button
              className="btn fw-semibold"
              style={{ backgroundColor: "#4a90a4", color: "#fff" }}
              data-bs-toggle="modal"
              data-bs-target="#addMedicationModal"
            >
              + Add Medication
            </button>
          </div>
          <hr />
          {/* Current Medications (Static) */}
          <div className="medication-card mt-4 card p-3">
            <div className="d-flex justify-content-between">
              <div className="medication-title">Amoxicillin</div>
            </div>
            <div className="medication-details">250mg - Oral - Twice daily</div>
            <div className="medication-details mt-2">
              <i className="fa-solid fa-file-lines me-2 medication-actions" />
              Take after meals for 5 days.
            </div>
          </div>
          <div className="medication-card mt-3 card p-3">
            <div className="d-flex justify-content-between">
              <div className="medication-title">Paracetamol</div>
            </div>
            <div className="medication-details">
              500mg - Injection - Once daily
            </div>
            <div className="medication-details mt-2">
              <i className="fa-solid fa-file-lines me-2 medication-actions" />
              Monitor temperature after administration.
            </div>
          </div>
          {/* Medication History */}
          <div className="medication-history-table border mt-4">
            <h5 className="pt-3 px-3">Medication History</h5>
            <div className="table-responsive p-3">
              <table className="table table-hover table-bordered">
                <thead>
                  <tr>
                    <th>Medication</th>
                    <th>Dosage</th>
                    <th>Frequency</th>
                    <th>Print Label</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Amoxicillin</td>
                    <td>250mg - Oral</td>
                    <td>Twice daily</td>
                    <td>
                      <button
                        className="btn btn-sm text-white"
                        style={{ backgroundColor: "#4a90a4" }}
                      >
                        Print
                      </button>
                    </td>
                  </tr>
                  <tr>
                    <td>Paracetamol</td>
                    <td>500mg - Injection</td>
                    <td>Once daily</td>
                    <td>
                      <button
                        className="btn btn-sm text-white"
                        style={{ backgroundColor: "#4a90a4" }}
                      >
                        Print
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      {/* Add Medication Modal */}
      <div
        className="modal fade"
        id="addMedicationModal"
        tabIndex={-1}
        aria-labelledby="addMedicationModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title" id="addMedicationModalLabel">
                Add Medication
              </h4>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              />
            </div>
            <div className="modal-body">
              <div className="container py-4">
                <form>
                  <div className="card p-4 shadow-sm">
                    <div className="row g-3 mb-3">
                      <div className="col-md-6">
                        <label className="form-label">Medication Name</label>
                        <select className="form-select">
                          <option>Select Medicine</option>
                          <option>Amoxicillin</option>
                          <option>Paracetamol</option>
                          <option>Ibuprofen</option>
                        </select>
                      </div>
                      <div className="col-md-6">
                        <label className="form-label">Dosage</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Enter dosage"
                        />
                      </div>
                    </div>
                    <div className="row g-3 mb-3">
                      <div className="col-md-6">
                        <label className="form-label">Frequency</label>
                        <select className="form-select">
                          <option>Once daily</option>
                          <option>Twice daily</option>
                          <option>Every 6 hours</option>
                        </select>
                      </div>
                      <div className="col-md-6">
                        <label className="form-label">Route</label>
                        <select className="form-select">
                          <option>Oral</option>
                          <option>Injection</option>
                          <option>Topical</option>
                        </select>
                      </div>
                    </div>
                    <h6 className="mt-3 mb-2 fw-bold">Billing Information</h6>
                    <div className="row g-3 mb-3">
                      <div className="col-md-6">
                        <label className="form-label">Unit Price</label>
                        <input
                          type="number"
                          className="form-control"
                          placeholder={0.0}
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label">Quantity</label>
                        <input type="number" className="form-control" />
                      </div>
                    </div>
                    <h5>Total Amount: $50.00</h5>
                    <div className="form-check mb-3">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        defaultChecked=""
                      />
                      <label className="form-check-label">
                        Automatically add to patient invoice
                      </label>
                    </div>
                    <label className="form-label">Special Instructions</label>
                    <textarea
                      className="form-control mb-4"
                      rows={3}
                      placeholder="Enter special instructions"
                      defaultValue={""}
                    />
                    <h6 className="fw-bold mb-3">Label Preview</h6>
                    <div className="label-preview mb-4">
                      <i className="fa-solid fa-tag" />
                      <pre>Amoxicillin - 250mg - Oral - Twice daily</pre>
                    </div>
                    <div className="d-flex justify-content-end gap-2">
                      <button
                        className="btn"
                        data-bs-dismiss="modal"
                        style={{ backgroundColor: "#b8b9b9", color: "#fff" }}
                      >
                        Cancel
                      </button>
                      <button
                        className="btn fw-semibold"
                        style={{ backgroundColor: "#4a90a4", color: "#fff" }}
                      >
                        Save
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Medication;
