import React, { useRef } from "react";
import "./patientmanagement.css";
import html2pdf from "html2pdf.js";
import { useGetPetMedicationByIdQuery } from "../../../store/services/petmedicationApi";
import { useGetVisitsByPatientIdQuery } from "../../../store/services/visitApi";
import { useSearchParams } from "react-router-dom";
import { useGetAllMedicalRecordQuery } from "../../../store/services/historyApi";

const History = () => {
  const [param] = useSearchParams();
  const patientId = param.get("patientId");
  const contentRef = useRef();
  const { data: medication } = useGetPetMedicationByIdQuery(patientId, {
    skip: !patientId,
  });
   const { data, isLoading } = useGetAllMedicalRecordQuery(patientId);
console.log("----------------------",data)
  const { data: visit, isLoading: visitLoading } = useGetVisitsByPatientIdQuery(
    patientId,
    {
      skip: !patientId,
    }
  );

  const handleDownload = () => {
    const element = contentRef.current;
    const opt = {
      margin: 0.3,
      filename: `pet-history-${patientId}.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
    };
    html2pdf().set(opt).from(element).save();
  };

  return (
    <>
     <div className="container py-4" ref={contentRef}>
      <div className="row">
        {/* Left Column: Recent Visits */}
        <div className="col-md-6 mb-4">
          <div className="card p-3">
            <h6 className="fw-bold mb-3">Recent Visits</h6>
            {visitLoading
              ? "Loading..."
              : visit?.data?.data?.map((item, index) => (
                  <div className="bg-light p-3 rounded mb-3" key={index}>
                    <div className="d-flex justify-content-between">
                      <strong>General Checkup</strong>
                      <small className="text-muted">{`${item?.visit_date}, ${item?.visit_time}`}</small>
                    </div>
                    <hr />
                    <p className="text-muted mb-1">Visit ID: {item?.id}</p>
                    <p className="text-muted mb-1">Type: {item?.type}</p>
                    <p>
                      <strong>Notes:</strong> {item?.reason}
                    </p>
                  </div>
                ))}
          </div>
        </div>

        {/* Right Column: Medical History */}
        <div className="col-md-6">
          <div className="card p-3">
            <h6 className="fw-bold mb-3">Medical History</h6>
            {medication?.data?.map((item, index) => (
              <div key={index}>
                <h6 className="fw-semibold">{item?.medication_name}</h6>
                <p>{`${item?.dosage} Dosage, ${item?.duration} Times ${item?.frequency}`}</p>
                <hr />
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Medical Note */}
        <div className="col-md-6">
          <div className="card p-3">
            <h6 className="mb-3 fw-bold">Medical Notes</h6>
            <div className="mb-3">
              <h6 className="fw-semibold">Paracetamol</h6>
              <p>Dosage: 500mg</p>
              <p>Instruction: Take 1 tablet every 6 hours after meals.</p>
              <p>Duration: 3 days</p>
            </div>
            <div className="mb-3">
              <h6 className="fw-semibold">Amoxicillin</h6>
              <p>Dosage: 250mg</p>
              <p>Instruction: Twice daily after food</p>
              <p>Duration: 5 days</p>
            </div>
            <div className="mb-3">
              <h6 className="fw-semibold">Metronidazole</h6>
              <p>Dosage: 200mg</p>
              <p>Instruction: Once daily at bedtime</p>
              <p>Duration: 7 days</p>
            </div>
            <hr />
          </div>
        </div>

        {/* Right Column: Previous Medical Notes */}
        <div className="col-md-6">
          <div className="card p-3">
            <h6 className="mb-3 fw-bold">Previous Medical Notes</h6>
            <div className="mb-3">
              <h6 className="fw-semibold">Paracetamol</h6>
              <p>Dosage: 500mg</p>
              <p>Instruction: Take 1 tablet every 6 hours after meals.</p>
              <p>Duration: 3 days</p>
            </div>
            <div className="mb-3">
              <h6 className="fw-semibold">Amoxicillin</h6>
              <p>Dosage: 250mg</p>
              <p>Instruction: Twice daily after food</p>
              <p>Duration: 5 days</p>
            </div>
            <div className="mb-3">
              <h6 className="fw-semibold">Metronidazole</h6>
              <p>Dosage: 200mg</p>
              <p>Instruction: Once daily at bedtime</p>
              <p>Duration: 7 days</p>
            </div>
            <hr />
          </div>
        </div>
      </div>

      
    </div>
    {/* PDF Download Button */}
      <div className="text-end mt-3">
        <button
          onClick={handleDownload}
          className="btn"
          style={{ backgroundColor: "#4a90a4", color: "#fff" }}
        >
          <i className="fa-solid fa-download"></i> Download
        </button>
      </div>
    </>
   
  );
};

export default History;
