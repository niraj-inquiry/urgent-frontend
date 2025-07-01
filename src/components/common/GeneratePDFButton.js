import React from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const GeneratePDFButton = ({ patientData }) => {
	const generatePDF = () => {
    const doc = new jsPDF();
    let y = 10;

    doc.setFontSize(16);
		doc.text("Patient Report", 80, y);
    y += 10;

		// Helper: Render a table
		const renderTable = (title, headers, rows) => {
				doc.setFontSize(12);
				doc.text(title, 14, y);
				y += 4;
				autoTable(doc, {
					startY: y,
					head: [headers],
					body: rows,
					styles: { fontSize: 10 },
					margin: { top: 10 },
				});
				y = doc.lastAutoTable.finalY + 10;
			};

		// Visits
		if (patientData.visits?.length) {
			renderTable(
				"Visits",
				["Date", "Time", "Type", "Reason"],
				patientData.visits.map((v) => [
					v.visit_date,
					v.visit_time,
					v.type,
					v.reason,
				])
			);
		}

		// Diagnoses
		if (patientData.diagnoses?.length) {
			renderTable(
				"Diagnoses",
				["Body Part", "Diagnosis Name", "Created At"],
				patientData.diagnoses.map((d) => [
					d.diagnosis_body_part,
					JSON.parse(d.diagnosis_name || "[]").join(", "),
					d.created_at.split("T")[0],
				])
			);
		}

		// Medications
		if (patientData.patientMedications?.length) {
			renderTable(
				"Medications",
				[
					"Route",
					"Frequency",
					"Dosage",
					"Quantity",
					"Unit Price",
					"Total",
					"Instructions",
				],
				patientData.patientMedications.map((m) => [
					m.route,
					m.frequency,
					m.dosage,
					m.quantity,
					m.unit_price,
					m.total_amount,
					m.special_instructions,
				])
			);
		}

		// Referrals
		if (patientData.referrals?.length) {
			renderTable(
				"Referrals",
				["Type", "Reason", "Doctor", "Priority", "Preferred Date"],
				patientData.referrals.map((r) => [
					r.referral_type,
					r.reason,
					r.referred_to_doctor,
					r.priority_level,
					r.preferred_date.split("T")[0],
				])
      );
			}

		// Ocular Exams
		if (patientData.ocularExams?.length) {
			renderTable(
				"Ocular Exams",
				["Right Eye", "Left Eye", "Status", "Created At"],
				patientData.ocularExams.map((o) => [
					o.od_right_eye,
					o.os_left_eye,
					o.status,
					o.created_at.split("T")[0],
				])
			);
		}

		// Vision Assessments
		if (patientData.visionAssessments?.length) {
			renderTable(
				"Vision Assessments",
				["Test", "Right Eye", "Left Eye", "Status", "Created At"],
				patientData.visionAssessments.map((v) => [
					v.test_name,
					v.od_right_eye,
					v.os_left_eye,
					v.status,
					v.createdAt?.split("T")[0] || "",
				])
			);
		}

		// Medical Reports
		if (patientData.medicalReports?.length) {
			renderTable(
				"Medical Reports",
				["Type", "Exam Date", "Description", "Doctor Notes"],
				patientData.medicalReports.map((m) => [
					m.report_type,
					m.date_of_examination?.split("T")[0] || "",
					m.description,
					m.doctor_notes,
				])
			);
		}

		// Doctor Notes
		if (patientData.doctorNotes?.length) {
			renderTable(
				"Doctor Notes",
				["Clinical Notes", "Diagnosis", "Prescription"],
				patientData.doctorNotes.map((d) => [
					d.clinical_notes,
					d.diagnosis,
					d.prescription,
				])
      );
			}

		// Save
		doc.save("patient-report.pdf");
  };

  return (
			<button className="btn btn-primary w-100" onClick={generatePDF}>
				Download Patient Report PDF
    </button>
  );
};

export default GeneratePDFButton;
