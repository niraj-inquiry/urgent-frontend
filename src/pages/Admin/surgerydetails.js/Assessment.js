import React, { useState, useEffect } from "react";

const Assessment = () => {
  const [formData, setFormData] = useState({
    diagnosis: "",
    assessmentNotes: "",
  });

  // Load data from localStorage when component mounts
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("PatientVisitForm"));
    if (saved) {
      setFormData({
        diagnosis: saved.diagnosis_id?.join(", ") || "",
        assessmentNotes: saved.assessment_notes || "",
      });
    }
  }, []);

  const handleNext = () => {
    const existing = JSON.parse(localStorage.getItem("PatientVisitForm")) || {};
    const updated = {
      ...existing,
      diagnosis_id: formData.diagnosis.split(",").map((d) => d.trim()),
      assessment_notes: formData.assessmentNotes,
    };
    localStorage.setItem("PatientVisitForm", JSON.stringify(updated));
  };

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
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
  }

  return (
    <div className="container my-4">
      <div className="card p-4 shadow-sm border-0">
        <h6 className="fw-bold mb-3">Assessment & Diagnosis</h6>

        {/* Primary Diagnosis */}
        <div className="mb-3">
          <label className="form-label fw-semibold">Diagnosis</label>
          <div className="input-group">
            <input
              type="text"
              className="form-control"
              name="diagnosis"
              value={formData.diagnosis}
              onChange={handleChange}
              placeholder="Enter diagnosis..."
            />
            <span className="input-group-text">
              <i className="fa fa-search"></i>
            </span>
          </div>
        </div>

        {/* Assessment Notes */}
        <div className="mb-4">
          <label className="form-label fw-semibold">Assessment Notes</label>
          <textarea
            className="form-control"
            name="assessmentNotes"
            rows={4}
            value={formData.assessmentNotes}
            onChange={handleChange}
            placeholder="Enter detailed assessment and reasoning for diagnosis..."
          />
        </div>

        {/* Buttons */}
        <div className="d-flex justify-content-end gap-2 border-top pt-3">
          <button
            className="btn fw-semibold text"
            style={{ backgroundColor: "#4a90a4", color: "#fff" }}
            // onClick={handlePrevious}
          >
            <i className="fa-solid fa-arrow-left me-1" /> Previous
          </button>
          <button
            className="btn fw-semibold text"
            style={{ backgroundColor: "#4a90a4", color: "#fff" }}
            onClick={handleBoth}
          >
            Next <i className="fa-solid fa-arrow-right ms-1" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Assessment;
