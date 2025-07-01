// import React from 'react'

// const SurgeryReport = () => {
//     return (
//         <div className="container my-4">
//             <h6 className="fw-semibold mb-3">Surgery Report</h6>
//             {/* Surgery Report Text Area */}
//             <div className="border rounded bg-light p-4 mb-4">
//                 <h6 className="fw-semibold mb-3 text-primary">Surgery Summary Preview</h6>
//                 <div className="row mb-2">
//                     <div className="col-md-6">
//                         <strong>Reason for Visit:</strong>
//                         <p className="text-muted">Dental checkup and extraction</p>
//                     </div>
//                     <div className="col-md-6">
//                         <strong>Ocular Exam Findings:</strong>
//                         <p className="text-muted">Normal</p>
//                     </div>
//                 </div>
//                 <div className="row mb-2">
//                     <div className="col-md-6">
//                         <strong>Mucous Membranes:</strong>
//                         <p className="text-muted">Pink</p>
//                     </div>
//                     <div className="col-md-6">
//                         <strong>CRT:</strong>
//                         <p className="text-muted">&lt; 2 seconds</p>
//                     </div>
//                 </div>
//                 <div className="row mb-2">
//                     <div className="col-md-6">
//                         <strong>Thoracic Auscultation:</strong>
//                         <p className="text-muted">Normal</p>
//                     </div>
//                     <div className="col-md-6">
//                         <strong>Peripheral Pulses:</strong>
//                         <p className="text-muted">Normal</p>
//                     </div>
//                 </div>
//                 <div className="mb-2">
//                     <strong>Doctor Note:</strong>
//                     <p className="text-muted">
//                         No complications observed during the physical exam.
//                     </p>
//                 </div>
//                 <div className="mb-2">
//                     <strong>Diagnosis ID:</strong>
//                     <p className="text-muted">DX-102, DX-104</p>
//                 </div>
//                 <div className="mb-2">
//                     <strong>Assessment Notes:</strong>
//                     <p className="text-muted">
//                         Patient shows signs of mild dental disease; surgery recommended.
//                     </p>
//                 </div>
//                 <div className="row mb-2">
//                     <div className="col-md-6">
//                         <strong>Surgical Procedure:</strong>
//                         <p className="text-muted">Dental extraction (208, 209, 309)</p>
//                     </div>
//                     <div className="col-md-6">
//                         <strong>IV Catheter:</strong>
//                         <p className="text-muted">22G Cephalic</p>
//                     </div>
//                 </div>
//                 <div className="row mb-2">
//                     <div className="col-md-6">
//                         <strong>Premedication:</strong>
//                         <p className="text-muted">Dexmedetomidine</p>
//                     </div>
//                     <div className="col-md-6">
//                         <strong>Induction Drug:</strong>
//                         <p className="text-muted">Propofol</p>
//                     </div>
//                 </div>
//                 <div className="row mb-2">
//                     <div className="col-md-6">
//                         <strong>Intra-op Drugs:</strong>
//                         <p className="text-muted">Isoflurane</p>
//                     </div>
//                     <div className="col-md-6">
//                         <strong>Medications (Take Home):</strong>
//                         <p className="text-muted">Clindamycin</p>
//                     </div>
//                 </div>
//                 <div className="row mb-2">
//                     <div className="col-md-6">
//                         <strong>IV Fluids:</strong>
//                         <p className="text-muted">Lactated Ringer’s</p>
//                     </div>
//                     <div className="col-md-6">
//                         <strong>Post-op Physical Exam:</strong>
//                         <p className="text-muted">Stable, alert, responsive</p>
//                     </div>
//                 </div>
//             </div>
//              {/* Surgery Report Comments */}
//             <div className="my-4">
//                 <label className="form-label fw-semibold">Surgery Report </label>
//                 <textarea
//                     className="form-control"
//                     rows={10}
//                     placeholder="Enter surgery report ..."
//                 />
//             </div>
//             {/* Buttons */}
//             <div className="d-flex justify-content-end gap-2">
//                 <button
//                     className="btn fw-semibold"
//                     style={{ backgroundColor: "#b8b9b9", color: "#fff" }}
//                 >
//                     Save as Draft
//                 </button>
//                 <button
//                     className="btn fw-semibold"
//                     style={{ backgroundColor: "#4a90a4", color: "#fff" }}
//                 >
//                     Complete Surgery Record
//                 </button>
//             </div>
//         </div>

