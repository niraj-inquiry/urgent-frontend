import React from "react";
import "./diagnosistabs.css";
import { useSearchParams } from "react-router-dom";
import {
  useCreatePetMedicationMutation,
  useGetPetMedicationByIdQuery,
} from "../../../store/services/petmedicationApi";
import { useGetAllLaboratoryInventoryQuery } from "../../../store/services/laboratoryinventoryApi";
import CommonModal from "../../../components/common/modal";

const Medications = () => {
  const [param] = useSearchParams();
  const patientId = param.get("patientId");
  const [open, setOpen] = React.useState(false);

  const { data: medication, isLoading } = useGetPetMedicationByIdQuery(
    patientId,
    {
      skip: !patientId,
    }
  );
    console.log(medication);

  const [createPetMedication, { isLoading: isCreating }] =
    useCreatePetMedicationMutation();
  const { data: medicine } = useGetAllLaboratoryInventoryQuery();
  const [form, setForm] = React.useState({
    medication_id: "",
    dosage: "",
    frequency: "Once daily",
    duration: "",
    special_instructions: "",
    prescription_date: new Date().toISOString().slice(0, 10), // YYYY-MM-DD
    user_id: "",
  });

  const totalAmount = Number(form.unitPrice || 0) * Number(form.quantity || 0);
  console.log({ medication: medication?.data });
  React.useEffect(() => {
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
      console.log({ payload });

      await createPetMedication(payload).unwrap();
      setOpen(false);
      setForm({
        medication_id: "",
        dosage: "",
        frequency: "Once daily",
        duration: "",
        special_instructions: "",
        prescription_date: "",
        user_id: "",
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
  console.log({ id: medicine?.data });

  return (
    <>
      {/* Medications Tab Content */}
      <div className="container">
        {/* Filters and Actions */}
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h4>Current Medications</h4>
          <div>
            <button
              className="btn me-2"
              style={{ backgroundColor: "#b8b9b9", color: "white" }}
            >
              Print Options
            </button>
            <button
              className="btn fw-semibold text-white"
              style={{ backgroundColor: "#4a90a4" }}
              onClick={() => setOpen(true)}
            >
              + Add Medication
            </button>
            {/* Add New Medication Modal */}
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
                          <option value="">Select Medicine</option>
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
                    <h6 className="mt-3 mb-2 fw-bold">Billing Information</h6>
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
          </div>
        </div>
        {/* Active Medications */}
        <div className="card bg-white p-3 mb-4">
          <h5 className="my-2">Active Medications</h5>

          {isLoading ? (
            <div className="text-center">Loading...</div>
          ) : medication?.data?.length > 0 ? (
            <div className="row">
              {medication.data.map((med, index) => (
                <div className="col-12 col-sm-6 col-md-4 mb-4" key={index}>
                  <div className="card shadow-sm h-100">
                    <div className="card-body d-flex flex-column justify-content-between">
                      <div>
                        <div className="d-flex justify-content-between">
                          <div>
                            <input
                              type="checkbox"
                              className="form-check-input me-2"
                            />
                            <strong>
                              {med?.medication_name || "No Medication Name Found"}
                            </strong>
                            <p className="mb-1 small text-muted">
                              {med?.special_instructions || "No special instructions"}
                            </p>
                          </div>
                          <div>
                            <span className="badge bg-secondary ms-2">
                              {med?.status || "Active"}
                            </span>
                          </div>
                        </div>

                        <hr />

                        <div className="d-flex justify-content-between">
                          <div>
                            Prescribed: <br />
                            <strong>{med?.prescription_date}</strong>
                          </div>
                          <div>
                            Price: <br />
                            <strong>{med?.total_price || "$12.00"}</strong>
                          </div>
                        </div>
                      </div>

                      <div className="d-flex justify-content-between align-items-center mt-3">
                        <span
                          className="badge mt-1"
                          style={{
                            backgroundColor: "#198754",
                            color: "#fff",
                          }}
                        >
                          Paid
                        </span>
                        <div className="icons" style={{ cursor: "pointer" }}>
                          <i className="fa-solid fa-print text-success me-3" />
                          <i
                            className="fa-solid fa-pen-to-square me-3"
                            data-bs-toggle="modal"
                            data-bs-target="#editModal"
                            style={{ color: "#d9a440" }}
                          ></i>
                          <i
                            className="fa-solid fa-trash text-danger"
                            data-bs-toggle="modal"
                            data-bs-target="#deleteModal"
                          ></i>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p>No active medications found.</p>
          )}

          {/* Completed Medications */}
          <h5 className="mt-5 mb-3">Completed Medications</h5>

          {isLoading ? (
            <div className="text-center">Loading...</div>
          ) : medication?.data?.length > 0 ? (
            <div className="row">
              {medication.data.map((med, index) => (
                <div className="col-12 col-sm-6 col-md-4 mb-4" key={index}>
                  <div className="card shadow-sm h-100">
                    <div className="card-body d-flex flex-column justify-content-between">
                      <div>
                        <div className="d-flex justify-content-between">
                          <div>
                            <input
                              type="checkbox"
                              className="form-check-input me-2"
                            />
                            <strong>
                              {med?.medication_name || "No Medication Name Found"}
                            </strong>
                            <p className="mb-1 small text-muted">
                              {med?.special_instructions || "No special instructions"}
                            </p>
                          </div>
                          <div>
                            <span className="badge bg-secondary ms-2">
                              {med?.status || "Completed"}
                            </span>
                          </div>
                        </div>

                        <hr />

                        <div className="d-flex justify-content-between">
                          <div>
                            Prescribed: <br />
                            <strong>{med?.prescription_date}</strong>
                          </div>
                          <div>
                            Price: <br />
                            <strong>{med?.total_price || "$12.00"}</strong>
                          </div>
                        </div>
                      </div>

                      <div className="d-flex justify-content-between align-items-center mt-3">
                        <span
                          className="badge mt-1"
                          style={{
                            backgroundColor: "#198754",
                            color: "#fff",
                          }}
                        >
                          Paid
                        </span>
                        <div className="icons" style={{ cursor: "pointer" }}>
                          <i className="fa-solid fa-print text-success me-3" />
                          <i
                            className="fa-solid fa-trash text-danger"
                            data-bs-toggle="modal"
                            data-bs-target="#deleteModal"
                          ></i>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p>No completed medications found.</p>
          )}
        </div>

        {/* <!-- Edit Modal --> */}
        <div class="modal fade" id="editModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
          <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
              <div class="modal-header">
                <h5 class="modal-title" id="exampleModalLabel">Edit Medications</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
              </div>
              <div class="modal-body">
                <form>
                  <div class="mb-3">
                    <label for="medication" class="form-label">Medication Name</label>
                    <input type="text" class="form-control" id="medication" aria-describedby="medication" />
                  </div>
                  <div class="mb-3">
                    <label for="medication" class="form-label">Date</label>
                    <input type="date" class="form-control" id="medication" aria-describedby="medication" />
                  </div>
                  <div class="mb-3">
                    <label for="medication" class="form-label">Note</label>
                    <input type="text" class="form-control" id="medication" aria-describedby="medication" />
                  </div>
                  <button type="button" class="btn text-white" data-bs-dismiss="modal" style={{ backgroundColor: "#b8b9b9" }}>Close</button>
                  <button type="submit" class="btn text-white ms-3" style={{ backgroundColor: "#4a90a4" }}>Submit</button>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* <!-- Delete Modal --> */}
        <div class="modal fade" id="deleteModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
          <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
              <div class="modal-header">
                <h5 class="modal-title" id="exampleModalLabel">Confirm Delete</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
              </div>
              <div class="modal-body">
                Are you sure you want to delete this medication?
              </div>
              <div class="modal-footer">
                <button type="button" class="btn text-white" data-bs-dismiss="modal" style={{ backgroundColor: "#b8b9b9" }}>Close</button>
                <button type="button" class="btn btn-danger">Delete</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Medications;
