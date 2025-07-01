import React, {useState} from "react";
import { Link } from "react-router-dom";
import { useGetDoctorDashboardQuery } from "../../store/services/doctordashboardApi";
import { useGetAllDoctorsQuery } from "../../store/services/doctorApi";
import { useDeleteDoctorMutation} from "../../store/services/authApi";
import imgpath from "../../api/imagepath";
import { useNavigate } from "react-router-dom";
import CommonModal from "../../components/common/modal";

const AdminDoctorsManagement = () => {
  const { data: doctordashboard, isLoading: dashboardLoading } = useGetDoctorDashboardQuery();
  const [deleteDoctor, { isLoading: isDeleting }] = useDeleteDoctorMutation();

  const { data: doctor,refetch: doctorRefetch, isLoading: doctorLoading } = useGetAllDoctorsQuery();
  const navigate = useNavigate();
  const [deleteModal, setDeleteModal] = useState(false);
  const [doctorId, setDoctorId] = useState(null);

  const handleEdit = (doctor) => {
    navigate(`/admin/editdoctor/${doctor.id}`);
  };
   
  const handleDelete = async () => {
    if (doctorId != null) {
      try {
        await deleteDoctor(doctorId).unwrap();
        console.log("doctor deleted successfully");
        doctorRefetch();
        setDeleteModal(false);
      } catch (err) {
        console.error("Failed to delete doctor:", err);
      }
    }
  };
  return (
    <>
      <div style={{ marginTop: "70px" }}>
        <h4 className="mb-3 mt-3">Doctor Management</h4>
        {/* Statistics Cards */}
        <div className="row">
          <div className="col-md-4 col-sm-6 col-12 mb-4">
            <div className="card border p-3 d-flex flex-row align-items-center text-center shadow-sm">
              <div className="mr-3 me-3">
                <i
                  className="fa-solid fa-user"
                  style={{
                    fontSize: 30,
                    background: "#4a90a4",
                    color: "#fff",
                    padding: 15,
                    borderRadius: "50%",
                    display: "inline-block",
                  }}
                />
              </div>
              <div className="mr-3">
                <h6 className="mt-2">Total Doctors</h6>
                <p>{doctordashboard?.data?.totalDoctors || 0}</p>
              </div>
            </div>
          </div>
          <div className="col-md-4 col-sm-6 col-12 mb-4">
            <div className="card border p-3 d-flex flex-row align-items-center text-center shadow-sm">
              <div className="mr-3 me-3">
                <i
                  className="fa-solid fa-calendar"
                  style={{
                    fontSize: 30,
                    background: "#4a90a4",
                    color: "#fff",
                    padding: 15,
                    borderRadius: "50%",
                    display: "inline-block",
                  }}
                />
              </div>
              <div className="mr-3 me-3">
                <h6 className="mt-2">Available Today</h6>
                <p style={{ color: "green" }}>
                  {doctordashboard?.data?.availableToday || 0}
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-4 col-sm-6 col-12 mb-4">
            <div className="card border p-3 d-flex flex-row align-items-center text-center shadow-sm">
              <div className="mr-3 me-3">
                <i
                  className="fa-solid fa-clock"
                  style={{
                    fontSize: 30,
                    background: "#4a90a4",
                    color: "#fff",
                    padding: 15,
                    borderRadius: "50%",
                    display: "inline-block",
                  }}
                />
              </div>
              <div>
                <h6 className="mt-2">On Leave</h6>
                <p style={{ color: "red" }}>
                  {doctordashboard?.data?.onLeave || 0}
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* Doctors List and Inventory */}
        <div className="row">
          <div className="col-md-12 col-sm-12 mb-4">
            <div className="card border p-3">
              <div
                className="d-flex justify-content-between mb-4"
                style={{ alignItems: "baseline" }}
              >
                <h5>Doctors List</h5>
                <Link to="/admin/newdoctor">
                  <button
                    className="btn"
                    style={{
                      background: "#4a90a4",
                      color: "#fff",
                      fontWeight: "bold",
                    }}
                  >
                    <i className="fa-solid fa-plus me-2" />
                    New Doctor
                  </button>
                </Link>
              </div>
              <div>
                <input
                  type="text"
                  className="form-control mb-3"
                  placeholder="Search doctor by name or experience..."
                />
              </div>
              <div className="card border p-3">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Doctor ID</th>
                      <th>Doctor Name</th>
                      <th>Department</th>
                      <th>Experience</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {doctorLoading
                      ? "Loading..."
                      : doctor?.data?.data?.map((item, index) => (
                          <tr key={index}>
                            <td>{item?.doctor_id}</td>
                            <td>
                              {item?.profile_photo ? (
                                <img
                                  src={`${imgpath}${item?.profile_photo}`}
                                  alt="profile"
                                  className="img-fluid me-2"
                                  style={{
                                    width: 40,
                                    height: 40,
                                    borderRadius: "50%",
                                  }}
                                />
                              ) : (
                                <img
                                  src="https://i.ibb.co/SDQZ37pS/ai-generative-portrait-of-confident-male-doctor-in-white-coat-and-stethoscope-standing-with-arms-cro.jpg"
                                  alt="profile"
                                  className="img-fluid me-2"
                                  style={{
                                    width: 40,
                                    height: 40,
                                    borderRadius: "50%",
                                  }}
                                />
                              )}
                              <span
                                style={{ color: "blue", cursor: "pointer" }}
                              >
                                {item?.name}
                              </span>
                            </td>
                            <td>{item?.qualifications}</td>
                            <td>{item?.experience_years}</td>
                            <td>
                              <span
                                className="badge p-2 rounded-pill"
                                style={{
                                  backgroundColor: "#dcfce7",
                                  color: "#28a745",
                                }}
                              >
                                Available
                              </span>
                            </td>
                             <td className="text-center">
                              
                                <button
                                  className="pet-mgmt-action-btn"
                                  onClick={() => handleEdit(item)}
                                >
                                  <i
                                    className="fa-solid fa-pen-to-square mx-2"
                                    style={{ color: "#d9a440" }}
                                  />
                                </button>
                                <button
                                  onClick={() => (setDeleteModal(true), setDoctorId(item?.id))}
                                  className="pet-mgmt-action-btn"
                                >
                                  <i className="fa-solid fa-trash text-danger" />
                                </button>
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
                    Are you sure you want to delete the doctor record for{" "}
                    <strong>Doctor Name</strong>?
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
    </>
  );
};

export default AdminDoctorsManagement;
