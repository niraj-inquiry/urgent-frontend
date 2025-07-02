import React, { useState } from "react";
import "../style/surgerymanagement.css";
import { Link } from "react-router-dom";
import { useGetAllPatientsQuery } from "../../store/services/patientApi";
import imgpath from "../../api/imagepath";

const AdminSurgeryManagement = () => {
  const { data: getPatientList } = useGetAllPatientsQuery();
  const [searchTerm, setSearchTerm] = useState("");
  
  // Filter patients based on search term
  const filteredPatients = getPatientList?.data?.data?.filter(patient => {
    const searchLower = searchTerm.toLowerCase();
    return (
      patient.pet_name?.toLowerCase().includes(searchLower) ||
      patient.name?.toLowerCase().includes(searchLower) ||
      patient.phone_number?.toLowerCase().includes(searchLower)
    );
  });

  return (
    <div style={{ marginTop: "70px" }}>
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
                className="form-control mb-3 w-50"
                placeholder="Search pet, owner, phone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="card p-3">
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
                    {filteredPatients?.map((item, index) => (
                      <tr key={index}>
                        <td>
                          {item?.pet_image ? (
                            <img
                              src={`${imgpath}${item?.pet_image}`}
                              alt="pet"
                              className="img-fluid me-2"
                              style={{
                                width: 40,
                                height: 40,
                                borderRadius: "50%",
                              }}
                            />
                          ) : (
                            <img
                              src="https://i.ibb.co/yFYxCzRM/download.jpg"
                              alt="pet"
                              className="img-fluid me-2"
                              style={{
                                width: 40,
                                height: 40,
                                borderRadius: "50%",
                              }}
                            />
                          )}
                          <span>{item?.pet_name}</span>
                        </td>
                        <td>{item?.name}</td>
                        <td>{item?.phone_number}</td>
                        <td>{item?.pet_gender}</td>
                        <td style={{ cursor: "pointer" }}>
                          <Link
                            to={`/admin/surgery-details?patientId=${item?.id}`}
                          >
                            <i
                              className="fa-solid fa-eye"
                              style={{ color: "#4a90a4" }}
                            />
                          </Link>
                        </td>
                      </tr>
                    ))}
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

export default AdminSurgeryManagement;