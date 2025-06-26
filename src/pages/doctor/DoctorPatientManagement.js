import React from 'react'
import "../style/patientmanagement.css"

const DoctorPatientManagement = () => {
  return (
    <>
      <div className="container py-4 mt-5">
        <div className="pet-mgmt-header">
          <h2>Patient Management</h2>
        </div>
        <div className="card p-3 my-4">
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
              <button className="pet-mgmt-add-btn w-100">
                <i className="bi bi-plus-lg me-1" />
                Add New Patient
              </button>
            </div>
          </div>
          <div className="pet-mgmt-table table table-responsive border rounded">
            <table className="table table-hover mb-0">
              <thead>
                <tr>
                  <th>Pet Type and Name</th>
                  <th>Owner</th>
                  <th>Contact</th>
                  <th>Last Visit</th>
                  <th>Status</th>
                  <th className="text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div className="d-flex align-items-center">
                      <img
                        src="https://placedog.net/40/40"
                        className="pet-mgmt-pet-img me-3"
                        alt="Max"
                        width={40}
                        height={40}
                      />
                      <div>
                        <div className="fw-semibold">Max (Dog)</div>
                        <small className="text-muted">Golden Retriever</small>
                      </div>
                    </div>
                  </td>
                  <td>John Smith</td>
                  <td>
                    <div>+1 (555) 123-4567</div>
                    <small className="text-muted">john.smith@email.com</small>
                  </td>
                  <td>March 15, 2024</td>
                  <td>
                    <span className="pet-mgmt-status pet-mgmt-status-active">
                      Active
                    </span>
                  </td>
                  <td className="text-end">
                    <button className="pet-mgmt-action-btn">
                      <i className="fa-solid fa-eye text-primary" />
                    </button>
                    <button className="pet-mgmt-action-btn">
                      <i className="fa-solid fa-pen-to-square text-info mx-2" />
                    </button>
                    <button className="pet-mgmt-action-btn">
                      <i className="fa-solid fa-trash text-danger" />
                    </button>
                  </td>
                </tr>
                <tr>
                  <td>
                    <div className="d-flex align-items-center">
                      <img
                        src="https://i.ibb.co/vryZvdv/download.jpg"
                        className="pet-mgmt-pet-img me-3"
                        alt="Luna"
                        width={40}
                        height={40}
                      />
                      <div>
                        <div className="fw-semibold">Luna (Cat)</div>
                        <small className="text-muted">Siamese</small>
                      </div>
                    </div>
                  </td>
                  <td>Emily Johnson</td>
                  <td>
                    <div>+1 (555) 234-5678</div>
                    <small className="text-muted">emily.j@email.com</small>
                  </td>
                  <td>March 18, 2024</td>
                  <td>
                    <span className="pet-mgmt-status pet-mgmt-status-deceased">
                      Deceased
                    </span>
                  </td>
                  <td className="text-end">
                    <button className="pet-mgmt-action-btn">
                      <i className="fa-solid fa-eye text-primary" />
                    </button>
                    <button className="pet-mgmt-action-btn">
                      <i className="fa-solid fa-pen-to-square text-info mx-2" />
                    </button>
                    <button className="pet-mgmt-action-btn">
                      <i className="fa-solid fa-trash text-danger" />
                    </button>
                  </td>
                </tr>
                <tr>
                  <td>
                    <div className="d-flex align-items-center">
                      <img
                        src="https://placedog.net/41/41"
                        className="pet-mgmt-pet-img me-3"
                        alt="Rocky"
                        width={40}
                        height={40}
                      />
                      <div>
                        <div className="fw-semibold">Rocky (Dog)</div>
                        <small className="text-muted">German Shepherd</small>
                      </div>
                    </div>
                  </td>
                  <td>Michael Brown</td>
                  <td>
                    <div>+1 (555) 345-6789</div>
                    <small className="text-muted">michael.b@email.com</small>
                  </td>
                  <td>March 20, 2024</td>
                  <td>
                    <span className="pet-mgmt-status pet-mgmt-status-pending">
                      Pending
                    </span>
                  </td>
                  <td className="text-end">
                    <button className="pet-mgmt-action-btn">
                      <i className="fa-solid fa-eye text-primary" />
                    </button>
                    <button className="pet-mgmt-action-btn">
                      <i className="fa-solid fa-pen-to-square text-info mx-2" />
                    </button>
                    <button className="pet-mgmt-action-btn">
                      <i className="fa-solid fa-trash text-danger" />
                    </button>
                  </td>
                </tr>
                <tr>
                  <td>
                    <div className="d-flex align-items-center">
                      <img
                        src="https://i.ibb.co/WpRcm72C/images.jpg"
                        className="pet-mgmt-pet-img me-3"
                        alt="Bella"
                        width={40}
                        height={40}
                      />
                      <div>
                        <div className="fw-semibold">Bella (Cat)</div>
                        <small className="text-muted">Persian</small>
                      </div>
                    </div>
                  </td>
                  <td>Sarah Wilson</td>
                  <td>
                    <div>+1 (555) 456-7890</div>
                    <small className="text-muted">sarah.w@email.com</small>
                  </td>
                  <td>March 22, 2024</td>
                  <td>
                    <span className="pet-mgmt-status pet-mgmt-status-inactive">
                      Inactive
                    </span>
                  </td>
                  <td className="text-end">
                    <button className="pet-mgmt-action-btn">
                      <i className="fa-solid fa-eye text-primary" />
                    </button>
                    <button className="pet-mgmt-action-btn">
                      <i className="fa-solid fa-pen-to-square text-info mx-2" />
                    </button>
                    <button className="pet-mgmt-action-btn">
                      <i className="fa-solid fa-trash text-danger" />
                    </button>
                  </td>
                </tr>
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
      {/* Edit Patient Modal (Hidden by default) */}
      <div
        className="modal fade"
        id="editModal"
        tabIndex={-1}
        style={{ display: "none" }}
      >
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
                    name="name"
                    required=""
                  />
                </div>
                <div className="row mb-3">
                  <div className="col">
                    <label htmlFor="type" className="form-label">
                      Pet Species
                    </label>
                    <select
                      className="form-select"
                      id="type"
                      name="type"
                      required=""
                    >
                      <option value="Dog">Dog</option>
                      <option value="Cat">Cat</option>
                    </select>
                  </div>
                  <div className="col">
                    <label htmlFor="breed" className="form-label">
                      Pet Breed
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="breed"
                      name="breed"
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
                    name="owner"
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
                      name="phone"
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
                    />
                  </div>
                </div>
                <div className="row mb-3">
                  <div className="col">
                    <label htmlFor="lastVisit" className="form-label">
                      Last Visit
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="lastVisit"
                      name="lastVisit"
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
                      <option value="pending">Pending</option>
                      <option value="inactive">Inactive</option>
                      <option value="deceased">Deceased</option>
                    </select>
                  </div>
                </div>
                <div className="row">
                  <div className="col">
                    <label htmlFor="primaryvet" className="form-label">
                      Primary Veterinarian
                    </label>
                    <select
                      className="form-select"
                      id="primaryvet"
                      name="primaryvet"
                      required=""
                    >
                      <option value="arun">Dr. Arun</option>
                      <option value="anshu">Dr. Anshu</option>
                      <option value="kushal">Dr. Kushal</option>
                      <option value="veni">Dr. Veni</option>
                    </select>
                  </div>
                  <div className="col">
                    <label htmlFor="additionalvet" className="form-label">
                      Additional Veterinarians
                    </label>
                    <select
                      className="form-select"
                      id="additionalvet"
                      name="additionalvet"
                      required=""
                    >
                      <option value="shobhit">Dr. Shobhit</option>
                      <option value="vishal">Dr. Vishal</option>
                      <option value="dipanshu">Dr. Dipanshu</option>
                      <option value="mayank">Dr. Mayank</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-outline-dark"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn fw-semibold"
                  style={{ backgroundColor: "#f3ff47" }}
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      {/* Delete Confirmation Modal (Hidden by default) */}
      <div
        className="modal fade"
        id="deleteModal"
        tabIndex={-1}
        style={{ display: "none" }}
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Confirm Delete</h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              />
            </div>
            <div className="modal-body">
              <p>
                Are you sure you want to delete the patient record for{" "}
                <strong>Patient Name</strong>?
              </p>
              <p className="text-danger">
                <small>This action cannot be undone.</small>
              </p>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-outline-dark"
                data-bs-dismiss="modal"
              >
                Cancel
              </button>
              <button type="button" className="btn btn-danger">
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DoctorPatientManagement;