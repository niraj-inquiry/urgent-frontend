    // import React, { useState, useEffect } from 'react';

    // const Plan = () => {
    //     const [formData, setFormData] = useState({
    //         surgicalProcedure: 'Dental cleaning with extraction of loose teeth (208, 209, 309).',
    //         ivCatheter:  [""],
    //         premedication:  [""],
    //         inductionDrug:  [""],
    //         intraOpDrugs:  [""],
    //         takeHomeMeds:  [""],
    //         ivFluids:  [""],
    //         postOpExam: '',
    //         comments: '',
    //     });

    //     // Load data from localStorage on mount
    //     useEffect(() => {
    //         const saved = JSON.parse(localStorage.getItem("PatientVisitForm"));
    //         if (saved) {
    //             setFormData({
    //                 surgicalProcedure: saved.surgical_procedure || "",
    //                 ivCatheter: saved.intravenous_catheter || "",
    //                 premedication: saved.premedication || "",
    //                 inductionDrug: saved.induction_drug || "",
    //                 intraOpDrugs: saved.intra_op_drugs || "",
    //                 takeHomeMeds: saved.medications_take_home || "",
    //                 ivFluids: saved.intravenous_fluids || "",
    //                 postOpExam: saved.post_operative_physical_exam || "",
    //                 comments: saved.comments || "",
    //             });
    //         }
    //     }, []);

    //     const handleNext = () => {
    //         const existing = JSON.parse(localStorage.getItem("PatientVisitForm")) || {};
    //         const updated = {
    //             ...existing,
    //             surgical_procedure: formData.surgicalProcedure,
    //             intravenous_catheter: formData.ivCatheter,
    //             premedication: formData.premedication,
    //             induction_drug: formData.inductionDrug,
    //             intra_op_drugs: formData.intraOpDrugs,
    //             medications_take_home: formData.takeHomeMeds,
    //             intravenous_fluids: formData.ivFluids,
    //             post_operative_physical_exam: formData.postOpExam,
    //             comments: formData.comments,
    //         };
    //         localStorage.setItem("PatientVisitForm", JSON.stringify(updated));
    //     };


    //     // Handle input change
    //     const handleChange = (e) => {
    //         const { name, value } = e.target;
    //         setFormData(prev => ({
    //             ...prev,
    //             [name]: value
    //         }));
    //     };

    //     return (
    //         <div className="container my-4">
    //             <h5 className="fw-semibold mb-4">Plan</h5>
    //             <div className="row g-3">
    //                 {/* Surgical Procedure */}
    //                 <div className="col-md-6">
    //                     <label className="form-label fw-semibold">Surgical Procedure</label>
    //                     <input
    //                         type="text"
    //                         className="form-control text-muted"
    //                         name="surgicalProcedure"
    //                         value={formData.surgicalProcedure}
    //                         onChange={handleChange}
    //                     />
    //                 </div>

    //                 {/* Intravenous Catheter */}
    //                 <div className="col-md-6">
    //                     <label className="form-label fw-semibold">Intravenous Catheter</label>
    //                     <div className="input-group">
    //                         <input
    //                             type="text"
    //                             className="form-control"
    //                             name="ivCatheter"
    //                             value={formData.ivCatheter}
    //                             onChange={handleChange}
    //                             placeholder="Select IV catheter"
    //                         />
    //                         <span className="input-group-text bg-white" style={{cursor: "pointer"}}>
    //                             <i class="fa-solid fa-plus me-1"></i> Add
    //                         </span>
    //                     </div>
    //                 </div>

    //                 {/* Premedication */}
    //                 <div className="col-md-6">
    //                     <label className="form-label fw-semibold">Premedication</label>
    //                     <div className="input-group">
    //                         <input
    //                             type="text"
    //                             className="form-control"
    //                             name="premedication"
    //                             value={formData.premedication}
    //                             onChange={handleChange}
    //                             placeholder="Select premedication"
    //                         />
    //                         <span className="input-group-text bg-white" style={{cursor: "pointer"}}>
    //                             <i class="fa-solid fa-plus me-1"></i> Add
    //                         </span>
    //                     </div>
    //                 </div>

    //                 {/* Induction Drug */}
    //                 <div className="col-md-6">
    //                     <label className="form-label fw-semibold">Induction Drug</label>
    //                     <div className="input-group">
    //                         <input
    //                             type="text"
    //                             className="form-control"
    //                             name="inductionDrug"
    //                             value={formData.inductionDrug}
    //                             onChange={handleChange}
    //                             placeholder="Select induction drug"
    //                         />
    //                         <span className="input-group-text bg-white" style={{cursor: "pointer"}}>
    //                             <i class="fa-solid fa-plus me-1"></i> Add
    //                         </span>
    //                     </div>
    //                 </div>

    //                 {/* Intra-op Drugs */}
    //                 <div className="col-md-6">
    //                     <label className="form-label fw-semibold">Intra-op Drugs</label>
    //                     <div className="input-group">
    //                         <input
    //                             type="text"
    //                             className="form-control"
    //                             name="intraOpDrugs"
    //                             value={formData.intraOpDrugs}
    //                             onChange={handleChange}
    //                             placeholder="Select intra-op drug"
    //                         />
    //                         <span className="input-group-text bg-white" style={{cursor: "pointer"}}>
    //                             <i class="fa-solid fa-plus me-1"></i> Add
    //                         </span>
    //                     </div>
    //                 </div>

    //                 {/* Medications (Take Home) */}
    //                 <div className="col-md-6">
    //                     <label className="form-label fw-semibold">Medications (Take Home)</label>
    //                     <div className="input-group">
    //                         <input
    //                             type="text"
    //                             className="form-control"
    //                             name="takeHomeMeds"
    //                             value={formData.takeHomeMeds}
    //                             onChange={handleChange}
    //                             placeholder="Select medication"
    //                         />
    //                         <span className="input-group-text bg-white">
    //                             <a href="#" className="text-primary text-decoration-none">
    //                                 <i className="fa-solid fa-link me-1" /> Link to Records
    //                             </a>
    //                         </span>
    //                     </div>
    //                 </div>

    //                 {/* Intravenous Fluids */}
    //                 <div className="col-md-6">
    //                     <label className="form-label fw-semibold">Intravenous Fluids</label>
    //                     <div className="input-group">
    //                         <input
    //                             type="text"
    //                             className="form-control"
    //                             name="ivFluids"
    //                             value={formData.ivFluids}
    //                             onChange={handleChange}
    //                             placeholder="Select IV fluid"
    //                         />
    //                         <span className="input-group-text bg-white" style={{cursor: "pointer"}}>
    //                             <i class="fa-solid fa-plus me-1"></i> Add
    //                         </span>
    //                     </div>
    //                 </div>

    //                 {/* Post-op Physical Exam */}
    //                 <div className="col-md-6">
    //                     <label className="form-label fw-semibold">Post-operative Physical Exam</label>
    //                     <input
    //                         type="text"
    //                         className="form-control"
    //                         name="postOpExam"
    //                         value={formData.postOpExam}
    //                         onChange={handleChange}
    //                         placeholder="Enter post-operative exam findings..."
    //                     />
    //                 </div>
    //             </div>

    //             {/* Additional Comments */}
    //             <div className="my-4">
    //                 <label className="form-label fw-semibold">Additional Comments</label>
    //                 <textarea
    //                     className="form-control"
    //                     rows={4}
    //                     name="comments"
    //                     value={formData.comments}
    //                     onChange={handleChange}
    //                     placeholder="Enter additional comments..."
    //                 />
    //             </div>

    //             {/* Buttons */}
    //             <div className="d-flex justify-content-end gap-2 mt-4">
    //                 <button
    //                     className="btn fw-semibold"
    //                     style={{ backgroundColor: "#4a90a4", color: "#fff" }}
    //                 >
    //                     <i className="fa-solid fa-arrow-left me-1" /> Previous
    //                 </button>
    //                 <button
    //                     className="btn fw-semibold"
    //                     style={{ backgroundColor: "#4a90a4", color: "#fff" }}
    //                     onClick={handleNext}
    //                 >
    //                     Next <i className="fa-solid fa-arrow-right ms-1" />
    //                 </button>
    //             </div>
    //         </div>
    //     );
    // };

    // export default Plan;
