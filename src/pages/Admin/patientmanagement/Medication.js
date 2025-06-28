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
          {/* Active Medications */}
          <div>
            <h5 className="my-2">Active Medications</h5>
            <div className="row mb-4">
              <div className="col-md-4">
                <div className="card mb-3 shadow-sm">
                  <div className="card-body">
                    <div className="d-flex justify-content-between">
                      <div>
                        <input
                          type="checkbox"
                          className="form-check-input me-2"
                        />
                        <strong>Paracetamol</strong>
                        <p className="mb-1 small text-muted">Take after food</p>
                      </div>
                      <div>
                        <span className="badge active-badge ms-2">Active</span>
                      </div>
                    </div>
                    <hr />
                    <div className="d-flex justify-content-between">
                      <div>
                        Prescribed: <br />
                        <strong>06/20/2025</strong>
                      </div>
                      <div>
                        Price: <br />
                        <strong>$12.00</strong>
                      </div>
                    </div>
                    <div className="d-flex justify-content-between my-3">
                      <span className="badge paid mt-1">Paid</span>
                      <div className="icons" style={{ cursor: "pointer" }}>
                        <i className="fa-solid fa-print text-success" />
                        <i className="fa-solid fa-circle-info text-primary mx-2" />
                        <i className="fa-solid fa-ellipsis-vertical text-dark" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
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
                    <th> Date Prescribed</th>
                    <th>Print Label</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Amoxicillin</td>
                    <td>250mg - Oral</td>
                    <td>Twice daily</td>
                    <td>06/17/2020</td>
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
                    <td>06/17/2020</td>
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

        <div className="text-end mt-3">
          <button
            className="btn"
            style={{ backgroundColor: "#4a90a4", color: "#fff" }}
          >
            <i class="fa-solid fa-download"></i> Download
          </button>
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
        <div className="modal-dialog modal-lg modal-dialog-centered">
          <div className="modal-content mt-5">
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
                    <div
                      style={{
                        display: "flex",
                        fontFamily: "Arial, sans-serif",
                        border: "2px solid #000",
                        width: "100%",
                        height: "auto"
                      }}
                    >
                      {/* Left Vertical Warning */}
                      <div
                        style={{
                          writingMode: "vertical-rl",
                          transform: "rotate(180deg)",
                          backgroundColor: "#e0e0e0",
                          padding: 10,
                          fontWeight: "bold",
                          fontSize: 12,
                          display: "flex",
                          justifyContent: "space-between"
                        }}
                      >
                        KEEP AWAY FROM CHILDREN
                        <br />
                        FOR VETERINARY USE ONLY!
                        <div>
                          <img
                            src="https://i.ibb.co/Xk758LS2/Visionary-Vet-Services-Logo-Black.png"
                            alt=""
                            width="50px"
                            style={{ transform: "rotate(180deg)" }}
                          />
                        </div>
                      </div>
                      {/* Main Label Content */}
                      <div style={{ flex: 1, padding: 10 }}>
                        {/* Header */}
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            fontSize: 13,
                            borderBottom: "1px solid #000",
                            paddingBottom: 5
                          }}
                        >
                          <div>
                            <strong>Visionary Vet Services</strong>
                            <br />
                            17829 Murdock Cir, Port Charlotte, FL 33948
                            <br />
                            Dr. Max Owidhertzt
                          </div>
                          <div style={{ textAlign: "right" }}>
                            (555) 555-5555
                            <br />
                            <strong>Date:</strong> 06/28/2025
                          </div>
                        </div>
                        {/* Medication Info */}
                        <div style={{ marginTop: 10 }}>
                          <strong>
                            <i>Amoxicillin</i>
                          </strong>{" "}
                          &nbsp;&nbsp;&nbsp;&nbsp; <strong>QTY:</strong> 30
                          <br />
                          <br />
                          <div
                            style={{
                              border: "1px solid #000",
                              padding: 5,
                              width: "60%",
                              display: "inline-block",
                              fontSize: 13
                            }}
                          >
                            <strong>Give 1 tablet orally twice daily</strong>
                            <br />
                            Take with food
                          </div>
                          {/* Expiration and Refill */}
                          <div
                            style={{
                              float: "right",
                              border: "1px solid #000",
                              padding: 5,
                              fontSize: 13
                            }}
                          >
                            <strong>Expires:</strong> 08/15/2025
                            <br />
                            <strong>Refills:</strong> 2
                          </div>
                        </div>
                        {/* Pet Info */}
                        <div style={{ marginTop: 40, fontSize: 13 }}>
                          <strong>Buddy</strong>
                          <br />
                          Sarah Johnson&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                          <strong>Sp:</strong> Canine
                        </div>
                      </div>
                    </div>


                    <div className="d-flex justify-content-end gap-2 mt-3">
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
