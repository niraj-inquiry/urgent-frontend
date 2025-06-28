import React from 'react'
import "../style/laboratorymanagement.css"
import Dashboard from './laboratorymanagement/Dashboard'
import Sample from './laboratorymanagement/Sample'
import Test from './laboratorymanagement/Test'
import Reports from './laboratorymanagement/Reports'
import Inventory from './laboratorymanagement/Inventory'

const AdminLaboratoryManagement = () => {
	
  return (
    <>
      <div className="container p-3 mt-5">
        {/* Navigation */}
        <div className="pet-details-nav mb-4">
          <div className="d-flex flex-wrap">
            <ul className="nav nav-pills">
              <li className="nav-item">
                <a
                  className="nav-link text-secondary active"
                  id="dashboard-tab"
                  data-bs-toggle="pill"
                  href="#dashboard"
                >
                  Dashboard
                </a>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link text-secondary"
                  id="samples-tab"
                  data-bs-toggle="pill"
                  href="#samples"
                >
                  Samples
                </a>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link text-secondary"
                  id="test-tab"
                  data-bs-toggle="pill"
                  href="#test"
                >
                  Tests
                </a>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link text-secondary"
                  id="reports-tab"
                  data-bs-toggle="pill"
                  href="#reports"
                >
                  Reports
                </a>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link text-secondary"
                  id="inventory-tab"
                  data-bs-toggle="pill"
                  href="#inventory"
                >
                  Inventory
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="tab-content">
          {/* Dashboard Tab Content */}
          <div className="tab-pane fade show active" id="dashboard">
            <Dashboard />
          </div>

          {/* Samples Tab Content */}
          <div className="tab-pane fade" id="samples">
            <Sample />
          </div>

          {/* Test Tab Content */}
          <div className="tab-pane fade" id="test">
            <Test />

            {/* Modal (moved outside the tab-pane) */}
            <div
              className="modal fade"
              id="testModal"
              tabIndex={-1}
              aria-labelledby="testModalLabel"
              aria-hidden="true"
            >
              <div className="modal-dialog modal-lg modal-dialog-centered">
                <div className="modal-content mt-5">
                  <div className="modal-header">
                    <h5 className="modal-title fw-bold" id="testModalLabel">
                      New Test
                    </h5>
                    <button
                      type="button"
                      className="btn-close"
                      data-bs-dismiss="modal"
                      aria-label="Close"
                    />
                  </div>
                  <div className="modal-body">
                    <form>
                      {/* Patient Information */}
                      <div className="row g-3">
                        <div className="col-md-6">
                          <label className="form-label fw-semibold">
                            Patient ID
                          </label>
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Enter Patient ID"
                          />
                        </div>
                        <div className="col-md-6">
                          <label className="form-label fw-semibold">
                            Full Name
                          </label>
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Enter Full Name"
                          />
                        </div>
                        <div className="col-md-6">
                          <label className="form-label fw-semibold">
                            Date of Birth
                          </label>
                          <input type="date" className="form-control" />
                        </div>
                        <div className="col-md-6">
                          <label className="form-label fw-semibold">
                            Gender
                          </label>
                          <select className="form-select">
                            <option>Select Gender</option>
                            <option>Male</option>
                            <option>Female</option>
                            <option>Other</option>
                          </select>
                        </div>
                      </div>
                      {/* Test Details */}
                      <h6 className="fw-bold mt-4 mb-3">Test Details</h6>
                      <div className="row g-3">
                        <div className="col-md-6">
                          <label className="form-label fw-semibold">
                            Test Type
                          </label>
                          <select className="form-select">
                            <option>Select Test Type</option>
                            <option>Blood Test</option>
                            <option>CBC</option>
                            <option>Urine Analysis</option>
                          </select>
                        </div>
                        <div className="col-md-6">
                          <label className="form-label fw-semibold">
                            Test Priority
                          </label>
                          <select className="form-select">
                            <option>Normal</option>
                            <option>Urgent</option>
                          </select>
                        </div>
                        <div className="col-md-6">
                          <label className="form-label fw-semibold">
                            Scheduled Date
                          </label>
                          <input type="date" className="form-control" />
                        </div>
                        <div className="col-md-6">
                          <label className="form-label fw-semibold">
                            Scheduled Time
                          </label>
                          <input type="time" className="form-control" />
                        </div>
                      </div>
                      {/* Additional Information */}
                      <h6 className="fw-bold mt-4 mb-3">
                        Additional Information
                      </h6>
                      <div className="mb-3">
                        <label className="form-label fw-semibold">
                          Clinical Notes
                        </label>
                        <textarea
                          className="form-control"
                          rows={3}
                          placeholder="Enter Notes"
                          defaultValue={""}
                        />
                      </div>
                      {/* Referring Doctor */}
                      <h6 className="fw-bold mt-4 mb-3">Referring Doctor</h6>
                      <div className="row g-3">
                        <div className="col-md-6">
                          <label className="form-label fw-semibold">
                            Doctor Name
                          </label>
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Enter Doctor Name"
                          />
                        </div>
                        <div className="col-md-6">
                          <label className="form-label fw-semibold">
                            Department
                          </label>
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Enter Department"
                          />
                        </div>
                      </div>
                    </form>
                  </div>
                  <div className="modal-footer">
                    <button
                      type="button"
                      className="btn text-white"
                      data-bs-dismiss="modal"
                      style={{ backgroundColor: "#b8b9b9" }}
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      className="btn text-white"
                      style={{ backgroundColor: "#4a90a4" }}
                    >
                      Register Test
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Reports Tab Content */}
          <div className="tab-pane fade" id="reports">
            <Reports />
          </div>

          {/* Inventory Tab Content */}
          <div className="tab-pane fade" id="inventory">
            <Inventory />
          </div>
        </div>
      </div>
    </>
  );
}

export default AdminLaboratoryManagement