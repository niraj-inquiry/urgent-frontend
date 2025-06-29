import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useGetPatientByIdQuery } from "../../../store/services/patientApi";
import { useGetTodayVisitQuery } from "../../../store/services/visitApi";
import imgpath from "../../../api/imagepath";
import {
  useCreateMedicalReportMutation,
  useGetMedicalReportsByPatientIdQuery,
} from "../../../store/services/medicalReportsApi";
import CommonModal from "../../../components/common/modal";

const AdditionalDiagnosis = () => {
  const [param] = useSearchParams();
  const patientId = param.get("patientId");
  const [open, setOpen] = React.useState(false);
  const { data: getPatient } = useGetPatientByIdQuery(patientId, {
    skip: !patientId,
  });
  const { data: todayVisit } = useGetTodayVisitQuery(patientId, {
    skip: !patientId,
  });
  const { data: getMedicalReport } = useGetMedicalReportsByPatientIdQuery(
    patientId,
    {
      skip: !patientId,
    }
  );
  const [createMedicalReport, isLoading] = useCreateMedicalReportMutation();
  console.log({ getMedicalReport: getMedicalReport?.data });
  const [formData, setFormData] = useState({
    report_type: "",
    date_of_examination: "",
    description: "",
    doctor_notes: "",
    documents: null, // single file
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("report_type", formData.report_type);
    data.append("date_of_examination", formData.date_of_examination);
    data.append("description", formData.description);
    data.append("doctor_notes", formData.doctor_notes);
    data.append("patient_id", patientId); // passed from props or context
    if (formData.documents) {
      data.append("documents", formData.documents);
    }

    try {
      await createMedicalReport(data).unwrap();
      console.log("Report submitted successfully");
      setOpen(false);
      // Optionally reset form here
    } catch (err) {
      console.error("Error submitting report:", err);
    }
  };

  return (
    <div className="container-fluid p-4">
      <div className="row">
        {/* Left Column */}
        <div className="col-md-4 mb-4">
          <div className="card">
            <div className="pet-details-profile mt-5 text-center">
              {getPatient?.data?.pet_image ? (
                <img
                  src={`${imgpath}${getPatient?.data?.pet_image}`}
                  alt="Pet Image"
                  className="pet-details-avatar border"
                />
              ) : (
                <img
                  src="https://i.ibb.co/dYW4rvc/51-Vx-Ll-Jsf6-L.jpg"
                  alt="Pet Image"
                  className="pet-details-avatar border"
                />
              )}

              <h5 className="mb-1">{getPatient?.data?.pet_name}</h5>
              <p className="text-muted mb-2">
                Patient ID: <span>{getPatient?.data?.pet_id}</span>
              </p>
              <span className="pet-details-badge pet-details-badge-success fw-semibold">
                {getPatient?.data?.status}
              </span>
            </div>
            <hr />
            <div className="pet-info mx-3">
              <h6>Today's Visit Details</h6>
              <div className="row">
                <div className="col-12 d-flex justify-content-between">
                  <div>
                    <span className="text-muted">Visit ID:</span> <br />
                    <span className="fw-semibold">
                      {todayVisit?.data?.id || "N/A"}
                    </span>
                  </div>
                  <div>
                    <span className="text-muted">Visit Date:</span> <br />
                    <span className="fw-semibold">
                      {todayVisit?.data?.visit_time || "N/A"} ,
                      {todayVisit?.data?.visit_date || "N/A"}
                    </span>
                  </div>
                </div>
              </div>
              <div className="pet-details-info mt-2">
                <span className="text-muted">Visit Type</span> <br />
                <span className="fw-semibold">
                  {todayVisit?.data?.type || "N/A"}
                </span>
              </div>
            </div>
          </div>
        </div>
        {/* Right Column */}
        <div className="col-md-8">
          <div className="card bg-white p-3">
            <div className="d-flex justify-content-between">
              <h5>Image &amp; Scan Reports</h5>
              <button
                className="btn fw-semibold"
                style={{ backgroundColor: "#4a90a4", color: "#fff" }}
                onClick={() => setOpen(true)}
              >
                + Add New Report
              </button>
            </div>
            <hr />
            {/* Current Reports */}
            <div className="row">
              {getMedicalReport?.data?.length === 0
                ? "No Medical Report Found"
                : getMedicalReport?.data?.map((report, index) => (
                    <div className="col-md-6" key={index}>
                      <div className="medication-card mt-2 card mb-3 p-3">
                        <div className="d-flex justify-content-between">
                          <div className="medication-title">
                            {report?.report_type}
                          </div>
                          <div style={{ cursor: "pointer" }}>
                            <i className="fa-solid fa-trash text-danger me-3" />
                            <i className="fa-solid fa-download text-success" />
                          </div>
                        </div>
                        <div className="medication-details">
                          {report?.date_of_examination}
                        </div>
                        <div className="notes">
                          <p>
                            <strong>Doctor Notes:</strong>{" "}
                            {report?.doctor_notes || "No notes available"}
                          </p>
                        </div>
                        <div className="discription">
                          <p>
                            <strong>Description:</strong>{" "}
                            {report?.description || "No description available"}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
            </div>
          </div>

          {/* <div className="text-end mt-3">
            <button
              className="btn"
              style={{ backgroundColor: "#4a90a4", color: "#fff" }}
            >
              <i class="fa-solid fa-download"></i> Download
            </button>
          </div> */}
        </div>
      </div>
      {/* Modal */}

      <CommonModal open={open} setOpen={setOpen} width={700}>
        <h4 className="modal-title" id="addReportModalLabel">
          Add Report
        </h4>
        <div className="container">
          <div className="card shadow-sm rounded p-4">
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="report_type" className="form-label">
                    Report Type
                  </label>
                  <select
                    id="report_type"
                    className="form-select"
                    name="report_type"
                    value={formData.report_type}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Report Type</option>
                    <option value="Retinal Scan">Retinal Scan</option>
                    <option value="OCT Scan">OCT Scan</option>
                    <option value="X-Ray">X-Ray</option>
                    <option value="Ultrasound">Ultrasound</option>
                    <option value="MRI">MRI</option>
                  </select>
                </div>

                <div className="mb-3">
                  <label htmlFor="date_of_examination" className="form-label">
                    Date of Examination
                  </label>
                  <input
                    type="date"
                    id="date_of_examination"
                    className="form-control"
                    name="date_of_examination"
                    value={formData.date_of_examination}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="description" className="form-label">
                    Description
                  </label>
                  <textarea
                    id="description"
                    className="form-control"
                    name="description"
                    rows={4}
                    value={formData.description}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="documents" className="form-label">
                    Upload Images/Documents
                  </label>
                  <input
                    type="file"
                    className="form-control"
                    name="documents"
                    id="documents"
                    accept="image/*,.pdf,.doc,.docx"
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="doctor_notes" className="form-label">
                    Doctor's Notes
                  </label>
                  <textarea
                    id="doctor_notes"
                    className="form-control"
                    name="doctor_notes"
                    rows={4}
                    value={formData.doctor_notes}
                    onChange={handleChange}
                  />
                </div>

                <div className="d-flex justify-content-between">
                  <button
                    type="button"
                    className="btn"
                    onClick={() => setOpen(false)}
                    style={{ backgroundColor: "#b8b9b9", color: "#fff" }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn rounded fw-semibold"
                    style={{ backgroundColor: "#4a90a4", color: "#fff" }}
                  >
                    Save Report
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </CommonModal>
    </div>
  );
};

export default AdditionalDiagnosis;
