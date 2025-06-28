import React from 'react'

const Diagnosis = () => {
    return (
        <>
            <div className="container py-4">
                <div className="row">
                    <div className="col-lg-8">
                        {/* Add Diagnosis Form */}
                        <div className="card p-4 mb-4">
                            <h5 className="section-title">Add Diagnosis</h5>
                            <form>
                                <div className="mb-3">
                                    <label className="form-label fw-bold">Body Part</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="e.g. Chest or Throat"
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label fw-bold">
                                        Diagnosis Name
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control mb-2"
                                        placeholder="Enter diagnosis name..."
                                    />
                                    {/* Badge display list */}
                                    <div className="mt-2">
                                        <span className="badge bg-primary me-1">
                                            Flu
                                            <button
                                                type="button"
                                                className="btn-close btn-close-white btn-sm ms-1"
                                            />
                                        </span>
                                        <span className="badge bg-primary me-1">
                                            Cough
                                            <button
                                                type="button"
                                                className="btn-close btn-close-white btn-sm ms-1"
                                            />
                                        </span>
                                    </div>
                                </div>
                                <div className="mb-3">
                                    <label className="form-label fw-bold">Notes</label>
                                    <textarea
                                        className="form-control"
                                        placeholder="Enter Note"
                                        defaultValue={""}
                                    />
                                </div>
                                <div className="d-flex gap-2">
                                    <button
                                        type="submit"
                                        className="btn btn-custom fw-semibold"
                                    >
                                        + Add Custom
                                    </button>
                                </div>
                            </form>
                        </div>
                        {/* Current Diagnoses Card */}
                        <div className="card p-4 mb-4">
                            <h5 className="section-title">Current Diagnoses</h5>
                            <div className="bg-light p-2 rounded border mt-3">
                                <h6 className="fw-bold mb-2">Chest</h6>
                                <span className="badge rounded-pill text-bg-secondary m-1">
                                    Flu
                                </span>
                                <span className="badge rounded-pill text-bg-secondary m-1">
                                    Cough
                                </span>
                                <p className="fw-lighter">
                                    Note - Requires follow-up in 3 days
                                </p>
                            </div>
                            <div className="bg-light p-2 rounded border mt-3">
                                <h6 className="fw-bold mb-2">Throat</h6>
                                <span className="badge rounded-pill text-bg-secondary m-1">
                                    Infection
                                </span>
                                <p className="fw-lighter">
                                    Note - Prescribed antibiotics
                                </p>
                            </div>
                        </div>
                    </div>
                    {/* Sidebar */}
                    <div className="col-lg-4">
                        {/* Related Information Card */}
                        <div className="card p-4 mb-4">
                            <h5 className="section-title">Related Information</h5>
                            <div className="bg-light p-2 rounded border mt-2">
                                <h6 className="fw-bold mb-2">Medications</h6>
                                <ul className="list-unstyled mb-3">
                                    <li>
                                        <i className="fa-solid fa-pills text-danger me-2" />
                                        Paracetamol
                                    </li>
                                    <li>
                                        <i className="fa-solid fa-pills text-danger me-2" />
                                        Ibuprofen
                                    </li>
                                    <li>
                                        <i className="fa-solid fa-pills text-danger me-2" />
                                        Amoxicillin
                                    </li>
                                </ul>
                            </div>
                            <div className="bg-light p-2 rounded border mt-3">
                                <h6 className="fw-bold mb-2">Recent Lab Results</h6>
                                <ul className="list-unstyled">
                                    <li>
                                        <i
                                            className="fa-solid fa-flask me-2"
                                            style={{ color: "purple" }}
                                        />
                                        Blood Test
                                    </li>
                                    <li>
                                        <i
                                            className="fa-solid fa-flask me-2"
                                            style={{ color: "purple" }}
                                        />
                                        X-Ray
                                    </li>
                                    <li>
                                        <i
                                            className="fa-solid fa-flask me-2"
                                            style={{ color: "purple" }}
                                        />
                                        Urine Test
                                    </li>
                                </ul>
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
        </>
    )
}

export default Diagnosis
