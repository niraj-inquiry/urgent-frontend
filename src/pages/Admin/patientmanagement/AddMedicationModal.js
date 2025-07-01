import React, { useState } from "react";
import CommonModal from "../../../components/common/modal";
import { useAddPatientMedicationMutation } from "../../../store/services/petmedicationApi";
import { useGetAllLaboratoryInventoryQuery } from "../../../store/services/laboratoryinventoryApi";
import { useEffect } from "react";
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

  const handleSubmit = async (e) => {
    e.preventDefault();

    const isFormFilled =
      form.medication_id && form.dosage && form.quantity && form.unit_price;

    let finalMedications = [...medications];

    // If current form is filled but not added manually, push it before submit
    if (isFormFilled) {
      finalMedications.push({ ...form });
    }

    if (finalMedications.length === 0) {
      alert("Please add at least one medication.");
      return;
    }

    const total_amount = finalMedications.reduce(
      (sum, med) => sum + Number(med.unit_price || 0) * Number(med.quantity || 0),
      0
    );

    const payload = {
      patient_id: Number(patientId),
      route: mainInfo.route,
      special_instructions: mainInfo.special_instructions,
      total_amount,
      prescription_date: mainInfo.prescription_date,
      medications: finalMedications,
    };

    try {
      const res = await addPatientMedication(payload).unwrap();
      console.log("Submitted successfully", res);
     setOpen(false);
setMedications([]);
onSuccess?.()
      setForm({
        medication_id: "",
        dosage: "",
        frequency: "Once a day",
        route: "Oral",
        quantity: "",
        unit_price: "",
        special_instructions: "",
      });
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
                  <option key={item.id} value={item.item_name}>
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
