import React from 'react'

const Assessment = () => {
    return (
        <div className="container my-4">
            <div className="card p-4 shadow-sm border-0">
                <h6 className="fw-bold mb-3">Assessment &amp; Diagnosis</h6>
                {/* Primary Diagnosis */}
                <div className="mb-3">
                    <label className="form-label fw-semibold">Diagnosis</label>
                    <div class="input-group">
                        <input type="text" class="form-control" aria-label="Dollar amount (with dot and two decimal places)" />
                            <span class="input-group-text"><i class="fa fa-search"></i></span>
                    </div>
                </div>
                {/* Assessment Notes */}
                <div className="mb-4">
                    <label className="form-label fw-semibold">Assessment Notes</label>
                    <textarea
                        className="form-control"
                        rows={4}
                        placeholder="Enter detailed assessment and reasoning for diagnosis..."
                    />
                </div>
                {/* Buttons */}
                <div className="d-flex justify-content-end gap-2 border-top pt-3">
                    <button
                        className="btn fw-semibold text"
                        style={{ backgroundColor: "#4a90a4", color: "#fff" }}
                    >
                        <i className="fa-solid fa-arrow-left me-1" /> Previous
                    </button>
                    <button
                        className="btn fw-semibold text"
                        style={{ backgroundColor: "#4a90a4", color: "#fff" }}
                    >
                        Next <i className="fa-solid fa-arrow-right ms-1" />
                    </button>
                </div>
            </div>
        </div>

    )
}

export default Assessment
