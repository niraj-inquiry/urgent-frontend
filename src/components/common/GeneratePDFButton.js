import React from "react";
import { jsPDF } from "jspdf";

const GeneratePDFButton = ({ patientData }) => {
  const handleGeneratePDF = () => {
    const doc = new jsPDF();
    let y = 10;

    doc.setFontSize(16);
    doc.text("Patient Summary Report", 70, y);
    y += 10;

    doc.setFontSize(12);
    doc.text(`Visits:`, 10, y);
    y += 6;

    // Print visits
    patientData?.visits?.forEach((visit, index) => {
      doc.text(
        `${index + 1}. Date: ${visit.visit_date}, Time: ${
          visit.visit_time
        }, Type: ${visit.type}, Reason: ${visit.reason}`,
        12,
        y
      );
      y += 6;
    });

    // Print diagnoses
    y += 6;
    doc.text(`Diagnoses:`, 10, y);
    y += 6;

    patientData?.diagnoses?.forEach((diag, index) => {
      const names = JSON.parse(diag.diagnosis_name || "[]").join(", ");
      doc.text(`${index + 1}. ${diag.diagnosis_body_part}: ${names}`, 12, y);
      y += 6;
    });

    // Print Medications
    y += 6;
    doc.text(`Medications:`, 10, y);
    y += 6;

    patientData?.patientMedications?.forEach((med, index) => {
      doc.text(
        `${index + 1}. ${med.frequency} via ${med.route}, Qty: ${
          med.quantity
        }, Dosage: ${med.dosage}`,
        12,
        y
      );
      y += 6;
    });

    // Save PDF
    doc.save("patient-summary.pdf");
  };

  return (
    <button className="btn btn-primary" onClick={handleGeneratePDF}>
      Download PDF
    </button>
  );
};

export default GeneratePDFButton;
