import React from 'react'

const Refferals = () => {
  return (
    <>
      <div className="container-fluid p-4">
        <div className="row">
          {/* Left Section */}
          <div className="col-md-4">
            <div className="card">
              <div className="pet-details-profile mt-5 text-center">
                <img
                  src="https://i.ibb.co/dYW4rvc/51-Vx-Ll-Jsf6-L.jpg"
                  alt="Max"
                  className="pet-details-avatar border"
                />
                <h5 className="mb-1">Max</h5>
                <p className="text-muted mb-2">Patient ID: PT-101</p>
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
                      <span className="fw-semibold">#VT-5001</span>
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
          {/* Medical Tests Section */}
          <div className="col-md-8">
            <div className="card bg-white p-3">
              <div className="d-flex justify-content-between">
                <h5>Referrals</h5>
                <button
                  className="btn fw-semibold"
                  style={{ backgroundColor: "#4a90a4", color: "#fff" }}
                  data-bs-toggle="modal"
                  data-bs-target="#addReferralModal"
                >
                  + New Referrals
                </button>
              </div>
              <hr />
              <div className="medication-card mt-4 card p-3">
                <div className="d-flex justify-content-between">
                  <div className="medication-title">Specialist</div>
                  <div className="medication-actions" />
                </div>
                <div className="medication-details mb-2">
                  Referred due to abnormal scan results
                </div>
                <div className="medication-details">
                  Referred to: Dr. Sarah Wilson
                </div>
                <div className="medication-details">Date: 30-06-2025</div>
              </div>
              <div className="medication-card mt-4 card p-3">
                <div className="d-flex justify-content-between">
                  <div className="medication-title">General</div>
                  <div className="medication-actions" />
                </div>
                <div className="medication-details mb-2">
                  Routine examination follow-up
                </div>
                <div className="medication-details">Referred to: Dr. John Doe</div>
                <div className="medication-details">Date: 01-07-2025</div>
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
      </div>
      {/* Add Referral Modal */}
      <div
        className="modal fade"
        id="addReferralModal"
        tabIndex={-1}
        aria-labelledby="addReferralModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-lg modal-dialog-centered">
          <div className="modal-content mt-5">
            <div className="modal-header">
              <h4 className="modal-title" id="addReferralModalLabel">
                Add Referral
              </h4>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              />
            </div>
            <div className="modal-body">
              <div className="container my-3">
                <div className="card shadow-sm p-4">
                  <div className="card-header d-flex justify-content-between mb-4 bg-transparent border-0 p-0">
                    <h4>Create New Referral</h4>
                  </div>
                  <form>
                    <div className="row mb-3">
                      <div className="col-md-6">
                        <label className="form-label referral-label fw-semibold">
                          Referral Type
                        </label>
                        <select className="form-select" name="referral_type">
                          <option selected="">Select type</option>
                          <option value="General">General</option>
                          <option value="Specialist">Specialist</option>
                        </select>
                        <label className="form-label referral-label fw-semibold mt-4">
                          Referred To
                        </label>
                        <select className="form-select" name="referred_to_doctor">
                          <option selected="">Select doctor</option>
                          <option value={1}>Dr. John Doe</option>
                          <option value={2}>Dr. Sarah Wilson</option>
                        </select>
                      </div>
                      <div className="col-md-6">
                        <label className="form-label referral-label fw-semibold">
                          Reason for Referral
                        </label>
                        <textarea
                          className="form-control"
                          rows={5}
                          name="reason"
                          placeholder="Enter detailed reason for referral"
                          defaultValue={""}
                        />
                      </div>
                    </div>
                    <div className="row mb-3">
                      <div className="col-md-6 mt-2">
                        <label className="form-label referral-label fw-semibold">
                          Priority Level
                        </label>
                        <div className="d-flex gap-3 mt-2">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="radio"
                              name="priority_level"
                              defaultValue="Normal"
                              id="priorityNormal"
                              defaultChecked=""
                            />
                            <label
                              className="form-check-label"
                              htmlFor="priorityNormal"
                            >
                              Normal
                            </label>
                          </div>
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="radio"
                              name="priority_level"
                              defaultValue="Urgent"
                              id="priorityUrgent"
                            />
                            <label
                              className="form-check-label"
                              htmlFor="priorityUrgent"
                            >
                              Urgent
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <label className="form-label referral-label fw-semibold">
                          Preferred Date
                        </label>
                        <input
                          type="date"
                          name="preferred_date"
                          className="form-control"
                        />
                      </div>
                    </div>
                    <div className="my-4">
                      <label className="form-label referral-label fw-semibold">
                        Attach Documents
                      </label>
                      <div className="border referral-upload-area p-4 text-center">
                        <p className="mb-0 text-muted">
                          Drop files here or click to upload
                        </p>
                        <input type="file" className="form-control mt-2" />
                      </div>
                    </div>
                    <div className="d-flex justify-content-end gap-2">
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
                        className="btn fw-semibold"
                        style={{ backgroundColor: "#4a90a4", color: "#fff" }}
                      >
                        Create Referral
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>

  )
}

export default Refferals
