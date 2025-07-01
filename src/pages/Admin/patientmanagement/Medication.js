import React, { useEffect, useState } from "react";
import "./patientmanagement.css";
import { useSearchParams } from "react-router-dom";
import {
  useCreatePetMedicationMutation,
  useGetPetMedicationByIdQuery,
} from "../../../store/services/petmedicationApi";
import CommonModal from "../../../components/common/modal";
import { useGetAllLaboratoryInventoryQuery } from "../../../store/services/laboratoryinventoryApi";

const Medication = () => {
  const [param] = useSearchParams();
  const patientId = param.get("patientId");
  const [open, setOpen] = useState(false);
  const [refillData, setRefillData] = useState(null);
  const { data: medication, isLoading } = useGetPetMedicationByIdQuery(
    patientId,
    {
      skip: !patientId,
    }
  );
  const { data: medicine } = useGetAllLaboratoryInventoryQuery();

  const [createPetMedication, { isLoading: isCreating }] =
    useCreatePetMedicationMutation();
  console.log({ medicine: medicine?.data });

  // Form state for Add Medication Modal
  const [form, setForm] = React.useState({
    medication_id: "",
    dosage: "",
    frequency: "Once daily",
    duration: "",
    special_instructions: "",
    prescription_date: new Date().toISOString().slice(0, 10), // YYYY-MM-DD
    user_id: "",
  });
  console.log("refile dafa", refillData);

  // Calculate total amount for display
  const totalAmount = Number(form.unitPrice || 0) * Number(form.quantity || 0);
  useEffect(() => {
    if (refillData) {
      setForm({
        medication_id: refillData.medication_id || "", // Or map by name if needed
        dosage: refillData.dosage || "",
        frequency: refillData.frequency || "",
        duration: refillData.duration || "",
        prescription_date: refillData.prescription_date?.slice(0, 10) || "", // For input type="date"
        route: refillData.route || "Oral",
        unitPrice: refillData.unit_price || 0,
        quantity: refillData.quantity || 0,
        special_instructions: refillData.special_instructions || "",
        addToInvoice: true,
      });
    }
  }, [refillData]);

  // Keep user.id in sync with patientId
  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      user_id: patientId ? Number(patientId) : "",
    }));
  }, [patientId]);

  // Handle form field changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Handle Save
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!patientId) return;
    try {
      const payload = {
        medication_id: form.medication_id,
        dosage: form.dosage,
        frequency: form.frequency,
        duration: form.duration,
        special_instructions: form.special_instructions,
        prescription_date: form.prescription_date,
        user_id: Number(patientId),
      };
      await createPetMedication(payload).unwrap();
      setOpen(false);
      setForm({
        medication_name: "",
        dosage: "",
        frequency: "Once daily",
        duration: "",
        special_instructions: "",
        prescription_date: new Date().toISOString().slice(0, 10),
        user: { id: patientId ? Number(patientId) : "" },
      });
    } catch (error) {
      console.error("Failed to create medication", error);
    }
  };

  // Handle Cancel
  const handleCancel = () => {
    setOpen(false);
    // Optionally reset form here
  };

  return (
    <>
      <div className="container mt-4">
        <div className="medications-container card bg-white p-3 rounded">
          {/* Header with "Add Medication" Button */}
          <div className="d-flex justify-content-between">
            <h5>Current Medications</h5>
            <button
              className="btn fw-semibold"
              style={{ backgroundColor: "#4a90a4", color: "#fff" }}
              onClick={() => setOpen(true)}
            >
              + Add Medication
            </button>
          </div>
          <hr />
          {/* Current Medications (Static) */}
          {/* Active Medications */}
          <div>
            <h5 className="my-2">Active Medications</h5>
            <div className="row mb-4">
              <div className="col-md-4">
                <div className="card mb-3 shadow-sm">
                  <div className="card-body">
                    <div className="d-flex justify-content-between">
                      <div>
                        <input
                          type="checkbox"
                          className="form-check-input me-2"
                        />
                        <strong>Paracetamol</strong>
                        <p className="mb-1 small text-muted">Take after food</p>
                      </div>
                      <div>
                        <span className="badge active-badge ms-2">Active</span>
                      </div>
                    </div>
                    <hr />
                    <div className="d-flex justify-content-between">
                      <div>
                        Prescribed: <br />
                        <strong>06/20/2025</strong>
                      </div>
                      <div>
                        Price: <br />
                        <strong>$12.00</strong>
                      </div>
                    </div>
                    <div className="d-flex justify-content-between my-3">
                      <span className="badge paid mt-1">Paid</span>
                      <div className="icons" style={{ cursor: "pointer" }}>
                        <i className="fa-solid fa-print text-success" />
                        <i
                          class="fa-solid fa-pen-to-square mx-3"
                          data-bs-toggle="modal"
                          data-bs-target="#editModal"
                          style={{ color: "#d9a440" }}
                        ></i>
                        <i
                          class="fa-solid fa-trash text-danger"
                          data-bs-toggle="modal"
                          data-bs-target="#deleteModal"
                        ></i>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Medication History */}
          <div className="medication-history-table border mt-4">
            <h5 className="pt-3 px-3">Medication History</h5>
            <div className="table-responsive p-3">
              <table className="table table-hover table-bordered">
                <thead>
                  <tr>
                    <th>Medication</th>
                    <th>Dosage</th>
                    <th>Frequency</th>
                    <th> Date Prescribed</th>
                    <th>Print Label</th>
                  </tr>
                </thead>
                <tbody>
                  {isLoading
                    ? "Loading .."
                    : medication?.data?.map((item, index) => (
                        <tr key={index}>
                          <td>{item?.medication_name}</td>
                          <td>{item?.dosage}</td>
                          <td>{item?.frequency}</td>
                          <td>
                            {item?.prescription_date
                              ? new Date(
                                  item.prescription_date
                                ).toLocaleDateString("en-US")
                              : ""}
                          </td>
                          <td>
                            <button
                              className="btn btn-sm text-white"
                              style={{ backgroundColor: "#4a90a4" }}
                              onClick={() => {
                                setRefillData(item);
                                setOpen(true); // Open modal
                              }}
                            >
                              Refill
                            </button>
                            <button
                              className="btn btn-sm text-white ms-3"
                              style={{ backgroundColor: "#b8b9b9" }}
                            >
                              Re-Print
                            </button>
                          </td>
                        </tr>
                      ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="text-end mt-3">
          <button
            className="btn"
            style={{ backgroundColor: "#4a90a4", color: "#fff" }}
          >
            <i class="fa-solid fa-download"></i> Download
          </button>
        </div>
      </div>
      {/* Add Medication Modal */}
      <CommonModal open={open} setOpen={setOpen} width={700}>
        <h4 className="modal-title" id="addMedicationModalLabel">
          Add Medication
        </h4>
        <div className="container py-4">
          <form onSubmit={handleSubmit}>
            <div className="card p-4 shadow-sm">
              <div className="row g-3 mb-3">
                <div className="col-md-6">
                  <label className="form-label">Medication Name</label>
                  <select
                    className="form-select"
                    name="medication_id"
                    value={form.medication_id}
                    onChange={handleChange}
                    required
                  >
                    <option>Select Medicine</option>
                    {medicine?.data?.map((item, index) => (
                      <option key={index} value={item.id}>
                        {item?.item_name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="col-md-6">
                  <label className="form-label">Dosage</label>
                  <input
                    type="text"
                    className="form-control"
                    name="dosage"
                    placeholder="Enter dosage"
                    value={form.dosage}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="row g-3 mb-3">
                <div className="col-md-6">
                  <label className="form-label">Frequency</label>
                  <select
                    className="form-select"
                    name="frequency"
                    value={form.frequency}
                    onChange={handleChange}
                  >
                    <option value="Once daily">Once daily</option>
                    <option value="Twice daily">Twice daily</option>
                    <option value="Every 6 hours">Every 6 hours</option>
                  </select>
                </div>
                <div className="col-md-6">
                  <label className="form-label">Duration</label>
                  <input
                    type="text"
                    className="form-control"
                    name="duration"
                    placeholder="e.g. 5 days"
                    value={form.duration}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="row g-3 mb-3">
                <div className="col-md-6">
                  <label className="form-label">Unit Price</label>
                  <input
                    type="number"
                    className="form-control"
                    name="unitPrice"
                    placeholder={0.0}
                    value={form.unitPrice}
                    onChange={handleChange}
                    min="0"
                    step="0.01"
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Quantity</label>
                  <input
                    type="number"
                    className="form-control"
                    name="quantity"
                    value={form.quantity}
                    onChange={handleChange}
                    min="0"
                  />
                </div>
              </div>
              <div className="my-3 text-end">
                <button
                  className="btn btn-sm text-white"
                  style={{ backgroundColor: "#4a90a4" }}
                >
                  <i class="fa-solid fa-plus"></i> Add
                </button>
              </div>
              <div className="row g-3 mb-3">
                <div className="col-md-6">
                  <label className="form-label">Prescription Date</label>
                  <input
                    type="date"
                    className="form-control mb-3"
                    name="prescription_date"
                    value={form.prescription_date}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Route</label>
                  <select
                    className="form-select"
                    name="route"
                    value={form.route}
                    onChange={handleChange}
                  >
                    <option value="Oral">Oral</option>
                    <option value="Injection">Injection</option>
                    <option value="Topical">Topical</option>
                  </select>
                </div>
              </div>
              <h5>Total Amount: ${totalAmount.toFixed(2)}</h5>
              <div className="form-check mb-3">
                <input
                  className="form-check-input"
                  type="checkbox"
                  name="addToInvoice"
                  checked={form.addToInvoice}
                  onChange={handleChange}
                  id="addToInvoiceCheckbox"
                />
                <label
                  className="form-check-label"
                  htmlFor="addToInvoiceCheckbox"
                >
                  Automatically add to patient invoice
                </label>
              </div>
              <label className="form-label">Special Instructions</label>
              <textarea
                className="form-control mb-4"
                rows={3}
                name="special_instructions"
                placeholder="Enter special instructions"
                value={form.special_instructions}
                onChange={handleChange}
              />
              <h6 className="fw-bold mb-3">Label Preview</h6>
              <div
                style={{
                  display: "flex",
                  fontFamily: "Arial, sans-serif",
                  border: "2px solid #000",
                  width: "100%",
                  height: "auto",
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
                    fontSize: 12,
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  KEEP AWAY FROM CHILDREN
                  <br />
                  FOR VETERINARY USE ONLY!
                  <div>
                    <img
                      src="https://i.ibb.co/Xk758LS2/Visionary-Vet-Services-Logo-Black.png"
                      alt=""
                      width="50px"
                      style={{ transform: "rotate(180deg)" }}
                    />
                  </div>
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
                      paddingBottom: 5,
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
                      <strong>Date:</strong> 06/28/2025
                    </div>
                  </div>
                  {/* Medication Info */}
                  <div style={{ marginTop: 10 }}>
                    <strong>
                      <i>Amoxicillin</i>
                    </strong>{" "}
                    &nbsp;&nbsp;&nbsp;&nbsp; <strong>QTY:</strong> 30
                    <br />
                    <br />
                    <div
                      style={{
                        border: "1px solid #000",
                        padding: 5,
                        width: "60%",
                        display: "inline-block",
                        fontSize: 13,
                      }}
                    >
                      <strong>Give 1 tablet orally twice daily</strong>
                      <br />
                      Take with food
                    </div>
                    {/* Expiration and Refill */}
                    <div
                      style={{
                        float: "right",
                        border: "1px solid #000",
                        padding: 5,
                        fontSize: 13,
                      }}
                    >
                      <strong>Expires:</strong> 08/15/2025
                      <br />
                      <strong>Refills:</strong> 2
                    </div>
                  </div>
                  {/* Pet Info */}
                  <div style={{ marginTop: 40, fontSize: 13 }}>
                    <strong>Buddy</strong>
                    <br />
                    Sarah Johnson&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                    <strong>Sp:</strong> Canine
                  </div>
                </div>
              </div>

              <div className="d-flex justify-content-end gap-2 mt-3">
                <button
                  type="button"
                  className="btn"
                  data-bs-dismiss="modal"
                  style={{ backgroundColor: "#b8b9b9", color: "#fff" }}
                  onClick={handleCancel}
                  disabled={isCreating}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn fw-semibold"
                  style={{ backgroundColor: "#4a90a4", color: "#fff" }}
                  disabled={isCreating}
                >
                  {isCreating ? "Saving..." : "Save"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </CommonModal>

      {/* <!-- Edit Modal --> */}
      <div
        class="modal fade"
        id="editModal"
        tabindex="-1"
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title" id="exampleModalLabel">
                Edit Medications
              </h5>
              <button
                type="button"
                class="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div class="modal-body">
              <form>
                <div class="mb-3">
                  <label for="medication" class="form-label">
                    Medication Name
                  </label>
                  <input
                    type="text"
                    class="form-control"
                    id="medication"
                    aria-describedby="medication"
                  />
                </div>
                <div class="mb-3">
                  <label for="medication" class="form-label">
                    Date
                  </label>
                  <input
                    type="date"
                    class="form-control"
                    id="medication"
                    aria-describedby="medication"
                  />
                </div>
                <div class="mb-3">
                  <label for="medication" class="form-label">
                    Note
                  </label>
                  <input
                    type="text"
                    class="form-control"
                    id="medication"
                    aria-describedby="medication"
                  />
                </div>
                <button
                  type="button"
                  class="btn text-white"
                  data-bs-dismiss="modal"
                  style={{ backgroundColor: "#b8b9b9" }}
                >
                  Close
                </button>
                <button
                  type="submit"
                  class="btn text-white ms-3"
                  style={{ backgroundColor: "#4a90a4" }}
                >
                  Submit
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* <!-- Delete Modal --> */}
      <div
        class="modal fade"
        id="deleteModal"
        tabindex="-1"
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title" id="exampleModalLabel">
                Confirm Delete
              </h5>
              <button
                type="button"
                class="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div class="modal-body">
              Are you sure you want to delete this medication?
            </div>
            <div class="modal-footer">
              <button
                type="button"
                class="btn text-white"
                data-bs-dismiss="modal"
                style={{ backgroundColor: "#b8b9b9" }}
              >
                Close
              </button>
              <button type="button" class="btn btn-danger">
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Medication;
