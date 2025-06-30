import React, { useState } from "react";
import "../style/appointment.css";
import {
  useCreateSlotMutation,
  useGetAllSlotsQuery,
} from "../../store/services/slotApi";
import CommonModal from "../../components/common/modal";
import { Box, Button } from "@mui/material";
import { goBack } from "../../components/common/backbtn";
const AdminAppointment = () => {
  const [duration, setDuration] = useState("");
  const [status, setStatus] = useState("");
  const [open, setOpen] = useState(false);
  const [createSlot, { isLoading }] = useCreateSlotMutation();
  const { data: slot } = useGetAllSlotsQuery();
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!duration || !status) {
      alert("Please select both duration and status");
      return;
    }

    const newSlot = {
      duration,
      status: status.toLowerCase(),
    };

    try {
      await createSlot(newSlot).unwrap();

      setDuration("");
      setStatus("");
      setOpen(false);
      // alert("Slot added successfully!");
    } catch (error) {
      setOpen(false);

      console.error("Failed to add slot:", error);
      alert("Failed to add slot");
    }
  };
  console.log({ slot: slot?.data?.data });

  return (
    <>
      <div className="appointment">
        {/* Header */}
        <div className="appointment-header d-flex justify-content-between mb-3 mt-3">
          <h4>Book Appointment</h4>

          <Box>
            <button
              className="btn fw-semibold shadow-sm"
              data-bs-toggle="modal"
              data-bs-target="#appointmentModal"
              style={{ backgroundColor: "#4a90a4", color: "#fff" }}
            >
              Add Appointment
            </button>
            <Button ml={2} onClick={() => goBack()}>
              Go Back
            </Button>
          </Box>
        </div>
        <div className="row">
          {/* Left Column */}
          <div className="col-md-3">
            <div className="content-panel mb-4 ">
              <h5 className="section-title">Schedule Filters</h5>
              <div className="form-check">
                <input
                  type="checkbox"
                  className="form-check-input"
                  id="emergencyVisit"
                />
                <label className="form-check-label" htmlFor="emergencyVisit">
                  Emergency Visit
                </label>
              </div>
              <div className="form-check">
                <input
                  type="checkbox"
                  className="form-check-input"
                  id="regularCheckup"
                />
                <label className="form-check-label" htmlFor="regularCheckup">
                  Regular Checkup
                </label>
              </div>
              <div className="form-check">
                <input
                  type="checkbox"
                  className="form-check-input"
                  id="newPatient"
                />
                <label className="form-check-label" htmlFor="newPatient">
                  New Patient
                </label>
              </div>
            </div>
            <div className="bg-white p-3 rounded-3 shadow-sm">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <h5 className="fw-semibold">Slots</h5>
                <button
                  style={{ backgroundColor: "#4a90a4", color: "#fff" }}
                  onClick={() => setOpen(!open)}
                >
                  +
                </button>
              </div>
              <table className="table table-bordered">
                <thead>
                  <tr>
                    <th>Duration</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>30 min</td>
                    <td>
                      <span className="text-success">Open</span>
                    </td>
                    <td>
                      <i
                        data-bs-toggle="modal"
                        data-bs-target="#editInventoryModal"
                        className="fa-solid fa-pen-to-square text-warning"
                        style={{ cursor: "pointer" }}
                      />
                      <i
                        data-bs-toggle="modal"
                        data-bs-target="#deleteModal"
                        className="fa-solid fa-trash text-danger ms-3"
                        style={{ cursor: "pointer" }}
                      />
                    </td>
                  </tr>
                  <tr>
                    <td>15 min</td>
                    <td>
                      <span className="text-danger">Close</span>
                    </td>
                    <td>
                      <i
                        data-bs-toggle="modal"
                        data-bs-target="#editInventoryModal"
                        className="fa-solid fa-pen-to-square text-warning"
                        style={{ cursor: "pointer" }}
                      />
                      <i
                        data-bs-toggle="modal"
                        data-bs-target="#deleteModal"
                        className="fa-solid fa-trash text-danger ms-3"
                        style={{ cursor: "pointer" }}
                      />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          {/* Middle Column */}
          <div className="col-md-6">
            <div className="content-panel text-center border rounded py-5">
              <p>
                <strong>[Calendar Placeholder]</strong>
              </p>
            </div>
          </div>
          {/* Right Column */}
          <div className="col-md-3">
            <h5 className="section-title">Recent Appointments</h5>
            <div className="content-panel mb-3 p-2 border rounded">
              <div className="appointment-summary">
                <div className="appointment-name">Regular Checkup - Max</div>
                <div className="appointment-details">06/26/2025, 10:30 AM</div>
                <div className="appointment-doctor">Dr. Emily White</div>
              </div>
            </div>
            <div className="content-panel p-2 border rounded">
              <div className="appointment-summary">
                <div className="appointment-name">Emergency Visit - Bella</div>
                <div className="appointment-details">06/26/2025, 01:00 PM</div>
                <div className="appointment-doctor">Dr. John Doe</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Add Slot Modal */}
      <CommonModal open={open} setOpen={setOpen} width={500}>
        <h5 className="modal-title" id="addSlotModalLabel">
          Add Slot
        </h5>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Duration</label>
            <select
              className="form-select"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
            >
              <option>Select Duration</option>
              <option>15 min</option>
              <option>30 min</option>
              <option>45 min</option>
            </select>
          </div>
          <div className="mb-3">
            <label className="form-label">Status</label>
            <select
              className="form-select"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option>Select Status</option>
              <option>Open</option>
              <option>Close</option>
            </select>
          </div>

          <button
            type="submit"
            className="btn"
            style={{ backgroundColor: "#4a90a4", color: "#fff" }}
            disabled={isLoading}
          >
            {isLoading ? "Adding..." : "Add Slot"}
          </button>
        </form>
      </CommonModal>
      {/* <div
        className="modal fade"
        id="addSlotModal"
        tabIndex={-1}
        aria-labelledby="addSlotModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="addSlotModalLabel">
                Add Slot
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Duration</label>
                  <select
                    className="form-select"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                  >
                    <option>Select Duration</option>
                    <option>15 min</option>
                    <option>30 min</option>
                    <option>45 min</option>
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label">Status</label>
                  <select
                    className="form-select"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                  >
                    <option>Select Status</option>
                    <option>Open</option>
                    <option>Close</option>
                  </select>
                </div>
                <div className="modal-footer">
                  <button
                    className="btn btn-secondary"
                    data-bs-dismiss="modal"
                    type="button"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    className="btn"
                    style={{ backgroundColor: "#4a90a4", color: "#fff" }}
                    disabled={isLoading}
                  >
                    {isLoading ? "Adding..." : "Add Slot"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div> */}
      {/* Add Appointment Modal */}
      <div className="modal fade" id="appointmentModal" tabIndex={-1}>
        <div className="modal-dialog modal-lg modal-dialog-centered">
          <div className="modal-content mt-5">
            <div className="modal-header">
              <h5 className="modal-title">Add Appointment</h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              />
            </div>
            <div className="modal-body">
              <form>
                <div className="row">
                  <div className="col-6 mb-3">
                    <label>Patient</label>
                    <select className="form-select">
                      <option>Select patient</option>
                      <option>Max</option>
                      <option>Bella</option>
                    </select>
                  </div>
                  <div className="col-6 mb-3">
                    <label>Phone number</label>
                    <input
                      type="text"
                      className="form-control"
                      defaultValue={9876543210}
                      readOnly=""
                    />
                  </div>
                  <div className="col-6 mb-3">
                    <label>Email</label>
                    <input
                      type="email"
                      className="form-control"
                      defaultValue="max@example.com"
                      readOnly=""
                    />
                  </div>
                  <div className="col-6 mb-3">
                    <label>Date</label>
                    <input type="date" className="form-control" />
                  </div>
                  <div className="col-6 mb-3">
                    <label>Doctor</label>
                    <select className="form-select">
                      <option>Select doctor</option>
                      <option>Dr. Emily White</option>
                      <option>Dr. John Doe</option>
                    </select>
                  </div>
                  <div className="col-6 mb-3">
                    <label>Duration</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="30 min"
                    />
                  </div>
                  <div className="col-6 mb-3">
                    <label>Time</label>
                    <input type="time" className="form-control" />
                  </div>
                  <div className="col-6 mb-3">
                    <label>Appointment Type</label>
                    <select className="form-select">
                      <option>Select type</option>
                      <option>Regular Checkup</option>
                      <option>Emergency Visit</option>
                    </select>
                  </div>
                  <div className="col-12 mb-3">
                    <label>Note</label>
                    <textarea className="form-control" defaultValue={""} />
                  </div>
                </div>
                <div className="modal-footer">
                  <button
                    className="btn"
                    data-bs-dismiss="modal"
                    style={{ backgroundColor: "#b8b9b9", color: "#fff" }}
                  >
                    Close
                  </button>
                  <button
                    className="btn"
                    style={{ backgroundColor: "#4a90a4", color: "#fff" }}
                  >
                    Add Appointment
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      {/* Edit Slot Modal */}
      <div className="modal fade" id="editInventoryModal" tabIndex={-1}>
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Edit Slot</h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              />
            </div>
            <div className="modal-body">
              <form>
                <div className="mb-3">
                  <label className="form-label">Duration</label>
                  <input
                    type="text"
                    className="form-control"
                    defaultValue={30}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Status</label>
                  <select className="form-select">
                    <option>Open</option>
                    <option>Close</option>
                  </select>
                </div>
                <div className="modal-footer">
                  <button
                    className="btn"
                    data-bs-dismiss="modal"
                    style={{ backgroundColor: "#b8b9b9", color: "#fff" }}
                  >
                    Cancel
                  </button>
                  <button
                    className="btn"
                    style={{ backgroundColor: "#4a90a4", color: "#fff" }}
                  >
                    Update Slot
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      {/* Delete Modal */}
      <div className="modal fade" id="deleteModal" tabIndex={-1}>
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Delete Slot</h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              />
            </div>
            <div className="modal-body">
              Are you sure you want to delete this slot?
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" data-bs-dismiss="modal">
                No
              </button>
              <button className="btn btn-danger">Yes</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminAppointment;
