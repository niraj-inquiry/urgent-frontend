import React from 'react'

const AdditionalDiagnosis = () => {
  return (
    <div className="container-fluid p-4">
      <div className="row">
        {/* Left Column */}
        <div className="col-md-4 mb-4">
          <div className="card">
            <div className="pet-details-profile mt-5 text-center">
              <img
                src="https://i.ibb.co/dYW4rvc/51-Vx-Ll-Jsf6-L.jpg"
                alt="Max"
                className="pet-details-avatar border"
              />
              <h5 className="mb-1">Max</h5>
              <p className="text-muted mb-2">Patient ID: PT-001</p>
              <small className="text-muted d-block">Dog / Male</small>
              <span className="badge text-bg-success mt-2 rounded-pill px-3">
                Active Patient
              </span>
            </div>
            <hr />
            <div className="pet-info mx-3">
              <h6>Today's Visit Details</h6>
              <div className="row">
                <div className="col-12 d-flex justify-content-between">
                  <div>
                    <span className="text-muted">Visit ID:</span> <br />
                    <span className="fw-semibold">#VT-1001</span>
                  </div>
                  <div>
                    <span className="text-muted">Visit Date:</span> <br />
                    <span className="fw-semibold">27/06/2025</span>
                  </div>
                </div>
                <div className="pet-details-info mt-2">
                  <span className="text-muted">Visit Type</span> <br />
                  <span className="fw-semibold">Dental Checkup</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Right Column */}
        <div className="col-md-8">
          <div className="card bg-white p-3">
            <div className="d-flex justify-content-between">
              <h5>Image &amp; Scan Reports</h5>
              <button
                className="btn fw-semibold"
                style={{ backgroundColor: "#4a90a4", color: "#fff" }}
                data-bs-toggle="modal"
                data-bs-target="#addReportModal"
              >
                + Add New Report
              </button>
            </div>
            <hr />
            {/* Current Reports */}
            <div className="row">
              <div className="col-md-6">
                <div className="medication-card mt-2 card mb-3 p-3">
                  <div className="d-flex justify-content-between">
                    <div className="medication-title">X-Ray</div>
                    <div style={{ cursor: "pointer" }}>
                      <i className="fa-solid fa-trash text-danger me-3" />
                      <i className="fa-solid fa-download text-success" />
                    </div>
                  </div>
                  <div className="medication-details">27-06-2025</div>
                  <div className="notes">
                    <p>
                      <strong>Doctor Notes:</strong> Normal chest scan.
                    </p>
                  </div>
                  <div className="discription">
                    <p>
                      <strong>Description:</strong> No visible fractures or
                      anomalies.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="medication-card mt-2 card mb-3 p-3">
                  <div className="d-flex justify-content-between">
                    <div className="medication-title">Ultrasound</div>
                    <div style={{ cursor: "pointer" }}>
                      <i className="fa-solid fa-trash text-danger me-3" />
                      <i className="fa-solid fa-download text-success" />
                    </div>
                  </div>
                  <div className="medication-details">26-06-2025</div>
                  <div className="notes">
                    <p>
                      <strong>Doctor Notes:</strong> Liver appears healthy.
                    </p>
                  </div>
                  <div className="discription">
                    <p>
                      <strong>Description:</strong> No swelling or abnormalities
                      detected.
                    </p>
                  </div>
                </div>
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
      </div>
      {/* Modal */}
      <div
        className="modal fade"
        id="addReportModal"
        tabIndex={-1}
        aria-labelledby="addReportModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-lg modal-dialog-centered">
          <div className="modal-content mt-5">
            <div className="modal-header">
              <h4 className="modal-title" id="addReportModalLabel">
                Add Report
              </h4>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              />
            </div>
            <div className="modal-body">
              <div className="container">
                <div className="card shadow-sm rounded p-4">
                  <div className="card-body">
                    <form>
                      <div className="mb-3">
                        <label htmlFor="reportType" className="form-label">
                          Report Type
                        </label>
                        <select
                          id="reportType"
                          className="form-select"
                          name="report_type"
                        >
                          <option selected="">Select Report Type</option>
                          <option value="Retinal Scan">Retinal Scan</option>
                          <option value="OCT Scan">OCT Scan</option>
                          <option value="X-Ray">X-Ray</option>
                          <option value="Ultrasound">Ultrasound</option>
                          <option value="MRI">MRI</option>
                        </select>
                      </div>
                      <div className="mb-3">
                        <label htmlFor="examDate" className="form-label">
                          Date of Examination
                        </label>
                        <input
                          type="date"
                          id="examDate"
                          className="form-control"
                          name="date_of_examination"
                        />
                      </div>
                      <div className="mb-3">
                        <label htmlFor="description" className="form-label">
                          Description
                        </label>
                        <textarea
                          id="description"
                          className="form-control"
                          rows={4}
                          placeholder="Enter report description..."
                          defaultValue={""}
                        />
                      </div>
                      <div className="mb-3">
                        <label htmlFor="upload" className="form-label">
                          Upload Images/Documents
                        </label>
                        <div className="border p-3 text-center" id="upload">
                          <i className="fas fa-cloud-upload-alt" /> Drag and drop
                          files here or click to browse
                          <input
                            type="file"
                            className="form-control mt-2"
                            multiple=""
                            accept="image/*,.pdf,.doc,.docx"
                          />
                        </div>
                      </div>
                      <div className="mb-3">
                        <label htmlFor="doctorNotes" className="form-label">
                          Doctor's Notes
                        </label>
                        <textarea
                          id="doctorNotes"
                          className="form-control"
                          rows={4}
                          placeholder="Enter additional notes..."
                          defaultValue={""}
                        />
                      </div>
                      <div className="d-flex justify-content-between">
                        <button
                          type="button"
                          className="btn"
                          data-bs-dismiss="modal"
                          style={{ backgroundColor: "#b8b9b9", color: "#fff" }}
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="btn rounded fw-semibold"
                          style={{ backgroundColor: "#4a90a4", color: "#fff" }}
                        >
                          Save Report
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

  )
}

export default AdditionalDiagnosis
