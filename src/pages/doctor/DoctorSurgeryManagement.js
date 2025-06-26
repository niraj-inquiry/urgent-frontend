import React from 'react'
import "../style/surgerymanagement.css"

const DoctorSurgeryManagement = () => {
  return (
    <div className="container mt-4">
      <h4 className="mb-4">Surgery Management</h4>
      <div className="row mt-4">
        <div className="col-md-12 col-sm-12 mb-4">
          <div className="card p-3">
            <div
              className="d-flex justify-content-between mb-4"
              style={{ alignItems: "baseline" }}
            >
              <h5 className="mb-0">Patient List</h5>
              <input
                type="text"
                className="form-control search-input mb-3 w-50"
                placeholder="Search pet, owner, phone..."
                id="searchInput"
              />
            </div>
            <div className="card p-3">
              <div className="table-responsive">
                <table className="table" id="patientTable">
                  <thead>
                    <tr>
                      <th>Pet Name</th>
                      <th>Owner</th>
                      <th>Phone</th>
                      <th>Gender</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <img
                          src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=100&h=100&fit=crop&crop=face"
                          alt="Max"
                          className="pet-image"
                        />
                        <span>Max</span>
                      </td>
                      <td>John Smith</td>
                      <td>+1-555-0123</td>
                      <td>Male</td>
                      <td style={{ cursor: "pointer" }}>
                        <a href="#" onclick="viewDetails('Max', 'John Smith')">
                          <i className="fa-solid fa-eye view-icon" />
                        </a>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <img
                          src="https://images.unsplash.com/photo-1574158622682-e40e69881006?w=100&h=100&fit=crop&crop=face"
                          alt="Bella"
                          className="pet-image"
                        />
                        <span>Bella</span>
                      </td>
                      <td>Sarah Johnson</td>
                      <td>+1-555-0456</td>
                      <td>Female</td>
                      <td style={{ cursor: "pointer" }}>
                        <a
                          href="#"
                          onclick="viewDetails('Bella', 'Sarah Johnson')"
                        >
                          <i className="fa-solid fa-eye view-icon" />
                        </a>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <img
                          src="https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=100&h=100&fit=crop&crop=face"
                          alt="Charlie"
                          className="pet-image"
                        />
                        <span>Charlie</span>
                      </td>
                      <td>Michael Brown</td>
                      <td>+1-555-0789</td>
                      <td>Male</td>
                      <td style={{ cursor: "pointer" }}>
                        <a
                          href="#"
                          onclick="viewDetails('Charlie', 'Michael Brown')"
                        >
                          <i className="fa-solid fa-eye view-icon" />
                        </a>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <img
                          src="https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=100&h=100&fit=crop&crop=face"
                          alt="Luna"
                          className="pet-image"
                        />
                        <span>Luna</span>
                      </td>
                      <td>Emily Davis</td>
                      <td>+1-555-0321</td>
                      <td>Female</td>
                      <td style={{ cursor: "pointer" }}>
                        <a
                          href="#"
                          onclick="viewDetails('Luna', 'Emily Davis')"
                        >
                          <i className="fa-solid fa-eye view-icon" />
                        </a>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <img
                          src="https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=100&h=100&fit=crop&crop=face"
                          alt="Rocky"
                          className="pet-image"
                        />
                        <span>Rocky</span>
                      </td>
                      <td>David Wilson</td>
                      <td>+1-555-0654</td>
                      <td>Male</td>
                      <td style={{ cursor: "pointer" }}>
                        <a
                          href="#"
                          onclick="viewDetails('Rocky', 'David Wilson')"
                        >
                          <i className="fa-solid fa-eye view-icon" />
                        </a>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <img
                          src="https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?w=100&h=100&fit=crop&crop=face"
                          alt="Mia"
                          className="pet-image"
                        />
                        <span>Mia</span>
                      </td>
                      <td>Lisa Anderson</td>
                      <td>+1-555-0987</td>
                      <td>Female</td>
                      <td style={{ cursor: "pointer" }}>
                        <a
                          href="#"
                          onclick="viewDetails('Mia', 'Lisa Anderson')"
                        >
                          <i className="fa-solid fa-eye view-icon" />
                        </a>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <img
                          src="https://images.unsplash.com/photo-1551717743-49959800b1f6?w=100&h=100&fit=crop&crop=face"
                          alt="Buddy"
                          className="pet-image"
                        />
                        <span>Buddy</span>
                      </td>
                      <td>Robert Taylor</td>
                      <td>+1-555-0147</td>
                      <td>Male</td>
                      <td style={{ cursor: "pointer" }}>
                        <a
                          href="#"
                          onclick="viewDetails('Buddy', 'Robert Taylor')"
                        >
                          <i className="fa-solid fa-eye view-icon" />
                        </a>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <img
                          src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=100&h=100&fit=crop&crop=face"
                          alt="Coco"
                          className="pet-image"
                        />
                        <span>Coco</span>
                      </td>
                      <td>Jennifer Martinez</td>
                      <td>+1-555-0258</td>
                      <td>Female</td>
                      <td style={{ cursor: "pointer" }}>
                        <a
                          href="#"
                          onclick="viewDetails('Coco', 'Jennifer Martinez')"
                        >
                          <i className="fa-solid fa-eye view-icon" />
                        </a>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorSurgeryManagement;