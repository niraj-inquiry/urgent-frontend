import { useParams } from "react-router-dom";
import { useGetAllMedicalRecordQuery } from "../../../store/services/historyApi";
import "../../../pages/Admin/patientmanagement/printHistory.css";

const PrintMedicationAllData = () => {
  const { id } = useParams();
  const { data, isLoading } = useGetAllMedicalRecordQuery(id);

  

  const handlePrint = () => {
    window.print();
  };

  const parseValue = (value) => {
    try {
      const parsed = JSON.parse(value);
      return Array.isArray(parsed) ? parsed.join(", ") : parsed;
    } catch {
      return value;
    }
  };

  const renderTable = (title, columns, rows) => (
    <div className="print-section mb-4">
      <h4>{title}</h4>
      <table className="table table-bordered table-sm w-100">
        <thead>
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
                      ? parseValue(row[col.key])
                      : row[col.key] || "N/A"}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length} className="text-center">
                No data available
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="print-container mt-5 pt-2">
      {/* Static Header */}
      <div className="print-header text-center">
        <img
          src="https://i.ibb.co/Xk758LS2/Visionary-Vet-Services-Logo-Black.png"
          alt="Logo"
          className="logo mb-2"
        />
        <h2 className="mb-1">Patient Medical Report</h2>
        <p>Date: {new Date().toLocaleDateString()}</p>
        <hr />
      </div>

      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <>
          {renderTable(
            "Visits",
            [
              { header: "Type", key: "type" },
              { header: "Date", key: "visit_date" },
              { header: "Time", key: "visit_time" },
              { header: "Reason", key: "reason" },
            ],
            data?.data?.visits || []
          )}

          {renderTable(
            "Doctor Notes",
            [
              { header: "Clinical Notes", key: "clinical_notes" },
              { header: "Diagnosis", key: "diagnosis" },
              { header: "Prescription", key: "prescription" },
              { header: "Instructions", key: "additional_instruction" },
            ],
            data?.data?.doctorNotes || []
          )}

          {renderTable(
            "Medical Reports",
            [
              { header: "Report Type", key: "report_type" },
              { header: "Doctor Notes", key: "doctor_notes" },
              { header: "Exam Date", key: "date_of_examination" },
              { header: "Description", key: "description" },
            ],
            data?.data?.medicalReports || []
          )}

          {renderTable(
            "Ocular Exams",
            [
              { header: "Right Eye (OD)", key: "od_right_eye" },
              { header: "Left Eye (OS)", key: "os_left_eye" },
              { header: "Status", key: "status" },
              { header: "Date", key: "created_at" },
            ],
            data?.data?.ocularExams || []
          )}

          {renderTable(
            "Referrals",
            [
              { header: "Referral Type", key: "referral_type" },
              { header: "Priority", key: "priority_level" },
              { header: "Reason", key: "reason" },
              { header: "Preferred Date", key: "preferred_date" },
            ],
            data?.data?.referrals || []
          )}

          {renderTable(
            "Diagnoses",
            [
              { header: "Body Part", key: "diagnosis_body_part" },
              { header: "Diagnosis", key: "diagnosis_name" },
              { header: "Date", key: "created_at" },
            ],
            data?.data?.diagnoses || []
          )}

          {renderTable(
            "Surgery Reports",
            [
              { header: "Procedure", key: "surgical_procedure" },
              { header: "Visit Reason", key: "reason_for_visit" },
              { header: "Notes", key: "note" },
              { header: "Medications", key: "medications_take_home" },
            ],
            data?.data?.surgeryReports || []
          )}

          {renderTable(
            "Vision Assessments",
            [
              { header: "Test Name", key: "test_name" },
              { header: "Right Eye (OD)", key: "od_right_eye" },
              { header: "Left Eye (OS)", key: "os_left_eye" },
              { header: "Status", key: "status" },
              { header: "Date", key: "createdAt" },
            ],
            data?.data?.visionAssessments || []
          )}
        </>
      )}

      {/* Static Footer */}
      <div className="print-footer mt-4 text-center">
        <hr />
        <p>Visionary Vet Services – Confidential Medical Report</p>
        <p>17829 Murdock Cir, Port Charlotte, FL</p>
        <p>(555) 555-5555 | www.visionvet.com</p>
      </div>

      <div className="text-center mt-3 d-print-none">
        <button className="btn btn-primary" onClick={handlePrint}>
          <i className="fa fa-print" /> Print PDF
        </button>
      </div>
    </div>
  );
};

export default PrintMedicationAllData;