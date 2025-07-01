import { useParams } from "react-router-dom";
import { useGetPetMedicationByActualIdQuery } from "../../../store/services/petmedicationApi";
import "../../../pages/Admin/patientmanagement/printHistory.css";

const PrintMedicationHistory = () => {
  const { id } = useParams();
  const { data: responseData, isLoading } = useGetPetMedicationByActualIdQuery(id);

  // Optional chaining prevents crash
  const med = responseData?.data;

  console.log("Fetched Medication:", med);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="print-container mt-5 pt-2">
      {/* Header */}
      <div className="print-header text-center">
        <img
          src="https://i.ibb.co/Xk758LS2/Visionary-Vet-Services-Logo-Black.png"
          alt="Logo"
          className="logo mb-2"
        />
        <h2 className="mb-1">Medication History Report</h2>
        <p>Date: {new Date().toLocaleDateString()}</p>
        <hr />
      </div>

      {/* Body */}
      {isLoading ? (
        <p>Loading...</p>
      ) : med ? (
        <div className="print-body">
          <h5><strong>Medication Name:</strong> {med.medication_name}</h5>
          <p><strong>Prescribed On:</strong> {med.prescription_date?.split("T")[0]}</p>
          <p><strong>Instructions:</strong> {med.special_instructions}</p>
          <p><strong>Status:</strong> {med.status}</p>
          <p><strong>Total Price:</strong> {med.total_price}</p>
        </div>
      ) : (
        <p>No data found for this ID.</p>
      )}

      {/* Footer */}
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

export default PrintMedicationHistory;
