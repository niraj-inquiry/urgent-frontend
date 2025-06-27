import React from "react";
import {Link} from "react-router-dom"

const AdminDiagnosisManagement = () => {
  return (
    <div className="diagnosis-management" style={{ marginTop: "70px" }}>
      <h4>Diagnosis Management</h4>
      <div className="row mt-4">
        <div className="col-md-12 col-sm-12 mb-4">
          <div className="card p-3 border">
            <div
              className="d-flex justify-content-between mb-4"
              style={{ alignItems: "baseline" }}
            >
              <h5>Patient List</h5>
              <input
                type="text"
                className="form-control mb-3 w-50"
                placeholder="Search pet, owner, phone..."
              />
            </div>
            <div className="card p-3 border">
              <div className="table-responsive">
                <table className="table">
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
                    {/* Static Row 1 */}
                    <tr>
                      <td>
                        <img
                          src="https://i.ibb.co/yFYxCzRM/download.jpg"
                          alt="pet"
                          className="img-fluid me-2"
                          style={{ width: 40, height: 40, borderRadius: "50%" }}
                        />
                        <span>Max</span>
                      </td>
                      <td>John Smith</td>
                      <td>9876543210</td>
                      <td>Male</td>
                      <td style={{ cursor: "pointer" }}>
                        <Link to="/admin/diagnosis-details">
                          <i
                            className="fa-solid fa-eye"
                            style={{ color: "#4a90a4" }}
                          />
                        </Link>
                      </td>
                    </tr>
                    {/* Static Row 2 */}
                    <tr>
                      <td>
                        <img
                          src="https://i.ibb.co/yFYxCzRM/download.jpg"
                          alt="pet"
                          className="img-fluid me-2"
                          style={{ width: 40, height: 40, borderRadius: "50%" }}
                        />
                        <span>Bella</span>
                      </td>
                      <td>Emily Davis</td>
                      <td>8765432109</td>
                      <td>Female</td>
                      <td style={{ cursor: "pointer" }}>
                         <Link to="/admin/diagnosis-details">
                          <i
                            className="fa-solid fa-eye"
                            style={{ color: "#4a90a4" }}
                          />
                        </Link>
                      </td>
                    </tr>
                    {/* Static Row 3 */}
                    <tr>
                      <td>
                        <img
                          src="https://i.ibb.co/yFYxCzRM/download.jpg"
                          alt="pet"
                          className="img-fluid me-2"
                          style={{ width: 40, height: 40, borderRadius: "50%" }}
                        />
                        <span>Charlie</span>
                      </td>
                      <td>Michael Johnson</td>
                      <td>7654321098</td>
                      <td>Male</td>
                      <td style={{ cursor: "pointer" }}>
                         <Link to="/admin/diagnosis-details">
                          <i
                            className="fa-solid fa-eye"
                            style={{ color: "#4a90a4" }}
                          />
                        </Link>
                      </td>
                    </tr>
                    {/* Add more static rows if needed */}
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

export default AdminDiagnosisManagement;
