import React, { useEffect, useState } from 'react';

const Objective = () => {
    const [formData, setFormData] = useState({
        ocularExam: "Clear, no discharge",
        mucousMembranes: "Pink",
        crt: "<2",
        thoracic: "Normal",
        pulses: "Normal",
        temperature: "",
        temperatureUnit: "",
        pulse: "",
        respiratoryRate: "",
        additionalNotes: "",
    });
    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem("PatientVisitForm"));
        if (saved) {
            setFormData({
                ocularExam: saved.ocular_exam_findings || "",
                mucousMembranes: saved.mucous_membranes || "",
                crt: saved.crt || "",
                thoracic: saved.thoracic_auscultation || "",
                pulses: saved.peripheral_pulses || "",
                temperature: saved.temperature || "",
                temperatureUnit: saved.temperatureUnit || "",
                pulse: saved.pulse || "",
                respiratoryRate: saved.respiratoryRate || "",
                additionalNotes: saved.note || "",
            });
        }
    }, []);

    const handleNext = () => {
        const existing = JSON.parse(localStorage.getItem("PatientVisitForm")) || {};
        const updated = {
            ...existing,
            ocular_exam_findings: formData.ocularExam,
            mucous_membranes: formData.mucousMembranes,
            crt: formData.crt,
            thoracic_auscultation: formData.thoracic,
            peripheral_pulses: formData.pulses,
            temperature: formData.temperature,
            temperatureUnit: formData.temperatureUnit,
            pulse: formData.pulse,
            respiratoryRate: formData.respiratoryRate,
            note: formData.additionalNotes,
        };
        localStorage.setItem("PatientVisitForm", JSON.stringify(updated));
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };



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
                        name="ocularExam"
                        value={formData.ocularExam}
                        onChange={handleChange}
                    />
                </div>

                {/* Mucous Membranes */}
                <div className="col-md-6">
                    <label className="form-label fw-semibold">Mucous Membranes</label>
                    <div className="d-flex gap-3">
                        {["Pink", "Pale", "Hyperemic", "Icteric"].map(opt => (
                            <div className="form-check" key={opt}>
                                <input
                                    className="form-check-input"
                                    type="radio"
                                    name="mucousMembranes"
                                    value={opt}
                                    checked={formData.mucousMembranes === opt}
                                    onChange={handleChange}
                                />
                                <label className="form-check-label">{opt}</label>
                            </div>
                        ))}
                    </div>
                </div>

                {/* CRT */}
                <div className="col-md-6">
                    <label className="form-label fw-semibold">CRT</label>
                    <div className="d-flex gap-3">
                        {["<2", ">2"].map(opt => (
                            <div className="form-check" key={opt}>
                                <input
                                    className="form-check-input"
                                    type="radio"
                                    name="crt"
                                    value={opt}
                                    checked={formData.crt === opt}
                                    onChange={handleChange}
                                />
                                <label className="form-check-label">{opt === "<2" ? "< 2 seconds" : "> 2 seconds"}</label>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Thoracic Auscultation */}
                <div className="col-md-6">
                    <label className="form-label fw-semibold">Thoracic Auscultation</label>
                    <div className="d-flex gap-3">
                        {["Normal", "Murmur", "Crackles", "Wheezes"].map(opt => (
                            <div className="form-check" key={opt}>
                                <input
                                    className="form-check-input"
                                    type="radio"
                                    name="thoracic"
                                    value={opt}
                                    checked={formData.thoracic === opt}
                                    onChange={handleChange}
                                />
                                <label className="form-check-label">{opt}</label>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Peripheral Pulses */}
                <div className="col-md-6">
                    <label className="form-label fw-semibold">Peripheral Pulses</label>
                    <div className="d-flex gap-3">
                        {["Normal", "Weak", "Bounding", "Irregular"].map(opt => (
                            <div className="form-check" key={opt}>
                                <input
                                    className="form-check-input"
                                    type="radio"
                                    name="pulses"
                                    value={opt}
                                    checked={formData.pulses === opt}
                                    onChange={handleChange}
                                />
                                <label className="form-check-label">{opt}</label>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Temperature */}
                <div className="col-md-3">
                    <label className="form-label">Temperature</label>
                    <input
                        type="number"
                        className="form-control"
                        name="temperature"
                        value={formData.temperature}
                        onChange={handleChange}
                    />
                </div>
                <div className="col-md-3">
                    <label className="form-label">Unit</label>
                    <select
                        className="form-select"
                        name="temperatureUnit"
                        value={formData.temperatureUnit}
                        onChange={handleChange}
                    >
                        <option value="">Select unit</option>
                        <option value="°C">°C</option>
                        <option value="°F">°F</option>
                    </select>
                </div>

                {/* Pulse */}
                <div className="col-md-6">
                    <label className="form-label">Pulse</label>
                    <input
                        type="number"
                        className="form-control"
                        name="pulse"
                        value={formData.pulse}
                        onChange={handleChange}
                        placeholder="80"
                    />
                </div>

                {/* Respiratory Rate */}
                <div className="col-md-6">
                    <label className="form-label">Respiratory Rate</label>
                    <input
                        type="number"
                        className="form-control"
                        name="respiratoryRate"
                        value={formData.respiratoryRate}
                        onChange={handleChange}
                        placeholder="25"
                    />
                </div>

                {/* Notes */}
                <div className="col-md-12">
                    <textarea
                        className="form-control mt-4"
                        rows={3}
                        name="additionalNotes"
                        value={formData.additionalNotes}
                        onChange={handleChange}
                        placeholder="Document any additional physical examination finding"
                    />
                </div>

                {/* Buttons */}
                <div className="col-md-12 mt-4 d-flex justify-content-end gap-2 border-top pt-3">
                    <button className="btn fw-semibold" style={{ backgroundColor: "#4a90a4", color: "#fff" }}>
                        <i className="fa-solid fa-arrow-left me-1" /> Previous
                    </button>
                    <button
                        className="btn fw-semibold"
                        style={{ backgroundColor: "#4a90a4", color: "#fff" }}
                        onClick={handleNext}
                    >
                        Next <i className="fa-solid fa-arrow-right ms-1" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Objective;
