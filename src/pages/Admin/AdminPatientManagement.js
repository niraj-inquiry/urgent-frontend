import React, { useState } from "react";
import "../style/patientmanagement.css";
import { Link } from "react-router-dom";
import { useGetAllPatientsQuery } from "../../store/services/patientApi";
import CommonModal from "../../components/common/modal";
import {
  useDeletePatientMutation,
  usePatientAuthMutation,
} from "../../store/services/authApi";
import { useGetAllDoctorsQuery } from "../../store/services/doctorApi";

const AdminPatientManagement = () => {
  const {
    data: patientsList,
    refetch: patientRefetch,
    isLoading: loadingPatients,
  } = useGetAllPatientsQuery();
  const [deleteModal, setDeleteModal] = useState(false);
  const [addPatientModal, setaddPatientModal] = useState(false);
  const [deletePatient, { isLoading: isDeleting }] = useDeletePatientMutation();
  const { data: doctor } = useGetAllDoctorsQuery();
  const [did, setDid] = useState(null);

  const [formData, setFormData] = useState({});
  const [registerPatient] = usePatientAuthMutation();
  // const { patientAuth } = usePatientAuthMutation()

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleDelete = async () => {
    if (did != null) {
      try {
        await deletePatient(did).unwrap();
        console.log("patient deleted successfully");
        patientRefetch();
        setDeleteModal(false);
      } catch (err) {
        console.error("Failed to delete patient:", err);
      }
    }
  };

  const [preview, setPreview] = useState(null);

  const [weightType, setWeightType] = useState("");

  const handleWeightChange = (e) => {
    setWeightType(e.target.value);
    handleChange(e);
  };
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
      setFormData((prev) => ({
        ...prev,
        pet_photo: file, // if needed for FormData later
      }));
    }
  };
  const handleSubmit = async () => {
    try {
      const form = new FormData();

      // Append fields
      form.append("name", formData.name || "");
      form.append("email", formData.email || "");
      form.append("password", formData.password || "");
      form.append("phone_Number", formData.phone_Number || "");
      form.append("role", "user");

      form.append("pet_name", formData.pet_name || "");
      form.append("pet_age", formData.pet_age || "");
      form.append("pet_dob", formData.pet_dob || "");
      form.append("pet_gender", formData.pet_gender || "");
      form.append("pet_species", formData.pet_species || "");
      form.append("pet_breed", formData.pet_breed || "");
      form.append(
        "pet_weight",
        `${formData.pet_weight_value || ""} ${formData.pet_weight_type || ""}`
      );
      form.append(
        "pet_reproduction_status",
        formData.pet_reproduction_status || ""
      );
      form.append("primarly_doctor_id", formData.primarly_doctor_id || "");
      form.append("vaccine_status", formData.vaccine_status || "");
      form.append("status", "active");

      // Append photo only if available
      if (formData.pet_photo) {
        form.append("pet_photo", formData.pet_photo);
      }

      const result = await registerPatient(form).unwrap();
      console.log("✅ Registration successful:", result);
      setaddPatientModal(false); // close modal
    } catch (err) {
      console.error("❌ Registration failed:", err);
    }
  };

  console.log({ doctor: doctor?.data?.data });

  return (
    <>
      <div className="container py-4 mt-5">
        <div className="pet-mgmt-header">
          <h2>Patient Management</h2>
        </div>
        <div className="card p-3 my-4 border">
          <div className="row my-2">
            <div className="col-md-8 my-2">
              <div className="pet-mgmt-search-bar flex-grow-1 me-3">
                <i className="bi bi-search pet-mgmt-search-icon" />
                <input
                  type="text"
                  className="form-control pet-mgmt-search-input"
                  placeholder="Search patients..."
                  defaultValue=""
                />
              </div>
            </div>
            <div className="col-md-2 my-2">
              <select className="form-select me-3">
                <option value="">Pet Type</option>
                <option value="Dog">Dog</option>
                <option value="Cat">Cat</option>
              </select>
            </div>
            <div className="col-md-2 my-2">
              <button
                onClick={() => setaddPatientModal(true)}
                className="pet-mgmt-add-btn w-100"
              >
                <i className="bi bi-plus-lg me-1" />
                Add New Patient
              </button>
            </div>
          </div>
          <div className="pet-mgmt-table table table-responsive border rounded">
            <table className="table table-hover mb-0">
              <thead>
                <tr>
                  <th>Patient ID</th>
                  <th>Pet Type and Name</th>
                  <th>Owner</th>
                  <th>Contact</th>
                  <th>Last Visit</th>
                  <th>Status</th>
                  <th className="text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {loadingPatients ? (
                  <>Loading...</>
                ) : (
                  <>
                    {patientsList?.data?.data?.map((item) => {
                      return (
                        <tr>
                          <td>{item.pet_id}</td>
                          <td>
                            <div className="d-flex align-items-center">
                              <img
                                src={item?.pet_image}
                                className="pet-mgmt-pet-img me-3"
                                alt="Max"
                                width={40}
                                height={40}
                              />
                              <div>
                                <div className="fw-semibold">
                                  {item?.pet_name} ({item?.pet_species})
                                </div>
                                <small className="text-muted">
                                  {item?.pet_breed}
                                </small>
                              </div>
                            </div>
                          </td>
                          <td>{item?.name}</td>
                          <td>
                            <div>{item?.phone_number}</div>
                            <small className="text-muted">{item?.email}</small>
                          </td>
                          <td>March 15, 2024</td>
                          <td>
                            <span className="pet-mgmt-status pet-mgmt-status-active">
                              {item?.status}
                            </span>
                          </td>
                          <td className="text-end">
                            <button className="pet-mgmt-action-btn">
                              <Link
                                to={`/admin/patient-details?patientId=${item.id}`}
                              >
                                <i
                                  className="fa-solid fa-eye"
                                  style={{ color: "#4a90a4" }}
                                />
                              </Link>
                            </button>
                            <button
                              data-bs-toggle="modal"
                              data-bs-target="#editModal"
                              className="pet-mgmt-action-btn"
                            >
                              <i
                                className="fa-solid fa-pen-to-square mx-2"
                                style={{ color: "#d9a440" }}
                              />
                            </button>
                            <button
                              onClick={() => (
                                setDeleteModal(true), setDid(item?.id)
                              )}
                              className="pet-mgmt-action-btn"
                            >
                              <i className="fa-solid fa-trash text-danger" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </>
                )}
              </tbody>
            </table>
          </div>
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3 pet-mgmt-pagination">
            <div className="d-flex align-items-center w-100 w-md-auto">
              <span className="me-2">Show</span>
              <select
                className="form-select form-select-sm"
                style={{ width: 70 }}
              >
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
              </select>
              <span className="ms-2">entries</span>
            </div>
            <nav className="w-100 w-md-auto">
              <ul className="pagination mb-0 justify-content-end">
                <li className="page-item disabled">
                  <button
                    className="page-link ms-1 rounded text-dark"
                    disabled=""
                  >
                    Previous
                  </button>
                </li>
                <li className="page-item active">
                  <button className="page-link ms-1 rounded bg-dark">1</button>
                </li>
                <li className="page-item">
                  <button className="page-link ms-1 rounded text-dark">
                    Next
                  </button>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal (Hidden by default) */}
      <CommonModal open={deleteModal} setOpen={setDeleteModal}>
        <div>
          <div className="modalered">
            <div className="modal-contesnt">
              <div className="modal-header">
                <h5 className="modal-title">Confirm Delete</h5>
                {/* <button type="button" className="btn-close" data-bs-dismiss="modal" /> */}
              </div>
              <div className="modal-body">
                <p>
                  Are you sure you want to delete the patient record for{" "}
                  <strong>Patient Name</strong>?
                </p>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-outline-dark"
                  onClick={() => setDeleteModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleDelete}
                  className="btn btn-danger"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      </CommonModal>

      {/* Edit patient */}
      <div className="modal fade" id="editModal" tabIndex={-1}>
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Edit Patient</h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              />
            </div>
            <form>
              <div className="modal-body">
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">
                    Pet Name
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="name"
                    name="editName"
                    required=""
                  />
                </div>
                <div className="row mb-3">
                  <div className="col">
                    <label htmlFor="type" className="form-label">
                      Pet Species
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="pet_species"
                      name="editpet_species"
                      required=""
                    />
                  </div>
                  <div className="col">
                    <label htmlFor="breed" className="form-label">
                      Pet Breed
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="breed"
                      name="editpet_breed"
                      required=""
                    />
                  </div>
                </div>
                <div className="mb-3">
                  <label htmlFor="owner" className="form-label">
                    Owner
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="owner"
                    name="editname"
                    required=""
                  />
                </div>
                <div className="row mb-3">
                  <div className="col">
                    <label htmlFor="phone" className="form-label">
                      Phone
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="phone"
                      name="editnumber"
                      required=""
                    />
                  </div>
                  <div className="col">
                    <label htmlFor="email" className="form-label">
                      Email
                    </label>
                    <input
                      type="email"
                      className="form-control"
                      id="email"
                      name="email"
                      required=""
                      readOnly=""
                    />
                  </div>
                </div>
                <div className="row mb-3">
                  <div className="col">
                    <label htmlFor="lastVisit" className="form-label">
                      Pet Weight ( Pound ){" "}
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="lastVisit"
                      name="pet_weight"
                      required=""
                    />
                  </div>
                  <div className="col">
                    <label htmlFor="status" className="form-label">
                      Status
                    </label>
                    <select
                      className="form-select"
                      id="status"
                      name="status"
                      required=""
                    >
                      <option value="active">Active</option>
                      <option value="inactive">In-Active</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn"
                  data-bs-dismiss="modal"
                  style={{ backgroundColor: "#b8b9b9", color: "#fff" }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn fw-semibold"
                  style={{ backgroundColor: "#4a90a4", color: "#fff" }}
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Add patient */}
      <CommonModal
        open={addPatientModal}
        setOpen={setaddPatientModal}
        width={600}
      >
        <div>
          <div>
            <div>
              <div>
                <h5 className="mod-title" id="exampleModalLabel">
                  Pet Registration Form
                </h5>
              </div>
              <div className="modal-bdy">
                <div className="container">
                  <div className="pet-form-container">
                    <form id="petRegistrationForm">
                      <div className="text-center">
                        <div className="pet-upload-photo position-relative">
                          <label
                            htmlFor="pet-photo"
                            id="photo-label"
                            className="d-inline-block"
                          >
                            {preview ? (
                              <img
                                src={preview}
                                alt="Staff"
                                className="rounded-circle"
                                style={{
                                  width: 100,
                                  height: 100,
                                  objectFit: "cover",
                                }}
                              />
                            ) : (
                              <div
                                className="d-flex align-items-center justify-content-center rounded-circle border border-2 border-dashed"
                                style={{ width: 100, height: 100 }}
                              >
                                <i className="bi bi-camera-fill fs-3" />
                              </div>
                            )}
                          </label>
                          <input
                            type="file"
                            id="pet-photo"
                            accept="image/*"
                            hidden
                            onChange={handleImageChange}
                          />
                        </div>
                        <p className="text-center mt-2">Upload Staff photo</p>
                      </div>

                      <div className="row">
                        <div className="col mb-3">
                          <label className="form-label">Pet Name</label>
                          <input
                            type="text"
                            className="form-control"
                            name="pet_name"
                            placeholder="Enter pet name"
                            onChange={handleChange}
                            required
                          />
                        </div>
                        <div className="col mb-3">
                          <label className="form-label">Pet Age</label>
                          <input
                            type="text"
                            className="form-control"
                            name="pet_age"
                            placeholder="Enter pet age"
                            onChange={handleChange}
                            required
                          />
                        </div>
                      </div>

                      <div className="row">
                        <div className="col mb-3">
                          <label className="form-label">
                            Pet DOB (Date of Birth)
                          </label>
                          <input
                            type="date"
                            className="form-control"
                            name="pet_dob"
                            onChange={handleChange}
                            required
                          />
                        </div>
                        <div className="col mb-3">
                          <label className="form-label">Pet Gender</label>
                          <select
                            className="form-select"
                            name="pet_gender"
                            onChange={handleChange}
                            required
                          >
                            <option value="">Select Gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                          </select>
                        </div>
                      </div>

                      <div className="row">
                        <div className="col mb-3">
                          <label className="form-label">Pet Species</label>
                          <input
                            type="text"
                            className="form-control"
                            name="pet_species"
                            placeholder="Enter pet species"
                            onChange={handleChange}
                            required
                          />
                        </div>
                        <div className="col mb-3">
                          <label className="form-label">Pet Breed</label>
                          <input
                            type="text"
                            className="form-control"
                            name="pet_breed"
                            placeholder="Enter pet breed"
                            onChange={handleChange}
                            required
                          />
                        </div>
                      </div>

                      <div className="row">
                        <div className="col mb-3">
                          <label className="form-label">Pet Weight</label>
                          <select
                            className="form-select"
                            name="pet_weight_type"
                            onChange={handleWeightChange}
                            value={weightType}
                            required
                          >
                            <option value="">Select Weight</option>
                            <option value="Kg">Kg</option>
                            <option value="Pound">Pound</option>
                          </select>

                          {weightType && (
                            <div className="mt-3">
                              <label>Enter Weight ({weightType})</label>
                              <input
                                type="number"
                                name="pet_weight_value"
                                className="form-control"
                                placeholder={`Enter weight in ${weightType}`}
                                onChange={handleChange}
                                required
                              />
                            </div>
                          )}
                        </div>
                        <div className="col mb-3">
                          <label className="form-label">
                            Pet Reproduction Status
                          </label>
                          <select
                            className="form-select"
                            name="pet_reproduction_status"
                            onChange={handleChange}
                            required
                          >
                            <option value="">Select Status</option>
                            <option value="Spay">Spay</option>
                            <option value="Neuter">Neuter</option>
                            <option value="Intact">Intact</option>
                          </select>
                        </div>
                      </div>

                      <div className="row">
                        <div className="col mb-3">
                          <label className="form-label">Owner Name</label>
                          <input
                            type="text"
                            className="form-control"
                            name="name"
                            placeholder="Enter owner name"
                            onChange={handleChange}
                            required
                          />
                        </div>
                        <div className="col mb-3">
                          <label className="form-label">Phone Number</label>
                          <input
                            type="tel"
                            className="form-control"
                            name="phone_Number"
                            placeholder="Enter phone number"
                            onChange={handleChange}
                            required
                          />
                        </div>
                      </div>

                      <div className="row">
                        <div className="col mb-3">
                          <label className="form-label">Email ID</label>
                          <input
                            type="email"
                            className="form-control"
                            name="email"
                            onChange={handleChange}
                          />
                        </div>
                        <div className="col mb-3">
                          <label className="form-label">Password</label>
                          <input
                            type="password"
                            className="form-control"
                            name="password"
                            placeholder="Enter password"
                            onChange={handleChange}
                            required
                          />
                        </div>
                      </div>

                      <div className="row">
                        <div className="col mb-3">
                          <label className="form-label">Select Doctor</label>
                          <select
                            name="primarly_doctor_id"
                            className="form-select"
                            onChange={handleChange}
                          >
                            <option value="" hidden>
                              Select Primary Doctor
                            </option>
                            {doctor?.data?.data?.map((doc, index) => (
                              <option key={index} value={doc?.id}>
                                {doc?.name}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="col mb-3">
                          <label className="form-label">Vaccine Status</label>
                          <select
                            className="form-select"
                            name="vaccine_status"
                            onChange={handleChange}
                            required
                          >
                            <option value="" hidden>
                              Select Vaccine
                            </option>
                            <option value="Done">Done</option>
                            <option value="Pending">Pending</option>
                          </select>
                        </div>
                      </div>

                      <div className="d-flex justify-content-end">
                        <button
                          type="button"
                          className="btn me-2"
                          onClick={() => setaddPatientModal(false)}
                          style={{ color: "#fff", backgroundColor: "#b8b9b9" }}
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          className="btn pet-register-btn"
                          onClick={handleSubmit}
                        >
                          Register
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CommonModal>
    </>
  );
};

export default AdminPatientManagement;