import React, { useState, useEffect } from 'react';

const Plan = () => {
    const [formData, setFormData] = useState({
        surgicalProcedure: '',
        ivCatheter: [''],
        premedication: [''],
        inductionDrug: [''],
        intraOpDrugs: [''],
        takeHomeMeds: [''],
        ivFluids: [''],
        postOpExam: '',
        comments: '',
    });

    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem("PatientVisitForm"));
        if (saved) {
            setFormData({
                surgicalProcedure: saved.surgical_procedure || '',
                ivCatheter: saved.intravenous_catheter || [''],
                premedication: saved.premedication || [''],
                inductionDrug: saved.induction_drug || [''],
                intraOpDrugs: saved.intra_op_drugs || [''],
                takeHomeMeds: saved.medications_take_home || [''],
                ivFluids: saved.intravenous_fluids || [''],
                postOpExam: saved.post_operative_physical_exam || '',
                comments: saved.comments || '',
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
        // Existing data ko parse karke usme naye data ko merge kar do
        const parsedData = JSON.parse(existingData);
        const updatedData = { ...parsedData, ...newData };
        localStorage.setItem("PatientVisitForm", JSON.stringify(updatedData));
    } else {
        // Agar data nahi mila toh naya data store kar do
        localStorage.setItem("PatientVisitForm", JSON.stringify(newData));
    }
};

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleArrayChange = (field, index, value) => {
        const updated = [...formData[field]];
        updated[index] = value;
        setFormData(prev => ({
            ...prev,
            [field]: updated
        }));
    };

    const handleAddField = (field) => {
        setFormData(prev => ({
            ...prev,
            [field]: [...prev[field], '']
        }));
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
                    { name: 'ivCatheter', label: 'Intravenous Catheter' },
                    { name: 'premedication', label: 'Premedication' },
                    { name: 'inductionDrug', label: 'Induction Drug' },
                    { name: 'intraOpDrugs', label: 'Intra-op Drugs' },
                    { name: 'takeHomeMeds', label: 'Medications (Take Home)' },
                    { name: 'ivFluids', label: 'Intravenous Fluids' },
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
                    <label className="form-label fw-semibold">Post-operative Physical Exam</label>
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
                >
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
    );
};

export default Plan;
