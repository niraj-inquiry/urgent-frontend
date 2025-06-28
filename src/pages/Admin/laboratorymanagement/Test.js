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
