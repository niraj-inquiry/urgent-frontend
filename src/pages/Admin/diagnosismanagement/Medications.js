import React from "react";
import "./diagnosistabs.css";
import { useSearchParams,useNavigate  } from "react-router-dom";
import {
  useDeletePetMedicationMutation,
  useGetPetMedicationByIdQuery
} from "../../../store/services/petmedicationApi";
import CommonModal from "../../../components/common/modal";
import AddMedicationModal from "../patientmanagement/AddMedicationModal";

const Medications = () => {
  const [param] = useSearchParams();
  const patientId = param.get("patientId");
  const [open, setOpen] = React.useState(false);
  const navigate = useNavigate();


  const { data: medication, isLoading } = useGetPetMedicationByIdQuery(
    patientId,
    {
      skip: !patientId,
    }
  );

  const [deletePetMedication] = useDeletePetMedicationMutation();
  const [selectedMedicationId, setSelectedMedicationId] = React.useState(null);

  // const [form, setForm] = React.useState({
  //   medication_id: "",
  //   dosage: "",
  //   frequency: "Once daily",
  //   duration: "",
  //   special_instructions: "",
  //   prescription_date: new Date().toISOString().slice(0, 10), // YYYY-MM-DD
  //   user_id: "",
  // });

  // React.useEffect(() => {
  //   setForm((prev) => ({
  //     ...prev,
  //     user_id: patientId ? Number(patientId) : "",
  //   }));
  // }, [patientId]);
   // const totalAmount = Number(form.unitPrice || 0) * Number(form.quantity || 0);


  // Handle Cancel
  const handleCancel = () => {
    setOpen(false);
    // Optionally reset form here
  };
  
  
const handleDeleteMedication = async () => {
  if (selectedMedicationId) {
    try {
      await deletePetMedication(selectedMedicationId).unwrap();
      setSelectedMedicationId(null);
      document.getElementById('deleteModalCloseBtn')?.click();
    
      navigate(`/admin/diagnosis-details?patientId=${patientId}`);
    } catch (err) {
      console.error("Failed to delete medication:", err);
      alert("Failed to delete medication");
    }
  }
};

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
            {open && (
                <AddMedicationModal
                  open={open}
                  setOpen={setOpen}
                  patientId={patientId}
                />
            )}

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
                        
                        <div className="icons" style={{ cursor: "pointer" }}>
                          <i className="fa-solid fa-print text-success me-3" 
                           onClick={() => navigate(`/admin/print-medication-history/${med.id}`)} />
                          <i
                            className="fa-solid fa-trash text-danger"
                            data-bs-toggle="modal"
                            data-bs-target="#deleteModal"
                            onClick={() => setSelectedMedicationId(med.id)}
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
          
                        <div className="icons" style={{ cursor: "pointer" }}>
                          <i className="fa-solid fa-print text-success me-3" />
                          <i
                            className="fa-solid fa-trash text-danger"
                            data-bs-toggle="modal"
                            data-bs-target="#deleteModal"
                            onClick={() => setSelectedMedicationId(med.id)}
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
                <button type="button" id="deleteModalCloseBtn" class="btn text-white" data-bs-dismiss="modal" style={{ backgroundColor: "#b8b9b9" }}>Close</button>
                <button type="button"   onClick={handleDeleteMedication} class="btn btn-danger">Delete</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Medications;
