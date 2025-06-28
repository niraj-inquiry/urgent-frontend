import React from 'react'

const Objective = () => {
    return (
        <div className="container my-4">
            <h5 className="fw-semibold mb-4">Objective</h5>
            <div className="row g-3">
                {/* Ocular Exam Findings */}
                <div className="col-md-6">
                    <label className="form-label fw-semibold">Ocular Exam Findings</label>
                    <input
                        type="text"
                        className="form-control"
                        defaultValue="Clear, no discharge"
                    />
                </div>
                {/* Mucous Membranes */}
                <div className="col-md-6">
                    <label className="form-label fw-semibold">Mucous Membranes</label>
                    <div className="d-flex gap-3">
                        <div className="form-check">
                            <input
                                className="form-check-input"
                                type="radio"
                                name="mucous_membranes"
                                defaultChecked=""
                            />
                            <label className="form-check-label">Pink</label>
                        </div>
                        <div className="form-check">
                            <input
                                className="form-check-input"
                                type="radio"
                                name="mucous_membranes"
                            />
                            <label className="form-check-label">Pale</label>
                        </div>
                        <div className="form-check">
                            <input
                                className="form-check-input"
                                type="radio"
                                name="mucous_membranes"
                            />
                            <label className="form-check-label">Hyperemic</label>
                        </div>
                        <div className="form-check">
                            <input
                                className="form-check-input"
                                type="radio"
                                name="mucous_membranes"
                            />
                            <label className="form-check-label">Icteric</label>
                        </div>
                    </div>
                </div>
                {/* CRT */}
                <div className="col-md-6">
                    <label className="form-label fw-semibold">CRT</label>
                    <div className="d-flex gap-3">
                        <div className="form-check">
                            <input
                                className="form-check-input"
                                type="radio"
                                name="crt"
                                defaultChecked=""
                            />
                            <label className="form-check-label">&lt; 2 seconds</label>
                        </div>
                        <div className="form-check">
                            <input className="form-check-input" type="radio" name="crt" />
                            <label className="form-check-label">&gt; 2 seconds</label>
                        </div>
                    </div>
                </div>
                {/* Thoracic Auscultation */}
                <div className="col-md-6">
                    <label className="form-label fw-semibold">Thoracic Auscultation</label>
                    <div className="d-flex gap-3">
                        <div className="form-check">
                            <input
                                className="form-check-input"
                                type="radio"
                                name="thoracic"
                                defaultChecked=""
                            />
                            <label className="form-check-label">Normal</label>
                        </div>
                        <div className="form-check">
                            <input className="form-check-input" type="radio" name="thoracic" />
                            <label className="form-check-label">Murmur</label>
                        </div>
                        <div className="form-check">
                            <input className="form-check-input" type="radio" name="thoracic" />
                            <label className="form-check-label">Crackles</label>
                        </div>
                        <div className="form-check">
                            <input className="form-check-input" type="radio" name="thoracic" />
                            <label className="form-check-label">Wheezes</label>
                        </div>
                    </div>
                </div>
                {/* Peripheral Pulses */}
                <div className="col-md-6">
                    <label className="form-label fw-semibold">Peripheral Pulses</label>
                    <div className="d-flex gap-3">
                        <div className="form-check">
                            <input
                                className="form-check-input"
                                type="radio"
                                name="pulses"
                                defaultChecked=""
                            />
                            <label className="form-check-label">Normal</label>
                        </div>
                        <div className="form-check">
                            <input className="form-check-input" type="radio" name="pulses" />
                            <label className="form-check-label">Weak</label>
                        </div>
                        <div className="form-check">
                            <input className="form-check-input" type="radio" name="pulses" />
                            <label className="form-check-label">Bounding</label>
                        </div>
                        <div className="form-check">
                            <input className="form-check-input" type="radio" name="pulses" />
                            <label className="form-check-label">Irregular</label>
                        </div>
                    </div>
                </div>
                <div class="col-md-3">
                    <div class="mb-3">
                        <label for="number1" class="form-label">Temperature </label>
                        <input type="number" class="form-control" id="number1" aria-describedby="number1" />
                    </div>
                </div>
                <div class="col-md-3">
                    <div class="mb-3">
                        <label for="number1" class="form-label">Temperature </label>
                        <select class="form-select" aria-label="Default select example">
                            <option selected>Select temperature</option>
                            <option value="°C">°C</option>
                            <option value="°F">°F</option>
                        </select>
                    </div>
                </div>

                <div class="col-md-6">
                    <div class="mb-3">
                        <label for="number1" class="form-label">Pulse  </label>
                        <input type="number" class="form-control" id="number1" aria-describedby="number1" placeholder='80' />
                    </div>
                </div>

                <div class="col-md-6">
                    <div class="mb-3">
                        <label for="number1" class="form-label">Respiratory Rate </label>
                        <input type="number" class="form-control" id="number1" aria-describedby="number1" placeholder='25' />
                    </div>
                </div>
                {/* Textarea */}
                <div className="col-md-12">
                    <textarea
                        className="form-control mt-4"
                        rows={3}
                        placeholder="Document any additional physical examination finding"
                    />
                </div>
                {/* Buttons */}
                <div className="col-md-12 mt-4 d-flex justify-content-end gap-2 border-top pt-3">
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
        </div>

    )
}

export default Objective
