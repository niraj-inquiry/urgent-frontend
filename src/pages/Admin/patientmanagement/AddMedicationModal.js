import React, { useState } from "react";
import CommonModal from "../../../components/common/modal";
import { useAddPatientMedicationMutation } from "../../../store/services/petmedicationApi";
import { useGetAllLaboratoryInventoryQuery } from "../../../store/services/laboratoryinventoryApi";
import { useEffect } from "react";
import "../../../pages/style/printerlabel.css"

const AddMedicationModal = ({ open, setOpen, patientId, refillData = null, onSuccess }) => {

  const [addPatientMedication, { isLoading }] = useAddPatientMedicationMutation();

  const { data: medicine } = useGetAllLaboratoryInventoryQuery();
  const [medications, setMedications] = useState([]);
  const [form, setForm] = useState({
    medication_id: "",
    dosage: "",
    frequency: "Once a day",
    route: "Oral",
    quantity: "",
    unit_price: "",
    special_instructions: "",
  });

  // inside component...
  useEffect(() => {
    if (refillData) {
      setMedications(refillData.medicatins || []);
      setMainInfo({
        route: refillData.route || "Oral",
        special_instructions: refillData.special_instructions || "",
        prescription_date: new Date().toISOString().slice(0, 10),
      });
    }
  }, [refillData]);

  const [mainInfo, setMainInfo] = useState({
    route: "Oral",
    special_instructions: "Take with food",
    prescription_date: new Date().toISOString().slice(0, 10),
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleMainInfoChange = (e) => {
    setMainInfo({ ...mainInfo, [e.target.name]: e.target.value });
  };

  const handleAddMedication = () => {
    if (!form.medication_id || !form.dosage || !form.quantity || !form.unit_price) {
      alert("Please fill all required fields before adding.");
      return;
    }
    setMedications((prev) => [...prev, { ...form }]);
    setForm({
      medication_id: "",
      dosage: "",
      frequency: "Once a day",
      route: "Oral",
      quantity: "",
      unit_price: "",
      special_instructions: "",
    });
  };

  // Update unit_price when medication_id changes
  useEffect(() => {
    if (form.medication_id && medicine?.data?.length) {
      const selected = medicine.data.find(
        (item) => item.id === Number(form.medication_id)
      );
      if (selected) {
        setForm((prev) => ({
          ...prev,
          unit_price: selected.unit_price || "",
        }));
      }
    }
  }, [form.medication_id, medicine]);

  // const handleSubmit = async (e) => {
  //   e.preventDefault();

  //   let finalMedications = [...medications];

  //   // Check if form is filled
  //   const isFormFilled = form.medication_id && form.dosage && form.quantity;

  //   // If current form is filled but not added, add it
  //   if (isFormFilled) {
  //     let unit_price = form.unit_price;

  //     // Ensure unit_price is correct by finding it from medicine list
  //     if (!unit_price && medicine?.data?.length) {
  //       const selectedMed = medicine.data.find(
  //         (m) => m.id === Number(form.medication_id)
  //       );
  //       unit_price = selectedMed?.unit_price || 0;
  //     }

  //     finalMedications.push({ ...form, unit_price });
  //   }

  //   if (finalMedications.length === 0) {
  //     alert("Please add at least one medication.");
  //     return;
  //   }

  //   // Calculate total amount
  //   const total_amount = finalMedications.reduce((sum, med) => {
  //     return (
  //       sum + Number(med.unit_price || 0) * Number(med.quantity || 0)
  //     );
  //   }, 0);

  //   const payload = {
  //     patient_id: Number(patientId),
  //     route: mainInfo.route,
  //     special_instructions: mainInfo.special_instructions,
  //     total_amount,
  //     prescription_date: mainInfo.prescription_date,
  //     medications: finalMedications,
  //   };

  //   try {
  //     const res = await addPatientMedication(payload).unwrap();
  //     setTimeout(() => {
  //         window.print();
  //     }, 500); 
  //     setOpen(false);
  //     setMedications([]);
  //     onSuccess?.();
  //     setForm({
  //       medication_id: "",
  //       dosage: "",
  //       frequency: "Once a day",
  //       route: "Oral",
  //       quantity: "",
  //       unit_price: "",
  //       special_instructions: "",
  //     });
  //   } catch (error) {
  //     console.error("Submit failed", error);
  //     alert("Failed to submit medication data.");
  //   }
  // };
const handleSubmit = async (e) => {
  e.preventDefault();

  let finalMeds = [...medications];
  const isFormFilled = form.medication_id && form.dosage && form.quantity;

  if (isFormFilled) {
    const selectedMed = medicine?.data?.find(
      (m) => m.id === Number(form.medication_id)
    );
    finalMeds.push({
      ...form,
      unit_price: form.unit_price || selectedMed?.unit_price || 0,
    });
    setMedications(finalMeds);
  }

  if (finalMeds.length === 0) {
    return alert("Please add at least one medication.");
  }

  const total_amount = finalMeds.reduce(
    (sum, med) => sum + Number(med.unit_price) * Number(med.quantity),
    0
  );

  const payload = {
    patient_id: Number(patientId),
    route: mainInfo.route,
    special_instructions: mainInfo.special_instructions,
    total_amount,
    prescription_date: mainInfo.prescription_date,
    medications: finalMeds,
  };

  try {
    await addPatientMedication(payload).unwrap();

    // Keep the UI visible, then print.
    window.onafterprint = () => {
      setOpen(false);
      setMedications([]);
      setForm({
        medication_id: "",
        dosage: "",
        frequency: "Once a day",
        route: "Oral",
        quantity: "",
        unit_price: "",
        special_instructions: "",
      });
      onSuccess?.();
      window.onafterprint = null;
    };

    window.print();
  } catch (error) {
    console.error("Submit failed", error);
    alert("Failed to submit medication data.");
  }
};


  {
    form.medication_id && (
      <div className="alert alert-warning mb-2">
        Note: You have unsaved medication details. They will be auto-submitted.
      </div>
    )
  }
  return (
    <CommonModal open={open} setOpen={setOpen} width={800}>
      <form onSubmit={handleSubmit}>
        <h5 className="mb-3">Add Patient Medications</h5>

        {/* General Info */}
        <div className="row g-3 mb-3">
          <div className="col-md-6">
            <label>Prescription Date</label>
            <input
              type="date"
              name="prescription_date"
              value={mainInfo.prescription_date}
              onChange={handleMainInfoChange}
              className="form-control"
              required
              disabled
            />
          </div>

        </div>

        <div className="mb-3">
          <label>Special Instructions</label>
          <textarea
            name="special_instructions"
            value={mainInfo.special_instructions}
            onChange={handleMainInfoChange}
            className="form-control"
          />
        </div>

        {/* Medication Input */}
        <div className="border rounded p-3 mb-4">
          <h6>Add Medication</h6>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Medication Name</label>

              <select
                className="form-select"
                name="medication_id"
                value={form.medication_id}
                onChange={handleChange}
              >
                <option value="">Select Medicine</option>
                {medicine?.data?.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.item_name}
                  </option>
                ))}
              </select>

            </div>
            <div className="col-md-6">
              <label>Dosage</label>
              <input
                name="dosage"
                value={form.dosage}
                onChange={handleChange}
                className="form-control"
              />
            </div>
            <div className="col-md-4">
              <label>Quantity</label>
              <input
                name="quantity"
                value={form.quantity}
                onChange={handleChange}
                className="form-control"
                type="number"
                min="1"
              />
            </div>
            <div className="col-md-4">
              <label>Unit Price</label>
              <input
                name="unit_price"
                value={form.unit_price}
                onChange={handleChange}
                className="form-control"
                type="number"
                step="0.01"
              />
            </div>
            <div className="col-md-4">
              <label>Frequency</label>
              <select
                name="frequency"
                value={form.frequency}
                onChange={handleChange}
                className="form-select"
              >
                <option>Once a day</option>
                <option>Twice a day</option>
                <option>Every 6 hours</option>
              </select>
            </div>
            <div className="col-md-4">
              <label>Route</label>
              <select
                name="route"
                value={form.route}
                onChange={handleChange}
                className="form-select"
              >
                <option value="Oral">Oral</option>
                <option value="IV">IV</option>
                <option value="Injection">Injection</option>
              </select>
            </div>
            <div className="col-md-8">
              <label>Special Instructions</label>
              <textarea
                name="special_instructions"
                value={form.special_instructions}
                onChange={handleChange}
                className="form-control"
              />
            </div>
            <div className="col-md-12 text-end">
              <button
                type="button"
                onClick={handleAddMedication}
                className="btn btn-outline-primary"
              >
                + Add Medication
              </button>
            </div>
          </div>
        </div>

        {/* Preview Medications */}
        {medications.length > 0 && (
          <div className="mb-4">
            <h6 className="fw-bold">Medications Preview</h6>
            <ul className="list-group">
              {medications.map((med, idx) => {
                const medInfo = medicine?.data?.find((m) => m.id === Number(med.medication_id));
                return (
                  <li key={idx} className="list-group-item d-flex justify-content-between align-items-center">
                    {medInfo?.item_name || "Unknown"} - {med.dosage} - Qty: {med.quantity}
                    <button
                      type="button"
                      className="btn btn-sm btn-danger"
                      onClick={() => {
                        setMedications((prev) => prev.filter((_, i) => i !== idx));
                      }}
                    >
                      Remove
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="text-end mt-2">
              <strong>
                Total Amount: $
                {medications
                  .reduce(
                    (sum, med) =>
                      sum +
                      Number(med.unit_price || 0) * Number(med.quantity || 0),
                    0
                  )
                  .toFixed(2)}
              </strong>
            </div>
          </div>
        )}

        {/* Label Preview */}
        {medications.length > 0 && (
          <div className="print-label mb-2"
            style={{
              display: "flex",
              fontFamily: "Arial, sans-serif",
              border: "2px solid #000",
              width: '100%',
              height: "auto"
            }}
          >
            {/* Left Vertical Warning */}
            <div
              style={{
                writingMode: "vertical-rl",
                transform: "rotate(180deg)",
                backgroundColor: "#e0e0e0",
                padding: 10,
                fontWeight: "bold",
                fontSize: 12
              }}
            >
              KEEP AWAY FROM CHILDREN
              <br />
              FOR VETERINARY USE ONLY!
            </div>

            {/* Main Label Content */}
            <div style={{ flex: 1, padding: 10 }}>
              {/* Header */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 13,
                  borderBottom: "1px solid #000",
                  paddingBottom: 5
                }}
              >
                <div>
                  <strong>Visionary Vet Services</strong>
                  <br />
                  17829 Murdock Cir, Port Charlotte, FL 33948
                  <br />
                  Dr. Max Owidhertzt
                </div>
                <div style={{ textAlign: "right" }}>
                  (555) 555-5555
                  <br />
                  <strong>Date:</strong> {mainInfo.prescription_date}
                </div>
              </div>

              {/* Medication Info */}
              {medications.map((med, idx) => {
                const matchedMedicine = medicine?.data?.find(
                  (item) => item.id === Number(med.medication_id)
                );
                return (
                  <div key={idx} style={{ marginTop: 10, position: "relative" }}>
                    <strong>
                      <i>{matchedMedicine?.item_name || "Unknown Medicine"}</i>
                    </strong>{" "}
                    &nbsp;&nbsp;&nbsp;&nbsp; <strong>QTY:</strong> {med.quantity}
                    <br />
                    <br />
                    <div
                      style={{
                        position: "absolute",
                        right: 10,
                        top: 0,
                        border: "1px solid #000",
                        padding: 5,
                        fontSize: 13,
                        backgroundColor: "white",
                      }}
                    >
                      <strong>Dosage:</strong> {med.dosage}
                      <br />
                      <strong>Route:</strong> {med.route}
                    </div>
                  </div>
                );
              })}

              {/* Pet Info */}
              <div style={{ marginTop: 40, fontSize: 13 }}>
                <strong>Fido</strong>
                <br />
                James Lawnchair&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                <strong>Sp:</strong> Canine
              </div>

              {/* Total Amount */}
              <div style={{ marginTop: 20, fontSize: 13 }}>
                <strong>Total Amount:</strong> $
                {medications
                  .reduce(
                    (sum, med) =>
                      sum + Number(med.unit_price || 0) * Number(med.quantity || 0),
                    0
                  )
                  .toFixed(2)}
              </div>
            </div>
          </div>
        )}

        {/* Submit Button */} 
        <div className="text-end">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isLoading || medications.length === 0}
          >
            {isLoading ? "Submitting..." : "Submit to Server"}
          </button>
        </div>
      </form>
    </CommonModal>
  );
};

export default AddMedicationModal;
