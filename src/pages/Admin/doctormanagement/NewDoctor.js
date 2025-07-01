import React, { useRef,useEffect } from "react";
import { Link ,useNavigate,useParams} from "react-router-dom";
import { useCreateDoctorMutation, useEditDoctorMutation } from "../../../store/services/authApi";
import {useGetDoctorByIdQuery} from "../../../store/services/doctorApi";
import imgpath from "../../../api/imagepath";

const NewDoctor = () => {
  const { id } = useParams();
  const isEditMode = Boolean(id);
  const formRef = useRef(null);
  const navigate = useNavigate();
  const [createDoctor, { isLoading, isError, isSuccess }] = useCreateDoctorMutation();
  const [editDoctor] = useEditDoctorMutation();
  const { data: doctorData} = useGetDoctorByIdQuery(id);

  
  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = formRef.current;
    const formData = new FormData(form);

    const workingDays = Array.from(
      form.querySelectorAll('input[type="checkbox"]:checked')
    ).map((checkbox) => checkbox.value);

    formData.set("working_days", JSON.stringify(workingDays));

    try {
      if (isEditMode) {
        await editDoctor({ id, body: formData }).unwrap();
        alert("Doctor updated successfully!");
      } else {
        await createDoctor(formData).unwrap();
        alert("Doctor registered successfully!");
      }

      form.reset();
      navigate("/admin/doctor-management");
    } catch (error) {
      console.error("Form submission failed:", error);
      alert("Something went wrong.");
    }
  };

  //to prefilled form data on edit

