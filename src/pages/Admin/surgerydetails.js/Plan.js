import React from 'react'

const Plan = () => {
    return (
        <div className="container my-4">
            <h5 className="fw-semibold mb-4">Plan</h5>
            <div className="row g-3">
                {/* Surgical Procedure */}
                <div className="col-md-6">
                    <label className="form-label fw-semibold">Surgical Procedure</label>
                    <input
                        type="text"
                        className="form-control text-muted"
                        defaultValue="Dental cleaning with extraction of loose teeth (208, 209, 309)."
                    />
                </div>
                {/* Intravenous Catheter */}
                <div className="col-md-6">
                    <label className="form-label fw-semibold">Intravenous Catheter</label>
                    <div className="input-group">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Select IV catheter"
                        />
                        <span className="input-group-text bg-white" style={{cursor: "pointer"}}>
                            <i class="fa-solid fa-plus me-1"></i> Add
                        </span>
                    </div>
                </div>
                {/* Premedication */}
                <div className="col-md-6">
                    <label className="form-label fw-semibold">Premedication</label>
                    <div className="input-group">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Select premedication"
                        />
                        <span className="input-group-text bg-white" style={{cursor: "pointer"}}>
                            <i class="fa-solid fa-plus me-1"></i> Add
                        </span>
                    </div>
                </div>
                {/* Induction Drug */}
                <div className="col-md-6">
                    <label className="form-label fw-semibold">Induction Drug</label>
                    <div className="input-group">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Select induction drug"
                        />
                        <span className="input-group-text bg-white" style={{cursor: "pointer"}}>
                            <i class="fa-solid fa-plus me-1"></i> Add
                        </span>
                    </div>
                </div>
                {/* Intra-op Drugs */}
                <div className="col-md-6">
                    <label className="form-label fw-semibold">Intra-op Drugs</label>
                    <div className="input-group">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Select intra-op drug"
                        />
                        <span className="input-group-text bg-white" style={{cursor: "pointer"}}>
                            <i class="fa-solid fa-plus me-1"></i> Add
                        </span>
                    </div>
                </div>
                {/* Medications (Take Home) */}
                <div className="col-md-6">
                    <label className="form-label fw-semibold">Medications (Take Home)</label>
                    <div className="input-group">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Select medication"
                        />
                        <span className="input-group-text bg-white">
                            <a href="#" className="text-primary text-decoration-none">
                                <i className="fa-solid fa-link me-1" /> Link to Records
                            </a>
                        </span>
                    </div>
                </div>
                {/* Intravenous Fluids */}
                <div className="col-md-6">
                    <label className="form-label fw-semibold">Intravenous Fluids</label>
                    <div className="input-group">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Select IV fluid"
                        />
                        <span className="input-group-text bg-white" style={{cursor: "pointer"}}>
                            <i class="fa-solid fa-plus me-1"></i> Add
                        </span>
                    </div>
                </div>
                {/* Post-op Physical Exam */}
                <div className="col-md-6">
                    <label className="form-label fw-semibold">
                        Post-operative Physical Exam
                    </label>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Enter post-operative exam findings..."
                    />
                </div>
            </div>
            {/* Assessment Comments */}
            <div className="my-4">
                <label className="form-label fw-semibold">Additional Comments</label>
                <textarea
                    className="form-control"
                    rows={4}
                    placeholder="Enter additional comments..."
                />
            </div>
            {/* Buttons */}
            <div className="d-flex justify-content-end gap-2 mt-4">
                <button
                    className="btn fw-semibold"
                    style={{ backgroundColor: "#4a90a4", color: "#fff" }}
                >
                    <i className="fa-solid fa-arrow-left me-1" /> Previous
                </button>
                <button
                    className="btn fw-semibold"
                    style={{ backgroundColor: "#4a90a4", color: "#fff" }}
                >
                    Next <i className="fa-solid fa-arrow-right ms-1" />
                </button>
            </div>
        </div>

    )
}

export default Plan
