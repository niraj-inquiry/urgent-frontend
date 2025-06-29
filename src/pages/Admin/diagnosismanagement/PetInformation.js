import React from "react";
import "./diagnosistabs.css";
import { useSearchParams } from "react-router-dom";
import { useGetPatientByIdQuery } from "../../../store/services/patientApi";
import { useGetPetMedicationByIdQuery } from "../../../store/services/petmedicationApi";
import { useGetDiagonosisByPatientIdQuery } from "../../../store/services/dignosisApi";
import { useGetAppointmentsByPatientIdQuery } from "../../../store/services/appointmentApi";
const PetInformation = () => {
  const [param] = useSearchParams();
  const patientId = param.get("patientId");
  const { data: getPatient } = useGetPatientByIdQuery(patientId, {
    skip: !patientId,
  });
  const { data: medication, isLoading } = useGetPetMedicationByIdQuery(
    patientId,
    {
      skip: !patientId,
    }
  );
  const { data: getDiagonosis, isLoading: diagonosisloading } =
    useGetDiagonosisByPatientIdQuery(patientId, {
      skip: !patientId,
    });
  const { data: appointment, isLoading: appointmentLoading } =
    useGetAppointmentsByPatientIdQuery(patientId, {
      skip: !patientId,
    });
  console.log({ appointment: appointment?.data });

  return (
    <>
      {/* Pet Information Tab Content */}
      <div className="container">
        <div className="card p-3" id="pdfContent">
          {/* Header */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h5 className="fw-bold">Pet Information</h5>
              <p className="mb-0 text-muted">
                Manage patient details and medical history
              </p>
            </div>
            <div className="d-flex gap-2">
              <button
                className="btn"
                style={{ backgroundColor: "#b8b9b9", color: "white" }}
              >
                <i className="fa-solid fa-print me-1" /> Print
              </button>
            </div>
          </div>
          {/* Accordion */}
          <div className="accordion" id="accordionExample">
            {/* Pet Info */}
            <div className="accordion-item">
              <h2 className="accordion-header" id="headingOne">
                <button
                  className="accordion-button fw-semibold"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseOne"
                >
                  Pet Information
                </button>
              </h2>
              <div
                id="collapseOne"
                className="accordion-collapse collapse show"
              >
                <div className="accordion-body">
                  <div className="row g-3">
                    <div className="col-md-3">
                      <strong>Pet Name</strong>
                      <br />
                      {getPatient?.data?.pet_name || "N/A"}
                    </div>
                    <div className="col-md-3">
                      <strong>Pet Age</strong>
                      <br /> {getPatient?.data.pet_age || "N/A"} years
                    </div>
                    <div className="col-md-3">
                      <strong>Pet Gender</strong>
                      <br />
                      {getPatient?.data?.pet_gender}
                    </div>
                    <div className="col-md-3">
                      <strong>Date of Birth</strong>
                      <br />
                      {getPatient?.data?.pet_dob || "N/A"}
                    </div>
                    <div className="col-md-3">
                      <strong>Pet Species</strong>
                      <br />
                      {getPatient?.data?.pet_species || "N/A"}
                    </div>
                    <div className="col-md-3">
                      <strong>Pet Breed</strong>
                      <br />
                      {getPatient?.data?.pet_breed || "N/A"}
                    </div>
                    <div className="col-md-3">
                      <strong>Reproduction Status</strong>
                      <br />
                      {getPatient?.data?.reproduction_status || "N/A"}
                    </div>
                    <div className="col-md-3">
                      <strong>Patient ID</strong>
                      <br />
                      {getPatient?.data?.id || "N/A"}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Owner Info */}
            <div className="accordion-item">
              <h2 className="accordion-header" id="headingTwo">
                <button
                  className="accordion-button collapsed fw-semibold"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseTwo"
                >
                  Owner Information
                </button>
              </h2>
              <div id="collapseTwo" className="accordion-collapse collapse">
                <div className="accordion-body">
                  <div className="row g-3 mt-2">
                    <div className="col-md-4">
                      <strong>Owner Name</strong>
                      <br />
                      {getPatient?.data?.name || "N/A"}
                    </div>
                    <div className="col-md-4">
                      <strong>Contact Number</strong>
                      <br />
                      {getPatient?.data?.phone_number || "N/A"}
                    </div>
                    <div className="col-md-4">
                      <strong>Email Address</strong>
                      <br />
                      {getPatient?.data?.email || "N/A"}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Vet Info */}
            <div className="accordion-item">
              <h2 className="accordion-header" id="headingThree">
                <button
                  className="accordion-button collapsed fw-semibold"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseThree"
                >
                  Veterinarian Information
                </button>
              </h2>
              <div id="collapseThree" className="accordion-collapse collapse">
                <div className="accordion-body">
                  <h5 className="my-3">Primary Veterinarian</h5>
                  <form>
                    <div className="row g-3">
                      <div className="col-md-4">
                        <strong>Name</strong>
                        <br />
                        {getPatient?.data?.primarly_doctor_name || "N/A"}
                      </div>
                      <div className="col-md-4">
                        <strong>Contact Number</strong>
                        <br />
                        {getPatient?.data?.primarly_doctor_phone_number ||
                          "N/A"}
                      </div>
                      <div className="col-md-4">
                        <strong>Clinic</strong>
                        <br />
                        {getPatient?.data?.primarly_doctor_clinic || "N/A"}
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
          {/* Medications */}
          <div className="row g-3 my-4">
            <div className="col-md-12">
              <div className="border rounded p-3 bg-light">
                <h6 className="fw-bold mb-3">Current Medications</h6>
                {isLoading ? (
                  <p>Loading...</p>
                ) : medication?.data?.length === 0 ? (
                  <p>No medications found.</p>
                ) : (
                  medication?.data?.map((med, index) => (
                    <div className="d-flex justify-content-between" key={index}>
                      <p className="mb-1">
                        <span className="fw-semibold">
                          {med?.medication_name || "Unknown Medication"}
                        </span>
                        <br />
                        <small>
                          Dosage - {med?.dosage}, {med?.frequency}
                        </small>
                      </p>
                      <span className="badge text-bg-success">
                        {med?.status || "N/A"}
                      </span>
                      <hr />
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
          {/* Diagnosis Info */}
          <div className="border rounded p-3 mb-4 bg-white">
            <h6 className="fw-bold mb-3">Diagnosis Information</h6>
            <div className="table-responsive">
              <table className="table table-bordered mb-0">
                <thead>
                  <tr>
                    <th>Body Part</th>
                    <th>Diagnosis Name</th>
                    <th>Treating Veterinarian</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {diagonosisloading
                    ? "Loading..."
                    : getDiagonosis?.data?.length === 0
                    ? "No	diagnoses found."
                    : getDiagonosis?.data?.map((diag, index) => (
                        <tr key={index}>
                          <td>{diag?.diagnosis_body_part}</td>
                          <td>
                            {diag?.diagnosis_name?.map((item, index) => (
                              <span>{item},</span>
                            ))}
                          </td>
                          <td>Dr. Smith</td>
                          <td>
                            <span className="badge text-white bg-success">
                              Active
                            </span>
                          </td>
                        </tr>
                      ))}
                </tbody>
              </table>
            </div>
          </div>
          {/* Appointments */}
          <div className="border rounded p-3 mb-4 bg-white">
            <h6 className="fw-bold mb-3">Recent Appointments</h6>
            <div className="table-responsive">
              <table className="table table-bordered mb-0">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Provider</th>
                    <th>Type</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {appointmentLoading
                    ? "Loading..."
                    : appointment?.data?.length === 0
                    ? "No appointments found."
                    : appointment?.data?.map((appt, index) => (
                        <tr key={index}>
                          <td>{appt?.date || "N/A"}</td>
                          <td>{appt?.doctor_name || "N/A"}</td>
                          <td>{appt?.appointment_type || "N/A"}</td>
                          <td>
                            <span className="badge text-white bg-success">
                              {appt?.status || "N/A"}
                            </span>
                          </td>
                        </tr>
                      ))}
                  <tr>
                    <td>2025-05-28 09:30 AM</td>
                    <td>Dr. Smith</td>
                    <td>Follow-up</td>
                    <td>
                      <span className="badge text-white bg-success">
                        Completed
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PetInformation;