useEffect(() => {
  if (isEditMode && doctorData && formRef.current) {
    const form = formRef.current;
    const doctor = doctorData.data.data[0]; // ✅ Actual doctor object
  console.log(doctor);
    if (!doctor) return;

    // Prefill standard fields
    Object.entries(doctor).forEach(([key, value]) => {
      const field = form.elements.namedItem(key);

      if (!field || value == null) return;

      if (field.type === "checkbox") {
        return;
      } else if (field.type === "select-one") {
        field.value = value;
      }else if (field.type === "file") {
        return;
      } else {
        field.value = value;
      }
    });

    // ✅ Populate working_days checkboxes
    const workingDaysArray = JSON.parse(doctor.working_days || "[]");

    const checkboxes = form.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach((checkbox) => {
      checkbox.checked = workingDaysArray.includes(checkbox.value);
    });
  }
}, [isEditMode, doctorData]);


  return (
    <div className="container py-4 my-5">
      <div className="bg-white rounded border p-4">
        <div className="doctor-header d-flex justify-content-between">
          <div className="justify-content-center">
            <h4 className="fw-bold mb-1">
              <i className="fa-solid fa-paw me-2" /> New Doctors Information
            </h4>
            <p className="text-center mb-4">
              Enter details to create new veterinary doctor profiles
            </p>
          </div>
          <Link to="/admin/doctor-management" onclick="goBack()">
            <button
              className="btn btn-outline-dark"
              style={{
                height: "fit-content",
                backgroundColor: "#b8b9b9",
                border: "none",
                color: "#fff",
              }}
            >
              <i className="fa-solid fa-arrow-left me-2" />
              Back
            </button>
          </Link>
        </div>
        <form
          id="doctorForm"
          ref={formRef}
          onSubmit={handleSubmit}
          encType="multipart/form-data"
        >
          {/* Personal Information */}
          <h5 className="fw-bold my-3">Personal Information</h5>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label fw-semibold mb-1">Full Name</label>
              <input type="text" className="form-control" name="name" />
            </div>
            <div className="col-md-6">
              <label className="form-label fw-semibold mb-1">
                Date of Birth
              </label>
              <input
                type="date"
                name="date_of_birth"
                className="form-control"
              />
            </div>
            <div className="col-md-6">
              <label className="form-label fw-semibold mb-1">Gender</label>
              <select name="gender" className="form-select">
                <option>Select Gender</option>
                <option>Male</option>
                <option selected="">Female</option>
                <option>Other</option>
              </select>
            </div>
            <div className="col-md-6">
              <label className="form-label fw-semibold mb-1">
                Contact Number
              </label>
              <input
                type="text"
                name="phone_Number"
                className="form-control"
                pattern="^[0-9]{10}$"
              />
            </div>
            <div className="col-6 mb-3">
              <label className="form-label fw-semibold mb-1">
                Email Address
              </label>
              <input type="email" name="email" className="form-control" />
            </div>
            <div className="col-6">
              <label className="form-label fw-semibold mb-1">Password</label>
              <input
                type="password"
                name="password"
                className="form-control"
                placeholder=""
              />
            </div>

            <div className="col-6 mb-3">
              <label className="form-label fw-semibold mb-1">
                City
              </label>
              <input type="text" name="city" className="form-control" />
            </div>
             <div className="col-6 mb-3">
              <label className="form-label fw-semibold mb-1">
                Address
              </label>
              <input type="text" name="address" className="form-control" />
            </div>
             <div className="col-6 mb-3">
              <label className="form-label fw-semibold mb-1">
               State
              </label>
              <input type="state" name="state" className="form-control" />
            </div>
             <div className="col-6 mb-3">
              <label className="form-label fw-semibold mb-1">
                Zip Code
              </label>
              <input type="text" name="zip_code" className="form-control" />
            </div>
            {/* Profile Upload */}
            <div className="col-12">
              <label className="form-label fw-semibold mb-1">Profile Photo</label>
              <div className="d-flex align-items-center gap-3">
                {isEditMode && doctorData?.data?.data[0]?.profile_photo && (
                  <img
                    src={`${imgpath}${doctorData.data.data[0].profile_photo}`}
                    alt="Doctor"
                    style={{ width: 50, height: 50, borderRadius: "50%", objectFit: "cover" }}
                  />
                )}
                <input
                  type="file"
                  name="profile_photo"
                  id="staff-photo"
                  accept="image/*"
                  className="form-control"
                />
              </div>
            </div>
          </div>
          {/* Professional Details */}
          <h5 className="fw-bold mt-5 mb-3">Professional Details</h5>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label fw-semibold mb-1">
                Medical License Number
              </label>
              <input
                type="text"
                name="license_number"
                className="form-control"
              />
            </div>
            <div className="col-md-6">
              <label className="form-label fw-semibold mb-1">
                Specialization
              </label>
              <select className="form-select" name="specialization">
                <option>Select Specialization</option>
                <option selected="">Small Animal Medicine</option>
                <option>Large Animal Medicine</option>
                <option>Surgeon</option>
              </select>
            </div>
            <div className="col-md-6">
              <label className="form-label fw-semibold mb-1">
                Years of Experience
              </label>
              <input
                type="text"
                className="form-control"
                name="experience_years"
              />
            </div>
            <div className="col-md-6">
              <label className="form-label fw-semibold mb-1">
                Current Veterinary Clinic/Hospital
              </label>
              <input type="text" className="form-control" name="clinic_name" />
            </div>
            <div className="col-12">
              <label className="form-label fw-semibold mb-1">
                Veterinary Education &amp; Qualifications
              </label>
              <textarea
                className="form-control"
                rows={3}
                name="qualifications"
                placeholder=""
              />
            </div>
          </div>
          {/* Schedule Information */}
          <h5 className="fw-bold mb-3 my-3">Schedule Information</h5>
          <div className="mb-2">Working Days</div>
          <div className="row g-2 mb-3">
            <div className="col-md-3 col-3">
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  defaultValue="Monday"
                  defaultChecked=""
                />
                <label className="form-check-label">Monday</label>
              </div>
            </div>
            <div className="col-md-3 col-3">
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  defaultValue="Tuesday"
                  defaultChecked=""
                />
                <label className="form-check-label">Tuesday</label>
              </div>
            </div>
            <div className="col-md-3 col-3">
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  defaultValue="Wednesday"
                  defaultChecked=""
                />
                <label className="form-check-label">Wednesday</label>
              </div>
            </div>
            <div className="col-md-3 col-3">
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  defaultValue="Thursday"
                  defaultChecked=""
                />
                <label className="form-check-label">Thursday</label>
              </div>
            </div>
            <div className="col-md-3 col-3">
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  defaultValue="Friday"
                  defaultChecked=""
                />
                <label className="form-check-label">Friday</label>
              </div>
            </div>
            <div className="col-md-3 col-3">
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  defaultValue="Saturday"
                />
                <label className="form-check-label">Saturday</label>
              </div>
            </div>
            <div className="col-md-3 col-3">
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  defaultValue="Sunday"
                />
                <label className="form-check-label">Sunday</label>
              </div>
            </div>
          </div>
          <div className="row g-3 mb-4">
            <label className="col-md-12 fw-semibold mb-1">
              Consultation Hours
            </label>
            <div className="col-md-4">
              <input
                type="time"
                className="form-control"
                name="consultation_start"
                placeholder="Start Time"
              />
            </div>
            <div className="col-md-4">
              <input
                type="time"
                className="form-control"
                name="consultation_end"
                placeholder="End Time"
              />
            </div>
          </div>
          {/* Additional Information */}
          <h5 className="fw-bold mb-3">Additional Information</h5>
          <div className="row g-3 mb-3">
            <div className="col-md-4">
              <label className="form-label fw-semibold mb-1">
                Animals/Species Treated
              </label>
              <input
                type="text"
                className="form-control"
                name="species_treated"
              />
            </div>
            <div className="col-md-4">
              <label className="form-label fw-semibold mb-1">Department</label>
              <input type="text" className="form-control" name="department" />
            </div>
            <div className="col-md-4">
              <label className="form-label fw-semibold mb-1">
                Consultation Fees
              </label>
              <div className="input-group">
                <span className="input-group-text">$</span>
                <input
                  type="number"
                  className="form-control"
                  name="consultation_fee"
                />
              </div>
            </div>
          </div>
          <div className="mb-4">
            <label className="form-label fw-semibold mb-1">
              Brief Bio/Description
            </label>
            <textarea
              className="form-control"
              placeholder=""
              name="bio"
              rows={3}
            />
          </div>
          {/* Document Upload */}
          <h5 className="fw-bold mb-3">Document Upload</h5>
          <div className="mb-4 border border-dashed p-4 text-center">
            <p className="mb-1 fw-semibold">Medical License</p>
            <input
              type="file"
              name="medical_license_document"
              className="form-control"
            />
            <small className="text-muted">PDF, PNG, JPG up to 10MB</small>
          </div>
          <div className="mb-4 border border-dashed p-4 text-center">
            <p className="mb-1 fw-semibold">Certificates</p>
            <input type="file" name="certificates" className="form-control" />
            <small className="text-muted">PDF, PNG, JPG up to 10MB</small>
          </div>
          {/* Buttons */}
          <div className="d-flex justify-content-end gap-2">
            <button
              type="button"
              className="btn btn-outline-dark"
              onClick={() => formRef.current.reset()}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn"
              style={{ background: "#4a90a4", color: "#fff" }}
              disabled={isLoading}
            >
              {isLoading ? "Submitting..." : "Submit Registration"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewDoctor;
