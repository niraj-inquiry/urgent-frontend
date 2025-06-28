import React from 'react'

const DoctorNotes = () => {
    return (
        <>
            {/* Doctor Notes Tab Content */}
            <div className="container">
                <div className="ocular-exam-container card p-3 my-4">
                    <div className="row g-4">
                        <div className="col-lg-8">
                            {/* Patient Info */}
                            <div className="row mb-3">
                                <div className="col-md-3 mb-4">
                                    <strong>Patient Name</strong>
                                    <br />
                                    Bruno
                                </div>
                                <div className="col-md-3 mb-4">
                                    <strong>Owner Name</strong>
                                    <br />
                                    Mr. John
                                </div>
                                <div className="col-md-3 mb-4">
                                    <strong>Patient ID</strong>
                                    <br />
                                    P-1043
                                </div>
                                <div className="col-md-3 mb-4">
                                    <strong>Age/Gender</strong>
                                    <br />4 / Male
                                </div>
                                <div className="col-md-3 mb-2">
                                    <strong>Pet Species</strong>
                                    <br />
                                    Dog
                                </div>
                                <div className="col-md-3 mb-2">
                                    <strong>Pet Breed</strong>
                                    <br />
                                    Labrador
                                </div>
                            </div>
                            {/* Doctor Notes Form */}
                            <form>
                                {/* Clinical Notes */}
                                <div className="mb-3">
                                    <label className="form-label fw-bold">Clinical Notes</label>
                                    <textarea
                                        className="form-control"
                                        rows={5}
                                        placeholder="Enter your clinical notes here..."
                                        defaultValue={
                                            "Patient shows signs of fatigue and dry cough."
                                        }
                                    />
                                </div>
                                {/* Diagnosis */}
                                <div className="row g-3 mb-3">
                                    <div className="col-md-12">
                                        <label className="form-label fw-bold">Diagnosis</label>
                                        <div className="row g-2 align-items-center mb-2">
                                            <div className="col">
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    defaultValue="Canine Flu"
                                                    placeholder="Enter diagnosis"
                                                />
                                            </div>
                                            <div className="col">
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    defaultValue="J09.X2"
                                                    placeholder="ICD-10 Code"
                                                />
                                            </div>
                                            <div className="col-auto">
                                                <button className="btn btn-danger btn-sm" type="button">
                                                    <i className="fa fa-times" />
                                                </button>
                                            </div>
                                        </div>
                                        <button
                                            className="btn btn-outline-primary btn-sm mt-2"
                                            type="button"
                                        >
                                            + Add Diagnosis
                                        </button>
                                    </div>
                                </div>
                                {/* Diagnosis Information */}
                                <label className="form-label fw-bold mt-3">
                                    Diagnosis Information
                                </label>
                                <textarea
                                    className="form-control"
                                    rows={5}
                                    placeholder="Enter diagnosis information here..."
                                    defaultValue={
                                        "Symptoms consistent with canine flu. Prescribed medication for 5 days."
                                    }
                                />
                                {/* Prescription */}
                                <label className="form-label fw-bold mt-3">Prescription</label>
                                <div className="row g-2 mb-2">
                                    <div className="col-md-3">
                                        <select className="form-select">
                                            <option selected="">Paracetamol</option>
                                            <option>Ibuprofen</option>
                                        </select>
                                    </div>
                                    <div className="col-md-2">
                                        <input
                                            type="text"
                                            className="form-control"
                                            defaultValue="1 tab"
                                            placeholder="Dosage"
                                        />
                                    </div>
                                    <div className="col-md-2">
                                        <input
                                            type="text"
                                            className="form-control"
                                            defaultValue="Twice a day"
                                            placeholder="Frequency"
                                        />
                                    </div>
                                    <div className="col-md-2">
                                        <input
                                            type="text"
                                            className="form-control"
                                            defaultValue="5 days"
                                            placeholder="Duration"
                                        />
                                    </div>
                                    <div className="col-md-3">
                                        <button
                                            type="button"
                                            className="btn w-100"
                                            style={{ backgroundColor: "#4a90a4", color: "white" }}
                                        >
                                            + Add Medication
                                        </button>
                                    </div>
                                </div>
                                {/* Added Medications */}
                                <div className="mt-3">
                                    <h6 className="fw-bold">Added Medications</h6>
                                    <ul className="list-group">
                                        <li className="list-group-item d-flex justify-content-between align-items-center">
                                            Paracetamol — 1 tab, Twice a day, 5 days
                                            <button className="btn btn-sm btn-danger">Remove</button>
                                        </li>
                                    </ul>
                                </div>
                                {/* Recheck Recommendations */}
                                <label className="form-label fw-bold mt-3">
                                    Recheck Recommendations
                                </label>
                                <div className="row g-2 mb-2">
                                    <div className="col-md-6">
                                        <select className="form-select p-2">
                                            <option selected="">7-10 days</option>
                                        </select>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <textarea
                                                className="form-control"
                                                placeholder="Leave a comment here"
                                                id="floatingTextarea"
                                                defaultValue={"Schedule blood test follow-up."}
                                            />
                                            <label htmlFor="floatingTextarea">
                                                Additional recheck instructions...
                                            </label>
                                        </div>
                                    </div>
                                </div>
                                {/* Attachments */}
                                <div className="mb-4">
                                    <label className="form-label fw-bold mt-3">Attachments</label>
                                    <div
                                        className="notes-upload-box p-3 border rounded text-center"
                                        style={{
                                            cursor: "pointer",
                                            backgroundColor: "#f8f9fa",
                                            minHeight: 120,
                                            display: "flex",
                                            flexDirection: "column",
                                            justifyContent: "center",
                                            alignItems: "center",
                                        }}
                                    >
                                        <i className="fa-solid fa-cloud-arrow-up fs-2 mb-2" />
                                        <input
                                            className="form-control form-control-sm"
                                            type="file"
                                        />
                                    </div>
                                </div>
                                {/* Buttons */}
                                <div className="d-flex gap-2">
                                    <button className="btn" style={{ backgroundColor: "#b8b9b9", color: "white" }}>
                                        <i className="fa-solid fa-print me-1" /> Print
                                    </button>
                                    <button className="btn" style={{ backgroundColor: "#b8b9b9", color: "white" }}>
                                        <i className="fa-solid fa-share-nodes me-1" /> Share
                                    </button>
                                    <button
                                        className="submit btn fw-bold text-white"
                                        style={{ backgroundColor: "#4a90a4" }}
                                    >
                                        <i className="fa-solid fa-floppy-disk me-1" /> Save &amp;
                                        Submit to Invoice
                                    </button>
                                </div>
                            </form>
                        </div>
                        {/* Right Side Panel */}
                        <div className="col-lg-4">
                            <div className="card p-3">
                                <div className="row">
                                    <div className="col-md-6">
                                        <h6 className="fw-bold mb-3">Previous Notes</h6>
                                    </div>
                                </div>
                                <p className="mb-1">
                                    <strong>Date - 06/15/2025 10:00 AM</strong>
                                    <br />
                                    Notes - Patient had mild fever and watery eyes.
                                </p>
                                <p className="mb-1">
                                    <strong>Date - 06/01/2025 11:30 AM</strong>
                                    <br />
                                    Notes - Annual vaccination completed.
                                </p>
                            </div>
                        </div>
                        {/* End Right Side */}
                    </div>
                </div>
            </div>
        </>
    )
}

export default DoctorNotes
