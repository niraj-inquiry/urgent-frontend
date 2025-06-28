import React from "react";
import "./diagnosistabs.css"

const Medications = () => {
  return (
    <>
      {/* Medications Tab Content */}
        <div className="container">
          {/* Filters and Actions */}
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h4>Current Medications</h4>
            <div>
              <button className="btn me-2" style={{backgroundColor: "#b8b9b9", color: "white"}}>
                Print Options
              </button>
              <button
                className="btn fw-semibold text-white"
                style={{ backgroundColor: "#4a90a4" }}
                data-bs-toggle="modal"
                data-bs-target="#addMedicationModal"
              >
                + Add Medication
              </button>
              {/* Add New Medication Modal */}
              <div className="modal fade" id="addMedicationModal" role="dialog">
                <div className="modal-dialog modal-lg modal-dialog-centered" role="document">
                  <div className="modal-content mt-5">
                    <div className="modal-header">
                      <h4>Add Medication</h4>
                      <button
                        type="button"
                        className="btn-close"
                        data-bs-dismiss="modal"
                      />
                    </div>
                    <div className="modal-body">
                      <div className="container">
                        <div className="card p-4">
                          <form>
                            <div className="row g-3 mb-3">
                              <div className="col-md-6">
                                <label className="form-label fw-semibold">
                                  Medication Name
                                </label>
                                <select className="form-select">
                                  <option hidden="" selected="">
                                    Select Medication Name
                                  </option>
                                  <option>Paracetamol</option>
                                  <option>Ibuprofen</option>
                                </select>
                              </div>
                              <div className="col-md-6">
                                <label className="form-label fw-semibold">
                                  Dosage
                                </label>
                                <input
                                  type="text"
                                  className="form-control"
                                  placeholder="e.g., 1 tablet"
                                />
                              </div>
                            </div>
                            <div className="row g-3 mb-3">
                              <div className="col-md-6">
                                <label className="form-label fw-semibold">
                                  Frequency
                                </label>
                                <select className="form-select">
                                  <option hidden="" selected="">
                                    Select Frequency
                                  </option>
                                  <option>Daily</option>
                                  <option>Twice Daily</option>
                                  <option>Weekly</option>
                                </select>
                              </div>
                              <div className="col-md-6">
                                <label className="form-label fw-semibold">
                                  Duration
                                </label>
                                <input
                                  type="number"
                                  className="form-control"
                                  placeholder="e.g., 2 weeks"
                                />
                              </div>
                            </div>
                            <div className="mb-3">
                              <label className="form-label fw-semibold">
                                Special Instructions
                              </label>
                              <textarea
                                className="form-control"
                                rows={3}
                                placeholder="Enter any special instructions or notes"
                                defaultValue={""}
                              />
                            </div>
                            <div className="mb-4">
                              <label className="form-label fw-semibold">
                                Prescription Date
                              </label>
                              <input type="date" className="form-control" />
                            </div>
                            <div className="d-flex justify-content-end gap-2">
                              <button
                                type="button"
                                className="btn btn-outline-dark"
                                data-bs-dismiss="modal"
                              >
                                Cancel
                              </button>
                              <button
                                type="submit"
                                className="btn btn-save fw-semibold text-white"
                                style={{ backgroundColor: "#4a90a4" }}
                              >
                                Save Medication
                              </button>
                            </div>
                          </form>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Active Medications */}
          <div className="card bg-white p-3 mb-4">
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
            {/* Completed Medications */}
            <h5 className="mb-3">Completed Medications</h5>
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
                        <strong>Ibuprofen</strong>
                        <p className="mb-1 small text-muted">
                          Use only for pain relief
                        </p>
                      </div>
                      <div>
                        <span className="badge completed-badge ms-2">
                          Completed
                        </span>
                      </div>
                    </div>
                    <hr />
                    <div className="d-flex justify-content-between">
                      <div>
                        Prescribed: <br />
                        <strong>05/15/2025</strong>
                      </div>
                      <div>
                        Price: <br />
                        <strong>$8.50</strong>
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
        </div>
    </>
  );
};

export default Medications;
