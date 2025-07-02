import React, { useEffect, useState } from 'react';
import { useCreateSurgeryReportMutation } from '../../../store/services/sergeryReportApi';
import { useSearchParams } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';

const SurgeryReport = () => {
  const [data, setData] = useState({});
  const [reportText, setReportText] = useState("");
  const [createSurgeryReport, { isLoading }] = useCreateSurgeryReportMutation();
  const [searchParams] = useSearchParams();
  const patientId = searchParams.get("patientId");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("PatientVisitForm"));
    if (saved) setData(saved);
  }, []);

  const handleComplete = async () => {
    const payload = {
      ...data,
      surgery_report: reportText,
      patient_id: patientId
    };

    try {
      const res = await createSurgeryReport(payload).unwrap();
      console.log("Surgery Report Saved", res);
      toast.success("Surgery report successfully submitted!");
      localStorage.removeItem("PatientVisitForm");
      setData({});
      
    } catch (err) {
      console.error("Failed to submit surgery report", err);
      toast.error("Something went wrong.");
    }
  };
console.log(data, ":data")
  const renderField = (field) =>
    Array.isArray(field) ? field.join(", ") : field || "-";

  return (
    <div className="container my-4">
      <h6 className="fw-semibold mb-3">Surgery Report</h6>
      <ToastContainer />

      {/* Preview */}
      <div className="border rounded bg-light p-4 mb-4">
        <h6 className="fw-semibold mb-3 text-primary">Surgery Summary Preview</h6>

        <div className="row mb-2">
          <div className="col-md-6">
            <strong>Reason for Visit:</strong>
            <p className="text-muted">{renderField(data.reason_for_visit)}</p>
          </div>
          <div className="col-md-6">
            <strong>Ocular Exam Findings:</strong>
            <p className="text-muted">{renderField(data.ocular_exam_findings)}</p>
          </div>
        </div>

        <div className="row mb-2">
          <div className="col-md-6">
            <strong>Mucous Membranes:</strong>
            <p className="text-muted">{renderField(data.mucous_membranes)}</p>
          </div>
          <div className="col-md-6">
            <strong>CRT:</strong>
            <p className="text-muted">{renderField(data.crt)}</p>
          </div>
        </div>

        <div className="row mb-2">
          <div className="col-md-6">
            <strong>Thoracic Auscultation:</strong>
            <p className="text-muted">{renderField(data.thoracic_auscultation)}</p>
          </div>
          <div className="col-md-6">
            <strong>Peripheral Pulses:</strong>
            <p className="text-muted">{renderField(data.peripheral_pulses)}</p>
          </div>
        </div>

        <div className="mb-2">
          <strong>Doctor Note:</strong>
          <p className="text-muted">{renderField(data.note)}</p>
        </div>

        <div className="mb-2">
          <strong>Diagnosis ID:</strong>
          <p className="text-muted">{renderField(data.diagnosis_id)}</p>
        </div>

        <div className="mb-2">
          <strong>Assessment Notes:</strong>
          <p className="text-muted">{renderField(data.assessment_notes)}</p>
        </div>

        <div className="row mb-2">
          <div className="col-md-6">
            <strong>Surgical Procedure:</strong>
            <p className="text-muted">{renderField(data.surgical_procedure)}</p>
          </div>
          <div className="col-md-6">
            <strong>IV Catheter:</strong>
            <p className="text-muted">{renderField(data.intravenous_catheter)}</p>
          </div>
        </div>

        <div className="row mb-2">
          <div className="col-md-6">
            <strong>Premedication:</strong>
            <p className="text-muted">{renderField(data.premedication)}</p>
          </div>
          <div className="col-md-6">
            <strong>Induction Drug:</strong>
            <p className="text-muted">{renderField(data.induction_drug)}</p>
          </div>
        </div>

        <div className="row mb-2">
          <div className="col-md-6">
            <strong>Intra-op Drugs:</strong>
            <p className="text-muted">{renderField(data.intra_op_drugs)}</p>
          </div>
          <div className="col-md-6">
            <strong>Medications (Take Home):</strong>
            <p className="text-muted">{renderField(data.medications_take_home)}</p>
          </div>
        </div>

        <div className="row mb-2">
          <div className="col-md-6">
            <strong>IV Fluids:</strong>
            <p className="text-muted">{renderField(data.intravenous_fluids)}</p>
          </div>
          <div className="col-md-6">
            <strong>Post-op Physical Exam:</strong>
            <p className="text-muted">{renderField(data.post_operative_physical_exam)}</p>
          </div>
        </div>
      </div>

      {/* Report Textarea */}
      <div className="my-4">
        <label className="form-label fw-semibold">Surgery Report </label>
        <textarea
          className="form-control"
          rows={10}
          placeholder="Enter surgery report ..."
          value={reportText}
          onChange={(e) => setReportText(e.target.value)}
        />
      </div>

      {/* Actions */}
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
          onClick={handleComplete}
          disabled={isLoading}
        >
          {isLoading ? "Saving..." : "Complete Surgery Record"}
        </button>
      </div>
    </div>
  );
};

export default SurgeryReport;
