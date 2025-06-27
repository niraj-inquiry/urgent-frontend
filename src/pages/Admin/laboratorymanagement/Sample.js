import React from 'react'

const Sample = () => {
    return (
        <>
            <div className="container py-4">
                <div className="card p-3 border">
                    <div className="d-flex justify-content-between w-100 mb-3">
                        <input
                            type="text"
                            className="form-control mb-3 w-50"
                            placeholder="Search sample, patient, test type..."
                        />
                        <div>
                            <button className="btn btn-outline-dark me-2">
                                <i className="fa fa-download" /> Export
                            </button>
                            <button
                                type="button"
                                className="btn text-white"
                                data-bs-toggle="modal"
                                data-bs-target="#exampleModal"
                                style={{ backgroundColor: "#4a90a4" }}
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
                        <div className="modal-dialog modal-lg modal-dialog-centered">
                            <div className="modal-content mt-5">
                                <div className="modal-header">
                                    <h5 className="modal-title">Add New Sample</h5>
                                    <button
                                        type="button"
                                        className="btn-close"
                                        data-bs-dismiss="modal"
                                    />
                                </div>
                                <div className="modal-body">
                                    <form>
                                        <div className="row g-3">
                                            <div className="col-md-6">
                                                <label className="form-label fw-semibold">Sample ID</label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                />
                                            </div>
                                            <div className="col-md-6">
                                                <label className="form-label fw-semibold">Patient</label>
                                                <select className="form-select">
                                                    <option>Select patient</option>
                                                    <option>Tommy</option>
                                                    <option>Snowy</option>
                                                </select>
                                            </div>
                                            <div className="col-md-6">
                                                <label className="form-label fw-semibold">Test Type</label>
                                                <select className="form-select">
                                                    <option>Select test type</option>
                                                    <option>Blood Test</option>
                                                    <option>Urine Analysis</option>
                                                    <option>CBC</option>
                                                </select>
                                            </div>
                                            <div className="col-md-6">
                                                <label className="form-label fw-semibold">
                                                    Collection Date &amp; Time
                                                </label>
                                                <input type="datetime-local" className="form-control" />
                                            </div>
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
                                            <div className="col-12">
                                                <label className="form-label fw-semibold">Priority</label>
                                                <div className="d-flex gap-3">
                                                    <div className="form-check">
                                                        <input
                                                            className="form-check-input"
                                                            type="radio"
                                                            name="priority"
                                                            id="normal"
                                                            defaultChecked=""
                                                        />
                                                        <label className="form-check-label" htmlFor="normal">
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
                                                        <label className="form-check-label" htmlFor="urgent">
                                                            Urgent
                                                        </label>
                                                    </div>
                                                </div>
                                            </div>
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
                                        <div className="d-flex justify-content-end gap-2 mt-4">
                                            <button
                                                type="button"
                                                className="btn text-white"
                                                data-bs-dismiss="modal"
                                                style={{ backgroundColor: "#b8b9b9" }}
                                            >
                                                Cancel
                                            </button>
                                            <button
                                                type="submit"
                                                className="btn text-white"
                                                style={{ backgroundColor: "#4a90a4" }}
                                            >
                                                Save &amp; Add Another
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Static Table */}
                    <div className="table-responsive mt-4">
                        <table className="table table-bordered align-middle">
                            <thead>
                                <tr>
                                    <th>Sample ID</th>
                                    <th>Patient Name</th>
                                    <th>Test Type</th>
                                    <th>Collection Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>SAM-2024-001</td>
                                    <td>Tommy</td>
                                    <td>Blood Test</td>
                                    <td>2024-01-25 10:00</td>
                                </tr>
                                <tr>
                                    <td>SAM-2024-002</td>
                                    <td>Snowy</td>
                                    <td>Urine Analysis</td>
                                    <td>2024-01-25 11:00</td>
                                </tr>
                                <tr>
                                    <td>SAM-2024-003</td>
                                    <td>Bruno</td>
                                    <td>CBC</td>
                                    <td>2024-01-26 09:30</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <div className="d-flex justify-content-between mt-2">
                        <p>Showing 1 to 3 of 3 results</p>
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
        </>


    )
}

export default Sample