//     )
// }

// export default SurgeryReport
import React, { useEffect, useState } from 'react';

const SurgeryReport = () => {
  const [data, setData] = useState({});

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("PatientVisitForm"));
    if (saved) setData(saved);
  }, []);

  return (
    <div className="container my-4">
      <h6 className="fw-semibold mb-3">Surgery Report</h6>

      {/* Surgery Report Text Area */}
      <div className="border rounded bg-light p-4 mb-4">
        <h6 className="fw-semibold mb-3 text-primary">Surgery Summary Preview</h6>

        <div className="row mb-2">
          <div className="col-md-6">
            <strong>Reason for Visit:</strong>
            <p className="text-muted">{data.reason_for_visit || '-'}</p>
          </div>
          <div className="col-md-6">
            <strong>Ocular Exam Findings:</strong>
            <p className="text-muted">{data.ocular_exam_findings || '-'}</p>
          </div>
        </div>

        <div className="row mb-2">
          <div className="col-md-6">
            <strong>Mucous Membranes:</strong>
            <p className="text-muted">{data.mucous_membranes || '-'}</p>
          </div>
          <div className="col-md-6">
            <strong>CRT:</strong>
            <p className="text-muted">{data.crt || '-'}</p>
          </div>
        </div>

        <div className="row mb-2">
          <div className="col-md-6">
            <strong>Thoracic Auscultation:</strong>
            <p className="text-muted">{data.thoracic_auscultation || '-'}</p>
          </div>
          <div className="col-md-6">
            <strong>Peripheral Pulses:</strong>
            <p className="text-muted">{data.peripheral_pulses || '-'}</p>
          </div>
        </div>

        <div className="mb-2">
          <strong>Doctor Note:</strong>
          <p className="text-muted">{data.note || '-'}</p>
        </div>

        <div className="mb-2">
          <strong>Diagnosis ID:</strong>
          <p className="text-muted">
            {(data.diagnosis_id && data.diagnosis_id.join(", ")) || '-'}
          </p>
        </div>

        <div className="mb-2">
          <strong>Assessment Notes:</strong>
          <p className="text-muted">{data.assessment_notes || '-'}</p>
        </div>

        <div className="row mb-2">
          <div className="col-md-6">
            <strong>Surgical Procedure:</strong>
            <p className="text-muted">{data.surgical_procedure || '-'}</p>
          </div>
          <div className="col-md-6">
            <strong>IV Catheter:</strong>
            <p className="text-muted">{data.intravenous_catheter || '-'}</p>
          </div>
        </div>

        <div className="row mb-2">
          <div className="col-md-6">
            <strong>Premedication:</strong>
            <p className="text-muted">{data.premedication || '-'}</p>
          </div>
          <div className="col-md-6">
            <strong>Induction Drug:</strong>
            <p className="text-muted">{data.induction_drug || '-'}</p>
          </div>
        </div>

        <div className="row mb-2">
          <div className="col-md-6">
            <strong>Intra-op Drugs:</strong>
            <p className="text-muted">{data.intra_op_drugs || '-'}</p>
          </div>
          <div className="col-md-6">
            <strong>Medications (Take Home):</strong>
            <p className="text-muted">{data.medications_take_home || '-'}</p>
          </div>
        </div>

        <div className="row mb-2">
          <div className="col-md-6">
            <strong>IV Fluids:</strong>
            <p className="text-muted">{data.intravenous_fluids || '-'}</p>
          </div>
          <div className="col-md-6">
            <strong>Post-op Physical Exam:</strong>
            <p className="text-muted">{data.post_operative_physical_exam || '-'}</p>
          </div>
        </div>
      </div>

      {/* Surgery Report Comments */}
      <div className="my-4">
        <label className="form-label fw-semibold">Surgery Report </label>
        <textarea
          className="form-control"
          rows={10}
          placeholder="Enter surgery report ..."
        />
      </div>

      {/* Buttons */}
      <div className="d-flex justify-content-end gap-2">
        <button
          className="btn fw-semibold"
          style={{ backgroundColor: "#b8b9b9", color: "#fff" }}
        >
          Save as Draft
        </button>
        <button
          className="btn fw-semibold"
          style={{ backgroundColor: "#4a90a4", color: "#fff" }}
        >
          Complete Surgery Record
        </button>
      </div>
    </div>
  );
};

export default SurgeryReport;
