import { useState } from "react";
import { Link } from "react-router-dom";
import { useGetAllStaffQuery } from "../../store/services/stffApi";
import {
  useCreateStaffMutation,
  useDeleteStaffMutation,
  useEditStaffMutation,
} from "../../store/services/authApi";
import CommonModal from "../../components/common/modal";
const AdminStaffManagement = () => {
  const {
    data,
    isLoading: isStaffLoading,
    refetch: staffRefetch,
  } = useGetAllStaffQuery();
  const [createStaff, { isLoading: isCreatingStaff }] =
    useCreateStaffMutation();
  const [deleteStaff, { isLoading: isDeleting }] = useDeleteStaffMutation();

  const [selectedStaff, setSelectedStaff] = useState(null);
  const [openAddModal, setOpenStafModal] = useState(false);
  const [editStaff] = useEditStaffMutation();
  const [deleteModal, setDeleteModal] = useState(false);
  const [did, setDid] = useState(null);
  const [editModal, seteditModal] = useState(false);
  const handleDelete = async () => {
    if (did != null) {
      try {
        await deleteStaff(did).unwrap();
        console.log("Staff deleted successfully");
        staffRefetch();
        setDeleteModal(false);
      } catch (err) {
        console.error("Failed to delete staff:", err);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData();
    const photoFile = form.querySelector("#pet-photo")?.files[0];
    const documentFile = form.querySelector('input[name="document"]')?.files[0];
    formData.append("name", form.name.value);
    formData.append("email", form.email.value);
    formData.append("phone_Number", form.phone_Number.value);
    formData.append("gender", form.gender.value);
    formData.append("dob", form.dob.value);
    formData.append("password", form.password.value);
    formData.append("city", form.city.value);
    formData.append("address", form.address.value);
    formData.append("state", form.state.value);
    formData.append("zip_code", form.zip_code.value);
    formData.append("staff_image", photoFile);
    formData.append("documents", documentFile);

    try {
      const res = await createStaff(formData).unwrap();
      setOpenStafModal(false);
      staffRefetch();
      console.log("Success:", res);
      form.reset();
    } catch (error) {
      console.error("Error:", error);
    }
  };

  // const handleEditSubmit = async (e) => {
  //   e.preventDefault();

  //   const data = {
  //     name: document.getElementById("edit-staff-name").value,
  //     email: document.getElementById("edit-staff-email").value,
  //     phone_Number: document.getElementById("edit-staff-phone").value,
  //     gender: document.getElementById("edit-staff-gender").value,
  //   };

  //   try {
  //     const res = await editStaff({
  //       data,
  //       staffId: selectedStaff?.id,
  //     }).unwrap();
  //     console.log("Staff updated:", res);
  //     seteditModal(false);
  //     staffRefetch();
  //   } catch (error) {
  //     console.error("Update failed:", error);
  //   }
  // };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();

    // Add text fields
    formData.append("name", selectedStaff?.name || "");
    formData.append("email", selectedStaff?.email || "");
    formData.append("phone_Number", selectedStaff?.phone_number || "");
    formData.append("gender", selectedStaff?.gender || "");
    formData.append("city", selectedStaff?.city || "");
    formData.append("address", selectedStaff?.address || "");
    formData.append("state", selectedStaff?.state || "");
    formData.append("zip_code", selectedStaff?.zip_code || "");
    try {
      const res = await editStaff({
        data: formData,
        staffId: selectedStaff?.id,
      }).unwrap();
      console.log("Staff updated:", res);
      seteditModal(false);
      staffRefetch();
    } catch (error) {
      console.error("Update failed:", error);
    }
  };

  const [preview, setPreview] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  return (
    <>
      <div style={{ marginTop: "70px" }}>
        <h4>Staff Management</h4>
        <div className="row mt-4">
          <div className="col-md-12 col-sm-12 mb-4">
            <div className="card p-3 border">
              <div
                className="d-flex justify-content-between mb-4"
                style={{ alignItems: "baseline" }}
              >
                <h5>Staff List</h5>
                <button
                  className="btn"
                  style={{
                    backgroundColor: "#4a90a4",
                    color: "white",
                    fontWeight: "semibold",
                  }}
                  onClick={() => setOpenStafModal(true)}
                  // data-bs-toggle="modal"
                  // data-bs-target="#addStaffModal"
                >
                  <i className="fa-solid fa-plus me-2" />
                  Add New Staff
                </button>
              </div>
              <div>
                <input
                  className="form-control mb-4"
                  type="search"
                  id="staff-photo"
                  placeholder="Search Staff..."
                />
              </div>
              <div className="card p-3 border">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Staff ID</th>
                      <th>Staff Name</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th>Gender</th>
                      <th>Permissions</th>
                      <th>Attendance</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {isStaffLoading ? (
                      <>Loading...</>
                    ) : (
                      <>
                        {data?.data?.data?.map((item, index) => (
                          <tr>
                            <td>S-{index + 1}</td>
                            <td>
                              <img
                                src={item?.staff_image}
                                // alt="Dr. John Smith"
                                className="img-fluid me-2"
                                style={{
                                  width: 40,
                                  height: 40,
                                  borderRadius: "50%",
                                }}
                              />
                              <span
                                style={{ cursor: "pointer", color: "blue" }}
                              >
                                {item?.name}
                              </span>
                            </td>
                            <td> {item?.email}</td>
                            <td>{item?.phone_number}</td>
                            <td>{item?.gender}</td>
                            <td className="text-center">
                              <i
                                class="fa-solid fa-check-double"
                                style={{ cursor: "pointer", color: "#4a90a4" }}
                                data-bs-toggle="modal"
                                data-bs-target="#permissionModal"
                              ></i>
                            </td>
                            <td className="text-center">
                              <Link
                                to={`/admin/staff-attendance?staffId=${item.id}`}
                                class="text-decoration-none"
                              >
                                <i
                                  class="fa-solid fa-eye"
                                  style={{
                                    cursor: "pointer",
                                    color: "#4a90a4",
                                  }}
                                ></i>
                              </Link>
                            </td>
                            <td style={{ cursor: "pointer" }}>
                              <i
                                className="fa-solid fa-pen-to-square"
                                // data-bs-toggle="modal"
                                // data-bs-target="#editStaffModal"
                                style={{ color: "#d9a440" }}
                                onClick={() => (
                                  setSelectedStaff(item), seteditModal(true)
                                )}
                              />
                              <i
                                className="fa-solid fa-trash text-danger ms-3"
                                style={{ cursor: "pointer" }}
                                onClick={() => (
                                  setDid(item?.id), setDeleteModal(true)
                                )}
                              />
                            </td>
                          </tr>
                        ))}
                      </>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
        {/* Add Staff Modal */}
        <CommonModal setOpen={setOpenStafModal} open={openAddModal} width={600}>
          <div
          // className="modal fade"
          // id="addStaffModal"
          // tabIndex={-1}
          // aria-labelledby="addStaffModalLabel"
          // aria-hidden="true"
          >
            <div className="">
              <div className="modal-conten">
                <div className="modal-headser">
                  <h5 className="modal-titlse" id="addStaffModalLabel">
                    Add New Staff
                  </h5>
                  <hr />
                </div>
                <div className="modal-body">
                  <div className="container">
                    <form onSubmit={handleSubmit}>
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
                          <label className="form-label">Staff Name</label>
                          <input
                            type="text"
                            className="form-control"
                            name="name"
                            required=""
                          />
                        </div>
                        <div className="col mb-3">
                          <label className="form-label">Email</label>
                          <input
                            type="email"
                            className="form-control"
                            name="email"
                            required=""
                          />
                        </div>
                      </div>
                      <div className="row">
                        <div className="col mb-3">
                          <label className="form-label">Phone Number</label>
                          <input
                            type="tel"
                            className="form-control"
                            name="phone_Number"
                            required=""
                          />
                        </div>
                        <div className="col mb-3">
                          <label className="form-label">Gender</label>
                          <select
                            className="form-select"
                            name="gender"
                            required=""
                          >
                            <option value="">Select Gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                          </select>
                        </div>
                      </div>
                      <div className="row">
                        <div className="col mb-3">
                          <label className="form-label">Date of Birth</label>
                          <input
                            type="date"
                            className="form-control"
                            name="dob"
                          />
                        </div>
                        <div className="col mb-3">
                          <label className="form-label">Password</label>
                          <input
                            type="password"
                            className="form-control"
                            name="password"
                          />
                        </div>
                      </div>
                      <div className="row">
                        <div className="col">
                          <label htmlFor="city" className="form-label">
                            City
                          </label>
                          <input
                            type="text"
                            name="city"
                            className="form-control"
                          />
                        </div>
                        <div className="col">
                          <label htmlFor="address" className="form-label">
                            Address
                          </label>
                          <input
                            type="text"
                            name="address"
                            className="form-control"
                          />
                        </div>
                      </div>
                      <div className="row">
                        <div className="col">
                          <label htmlFor="state" className="form-label">
                            State
                          </label>
                          <input
                            type="text"
                            name="state"
                            className="form-control"
                          />
                        </div>
                        <div className="col">
                          <label htmlFor="zip_code" className="form-label">
                            Zip Code
                          </label>
                          <input
                            type="text"
                            name="zip_code"
                            className="form-control"
                          />
                        </div>
                      </div>

                      <div className="mb-3">
                        <label className="form-label">Upload Document</label>
                        <input
                          className="form-control"
                          type="file"
                          name="document"
                        />
                      </div>
                      <div className="text-end">
                        <button
                          type="button"
                          className="btn me-3"
                          onClick={() => setOpenStafModal(false)}
                          style={{ backgroundColor: "#b8b9b9", color: "white" }}
                        >
                          Close
                        </button>
                        <button
                          type="submit"
                          className="btn text-white"
                          style={{ backgroundColor: "#4a90a4" }}
                        >
                          {isCreatingStaff ? "Adding..." : "Add Staff"}
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CommonModal>
        {/* Staff Permission Modal */}

        <div
          className="modal fade"
          id="permissionModal"
          tabIndex={-1}
          aria-labelledby="exampleModalLabel"
          aria-hidden="true"
        >
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content mt-5">
              <div className="modal-header">
                <h1
                  className="modal-title fs-5 text-dark"
                  id="exampleModalLabel"
                >
                  Staff Permissions
                </h1>
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                />
              </div>
              <div className="modal-body text-dark">
                <div className="table-responsive">
                  <table className="table table-hover">
                    <thead>
                      <tr>
                        <th>Sr no</th>
                        <th>Tab Name</th>
                        <th>Permission</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>1</td>
                        <td>Dashboard</td>
                        <td>
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              defaultChecked=""
                            />
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td>2</td>
                        <td>Staff Management</td>
                        <td>
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                            />
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td>3</td>
                        <td>Patient Management</td>
                        <td>
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              defaultChecked=""
                            />
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td>4</td>
                        <td>Diagnosis Management</td>
                        <td>
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                            />
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td>5</td>
                        <td>Appointment</td>
                        <td>
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              defaultChecked=""
                            />
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td>6</td>
                        <td>Surgery Management</td>
                        <td>
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              defaultChecked=""
                            />
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td>7</td>
                        <td>Doctor Management</td>
                        <td>
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              defaultChecked=""
                            />
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td>8</td>
                        <td>Laboratory Management</td>
                        <td>
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              defaultChecked=""
                            />
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td>9</td>
                        <td>Inventory Management</td>
                        <td>
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              defaultChecked=""
                            />
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td>10</td>
                        <td>Reporting Analytics</td>
                        <td>
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              defaultChecked=""
                            />
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td>11</td>
                        <td>Communication</td>
                        <td>
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              defaultChecked=""
                            />
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn"
                  data-bs-dismiss="modal"
                  style={{ backgroundColor: "#b8b9b9", color: "#fff" }}
                >
                  No
                </button>
                <button
                  type="button"
                  className="btn"
                  style={{ backgroundColor: "#4a90a4", color: "#fff" }}
                >
                  Submit
                </button>
              </div>
            </div>
          </div>
        </div>
        {/* Edit Staff Modal */}
        <CommonModal open={editModal} setOpen={seteditModal} width={550}>
          <div>
            <div>
              <div className="modal-contenst">
                <div className="modal-header">
                  <h5 className="modal-title" id="editStaffModalLabel">
                    Edit Details
                  </h5>
                </div>
                <div className="modal-body">
                  <form>
                    <div className="row">
                      <div className="col mb-3">
                        <label htmlFor="edit-staff-name" className="form-label">
                          Staff Name
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          id="edit-staff-name"
                          placeholder="Enter Staff Name"
                          value={selectedStaff?.name || ""}
                          onChange={(e) =>
                            setSelectedStaff({
                              ...selectedStaff,
                              name: e.target.value,
                            })
                          }
                        />
                      </div>
                      <div className="col mb-3">







                        
                        <label
                          htmlFor="edit-staff-email"
                          className="form-label"
                        >
                          Email
                        </label>
                        <input
                          type="email"
                          className="form-control"
                          id="edit-staff-email"
                          readOnly
                          placeholder="Enter Email"
                          value={selectedStaff?.email || ""}
                          onChange={(e) =>
                            setSelectedStaff({
                              ...selectedStaff,
                              email: e.target.value,
                            })
                          }
                        />
                      </div>
                    </div>

                    <div className="row">
                      <div className="col mb-3">
                        <label
                          htmlFor="edit-staff-phone"
                          className="form-label"
                        >
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          className="form-control"
                          id="edit-staff-phone"
                          placeholder="Enter Phone Number"
                          value={selectedStaff?.phone_number || ""}
                          onChange={(e) =>
                            setSelectedStaff({
                              ...selectedStaff,
                              phone_number: e.target.value,
                            })
                          }
                        />
                      </div>
                      <div className="col mb-3">
                        <label
                          htmlFor="edit-staff-gender"
                          className="form-label"
                        >
                          Gender
                        </label>
                        <select
                          className="form-select"
                          id="edit-staff-gender"
                          value={selectedStaff?.gender || ""}
                          onChange={(e) =>
                            setSelectedStaff({
                              ...selectedStaff,
                              gender: e.target.value,
                            })
                          }
                        >
                          <option value="">Select Gender</option>
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                        </select>
                      </div>

                      <div className="row">
                        <div className="col mb-3">
                          <label htmlFor="address" className="form-label">
                            Address
                          </label>
                          <input
                            type="text"
                            id="edit-staff-gender"
                            className="form-control"
                            value={selectedStaff?.address || ""}
                            onChange={(e) =>
                              setSelectedStaff({
                                ...selectedStaff,
                                address: e.target.value,
                              })
                            }
                          />
                        </div>
                        <div className="col mb-3">
                          <label htmlFor="city" className="form-label">
                            City
                          </label>
                          <input
                            type="text"
                            id="edit-staff-gender"
                            className="form-control"
                            value={selectedStaff?.city || ""}
                            onChange={(e) =>
                              setSelectedStaff({
                                ...selectedStaff,
                                city: e.target.value,
                              })
                            }
                          />
                        </div>
                      </div>
                      <div className="col mb-3">
                        <label htmlFor="state" className="form-label">
                          State
                        </label>
                        <input
                          type="text"
                          id="edit-staff-gender"
                          className="form-control"
                          value={selectedStaff?.state || ""}
                          onChange={(e) =>
                            setSelectedStaff({
                              ...selectedStaff,
                              state: e.target.value,
                            })
                          }
                        />
                      </div>
                      <div className="col mb-3">
                        <label htmlFor="zip_code" className="form-label">
                          Zip Code
                        </label>
                        <input
                          type="text"
                          id="edit-staff-gender"
                          className="form-control"
                          value={selectedStaff?.zip_code || ""}
                          onChange={(e) =>
                            setSelectedStaff({
                              ...selectedStaff,
                              zip_code: e.target.value,
                            })
                          }
                        />
                      </div>
                    </div>
                  </form>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn"
                    // data-bs-dismiss="modal"
                    style={{ backgroundColor: "#b8b9b9", color: "white" }}
                    onClick={() => seteditModal(false)}
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    className="btn text-white"
                    style={{ backgroundColor: "#4a90a4" }}
                    onClick={handleEditSubmit}
                  >
                    Save changes
                  </button>
                </div>
              </div>
            </div>
          </div>
        </CommonModal>
        {/* Delete Confirmation Modal (Hidden by default) */}
        <CommonModal open={deleteModal} setOpen={setDeleteModal}>
          <div
          // className="modal fade"
          // id="deleteModal"
          // tabIndex={-1}
          // style={{ display: "none" }}
          >
            <div className="ed">
              <div className="modal-contents">
                <div className="modal-header">
                  <h5 className="modal-title">Confirm Delete</h5>
                  {/* <button type="button" className="btn-close" data-bs-dismiss="modal" /> */}
                </div>
                <div className="modal-body">
                  <p>
                    Are you sure you want to delete the patient record for{" "}
                    <strong>Staff Name</strong>?
                  </p>
                  <p className="text-danger">
                    <small>This action cannot be undone.</small>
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
                    onClick={() => handleDelete()}
                    type="button"
                    className="btn btn-danger"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        </CommonModal>
      </div>
    </>
  );
};

export default AdminStaffManagement;
