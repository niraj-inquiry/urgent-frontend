import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useGetPatientByIdQuery } from "../../../store/services/patientApi";
import imgpath from "../../../api/imagepath";
import { useGetTodayVisitQuery } from "../../../store/services/visitApi";
import {
  useCreateReferralMutation,
  useGetReferralByPatientIdQuery,
} from "../../../store/services/referalApi";
import CommonModal from "../../../components/common/modal";
import { useGetAllDoctorsQuery } from "../../../store/services/doctorApi";
import moment from "moment";

const Refferals = () => {
  const [param] = useSearchParams();
  const patientId = param.get("patientId");
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    patient_id: patientId || "",
    referral_type: "",
    reason: "",
    referred_to_doctor: "",
    priority_level: "Normal",
    preferred_date: "",
    documents: null,
  });
  const [createReferral] = useCreateReferralMutation();

  const { data: getPatient } = useGetPatientByIdQuery(patientId, {
    skip: !patientId,
  });
  const { data: todayVisit } = useGetTodayVisitQuery(patientId, {
    skip: !patientId,
  });
  const { data: referal, isLoading } = useGetReferralByPatientIdQuery(
    patientId,
    {
      skip: !patientId,
    }
  );
  const { data: doctor } = useGetAllDoctorsQuery();
  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    if (type === "file") {
      setFormData((prev) => ({
        ...prev,
        [name]: files[0],
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("patient_id", parseInt(formData.patient_id || patientId));
    data.append("referral_type", formData.referral_type);
    data.append("reason", formData.reason);
    data.append("referred_to_doctor", formData.referred_to_doctor);
    data.append("priority_level", formData.priority_level);
    data.append("preferred_date", formData.preferred_date);
    if (formData.documents) {
      data.append("documents", formData.documents);
    }

    try {
      const res = await createReferral(data).unwrap();
      console.log("Referral created:", res);
      setOpen(false);
    } catch (err) {
      console.error("Referral creation failed:", err);
    }
  };

  const handleCancel = () => {
    setOpen(false);
    setFormData({
      referral_type: "",
      referred_to_doctor: "",
      reason: "",
      priority_level: "Normal",
      preferred_date: "",
      documents: null,
    });
  };

  console.log("today visit", todayVisit);

  return (
    <>
      <div className="container-fluid p-4">
        <div className="row">
          {/* Left Section */}
          <div className="col-md-4">
            <div className="card">
              <div className="pet-details-profile mt-5 text-center">
                {getPatient?.data?.pet_image ? (
                  <img
                    src={`${imgpath}${getPatient?.data?.pet_image}`}
                    alt="Pet Image"
                    title=""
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
                  Patient ID: <span>{getPatient?.data?.id}</span>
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
          {/* Medical Tests Section */}
          <div className="col-md-8">
            <div className="card bg-white p-3">
              <div className="d-flex justify-content-between">
                <h5>Referrals</h5>
                <button
                  className="btn fw-semibold"
                  style={{ backgroundColor: "#4a90a4", color: "#fff" }}
                  onClick={() => setOpen(true)}
                >
                  + New Referrals
                </button>
              </div>
              <hr />
              {isLoading
                ? "Loading"
                : referal?.data?.map((item, index) => (
                  <div className="medication-card mt-4 card p-3" key={index}>
                    <div className="d-flex justify-content-between">
                      <div className="medication-title"> Specialist</div>
                      <div className="medication-actions" />
                    </div>
                    <div className="medication-details mb-2">
                      {item?.reason}
                    </div>
                    <div className="medication-details">
                      Referred to: {item?.doctor_name || "--"}
                    </div>
                    <div className="medication-details">
                      Date:{ } {item?.preferred_date
                        ? moment(item?.preferred_date).format("MM-DD-YYYY")
                        : "N/A"}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
      {/* Add Referral Modal */}
      <CommonModal open={open} setOpen={setOpen} width={700}>
        <div className="container my-3">
          <div className="card shadow-sm p-4">
            <div className="card-header d-flex justify-content-between mb-4 bg-transparent border-0 p-0">
              <h4>Create New Referral</h4>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="row mb-3">
                <div className="col-md-6">
                  <label className="form-label referral-label fw-semibold">
                    Referral Type
                  </label>
                  <select
                    className="form-select"
                    name="referral_type"
                    value={formData.referral_type}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select type</option>
                    <option value="General">General</option>
                    <option value="Specialist">Specialist</option>
                  </select>

                  <label className="form-label referral-label fw-semibold mt-4">
                    Referred To
                  </label>
                  <select
                    className="form-select"
                    name="referred_to_doctor"
                    value={formData.referred_to_doctor}
                    onChange={handleChange}
                    required
                  >
                    {/* <option value="">Select doctor</option> */}
                    {doctor?.data?.data?.map((item, index) => (
                      <option value={item?.id} key={index}>
                        {item?.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-md-6">
                  <label className="form-label referral-label fw-semibold">
                    Reason for Referral
                  </label>
                  <textarea
                    className="form-control"
                    rows={5}
                    name="reason"
                    value={formData.reason}
                    placeholder="Enter detailed reason for referral"
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="row mb-3">
                <div className="col-md-6 mt-2">
                  <label className="form-label referral-label fw-semibold">
                    Priority Level
                  </label>
                  <div className="d-flex gap-3 mt-2">
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="radio"
                        name="priority_level"
                        value="Normal"
                        id="priorityNormal"
                        checked={formData.priority_level === "Normal"}
                        onChange={handleChange}
                      />
                      <label
                        className="form-check-label"
                        htmlFor="priorityNormal"
                      >
                        Normal
                      </label>
                    </div>
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="radio"
                        name="priority_level"
                        value="Urgent"
                        id="priorityUrgent"
                        checked={formData.priority_level === "Urgent"}
                        onChange={handleChange}
                      />
                      <label
                        className="form-check-label"
                        htmlFor="priorityUrgent"
                      >
                        Urgent
                      </label>
                    </div>
                  </div>
                </div>

                <div className="col-md-6">
                  <label className="form-label referral-label fw-semibold">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    name="preferred_date"
                    className="form-control"
                    value={formData.preferred_date}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="my-4">
                <label className="form-label referral-label fw-semibold">
                  Attach Documents
                </label>
                <div className="border referral-upload-area p-4 text-center">
                  <p className="mb-0 text-muted">
                    Drop files here or click to upload
                  </p>
                  <input
                    type="file"
                    name="documents"
                    className="form-control mt-2"
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="d-flex justify-content-end gap-2">
                <button
                  type="button"
                  className="btn"
                  onClick={handleCancel}
                  style={{ backgroundColor: "#b8b9b9", color: "#fff" }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn fw-semibold"
                  style={{ backgroundColor: "#4a90a4", color: "#fff" }}
                >
                  Create Referral
                </button>
              </div>
            </form>
          </div>
        </div>
      </CommonModal>
    </>
  );
};

export default Refferals;
