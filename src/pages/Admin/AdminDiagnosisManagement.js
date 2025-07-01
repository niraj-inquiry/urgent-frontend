import React,{useState} from "react";
import { Link } from "react-router-dom";
import { useGetAllPatientsQuery } from "../../store/services/patientApi";
import imgpath from "../../api/imagepath";
import { Box, Button, CircularProgress } from "@mui/material";
import { goBack } from "../../components/common/backbtn";

const AdminDiagnosisManagement = () => {
  const { data: getPatientList, isLoading } = useGetAllPatientsQuery();
  const [searchTerm, setSearchTerm] = useState("");
  const patients = getPatientList?.data?.data || [];
  const filteredPatients = patients.filter((item) => {
    const term = searchTerm.toLowerCase();
    return (
      item?.pet_name?.toLowerCase().includes(term) ||
      item?.name?.toLowerCase().includes(term) ||
      item?.pet_gender?.toLowerCase().includes(term)
    );
  });

  return (
    <div className="diagnosis-management" style={{ marginTop: "70px" }}>
      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <h4>Diagnosis Management</h4>{" "}
        <Button ml={2} onClick={() => goBack()}>
          Go Back
        </Button>
      </Box>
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
                placeholder="Search by pet name, owner name, or gender"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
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
                    {isLoading ? (
                      <Box sx={{ display: "flex" }}>
                        <CircularProgress />
                      </Box>
                    ) : (
                      filteredPatients?.map((item, index) => (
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
                              to={`/admin/diagnosis-details?patientId=${item?.id}`}
                            >
                              <i
                                className="fa-solid fa-eye"
                                style={{ color: "#4a90a4" }}
                              />
                            </Link>
                          </td>
                        </tr>
                      ))
                    )}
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
