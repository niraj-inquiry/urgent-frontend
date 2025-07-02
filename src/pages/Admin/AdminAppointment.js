import React, { useState } from "react";
import "../style/appointment.css";
import {
  useCreateSlotMutation,
  useGetAllSlotsQuery,
} from "../../store/services/slotApi";
import CommonModal from "../../components/common/modal";
import { Box, Button } from "@mui/material";
import { goBack } from "../../components/common/backbtn";

import {
  useGetAllAppointmentsQuery,
  useDeleteAppointmentMutation,
  useCreateAppointmentMutation,
} from "../../store/services/appointmentApi";
import { useGetAllDoctorsQuery } from "../../store/services/doctorApi";
import { useGetAllPatientsQuery } from "../../store/services/patientApi";
// import {useGetAllSlotsQuery} from "../../store/services/slotApi.js";

const AdminAppointment = () => {


  const { data: appointments, refetch } = useGetAllAppointmentsQuery();
  const { data: doctors } = useGetAllDoctorsQuery();
const [createAppointment] = useCreateAppointmentMutation();
  const { data: patients } = useGetAllPatientsQuery();
  const { data: slot } = useGetAllSlotsQuery();

  const [createSlot, { isLoading }] = useCreateSlotMutation();
  const [deleteAppointment] = useDeleteAppointmentMutation();

  const [duration, setDuration] = useState("");
  const [status, setStatus] = useState("");
  const [open, setOpen] = useState(false);

  const [filters, setFilters] = useState({
    emergency: false,
    checkup: false,
    newPatient: false,
  });

  const [form, setForm] = useState({
    patient_id: "", 
    phone_number: "",
    email: "",
    doctor_id: "", 
    duration: "",
    date: "",
    time: "",
    notes: "",
    appointment_type: "",
  });

  const handleFilterChange = (e) => {
    const { id, checked } = e.target;
    setFilters((prev) => ({
      ...prev,
      emergency: id === "emergencyVisit" ? checked : prev.emergency,
      checkup: id === "regularCheckup" ? checked : prev.checkup,
      newPatient: id === "newPatient" ? checked : prev.newPatient,
    }));
  };


  const handleChangeAppointment = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };


  const handleCreateAppointment = async (e) => {
    e.preventDefault();
    try {
      const res = await createAppointment(form).unwrap();
      await refetch();

      console.log("Appointment created:", res);
      // Optionally close modal or show success
      // document.getElementById("appointmentModal").classList.remove("show"); // optional manual close
      window.location.reload(); // reload to see the new appointment
    } catch (err) {
      console.error("Error creating appointment:", err);
    }
  };

  const patientList = patients?.data?.data || [];

  const handlePatientChange = (e) => {
    const selectedId = e.target.value;
    const selectedPatient = patientList.find(
      (p) => p.id.toString() === selectedId
    );

    setForm((prev) => ({
      ...prev,
      patient_id: selectedId,
      phone_number: selectedPatient?.phone_number || "",
      email: selectedPatient?.email || "",
    }));
  };

  const handleDelete = async (id) => {
    try {
      await deleteAppointment(id).unwrap();
      alert("Appointment deleted successfully");
    } catch (error) {
      console.error("Failed to delete appointment:", error);
      alert("Failed to delete appointment");
    }
  };

  const formatTime = (timeStr) => {
    if (!timeStr) return "";

    const [hours, minutes] = timeStr.split(":");
    const date = new Date();
    date.setHours(parseInt(hours));
    date.setMinutes(parseInt(minutes));

    const formatted = date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });

    return formatted;
  };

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

  const selectedTypes = [];
  if (filters.emergency) selectedTypes.push("emergency");
  if (filters.checkup) selectedTypes.push("checkup");

  const recentAppointments = appointments?.data
    ?.slice()
    ?.reverse()
    ?.filter((appointment) => {
      const type = appointment.appointment_type?.toLowerCase();
      const note = appointment.notes?.toLowerCase() || "";

      // No filters? Show all
      if (selectedTypes.length === 0) return true;

      const matchesType =
        (filters.emergency && type.includes("emergency")) ||
        (filters.checkup && type.includes("checkup")) ||
        (filters.newPatient && note.includes("new"));

      return matchesType;
    })
    ?.slice(0, 3);

  console.log({ slot: slot });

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
                  checked={filters.emergency}
                  onChange={handleFilterChange}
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
                  onChange={handleFilterChange}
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
                  onChange={handleFilterChange}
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
            {recentAppointments?.map((appointment) => (
              <div
                className="content-panel mb-3 p-2 border rounded"
                key={appointment.id}
              >
                <div className="appointment-summary">
                  <div className="appointment-name">
                    {appointment.appointment_type} - {appointment.patient_name}
                  </div>
                  <div className="appointment-details">
                    {new Date(appointment.date).toLocaleDateString("en-GB")}{" "}
                    {appointment.time}
                  </div>
                  <div className="appointment-doctor">
                    {appointment.doctor_name}
                  </div>
                </div>
              </div>
            ))}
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
      <div className="card p-3 my-3 mt-0">
        <h4 className="mb-3">Appointment</h4>
        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>Appointment Id</th>
                <th>Patient Name</th>
                <th>Doctor Name</th>
                <th>Date</th>
                <th>Time</th>
                <th>Duration</th>
                <th>Appointment Type</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {appointments &&
                appointments?.data?.map((appointment) => (
                  <tr key={appointment.id}>
                    <td>{appointment.id}</td>
                    <td>{appointment.patient_name}</td>
                    <td>{appointment.doctor_name}</td>
                    <td>
                      {appointment.date
                        ? new Date(appointment.date).toLocaleDateString(
                            "en-GB",
                            {
                              day: "2-digit",
                              month: "2-digit",
                              year: "numeric",
                            }
                          )
                        : "N/A"}
                    </td>
                    <td>{formatTime(appointment.time)}</td>
                    <td>{appointment.duration}</td>
                    <td>{appointment.appointment_type}</td>
                    <td>
                      <i
                        className="fa-solid fa-trash text-danger"
                        onClick={() => handleDelete(appointment.id)}
                        style={{ cursor: "pointer" }}
                      ></i>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
      {/* Add Appointment Modal */}
      <div className="modal fade " id="appointmentModal" tabIndex={-1}>
        <div className="modal-dialog modal-lg modal-dialog-centered ">
          <div className="modal-content mt-5  ">
            <div className="modal-header">
              <h5 className="modal-title">Add Appointment</h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              />
            </div>
            <div className="modal-body">
              <form onSubmit={handleCreateAppointment}>
                <div className="row">
                  <div className="col-6 mb-3">
                    <label>Patient</label>
                    <select
                      className="form-select"
                      name="patient_id"
                      value={form.patient_id}
                      onChange={(e) => handlePatientChange(e)}
                    >
                      <option value="">Select patient</option>
                      {patientList.map((patient) => (
                        <option key={patient.id} value={patient.id}>
                          {patient.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="col-6 mb-3">
                    <label>Phone number</label>
                    <input
                      type="text"
                      className="form-control"
                      name="phone_number"
                      value={form.phone_number}
                      readOnly
                    />
                  </div>
                  <div className="col-6 mb-3">
                    <label>Email</label>
                    <input
                      type="email"
                      className="form-control"
                      name="email"
                      value={form.email}
                      readOnly
                    />
                  </div>
                  <div className="col-6 mb-3">
                    <label>Date</label>
                    <input
                      type="date"
                      className="form-control"
                      name="date"
                      value={form.date}
                      onChange={handleChangeAppointment}
                    />
                  </div>
                  <div className="col-6 mb-3">
                    <label>Doctor</label>
                    <select
                      className="form-select"
                      name="doctor_id"
                      value={form.doctor_id}
                      onChange={handleChangeAppointment}
                    >
                      <option value="">Select doctor</option>
                      {doctors?.data?.data?.map((doctor) => (
                        <option key={doctor.id} value={doctor.id}>
                          {doctor.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="col-6 mb-3">
                    <label>Duration</label>
                    <input
                      type="text"
                      className="form-control"
                      name="duration"
                      value={form.duration}
                      onChange={handleChangeAppointment}
                    />
                  </div>
                  <div className="col-6 mb-3">
                    <label>Time</label>
                    <input
                      type="time"
                      className="form-control"
                      name="time"
                      value={form.time}
                      onChange={handleChangeAppointment}
                    />
                  </div>
                  <div className="col-6 mb-3">
                    <label>Appointment Type</label>
                    <select
                      className="form-select"
                      name="appointment_type"
                      value={form.appointment_type}
                      onChange={handleChangeAppointment}
                    >
                      <option value="">Select type</option>
                      <option value="Checkup">Checkup</option>
                      <option value="Emergency">Emergency</option>
                    </select>
                  </div>
                  <div className="col-12 mb-3">
                    <label>Note</label>
                    <textarea
                      className="form-control"
                      name="notes"
                      value={form.notes}
                      onChange={handleChangeAppointment}
                    />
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
