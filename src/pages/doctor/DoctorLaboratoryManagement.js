import React from 'react'
import "../style/laboratorymanagement.css"

const DoctorLaboratoryManagement = () => {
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
          {/* Laboratory Management Tab Content */}
          {/* Dashboard Tab Content */}
          <div className="tab-pane fade show active" id="dashboard">
            <div className="container py-4">
              <div className="row g-3">
                {/* Top Stats */}
                <div className="col-md-3 col-6">
                  <div className="border d-flex gap-3 align-items-center rounded p-3 bg-white shadow-sm">
                    <div
                      className="d-flex justify-content-center align-items-center bg-primary-subtle"
                      style={{ width: 50, height: 50, borderRadius: "50%" }}
                    >
                      <i className="fa fa-flask text-primary fs-4" />
                    </div>
                    <div>
                      <h6 className="mb-1">Pending Tests</h6>
                      <h4 className="fw-bold text-start">247</h4>
                    </div>
                  </div>
                </div>
                <div className="col-md-3 col-6">
                  <div className="border d-flex gap-3 align-items-center rounded p-3 bg-white shadow-sm">
                    <div
                      className="d-flex justify-content-center align-items-center bg-success-subtle"
                      style={{ width: 50, height: 50, borderRadius: "50%" }}
                    >
                      <i className="fa fa-vial text-success fs-4" />
                    </div>
                    <div>
                      <h6 className="mb-1">Completed Today</h6>
                      <h4 className="fw-bold text-start">183</h4>
                    </div>
                  </div>
                </div>
                <div className="col-md-3 col-6">
                  <div className="border d-flex gap-3 align-items-center rounded p-3 bg-white shadow-sm">
                    <div
                      className="d-flex justify-content-center align-items-center bg-danger-subtle"
                      style={{ width: 50, height: 50, borderRadius: "50%" }}
                    >
                      <i className="fa fa-clock text-danger fs-4" />
                    </div>
                    <div>
                      <h6 className="mb-1">Urgent Cases</h6>
                      <h4 className="fw-bold text-start">12</h4>
                    </div>
                  </div>
                </div>
                <div className="col-md-3 col-6">
                  <div className="border d-flex gap-3 align-items-center rounded p-3 bg-white shadow-sm">
                    <div
                      className="d-flex justify-content-center align-items-center bg-warning-subtle"
                      style={{ width: 50, height: 50, borderRadius: "50%" }}
                    >
                      <i className="fa-solid fa-calendar text-warning fs-4" />
                    </div>
                    <div>
                      <h6 className="mb-1">Low Stock Items</h6>
                      <h4 className="fw-bold text-start">8</h4>
                    </div>
                  </div>
                </div>
                {/* Process Flow */}
                <div className="col-md-6">
                  <div className="border rounded p-3 bg-white">
                    <h6 className="fw-bold mb-3">Laboratory Process Flow</h6>
                    <div className="d-flex flex-wrap justify-content-between">
                      <div className="text-center" style={{ width: "23%" }}>
                        <div className="border p-3 mb-2 rounded bg-light">
                          <div
                            className="mx-auto mb-2 d-flex justify-content-center align-items-center bg-primary-subtle"
                            style={{
                              width: 50,
                              height: 50,
                              borderRadius: "50%",
                            }}
                          >
                            <i className="fa fa-file-lines fs-4 text-primary" />
                          </div>
                          <div className="fw-bold">1. Sample Collection</div>
                          <div
                            className="text-muted mt-1"
                            style={{ fontSize: 13 }}
                          >
                            Patient registration Sample collection Labeling
                          </div>
                        </div>
                      </div>
                      <div className="text-center" style={{ width: "23%" }}>
                        <div className="border p-3 mb-2 rounded bg-light">
                          <div
                            className="mx-auto mb-2 d-flex justify-content-center align-items-center bg-success-subtle"
                            style={{
                              width: 50,
                              height: 50,
                              borderRadius: "50%",
                            }}
                          >
                            <i className="fa fa-vial fs-4 text-success" />
                          </div>
                          <div className="fw-bold">2. Processing</div>
                          <div
                            className="text-muted mt-1"
                            style={{ fontSize: 13 }}
                          >
                            Sample Preparation Centrifugation Aliquoting
                          </div>
                        </div>
                      </div>
                      <div className="text-center" style={{ width: "23%" }}>
                        <div className="border p-3 mb-2 rounded bg-light">
                          <div
                            className="mx-auto mb-2 d-flex justify-content-center align-items-center bg-danger-subtle"
                            style={{
                              width: 50,
                              height: 50,
                              borderRadius: "50%",
                            }}
                          >
                            <i className="fa fa-microscope fs-4 text-danger" />
                          </div>
                          <div className="fw-bold">3. Testing</div>
                          <div
                            className="text-muted mt-1"
                            style={{ fontSize: 13 }}
                          >
                            Analysis Quality control Validation
                          </div>
                        </div>
                      </div>
                      <div className="text-center" style={{ width: "23%" }}>
                        <div className="border p-3 mb-2 rounded bg-light">
                          <div
                            className="mx-auto mb-2 d-flex justify-content-center align-items-center bg-warning-subtle"
                            style={{
                              width: 50,
                              height: 50,
                              borderRadius: "50%",
                            }}
                          >
                            <i className="fa fa-file-lines fs-4 text-warning" />
                          </div>
                          <div className="fw-bold">4. Results</div>
                          <div
                            className="text-muted mt-1"
                            style={{ fontSize: 13 }}
                          >
                            Report generation Review Distribution
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Chart Placeholder */}
                <div className="col-md-6">
                  <div className="card shadow-sm">
                    <div className="card-body">
                      <h5 className="card-title mb-4 fw-bold">
                        Test Statistics
                      </h5>
                      <div
                        className="chart-container"
                        style={{
                          position: "relative",
                          height: "40vh",
                          width: "100%",
                          backgroundColor: "#f8f9fa",
                          border: "2px dashed #dee2e6",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          borderRadius: 8,
                        }}
                      >
                        <div className="text-center text-muted">
                          <i className="fa fa-chart-line fa-3x mb-3" />
                          <h6>Chart Placeholder</h6>
                          <p className="mb-0">
                            Interactive chart would be displayed here
                          </p>
                          <small className="text-muted">
                            <br />
                            Data: Completed Tests vs Pending Tests
                            <br />
                            Mon: 150/85 | Tue: 180/90 | Wed: 220/110
                            <br />
                            Thu: 215/105 | Fri: 120/55 | Sat: 140/70 | Sun:
                            260/100
                          </small>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Critical Alerts */}
                <div className="col-md-4">
                  <div className="border rounded p-3 bg-white">
                    <h6 className="fw-bold mb-3">Critical Alerts</h6>
                    <div className="mb-2 p-2 bg-danger-subtle rounded text-danger">
                      <i className="fa-solid fa-circle-exclamation me-2" />
                      Critical Value - Patient #12458 Glucose Level: 250 mg/dL
                    </div>
                    <div className="p-2 bg-warning-subtle rounded text-warning">
                      <i className="fa-solid fa-triangle-exclamation me-2" />
                      Reagent Stock Alert - CBC Reagent running low
                    </div>
                  </div>
                </div>
                {/* Equipment Status */}
                <div className="col-md-4">
                  <div className="border rounded p-3 bg-white">
                    <h6 className="fw-bold mb-3">Equipment Status</h6>
                    <ul className="list-unstyled mb-0">
                      <li className="d-flex justify-content-between align-items-center mb-3">
                        <div className="d-flex align-items-center gap-2">
                          <i className="fa fa-microscope text-secondary" />
                          <span>Hematology Analyzer</span>
                        </div>
                        <span className="badge bg-success-subtle text-success">
                          Operational
                        </span>
                      </li>
                      <li className="d-flex justify-content-between align-items-center mb-3">
                        <div className="d-flex align-items-center gap-2">
                          <i className="fa fa-vials text-secondary" />
                          <span>Chemistry Analyzer</span>
                        </div>
                        <span className="badge bg-success-subtle text-success">
                          Operational
                        </span>
                      </li>
                      <li className="d-flex justify-content-between align-items-center mb-3">
                        <div className="d-flex align-items-center gap-2">
                          <i className="fa fa-flask text-secondary" />
                          <span>Immunology Analyzer</span>
                        </div>
                        <span className="badge bg-warning-subtle text-warning">
                          Maintenance
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
                {/* Quick Actions */}
                <div className="col-md-4">
                  <div className="border rounded p-3 bg-white">
                    <h6 className="fw-bold mb-3">Quick Actions</h6>
                    <div className="d-grid gap-2">
                      <button
                        className="btn fw-bold"
                        style={{ backgroundColor: "#f3ff47" }}
                      >
                        New Test Request
                      </button>
                      <button className="btn btn-outline-dark fw-bold">
                        Print Reports
                      </button>
                      <button className="btn btn-outline-dark fw-bold">
                        Search Patient
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Samples Tab Content */}
          <div className="tab-pane fade" id="samples">
            <div className="container py-4">
              <div className="card p-3">
                <div className="d-flex flex-wrap gap-2 mb-3 justify-content-between">
                  <div className="d-flex gap-2">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search samples..."
                    />
                    <select className="form-select">
                      <option>All Status</option>
                      <option>In Process</option>
                      <option>Completed</option>
                      <option>Pending</option>
                    </select>
                  </div>
                  <div className="d-flex gap-2">
                    <button className="btn btn-outline-dark">
                      <i className="fa fa-filter" /> Filter
                    </button>
                    <button className="btn btn-outline-dark">
                      <i className="fa fa-download" /> Export
                    </button>
                    <button
                      type="button"
                      className="btn"
                      data-bs-toggle="modal"
                      data-bs-target="#exampleModal"
                      style={{ backgroundColor: "#f3ff47" }}
                    >
                      <i className="fa fa-plus" /> New Sample
                    </button>
                  </div>
                </div>
                {/* Modal */}
                <div
                  className="modal fade"
                  id="exampleModal"
                  tabIndex={-1}
                  aria-labelledby="exampleModalLabel"
                  aria-hidden="true"
                >
                  <div className="modal-dialog modal-lg">
                    <div className="modal-content">
                      <div className="modal-header">
                        <h5 className="modal-title">Add New Sample</h5>
                        <button
                          type="button"
                          className="btn-close"
                          data-bs-dismiss="modal"
                        />
                      </div>
                      <div className="modal-body">
                        <div className="container py-4">
                          <h5 className="fw-bold mb-4">New Sample</h5>
                          <form>
                            <div className="row g-3">
                              {/* Sample ID */}
                              <div className="col-md-6">
                                <label className="form-label fw-semibold">
                                  Sample ID
                                </label>
                                <input
                                  type="text"
                                  className="form-control"
                                  defaultValue="SAM-2024-004"
                                  readOnly=""
                                />
                              </div>
                              {/* Patient */}
                              <div className="col-md-6">
                                <label className="form-label fw-semibold">
                                  Patient
                                </label>
                                <select className="form-select">
                                  <option>Select patient</option>
                                  <option>John Smith</option>
                                  <option>Jane Doe</option>
                                </select>
                              </div>
                              {/* Test Type */}
                              <div className="col-md-6">
                                <label className="form-label fw-semibold">
                                  Test Type
                                </label>
                                <select className="form-select">
                                  <option>Select test type</option>
                                  <option>Blood Test</option>
                                  <option>Urine Analysis</option>
                                  <option>CBC</option>
                                </select>
                              </div>
                              {/* Collection Date */}
                              <div className="col-md-6">
                                <label className="form-label fw-semibold">
                                  Collection Date &amp; Time
                                </label>
                                <input
                                  type="datetime-local"
                                  className="form-control"
                                />
                              </div>
                              {/* Collection Method */}
                              <div className="col-md-6">
                                <label className="form-label fw-semibold">
                                  Collection Method
                                </label>
                                <select className="form-select">
                                  <option>Select method</option>
                                  <option>Manual</option>
                                  <option>Automated</option>
                                </select>
                              </div>
                              {/* Collector Name */}
                              <div className="col-md-6">
                                <label className="form-label fw-semibold">
                                  Collector Name
                                </label>
                                <input
                                  type="text"
                                  className="form-control"
                                  placeholder="Enter collector name"
                                />
                              </div>
                              {/* Priority */}
                              <div className="col-12">
                                <label className="form-label fw-semibold">
                                  Priority
                                </label>
                                <div className="d-flex gap-3">
                                  <div className="form-check">
                                    <input
                                      className="form-check-input"
                                      type="radio"
                                      name="priority"
                                      id="normal"
                                      defaultChecked=""
                                    />
                                    <label
                                      className="form-check-label"
                                      htmlFor="normal"
                                    >
                                      Normal
                                    </label>
                                  </div>
                                  <div className="form-check">
                                    <input
                                      className="form-check-input"
                                      type="radio"
                                      name="priority"
                                      id="urgent"
                                    />
                                    <label
                                      className="form-check-label"
                                      htmlFor="urgent"
                                    >
                                      Urgent
                                    </label>
                                  </div>
                                </div>
                              </div>
                              {/* Storage Location */}
                              <div className="col-12">
                                <label className="form-label fw-semibold">
                                  Storage Location
                                </label>
                                <input
                                  type="text"
                                  className="form-control"
                                  placeholder="Enter location"
                                />
                              </div>
                              {/* Notes */}
                              <div className="col-12">
                                <label className="form-label fw-semibold">
                                  Notes/Comments
                                </label>
                                <textarea
                                  className="form-control"
                                  rows={2}
                                  placeholder="Enter notes or comments"
                                  defaultValue={""}
                                />
                              </div>
                              {/* Instructions */}
                              <div className="col-12">
                                <label className="form-label fw-semibold">
                                  Special Instructions
                                </label>
                                <textarea
                                  className="form-control"
                                  rows={2}
                                  placeholder="Enter special instructions"
                                  defaultValue={""}
                                />
                              </div>
                            </div>
                            {/* Buttons */}
                            <div className="d-flex justify-content-end gap-2 mt-4">
                              <button
                                type="button"
                                className="btn btn-outline-dark"
                                data-bs-dismiss="modal"
                              >
                                Cancel
                              </button>
                              <button
                                type="submit"
                                className="btn"
                                style={{ backgroundColor: "#f3ff47" }}
                              >
                                Save &amp; Add Another
                              </button>
                              <button
                                type="submit"
                                className="btn btn-outline-dark"
                              >
                                Save Sample
                              </button>
                            </div>
                          </form>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="table-responsive">
                  <table className="table table-bordered align-middle">
                    <thead>
                      <tr>
                        <th>Sample ID</th>
                        <th>Patient Name</th>
                        <th>Test Type</th>
                        <th>Collection Date</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>SAM-2024-001</td>
                        <td>John Smith</td>
                        <td>Blood Test</td>
                        <td>2024-01-15 09:30</td>
                        <td>
                          <span className="badge bg-warning-subtle text-warning">
                            In Process
                          </span>
                        </td>
                        <td>
                          <div className="d-flex gap-2">
                            <i className="fa-solid fa-pen-to-square text-info" />
                            <i className="fa fa-eye text-primary" />
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td>SAM-2024-002</td>
                        <td>Jane Doe</td>
                        <td>Urine Analysis</td>
                        <td>2024-01-15 10:15</td>
                        <td>
                          <span className="badge bg-success-subtle text-success">
                            Completed
                          </span>
                        </td>
                        <td>
                          <div className="d-flex gap-2">
                            <i className="fa-solid fa-pen-to-square text-info" />
                            <i className="fa fa-eye text-primary" />
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td>SAM-2024-003</td>
                        <td>Robert Johnson</td>
                        <td>CBC</td>
                        <td>2024-01-15 11:00</td>
                        <td>
                          <span className="badge bg-primary-subtle text-primary">
                            Pending
                          </span>
                        </td>
                        <td>
                          <div className="d-flex gap-2">
                            <i className="fa-solid fa-pen-to-square text-info" />
                            <i className="fa fa-eye text-primary" />
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td>SAM-2024-004</td>
                        <td>Mark Lee</td>
                        <td>Blood Test</td>
                        <td>2024-01-16 09:00</td>
                        <td>
                          <span className="badge bg-success-subtle text-success">
                            Completed
                          </span>
                        </td>
                        <td>
                          <div className="d-flex gap-2">
                            <i className="fa-solid fa-pen-to-square text-info" />
                            <i className="fa fa-eye text-primary" />
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td>SAM-2024-005</td>
                        <td>Emma Watson</td>
                        <td>Urine Analysis</td>
                        <td>2024-01-16 10:20</td>
                        <td>
                          <span className="badge bg-warning-subtle text-warning">
                            In Process
                          </span>
                        </td>
                        <td>
                          <div className="d-flex gap-2">
                            <i className="fa-solid fa-pen-to-square text-info" />
                            <i className="fa fa-eye text-primary" />
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td>SAM-2024-006</td>
                        <td>Chris Brown</td>
                        <td>CBC</td>
                        <td>2024-01-16 11:40</td>
                        <td>
                          <span className="badge bg-primary-subtle text-primary">
                            Pending
                          </span>
                        </td>
                        <td>
                          <div className="d-flex gap-2">
                            <i className="fa-solid fa-pen-to-square text-info" />
                            <i className="fa fa-eye text-primary" />
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="d-flex justify-content-between mt-2">
                  <p>Showing 1 to 6 of 6 results</p>
                  <nav>
                    <ul className="pagination pagination-sm mb-0">
                      <li className="page-item active">
                        <button className="page-link">1</button>
                      </li>
                    </ul>
                  </nav>
                </div>
              </div>
            </div>
          </div>
          {/* Test Tab Content */}
          <div className="tab-pane fade" id="test">
            <div className="container py-4 border rounded-3 mt-4 bg-white">
              <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
                <div className="d-flex gap-2">
                  <button className="btn btn-dark">All Tests</button>
                  <button className="btn btn-outline-secondary">Pending</button>
                  <button className="btn btn-outline-secondary">
                    Completed
                  </button>
                </div>
                <button
                  type="button"
                  className="btn"
                  data-bs-toggle="modal"
                  data-bs-target="#testModal"
                  style={{ backgroundColor: "#f3ff47" }}
                >
                  + New Test
                </button>
              </div>
              {/* Table */}
              <div className="table-responsive">
                <table className="table table-bordered align-middle">
                  <thead>
                    <tr>
                      <th>Test ID</th>
                      <th>Patient Name</th>
                      <th>Test Type</th>
                      <th>Date</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>TEST-2024-001</td>
                      <td>John Smith</td>
                      <td>Blood Test</td>
                      <td>Jan 15, 2024</td>
                      <td>
                        <span className="badge bg-warning-subtle text-warning">
                          Pending
                        </span>
                      </td>
                      <td className="text-center">
                        <span
                          className="text-primary"
                          style={{ cursor: "pointer" }}
                        >
                          <i className="fa fa-eye text-primary" />
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>TEST-2024-002</td>
                      <td>Jane Doe</td>
                      <td>CBC</td>
                      <td>Jan 14, 2024</td>
                      <td>
                        <span className="badge bg-success-subtle text-success">
                          Completed
                        </span>
                      </td>
                      <td className="text-center">
                        <span
                          className="text-primary"
                          style={{ cursor: "pointer" }}
                        >
                          <i className="fa fa-eye text-primary" />
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>TEST-2024-003</td>
                      <td>Robert Johnson</td>
                      <td>Urine Analysis</td>
                      <td>Jan 14, 2024</td>
                      <td>
                        <span className="badge bg-success-subtle text-success">
                          Completed
                        </span>
                      </td>
                      <td className="text-center">
                        <span
                          className="text-primary"
                          style={{ cursor: "pointer" }}
                        >
                          <i className="fa fa-eye text-primary" />
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          {/* Modal (moved outside the tab-pane) */}
          <div
            className="modal fade"
            id="testModal"
            tabIndex={-1}
            aria-labelledby="testModalLabel"
            aria-hidden="true"
          >
            <div className="modal-dialog modal-lg">
              <div className="modal-content">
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
                        <label className="form-label fw-semibold">Gender</label>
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
                    className="btn btn-outline-dark"
                    data-bs-dismiss="modal"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    className="btn"
                    style={{ backgroundColor: "#f3ff47" }}
                  >
                    Register Test
                  </button>
                </div>
              </div>
            </div>
          </div>
          {/* Reports Tab Content */}
          <div className="tab-pane fade" id="reports">
            <div className="container py-4">
              <div className="card p-3">
                <div className="d-flex flex-wrap justify-content-between mb-3 gap-2">
                  <div className="d-flex gap-2">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search reports..."
                    />
                    <select className="form-select">
                      <option>All Types</option>
                      <option>Blood Test</option>
                      <option>CBC</option>
                      <option>X-Ray</option>
                    </select>
                    <select className="form-select">
                      <option>Last 7 days</option>
                      <option>Last 30 days</option>
                      <option>Last 6 months</option>
                    </select>
                  </div>
                  <div className="d-flex gap-2">
                    <button className="btn btn-dark">Export Reports</button>
                    <button
                      type="button"
                      className="btn"
                      data-bs-toggle="modal"
                      data-bs-target="#reportModal"
                      style={{ backgroundColor: "#f3ff47" }}
                    >
                      New Report
                    </button>
                  </div>
                </div>
                {/* Table */}
                <div className="table-responsive">
                  <table className="table table-bordered align-middle">
                    <thead>
                      <tr>
                        <th>Report ID</th>
                        <th>Patient Name</th>
                        <th>Test Type</th>
                        <th>Date</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>#REP001</td>
                        <td>John Smith</td>
                        <td>Blood Test</td>
                        <td>2024-01-20</td>
                        <td>
                          <span className="badge bg-success-subtle text-success">
                            Completed
                          </span>
                        </td>
                        <td className="text-center">
                          <span
                            className="text-primary"
                            style={{ cursor: "pointer" }}
                          >
                            <i className="fa fa-eye text-primary" />
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>#REP002</td>
                        <td>Jane Doe</td>
                        <td>X-Ray</td>
                        <td>2024-01-19</td>
                        <td>
                          <span className="badge bg-warning-subtle text-warning">
                            Pending
                          </span>
                        </td>
                        <td className="text-center">
                          <span
                            className="text-primary"
                            style={{ cursor: "pointer" }}
                          >
                            <i className="fa fa-eye text-primary" />
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>#REP003</td>
                        <td>Robert Johnson</td>
                        <td>CBC</td>
                        <td>2024-01-18</td>
                        <td>
                          <span className="badge bg-success-subtle text-success">
                            Completed
                          </span>
                        </td>
                        <td className="text-center">
                          <span
                            className="text-primary"
                            style={{ cursor: "pointer" }}
                          >
                            <i className="fa fa-eye text-primary" />
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>#REP004</td>
                        <td>Sarah Wilson</td>
                        <td>Urine Analysis</td>
                        <td>2024-01-18</td>
                        <td>
                          <span className="badge bg-danger-subtle text-danger">
                            Failed
                          </span>
                        </td>
                        <td className="text-center">
                          <span
                            className="text-primary"
                            style={{ cursor: "pointer" }}
                          >
                            <i className="fa fa-eye text-primary" />
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>#REP005</td>
                        <td>Emma Watson</td>
                        <td>MRI</td>
                        <td>2024-01-17</td>
                        <td>
                          <span className="badge bg-success-subtle text-success">
                            Completed
                          </span>
                        </td>
                        <td className="text-center">
                          <span
                            className="text-primary"
                            style={{ cursor: "pointer" }}
                          >
                            <i className="fa fa-eye text-primary" />
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>#REP006</td>
                        <td>Chris Evans</td>
                        <td>Blood Test</td>
                        <td>2024-01-17</td>
                        <td>
                          <span className="badge bg-warning-subtle text-warning">
                            Pending
                          </span>
                        </td>
                        <td className="text-center">
                          <span
                            className="text-primary"
                            style={{ cursor: "pointer" }}
                          >
                            <i className="fa fa-eye text-primary" />
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                {/* Pagination */}
                <div className="d-flex justify-content-between mt-2">
                  <p>Showing 1 to 6 of 6 results</p>
                  <nav>
                    <ul className="pagination pagination-sm mb-0">
                      <li className="page-item disabled">
                        <button className="page-link" disabled="">
                          Previous
                        </button>
                      </li>
                      <li className="page-item active">
                        <button className="page-link">1</button>
                      </li>
                      <li className="page-item disabled">
                        <button className="page-link" disabled="">
                          Next
                        </button>
                      </li>
                    </ul>
                  </nav>
                </div>
              </div>
            </div>
            {/* Modal */}
            <div
              className="modal fade"
              id="reportModal"
              tabIndex={-1}
              aria-labelledby="reportModalLabel"
              aria-hidden="true"
            >
              <div className="modal-dialog">
                <div className="modal-content">
                  <div className="modal-header">
                    <h5 className="modal-title fw-bold" id="reportModalLabel">
                      Add New Pet Test Report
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
                      {/* Pet Name */}
                      <div className="mb-3">
                        <label className="form-label fw-semibold">
                          Pet Name
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Enter Pet Name"
                        />
                      </div>
                      {/* Test Type & Date */}
                      <div className="row g-3 mb-3">
                        <div className="col-md-6">
                          <label className="form-label fw-semibold">
                            Test Type
                          </label>
                          <select className="form-select">
                            <option>Blood Test</option>
                            <option>Urine Analysis</option>
                            <option>CBC</option>
                          </select>
                        </div>
                        <div className="col-md-6">
                          <label className="form-label fw-semibold">
                            Test Date
                          </label>
                          <input type="date" className="form-control" />
                        </div>
                      </div>
                      {/* Owner Name */}
                      <div className="mb-3">
                        <label className="form-label fw-semibold">
                          Owner Name
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Enter Owner Name"
                        />
                      </div>
                      {/* Attachments */}
                      <div className="mb-3">
                        <label className="form-label fw-semibold">
                          Attachments
                        </label>
                        <div
                          className="border border-dashed p-3 text-center"
                          style={{ cursor: "pointer" }}
                        >
                          <i className="fa fa-cloud-upload fs-2 text-muted" />
                          <div className="text-muted small mt-2">
                            Drag and drop files here or click to upload
                          </div>
                          <input
                            type="file"
                            className="form-control border-0 mt-2"
                            style={{ display: "none" }}
                          />
                        </div>
                      </div>
                      {/* Test Results */}
                      <div className="mb-4">
                        <label className="form-label fw-semibold">
                          Test Results
                        </label>
                        <textarea
                          className="form-control"
                          rows={3}
                          placeholder="Enter Test Results"
                          defaultValue={""}
                        />
                      </div>
                    </form>
                  </div>
                  <div className="modal-footer">
                    <button
                      type="button"
                      className="btn btn-outline-dark"
                      data-bs-dismiss="modal"
                    >
                      Close
                    </button>
                    <button
                      type="button"
                      className="btn"
                      style={{ backgroundColor: "#f3ff47" }}
                    >
                      Submit Report
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Inventory Tab Content */}
          <div className="tab-pane fade" id="inventory">
            <div className="container py-4">
              <div className="card p-3">
                {/* Top Filters & Button */}
                <div className="d-flex justify-content-between mb-3 gap-2">
                  <div className="d-flex gap-2">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search inventory..."
                    />
                    <select className="form-select">
                      <option>All Categories</option>
                      <option>Consumables</option>
                      <option>Equipment</option>
                      <option>Reagents</option>
                      <option>Glassware</option>
                    </select>
                    <select className="form-select">
                      <option>Last 7 days</option>
                      <option>Last 30 days</option>
                      <option>Last 6 months</option>
                    </select>
                  </div>
                  <button
                    className="btn"
                    style={{ backgroundColor: "#f3ff47" }}
                    data-bs-toggle="modal"
                    data-bs-target="#addItemModal"
                  >
                    Add New Item
                  </button>
                </div>
                {/* Table */}
                <div className="table-responsive">
                  <table className="table table-bordered align-middle">
                    <thead>
                      <tr>
                        <th>Item ID</th>
                        <th>Item Name</th>
                        <th>Category</th>
                        <th>Quantity</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>#INV001</td>
                        <td>Blood Collection Tubes</td>
                        <td>Consumables</td>
                        <td>500 units</td>
                        <td>
                          <span className="badge bg-success-subtle text-success">
                            In Stock
                          </span>
                        </td>
                        <td>
                          <span
                            className="text-primary me-3"
                            style={{ cursor: "pointer" }}
                          >
                            <i className="fa-solid fa-pen-to-square" />
                          </span>
                          <span
                            className="text-danger"
                            style={{ cursor: "pointer" }}
                          >
                            <i className="fa-solid fa-trash" />
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>#INV002</td>
                        <td>Microscope XL-500</td>
                        <td>Equipment</td>
                        <td>2 units</td>
                        <td>
                          <span className="badge bg-success-subtle text-success">
                            In Stock
                          </span>
                        </td>
                        <td>
                          <span
                            className="text-primary me-3"
                            style={{ cursor: "pointer" }}
                          >
                            <i className="fa-solid fa-pen-to-square" />
                          </span>
                          <span
                            className="text-danger"
                            style={{ cursor: "pointer" }}
                          >
                            <i className="fa-solid fa-trash" />
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>#INV003</td>
                        <td>HbA1c Reagent</td>
                        <td>Reagents</td>
                        <td>50 units</td>
                        <td>
                          <span className="badge bg-warning-subtle text-warning">
                            Low Stock
                          </span>
                        </td>
                        <td>
                          <span
                            className="text-primary me-3"
                            style={{ cursor: "pointer" }}
                          >
                            <i className="fa-solid fa-pen-to-square" />
                          </span>
                          <span
                            className="text-danger"
                            style={{ cursor: "pointer" }}
                          >
                            <i className="fa-solid fa-trash" />
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>#INV004</td>
                        <td>Test Tubes 100ml</td>
                        <td>Glassware</td>
                        <td>0 units</td>
                        <td>
                          <span className="badge bg-danger-subtle text-danger">
                            Out of Stock
                          </span>
                        </td>
                        <td>
                          <span
                            className="text-primary me-3"
                            style={{ cursor: "pointer" }}
                          >
                            <i className="fa-solid fa-pen-to-square" />
                          </span>
                          <span
                            className="text-danger"
                            style={{ cursor: "pointer" }}
                          >
                            <i className="fa-solid fa-trash" />
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>#INV005</td>
                        <td>Syringe Pack</td>
                        <td>Consumables</td>
                        <td>10 units</td>
                        <td>
                          <span className="badge bg-warning-subtle text-warning">
                            Low Stock
                          </span>
                        </td>
                        <td>
                          <span
                            className="text-primary me-3"
                            style={{ cursor: "pointer" }}
                          >
                            <i className="fa-solid fa-pen-to-square" />
                          </span>
                          <span
                            className="text-danger"
                            style={{ cursor: "pointer" }}
                          >
                            <i className="fa-solid fa-trash" />
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>#INV006</td>
                        <td>Pipette</td>
                        <td>Equipment</td>
                        <td>5 units</td>
                        <td>
                          <span className="badge bg-success-subtle text-success">
                            In Stock
                          </span>
                        </td>
                        <td>
                          <span
                            className="text-primary me-3"
                            style={{ cursor: "pointer" }}
                          >
                            <i className="fa-solid fa-pen-to-square" />
                          </span>
                          <span
                            className="text-danger"
                            style={{ cursor: "pointer" }}
                          >
                            <i className="fa-solid fa-trash" />
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                {/* Pagination */}
                <div className="d-flex justify-content-between mt-2 flex-wrap">
                  <p>Showing 1 to 6 of 6 items</p>
                  <nav>
                    <ul className="pagination pagination-sm mb-0">
                      <li className="page-item disabled">
                        <button className="page-link" disabled="">
                          Previous
                        </button>
                      </li>
                      <li className="page-item active">
                        <button className="page-link">1</button>
                      </li>
                      <li className="page-item disabled">
                        <button className="page-link" disabled="">
                          Next
                        </button>
                      </li>
                    </ul>
                  </nav>
                </div>
              </div>
              {/* Bootstrap 5 Modal */}
              <div
                className="modal fade"
                id="addItemModal"
                tabIndex={-1}
                aria-labelledby="addItemModalLabel"
                aria-hidden="true"
              >
                <div className="modal-dialog modal-dialog-centered">
                  <div className="modal-content">
                    <div className="modal-header">
                      <h5
                        className="modal-title fw-bold"
                        id="addItemModalLabel"
                      >
                        Add New Inventory Item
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
                        <div className="mb-3">
                          <label className="form-label fw-semibold">
                            Item Name
                          </label>
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Enter Item Name"
                          />
                        </div>
                        <div className="row g-3">
                          <div className="col-md-6">
                            <label className="form-label fw-semibold">
                              Category
                            </label>
                            <select className="form-select">
                              <option>Reagents</option>
                              <option>Glassware</option>
                              <option>Equipment</option>
                              <option>Consumables</option>
                            </select>
                          </div>
                          <div className="col-md-6">
                            <label className="form-label fw-semibold">
                              Quantity
                            </label>
                            <input
                              type="text"
                              className="form-control"
                              placeholder="Enter Quantity"
                            />
                          </div>
                        </div>
                        <div className="mb-3 mt-3">
                          <label className="form-label fw-semibold">
                            Unit Price
                          </label>
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Enter Unit Price"
                          />
                        </div>
                        <div className="mb-3">
                          <label className="form-label fw-semibold">
                            Description
                          </label>
                          <textarea
                            className="form-control"
                            rows={3}
                            placeholder="Enter Description"
                            defaultValue={""}
                          />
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
                            className="btn"
                            style={{ backgroundColor: "#f3ff47" }}
                          >
                            Add Item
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
    </>
  );
};

export default DoctorLaboratoryManagement;