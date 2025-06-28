import React from 'react'

const Test = () => {
    return (
        <>
            <div className="container py-4 border rounded-3 mt-4 bg-white">
                <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
                    <input
                        type="text"
                        className="form-control mb-3 w-50"
                        placeholder="Search by Test ID, patient, type, or status..."
                    />
                    <div>
                        <button className="btn btn-outline-dark me-3">
                            <i className="fa fa-download" /> Export
                        </button>
                        <button
                            type="button"
                            className="btn text-white"
                            style={{ backgroundColor: "#4a90a4" }}
                            data-bs-toggle="modal"
                            data-bs-target="#testModal"
                        >
                            <i className="fa fa-plus" /> New Test
                        </button>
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
                                            <label className="form-label fw-semibold">Patient</label>
                                            <select className="form-select">
                                                <option>Select Patient</option>
                                                <option>John</option>
                                                <option>Max</option>
                                                <option>Emily</option>
                                            </select>
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label fw-semibold">Full Name</label>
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
                                            <label className="form-label fw-semibold">Test Type</label>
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
                                    <h6 className="fw-bold mt-4 mb-3">Additional Information</h6>
                                    <div className="mb-3">
                                        <label className="form-label fw-semibold">Clinical Notes</label>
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
                                            <label className="form-label fw-semibold">Doctor Name</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Enter Doctor Name"
                                            />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label fw-semibold">Department</label>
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
                {/* Static Table */}
                <div className="table-responsive">
                    <table className="table table-bordered align-middle">
                        <thead>
                            <tr>
                                <th>Test ID</th>
                                <th>Patient Name</th>
                                <th>Test Type</th>
                                <th>Date</th>
                                <th>Status</th>
                                <th>Change Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>TEST-001</td>
                                <td>Tommy</td>
                                <td>Blood Test</td>
                                <td>2024-06-25 10:00</td>
                                <td>
                                    <span className="badge bg-success">Completed</span>
                                </td>
                                <td>
                                    <select className="form-select" disabled="">
                                        <option selected="">Completed</option>
                                        <option>In-complete</option>
                                        <option>Pending</option>
                                    </select>
                                </td>
                            </tr>
                            <tr>
                                <td>TEST-002</td>
                                <td>Bruno</td>
                                <td>CBC</td>
                                <td>2024-06-26 11:15</td>
                                <td>
                                    <span className="badge bg-warning text-dark">Pending</span>
                                </td>
                                <td>
                                    <select className="form-select">
                                        <option>Completed</option>
                                        <option selected="">In-complete</option>
                                        <option>Pending</option>
                                    </select>
                                </td>
                            </tr>
                            <tr>
                                <td>TEST-003</td>
                                <td>Snowy</td>
                                <td>Urine Analysis</td>
                                <td>2024-06-26 12:45</td>
                                <td>
                                    <span className="badge bg-danger">In-complete</span>
                                </td>
                                <td>
                                    <select className="form-select">
                                        <option>Completed</option>
                                        <option selected="">In-complete</option>
                                        <option>Pending</option>
                                    </select>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    )
}

export default Test
