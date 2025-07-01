import React, { useRef } from "react";
import "./patientmanagement.css";
import html2pdf from "html2pdf.js";
import { useGetPetMedicationByIdQuery } from "../../../store/services/petmedicationApi";
import { useGetVisitsByPatientIdQuery } from "../../../store/services/visitApi";
import { useSearchParams } from "react-router-dom";
import { useGetAllMedicalRecordQuery } from "../../../store/services/historyApi";
import "./printHistory.css";
const History = () => {
  const [param] = useSearchParams();
  const patientId = param.get("patientId");
  const contentRef = useRef();

  const { data: medication } = useGetPetMedicationByIdQuery(patientId, { skip: !patientId });
  const { data: medicalData } = useGetAllMedicalRecordQuery(patientId);
  const { data: visit } = useGetVisitsByPatientIdQuery(patientId, { skip: !patientId });

  const handleDownload = () => {
    const element = contentRef.current;
    const opt = {
      margin: 0.5,
      filename: `pet-history-${patientId}.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
    };
    html2pdf().set(opt).from(element).save();
  };

  const renderTable = (title, columns, rows) => (
    <div className="mb-5">
      <h5 className="fw-bold border-bottom pb-2 mb-3 text-primary">{title}</h5>
      <div className="table-responsive">
        <table className="table table-striped table-hover">
          <thead className="table-light">
            <tr>
              {columns.map((col, idx) => (
                <th key={idx}>{col.header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows?.length > 0 ? (
              rows.map((row, idx) => (
                <tr key={idx}>
                  {columns.map((col, i) => (
                    <td key={i}>
                      {col.key === "diagnosis_name"
                        ? JSON.parse(row[col.key] || "[]").join(", ")
                        : row[col.key] || "-"}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length} className="text-center text-muted">
                  No data available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <>
      <div className="container py-5 px-4 shadow bg-white rounded" ref={contentRef}>
        {/* Print-only Header */}
        <div className="print-header text-center mb-5 d-none d-print-block">
          <img
            src="https://i.ibb.co/Xk758LS2/Visionary-Vet-Services-Logo-Black.png"
            alt="Logo"
            style={{ width: "150px" }}
            className="mb-2"
          />
          <h2 className="mb-0">Visionary Vet Services</h2>
          <p className="mb-0">Comprehensive Medical History</p>
          <p className="mb-0">Date: {new Date().toLocaleDateString()}</p>
          <hr className="mt-3" />
        </div>

        {/* Visits */}
        <div className="mb-5">
          <h5 className="fw-bold border-bottom pb-2 mb-3 text-primary">Recent Visits</h5>
          <div className="row row-cols-1 row-cols-md-2 g-3">
            {visit?.data?.data?.length ? (
              visit?.data?.data?.map((item, idx) => (
                <div className="col" key={idx}>
                  <div className="card h-100 shadow-sm">
                    <div className="card-body">
                      <h6 className="card-title mb-1">{item?.type || "Checkup"}</h6>
                      <p className="text-muted mb-1">
                        <strong>Visit ID:</strong> {item?.id}
                      </p>
                      <p className="text-muted mb-1">
                        <strong>Date:</strong> {item?.visit_date} at {item?.visit_time}
                      </p>
                      <p className="text-muted">
                        <strong>Notes:</strong> {item?.reason || "N/A"}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-muted">No visits recorded.</p>
            )}
          </div>
        </div>

        {/* Medications */}
        <div className="mb-5">
          <h5 className="fw-bold border-bottom pb-2 mb-3 text-primary">Medications</h5>
          <div className="row row-cols-1 row-cols-md-2 g-3">
            {medication?.data?.length ? (
              medication?.data?.map((item, idx) => (
                <div className="col" key={idx}>
                  <div className="card h-100 border-start border-4 border-primary shadow-sm">
                    <div className="card-body">
                      <h6 className="mb-1 text-primary fw-semibold">{item?.medication_name}</h6>
                      <p className="mb-1">Dosage: {item?.dosage}</p>
                      <p className="mb-1">Duration: {item?.duration} Days</p>
                      <p className="mb-0">Frequency: {item?.frequency}</p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-muted">No medications found.</p>
            )}
          </div>
        </div>

        {/* Diagnoses Table */}
        {renderTable(
          "Diagnoses",
          [
            { header: "Body Part", key: "diagnosis_body_part" },
            { header: "Diagnosis", key: "diagnosis_name" },
            { header: "Date", key: "created_at" },
          ],
          medicalData?.data?.diagnoses || []
        )}

        {/* Doctor Notes Table */}
        {renderTable(
          "Doctor Notes",
          [
            { header: "Clinical Notes", key: "clinical_notes" },
            { header: "Diagnosis", key: "diagnosis" },
            { header: "Prescription", key: "prescription" },
            { header: "Recheck", key: "recheck_recommendations" },
            { header: "Date", key: "created_at" },
          ],
          medicalData?.data?.doctorNotes || []
        )}

        {/* Footer */}
        <div className="print-footer text-center d-none d-print-block mt-5">
          <hr />
          <p className="text-muted mb-0">Visionary Vet Services – Confidential Report</p>
          <p className="text-muted mb-0">17829 Murdock Cir, Port Charlotte, FL</p>
          <p className="text-muted">Phone: (555) 555-5555 | www.visionvet.com</p>
        </div>
      </div>

      {/* Download Button */}
      <div className="text-end mt-4 d-print-none">
        <button onClick={handleDownload} className="btn btn-primary">
          <i className="fa-solid fa-download me-2"></i>
          Download PDF
        </button>
      </div>
    </>
  );
};

export default History;