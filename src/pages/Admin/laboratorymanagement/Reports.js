import React from 'react'

const Reports = () => {
    return (
        <>
            <div className="container py-4">
                <div className="card p-3 border">
                    <div className="d-flex flex-wrap justify-content-between mb-3 gap-2">
                        <div className="d-flex gap-2 justify-content-between w-100">
                            <input
                                type="text"
                                className="form-control mb-3 w-50"
                                placeholder="Search by Report ID, patient, type, or result..."
                            />
                            <button
                                type="button"
                                className="btn text-white"
                                data-bs-toggle="modal"
                                data-bs-target="#reportModal"
                                style={{ backgroundColor: "#4a90a4", height: "fit-content" }}
                            >
                                <i className="fa fa-plus" /> New Report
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
                                    <th>Test Results</th>
                                    <th>Report</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>#REP-001</td>
                                    <td>Tommy</td>
                                    <td>Blood Test</td>
                                    <td>2024-06-26 10:00</td>
                                    <td>Normal</td>
                                    <td>
                                        <a
                                            href="sample-report.pdf"
                                            download=""
                                            target="_blank"
                                            className="text-primary"
                                        >
                                            <i className="fa fa-download" />
                                        </a>
                                    </td>
                                </tr>
                                <tr>
                                    <td>#REP-002</td>
                                    <td>Bruno</td>
                                    <td>Urine Analysis</td>
                                    <td>2024-06-25 11:30</td>
                                    <td>Abnormal</td>
                                    <td>
                                        <a
                                            href="sample-report2.pdf"
                                            download=""
                                            target="_blank"
                                            className="text-primary"
                                        >
                                            <i className="fa fa-download" />
                                        </a>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    {/* Pagination */}
                    <div className="d-flex justify-content-between mt-2">
                        <p>Showing 1 to 2 of 2 results</p>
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
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content mt-5">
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
                                    <label className="form-label fw-semibold">Pet Name</label>
                                    <select className="form-select">
                                        <option selected="" hidden="">
                                            Select Name
                                        </option>
                                        <option>Tommy</option>
                                        <option>Bruno</option>
                                        <option>Snowy</option>
                                    </select>
                                </div>
                                {/* Test Type & Date */}
                                <div className="row g-3 mb-3">
                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold">Test Type</label>
                                        <select className="form-select">
                                            <option>Blood Test</option>
                                            <option>Urine Analysis</option>
                                            <option>CBC</option>
                                        </select>
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold">Test Date</label>
                                        <input type="date" className="form-control" />
                                    </div>
                                </div>
                                {/* Owner Name */}
                                <div className="mb-3">
                                    <label className="form-label fw-semibold">Owner Name</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Owner Name"
                                        readOnly=""
                                        defaultValue="John Doe"
                                    />
                                </div>
                                {/* Attachments */}
                                <div className="mb-3">
                                    <label className="form-label fw-semibold">Attachments</label>
                                    <div
                                        className="border border-dashed p-3 text-center"
                                        style={{ cursor: "pointer" }}
                                    >
                                        <div className="text-muted small mt-2">
                                            Drag and drop files here or click to upload
                                        </div>
                                        <input type="file" className="form-control border-0 mt-2" />
                                    </div>
                                </div>
                                {/* Test Results */}
                                <div className="mb-4">
                                    <label className="form-label fw-semibold">Test Results</label>
                                    <textarea
                                        className="form-control"
                                        rows={3}
                                        placeholder="Enter Test Results"
                                        defaultValue={""}
                                    />
                                </div>
                                <div className="modal-footer">
                                    <button
                                        type="button"
                                        className="btn text-white"
                                        data-bs-dismiss="modal"
                                        style={{ backgroundColor: "#b8b9b9" }}
                                    >
                                        Close
                                    </button>
                                    <button
                                        type="submit"
                                        className="btn text-white"
                                        style={{ backgroundColor: "#4a90a4" }}
                                    >
                                        Submit Report
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Reports
