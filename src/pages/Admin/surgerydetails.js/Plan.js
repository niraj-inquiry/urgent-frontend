import React, { useState, useEffect } from "react";

const Plan = () => {
    const [formData, setFormData] = useState({
        surgicalProcedure: "",
        ivCatheter: [""],
        premedication: [""],
        inductionDrug: [""],
        intraOpDrugs: [""],
        takeHomeMeds: [""],
        ivFluids: [""],
        postOpExam: "",
        comments: "",
    });

    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem("PatientVisitForm"));
        if (saved) {
            setFormData({
                surgicalProcedure: saved.surgical_procedure || "",
                ivCatheter: saved.intravenous_catheter || [""],
                premedication: saved.premedication || [""],
                inductionDrug: saved.induction_drug || [""],
                intraOpDrugs: saved.intra_op_drugs || [""],
                takeHomeMeds: saved.medications_take_home || [""],
                ivFluids: saved.intravenous_fluids || [""],
                postOpExam: saved.post_operative_physical_exam || "",
                comments: saved.comments || "",
            });
        }
    }, []);

    const handleNext = () => {
        const existingData = localStorage.getItem("PatientVisitForm");
        const newData = {
            surgical_procedure: formData.surgicalProcedure,
            intravenous_catheter: formData.ivCatheter,
            premedication: formData.premedication,
            induction_drug: formData.inductionDrug,
            intra_op_drugs: formData.intraOpDrugs,
            medications_take_home: formData.takeHomeMeds,
            intravenous_fluids: formData.ivFluids,
            post_operative_physical_exam: formData.postOpExam,
            comments: formData.comments,
        };
        if (existingData) {
            const parsedData = JSON.parse(existingData);
            const updatedData = { ...parsedData, ...newData };
            localStorage.setItem("PatientVisitForm", JSON.stringify(updatedData));
        } else {
            localStorage.setItem("PatientVisitForm", JSON.stringify(newData));
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleArrayChange = (field, index, value) => {
        const updated = [...formData[field]];
        updated[index] = value;
        setFormData((prev) => ({
            ...prev,
            [field]: updated,
        }));
    };

    const handleAddField = (field) => {
        setFormData((prev) => ({
            ...prev,
            [field]: [...prev[field], ""],
        }));
    };

    const handleNextTab = () => {
        const tabTriggers = document.querySelectorAll('[data-bs-toggle="pill"]');
        const current = document.querySelector('[data-bs-toggle="pill"].active');

        if (!current) return;

        const tabs = Array.from(tabTriggers);
        const currentIndex = tabs.indexOf(current);

        if (currentIndex < tabs.length - 1) {
            tabs[currentIndex + 1].click(); // go to next tab
        }
    };

    const handlePrevious = () => {
        const tabTriggers = document.querySelectorAll('[data-bs-toggle="pill"]');
        const current = document.querySelector('[data-bs-toggle="pill"].active');

        if (!current) return;

        const tabs = Array.from(tabTriggers);
        const currentIndex = tabs.indexOf(current);

        if (currentIndex > 0) {
            tabs[currentIndex - 1].click(); // go to previous tab
        }
    };

    const handleBoth = () => {
        handleNext();
        handleNextTab();
    };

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
                        name="surgicalProcedure"
                        value={formData.surgicalProcedure}
                        onChange={handleChange}
                    />
                </div>

                {/* Custom Field Generator */}
                {[
                    { name: "ivCatheter", label: "Intravenous Catheter" },
                    { name: "premedication", label: "Premedication" },
                    { name: "inductionDrug", label: "Induction Drug" },
                    { name: "intraOpDrugs", label: "Intra-op Drugs" },
                    { name: "takeHomeMeds", label: "Medications (Take Home)" },
                    { name: "ivFluids", label: "Intravenous Fluids" },
                ].map(({ name, label }) => (
                    <div className="col-md-6" key={name}>
                        <label className="form-label fw-semibold">{label}</label>
                        {formData[name].map((val, idx) => (
                            <div className="input-group mb-2" key={idx}>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={val}
                                    onChange={(e) => handleArrayChange(name, idx, e.target.value)}
                                    placeholder={`Enter ${label.toLowerCase()}`}
                                />
                                {idx === formData[name].length - 1 && (
                                    <span
                                        className="input-group-text bg-white"
                                        style={{ cursor: "pointer" }}
                                        onClick={() => handleAddField(name)}
                                    >
                                        <i className="fa-solid fa-plus me-1"></i> Add
                                    </span>
                                )}
                            </div>
                        ))}
                    </div>
                ))}

                {/* Post-op Physical Exam */}
                <div className="col-md-6">
                    <label className="form-label fw-semibold">
                        Post-operative Physical Exam
                    </label>
                    <input
                        type="text"
                        className="form-control"
                        name="postOpExam"
                        value={formData.postOpExam}
                        onChange={handleChange}
                        placeholder="Enter post-operative exam findings..."
                    />
                </div>
            </div>

            {/* Additional Comments */}
            <div className="my-4">
                <label className="form-label fw-semibold">Additional Comments</label>
                <textarea
                    className="form-control"
                    rows={4}
                    name="comments"
                    value={formData.comments}
                    onChange={handleChange}
                    placeholder="Enter additional comments..."
                />
            </div>

            {/* Buttons */}
            <div className="d-flex justify-content-end gap-2 mt-4">
                <button
                    className="btn fw-semibold"
                    style={{ backgroundColor: "#4a90a4", color: "#fff" }}
                    onClick={handlePrevious}
                >
                    <i className="fa-solid fa-arrow-left me-1" /> Previous
                </button>
                <button
                    className="btn fw-semibold"
                    style={{ backgroundColor: "#4a90a4", color: "#fff" }}
                    onClick={handleBoth}
                >
                    Next <i className="fa-solid fa-arrow-right ms-1" />
                </button>
            </div>
        </div>
    );
};

export default Plan;
