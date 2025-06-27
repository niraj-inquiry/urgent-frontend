import React from 'react'
import "../../style/laboratorymanagement.css"

const Dashboard = () => {
    return (
        <div className="container py-4">
            <div className="row g-3">
                {/* Top Stats */}
                <div className="col-md-3 col-6">
                    <div className="border d-flex gap-3 align-items-center rounded p-3 bg-white shadow-sm">
                        <div
                            className="d-flex justify-content-center align-items-center bg-primary-subtle"
                            style={{ width: 50, height: 50, borderRadius: "50%",backgroundColor:"aliceblue" }}
                        >
                            <i className="fa fa-flask text-primary fs-4" />
                        </div>
                        <div>
                            <h6 className="mb-1">Pending Tests</h6>
                            <h4 className="fw-bold text-start">127</h4>
                        </div>
                    </div>
                </div>
                <div className="col-md-3 col-6">
                    <div className="border d-flex gap-3 align-items-center rounded p-3 bg-white shadow-sm">
                        <div
                            className="d-flex justify-content-center align-items-center bg-success-subtle"
                            style={{ width: 50, height: 50, borderRadius: "50%",backgroundColor: "#d1e7dd" }}
                        >
                            <i className="fa fa-vial text-success fs-4" />
                        </div>
                        <div>
                            <h6 className="mb-1">Completed Test</h6>
                            <h4 className="fw-bold text-start">1,845</h4>
                        </div>
                    </div>
                </div>
                <div className="col-md-3 col-6">
                    <div className="border d-flex gap-3 align-items-center rounded p-3 bg-white shadow-sm">
                        <div
                            className="d-flex justify-content-center align-items-center bg-danger-subtle"
                            style={{ width: 50, height: 50, borderRadius: "50%",backgroundColor: "#f8d7da" }}
                        >
                            <i className="fa fa-clock text-danger fs-4" />
                        </div>
                        <div>
                            <h6 className="mb-1">Urgent Test</h6>
                            <h4 className="fw-bold text-start">23</h4>
                        </div>
                    </div>
                </div>
                <div className="col-md-3 col-6">
                    <div className="border d-flex gap-3 align-items-center rounded p-3 bg-white shadow-sm">
                        <div
                            className="d-flex justify-content-center align-items-center bg-warning-subtle"
                            style={{ width: 50, height: 50, borderRadius: "50%",backgroundColor: "#fff3cd" }}
                        >
                            <i className="fa-solid fa-calendar text-warning fs-4" />
                        </div>
                        <div>
                            <h6 className="mb-1">Total Test</h6>
                            <h4 className="fw-bold text-start">1,972</h4>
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
                                        style={{ width: 50, height: 50, borderRadius: "50%",backgroundColor:"aliceblue"}}
                                    >
                                        <i className="fa fa-file-lines fs-4 text-primary" />
                                    </div>
                                    <div className="fw-bold">1. Sample Collection</div>
                                    <div className="text-muted mt-1" style={{ fontSize: 13 }}>
                                        Patient registration Sample collection Labeling
                                    </div>
                                </div>
                            </div>
                            <div className="text-center" style={{ width: "23%" }}>
                                <div className="border p-3 mb-2 rounded bg-light">
                                    <div
                                        className="mx-auto mb-2 d-flex justify-content-center align-items-center bg-success-subtle"
                                        style={{ width: 50, height: 50, borderRadius: "50%",backgroundColor: "#d1e7dd" }}
                                    >
                                        <i className="fa fa-vial fs-4 text-success" />
                                    </div>
                                    <div className="fw-bold">2. Processing</div>
                                    <div className="text-muted mt-1" style={{ fontSize: 13 }}>
                                        Sample Preparation Centrifugation Aliquoting
                                    </div>
                                </div>
                            </div>
                            <div className="text-center" style={{ width: "23%" }}>
                                <div className="border p-3 mb-2 rounded bg-light">
                                    <div
                                        className="mx-auto mb-2 d-flex justify-content-center align-items-center bg-danger-subtle"
                                        style={{ width: 50, height: 50, borderRadius: "50%",backgroundColor: "#f8d7da" }}
                                    >
                                        <i className="fa fa-microscope fs-4 text-danger" />
                                    </div>
                                    <div className="fw-bold">3. Testing</div>
                                    <div className="text-muted mt-1" style={{ fontSize: 13 }}>
                                        Analysis Quality control Validation
                                    </div>
                                </div>
                            </div>
                            <div className="text-center" style={{ width: "23%" }}>
                                <div className="border p-3 mb-2 rounded bg-light">
                                    <div
                                        className="mx-auto mb-2 d-flex justify-content-center align-items-center bg-warning-subtle"
                                        style={{ width: 50, height: 50, borderRadius: "50%",backgroundColor: "#fff3cd" }}
                                    >
                                        <i className="fa fa-file-lines fs-4 text-warning" />
                                    </div>
                                    <div className="fw-bold">4. Results</div>
                                    <div className="text-muted mt-1" style={{ fontSize: 13 }}>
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
                            <h5 className="card-title mb-4 fw-bold">Test Statistics</h5>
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
                                    borderRadius: 8
                                }}
                            >
                                <div className="text-center text-muted">
                                    <i className="fa fa-chart-line fa-3x mb-3" />
                                    <h6>Chart Placeholder</h6>
                                    <p className="mb-0">Interactive chart would be displayed here</p>
                                    <small className="text-muted">
                                        <br />
                                        Data: Completed Tests vs Pending Tests
                                        <br />
                                        Mon: 150/85 | Tue: 180/90 | Wed: 220/110
                                        <br />
                                        Thu: 215/105 | Fri: 120/55 | Sat: 140/70 | Sun: 260/100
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
                        <div className="mb-2 p-2 bg-danger-subtle rounded text-danger rounded" style={{backgroundColor: "#f8d7da"}}>
                            <i className="fa-solid fa-circle-exclamation me-2" />
                            Critical Value - Patient #12458 Glucose Level: 250 mg/dL
                        </div>
                        <div className="p-2 bg-warning-subtle rounded text-warning rounded" style={{backgroundColor: "#fff3cd"}}>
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
                                <span className="badge bg-success-subtle text-success" style={{backgroundColor: "#d1e7dd"}}>
                                    Operational
                                </span>
                            </li>
                            <li className="d-flex justify-content-between align-items-center mb-3">
                                <div className="d-flex align-items-center gap-2">
                                    <i className="fa fa-vials text-secondary" />
                                    <span>Chemistry Analyzer</span>
                                </div>
                                <span className="badge bg-success-subtle text-success" style={{backgroundColor: "#d1e7dd"}}>
                                    Operational
                                </span>
                            </li>
                            <li className="d-flex justify-content-between align-items-center mb-3">
                                <div className="d-flex align-items-center gap-2">
                                    <i className="fa fa-flask text-secondary" />
                                    <span>Immunology Analyzer</span>
                                </div>
                                <span className="badge bg-warning-subtle text-warning" style={{backgroundColor: "#fff3cd"}}>
                                    Maintenance
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>

    )
}

export default Dashboard
