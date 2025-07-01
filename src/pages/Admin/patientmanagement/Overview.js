import React, { useState } from "react";
import History from "./History";
import Medication from "./Medication";
import OcularExamFinding from "./OcularExamFinding";
import AdditionalDiagnosis from "./AdditionalDiagnosis";
import Refferals from "./Refferals";
import { data, Link, useNavigate, useSearchParams } from "react-router-dom";
import { useGetPatientByIdQuery } from "../../../store/services/patientApi";
import Diagnosis from "./Diagnosis";
import DoctorNotes from "./DoctorNotes";
import imgpath from "../../../api/imagepath";
import { useGetPetMedicationByIdQuery } from "../../../store/services/petmedicationApi";
import {
	useCreateVisitMutation,
	useGetVisitsByPatientIdQuery,
} from "../../../store/services/visitApi";
import { goBack } from "../../../components/common/backbtn";
import CommonModal from "../../../components/common/modal";
import moment from "moment";
import { useUpdatePatientMutation } from "../../../store/services/authApi";
import { useGetAllMedicalRecordQuery } from "../../../store/services/historyApi";
import GeneratePDFButton from "../../../components/common/GeneratePDFButton";
const Overview = () => {
  const [param] = useSearchParams();
    const navigate = useNavigate();
  const patientId = param.get("patientId");
  const [visitModal, setVisitModal] = useState(null);
  const [note, setNote] = useState(null);
  const [showConsent, setShowConsent] = useState(false);
  const { data: getPatient } = useGetPatientByIdQuery(patientId, {
    skip: !patientId,
  });
  const { data: medication } = useGetPetMedicationByIdQuery(patientId, {
    skip: !patientId,
  });
  const { data: visit, isLoading: visitLoading } = useGetVisitsByPatientIdQuery(
    patientId,
    {
      skip: !patientId,
    }
  );
  console.log({ datasssss: medication?.data });

	const goToTab = (tabId) => {
		const tabTrigger = document.querySelector(
			`[data-bs-toggle="pill"][href="#${tabId}"]`
		);
		if (tabTrigger) {
			tabTrigger.click(); // triggers Bootstrap's tab behavior
		}
	};

	const [weightType, setWeightType] = useState("");

	const handleWeightChange = async (e) => {
		try {
			const payload = {
				pet_weight: wieght,
				weight_unit: weightType,
			};
			await updatePatient({ patientId, ...payload });
			setWieghtModal(false);
			setWieght("");
			setWeightType("");
			patientRefetch();
		} catch (error) {
			console.error("Failed to update weight", error);
		}
	};
	console.log({ getPatient: getPatient?.data });

	// Phone Number Formate
	const formatPhoneNumber = (number) => {
		if (!number) return "";
		const cleaned = number.replace(/\D/g, ""); // Remove non-digits
		const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
		if (match) {
			return `${match[1]}-${match[2]}-${match[3]}`;
		}
		return number; // return original if not 10 digits
	};

	const handleVisitSubmit = async () => {
		try {
			const payload = {
				patient_id: Number(patientId),
				visit_date: visitDate,
				visit_time: visitTime,
				type: visitType,
				reason: visitReason,
			};
			await createVisit(payload);
			setVisitModal(false);
			setVisitDate("");
			setVisitTime("");
			setVisitType("");
			setVisitReason("");
		} catch (error) {
			console.error("Failed to create visit", error);
		}
	};

	const handleEmergencyContact = async () => {
		try {
			const payload = {
				name: name,
				phone_number: phoneNumber,
			};
			await updatePatient({ patientId, ...payload });
			setEmgModal(false);
			setName("");
			setPhoneNumber("");
			patientRefetch();
		} catch (error) {
			console.error("Failed to add emergency contact", error);
		}
	};

	return (
		<>
			<div style={{ marginTop: "70px" }}>
				{/* Tabs and Modal Trigger */}
				<div className="pet-details-nav mb-4">
					<div className=" d-flex justify-content-between align-items-center">
						<h3 className="mb-0">Patient Details</h3>
						<div>
							{/* Trigger Modal */}
							<button
								onClick={() => setVisitModal(true)}
								className="btn me-2"
								style={{ backgroundColor: "#4a90a4", color: "#fff" }}
							>
								New Visit
							</button>
							{/* Back Button */}

							<button
								className="btn"
								style={{ backgroundColor: "#b8b9b9", color: "#fff" }}
								onClick={() => goBack()}
							>
								<i className="fa-solid fa-arrow-left" /> Back
							</button>
						</div>
					</div>
					{/* Tab Navigation */}
					<div className="d-flex flex-wrap mt-3">
						<ul className="nav nav-pills">
							<li className="nav-item">
								<a
									className="nav-link text-secondary active"
									data-bs-toggle="pill"
									href="#overview"
								>
									Overview
								</a>
							</li>
							<li className="nav-item">
								<a
									className="nav-link text-secondary"
									data-bs-toggle="pill"
									href="#history"
								>
									History
								</a>
							</li>
							<li className="nav-item">
								<a
									className="nav-link text-secondary"
									data-bs-toggle="pill"
									href="#ocularexamfinding"
								>
									Ocular Exam Findings
								</a>
							</li>
							<li className="nav-item">
								<a
									className="nav-link text-secondary"
									data-bs-toggle="pill"
									href="#additionaldiagnosis"
								>
									Additional Diagnostics
								</a>
							</li>
							<li className="nav-item">
								<a
									className="nav-link text-secondary"
									data-bs-toggle="pill"
									href="#diagnosis"
								>
									Diagnosis
								</a>
							</li>
							<li className="nav-item">
								<a
									className="nav-link text-secondary"
									data-bs-toggle="pill"
									href="#doctornotes"
								>
									Doctor’s Notes
								</a>
							</li>
							<li className="nav-item">
								<a
									className="nav-link text-secondary"
									data-bs-toggle="pill"
									href="#medications"
								>
									Medications
								</a>
							</li>

        <div class="tab-content">
          {/* overview Tab Content */}
          <div className="tab-pane fade show active" id="overview">
            <div className="row">
              {/* Left Column */}
              <div className="col-md-4">
                <div className="card">
                  {console.log("tt,getPatient?.data?", getPatient?.data)}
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
                    <br />
                    <button
                      type="button"
                      class="btn text-white mt-3"
                      data-bs-toggle="modal"
                      data-bs-target="#emergencymodal"
                      style={{ backgroundColor: "#4a90a4" }}
                    >
                      Add Emergency Contact
                    </button>
                  </div>
                  <hr />
                  <div className="pet-info mx-3">
                    <h6 className="mb-3">Pet Information</h6>
                    <div className="d-flex justify-content-between mb-2">
                      <span className="text-muted">Pet Name:</span>
                      <strong>{getPatient?.data?.pet_name}</strong>
                    </div>
                    <div className="d-flex justify-content-between mb-2">
                      <span className="text-muted">Pet Age:</span>
                      <strong> {getPatient?.data?.pet_age} years</strong>
                    </div>
                    <div className="d-flex justify-content-between mb-2">
                      <span className="text-muted">Pet Weight (initial):</span>
                      <strong>
                        {getPatient?.data?.pet_weight}
                        {/* {getPatient?.data?.weight_unit || " Kg"} */}
                      </strong>
                    </div>
                    <div className="d-flex justify-content-between mb-2">
                      <span className="text-muted">DOB:</span>
                      <strong>
                        {moment(getPatient?.data?.pet_dob).format("MM-DD-YYYY")}
                      </strong>
                    </div>
                    <div className="d-flex justify-content-between mb-2">
                      <span className="text-muted">Gender:</span>
                      <strong>{getPatient?.data?.pet_gender}</strong>
                    </div>
                    <div className="d-flex justify-content-between mb-2">
                      <span className="text-muted">Species:</span>
                      <strong>{getPatient?.data?.pet_species}</strong>
                    </div>
                    <div className="d-flex justify-content-between mb-2">
                      <span className="text-muted">Breed:</span>
                      <strong>{getPatient?.data?.pet_breed}</strong>
                    </div>
                    <div className="d-flex justify-content-between mb-2">
                      <span className="text-muted">Reproduction Status:</span>
                      <strong>
                        {getPatient?.data?.pet_reproduction_status}
                      </strong>
                    </div>
                  </div>
                  <hr />
                  <div className="mx-3 mb-3">
                    <h6 className="mb-3">Owner Information</h6>
                    <p className="d-flex justify-content-between">
                      <span className="text-muted">Owner Name:</span>
                      <strong>{getPatient?.data?.name}</strong>
                    </p>
                    <p className="d-flex justify-content-between">
                      <span className="text-muted">Owner number:</span>
                      <strong>{formatPhoneNumber(getPatient?.data?.phone_number)}</strong>
                    </p>
                    <p className="d-flex justify-content-between">
                      <span className="text-muted">Owner email address:</span>
                      <strong>{getPatient?.data?.email}</strong>
                    </p>
                    <p className="d-flex justify-content-between">
                      <span className="text-muted">Owner mailing address:</span>
                      <strong>17829 Murdock Cir, Port Charlotte, FL 33948</strong>
                    </p>
                  </div>
                  <hr />
                  <div className="accordion" id="vetAccordion">
                    <div className="accordion-item">
                      <h2 className="accordion-header" id="vetHeading">
                        <button
                          className="accordion-button fw-semibold"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#vetCollapse"
                        >
                          Primary Veterinarian Information
                        </button>
                      </h2>
                      <div
                        id="vetCollapse"
                        className="accordion-collapse collapse show"
                        data-bs-parent="#vetAccordion"
                      >
                        <div className="accordion-body">
                          <p className="d-flex justify-content-between">
                            <span className="text-muted">Office name:</span>
                            <strong>
                              {getPatient?.data?.primarly_doctor_name}
                            </strong>
                          </p>
                          <p className="d-flex justify-content-between">
                            <span className="text-muted">
                              Office email address:
                            </span>
                            <strong>
                              {getPatient?.data?.primarly_doctor_email}
                            </strong>
                          </p>
                          <p className="d-flex justify-content-between">
                            <span className="text-muted">
                              Office mailing address:
                            </span>
                            <strong>
                              17829 Murdock Cir, Port Charlotte, FL 33948
                            </strong>
                          </p>
                        </div>
                      </div>
                    </div>

                    <div class="accordion-item mt-3">
                      <h2 class="accordion-header" id="headingTwo">
                        <button
                          class="accordion-button collapsed"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#collapseTwo"
                          aria-expanded="false"
                          aria-controls="collapseTwo"
                        >
                          Secondary Veterinarian Information
                        </button>
                      </h2>
                      <div
                        id="collapseTwo"
                        class="accordion-collapse collapse"
                        aria-labelledby="headingTwo"
                        data-bs-parent="#accordionExample"
                      >
                        <div className="accordion-body">
                          <p className="d-flex justify-content-between">
                            <span className="text-muted">Office name:</span>
                            <strong>Dr. Emily Smith</strong>
                          </p>
                          <p className="d-flex justify-content-between">
                            <span className="text-muted">
                              Veterinarian name:
                            </span>
                            <strong>Dr. Emily Smith</strong>
                          </p>
                          <p className="d-flex justify-content-between">
                            <span className="text-muted">
                              Office email address:
                            </span>
                            <strong>emily@gmail.com</strong>
                          </p>
                          <p className="d-flex justify-content-between">
                            <span className="text-muted">
                              Office mailing address:
                            </span>
                            <strong>17829 Murdock Cir, Port Charlotte, FL 33948</strong>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Right Column */}
              <div className="col-md-8">
                {/* Quick Actions */}
                <div className="card mb-4">
                  <div className="card-body">
                    <h6 className="card-title mb-4">Quick Actions</h6>
                    <div className="pet-details-action-grid">
                      <Link
                        to="/admin/appointment"
                        routerlink="/admin/appointment"
                        className="pet-details-action-card pet-details-action-blue"
                      >
                        <div className="pet-details-action-icon">
                          <i className="bi bi-calendar-plus-fill" />
                        </div>
                        <div>Schedule Appointment</div>
                      </Link>
                      <a
                        className="pet-details-action-card pet-details-action-green"
                        style={{ cursor: "pointer" }}
                        onClick={() => setNote(true)}
                      >
                        <div className="pet-details-action-icon">
                          <i className="bi bi-journal-plus" />
                        </div>
                        <div>Add Medical Note</div>
                      </a>
                      <a
                        className="pet-details-action-card pet-details-action-purple"
                        style={{ cursor: "pointer" }}
                        onClick={() => goToTab("medications")}
                      >
                        <div className="pet-details-action-icon">
                          <i className="bi bi-file-medical" />
                        </div>
                        <div>Prescription</div>
                      </a>
                      <Link
                        to="/admin/laboratory-management"
                        routerlink="/admin/laboratory_mangement"
                        className="pet-details-action-card pet-details-action-yellow"
                      >
                        <div className="pet-details-action-icon">
                          <i className="bi bi-file-earmark-text" />
                        </div>
                        <div>Request Lab Test</div>
                      </Link>
                      <a
                        routerlink="/admin/comminucation"
                        className="pet-details-action-card pet-details-action-red"
                        data-bs-toggle="modal"
                        data-bs-target="#showemergencymodal"
                        style={{ cursor: "pointer" }}
                      >
                        <div className="pet-details-action-icon">
                          <i className="fa-solid fa-truck-medical" />
                        </div>
                        <div>Emergency Contact</div>
                      </a>
                      <a
                        className="pet-details-action-card pet-details-action-history"
                        style={{ cursor: "pointer" }}
                        onClick={() => goToTab("history")}
                      >
                        <div className="pet-details-action-icon">
                          <i className="fa-solid fa-clock-rotate-left" />
                        </div>
                        <div>View History</div>
                      </a>
                      <a
                        className="pet-details-action-card pet-details-action-records"
                        style={{ cursor: "pointer" }}
                      >
                        <div className="pet-details-action-icon">
                          <i className="fa-solid fa-share-nodes" />
                        </div>
                        <div>Share Records</div>
                      </a>
                       <a
      className="pet-details-action-card pet-details-action-cyan"
      style={{ cursor: "pointer" }}
      onClick={() => navigate(`/admin/print-history/${patientId}`)}
    >
      <div className="pet-details-action-icon">
        <i className="fa-solid fa-print" />
      </div>
      <div>Print Report</div>
    </a>
                      <a
                        className="pet-details-action-card pet-details-action-cyan"
                        style={{ cursor: "pointer" }}
                        data-bs-toggle="modal"
                        data-bs-target="#weightModal"
                      >
                        <div className="pet-details-action-icon">
                          <i class="fa-solid fa-weight-scale"></i>
                        </div>
                        <div>Weight</div>
                      </a>
                    </div>
                  </div>
                </div>

										<div class="accordion-item mt-3">
											<h2 class="accordion-header" id="headingTwo">
												<button
													class="accordion-button collapsed"
													type="button"
													data-bs-toggle="collapse"
													data-bs-target="#collapseTwo"
													aria-expanded="false"
													aria-controls="collapseTwo"
												>
													Secondary Veterinarian Information
												</button>
											</h2>
											<div
												id="collapseTwo"
												class="accordion-collapse collapse"
												aria-labelledby="headingTwo"
												data-bs-parent="#accordionExample"
											>
												<div className="accordion-body">
													<p className="d-flex justify-content-between">
														<span className="text-muted">Office name:</span>
														<strong>Dr. Emily Smith</strong>
													</p>
													<p className="d-flex justify-content-between">
														<span className="text-muted">
															Veterinarian name:
														</span>
														<strong>Dr. Emily Smith</strong>
													</p>
													<p className="d-flex justify-content-between">
														<span className="text-muted">
															Office email address:
														</span>
														<strong>emily@gmail.com</strong>
													</p>
													<p className="d-flex justify-content-between">
														<span className="text-muted">
															Office mailing address:
														</span>
														<strong>
															17829 Murdock Cir, Port Charlotte, FL 33948
														</strong>
													</p>
												</div>
											</div>
										</div>
									</div>
								</div>
							</div>
							{/* Right Column */}
							<div className="col-md-8">
								{/* Quick Actions */}
								<div className="card mb-4">
									<div className="card-body">
										<h6 className="card-title mb-4">Quick Actions</h6>
										<div className="pet-details-action-grid">
											<Link
												to="/admin/appointment"
												routerlink="/admin/appointment"
												className="pet-details-action-card pet-details-action-blue"
											>
												<div className="pet-details-action-icon">
													<i className="bi bi-calendar-plus-fill" />
												</div>
												<div>Schedule Appointment</div>
											</Link>
											<a
												className="pet-details-action-card pet-details-action-green"
												style={{ cursor: "pointer" }}
												onClick={() => setNote(true)}
											>
												<div className="pet-details-action-icon">
													<i className="bi bi-journal-plus" />
												</div>
												<div>Add Medical Note</div>
											</a>
											<a
												className="pet-details-action-card pet-details-action-purple"
												style={{ cursor: "pointer" }}
												onClick={() => goToTab("medications")}
											>
												<div className="pet-details-action-icon">
													<i className="bi bi-file-medical" />
												</div>
												<div>Prescription</div>
											</a>
											<Link
												to="/admin/laboratory-management"
												routerlink="/admin/laboratory_mangement"
												className="pet-details-action-card pet-details-action-yellow"
											>
												<div className="pet-details-action-icon">
													<i className="bi bi-file-earmark-text" />
												</div>
												<div>Request Lab Test</div>
											</Link>
											<a
												routerlink="/admin/comminucation"
												className="pet-details-action-card pet-details-action-red"
												onClick={() => setEmgModal(true)}
												style={{ cursor: "pointer" }}
											>
												<div className="pet-details-action-icon">
													<i className="fa-solid fa-truck-medical" />
												</div>
												<div>Emergency Contact</div>
											</a>
											<a
												className="pet-details-action-card pet-details-action-history"
												style={{ cursor: "pointer" }}
												onClick={() => goToTab("history")}
											>
												<div className="pet-details-action-icon">
													<i className="fa-solid fa-clock-rotate-left" />
												</div>
												<div>View History</div>
											</a>
											<a
												className="pet-details-action-card pet-details-action-records"
												style={{ cursor: "pointer" }}
											>
												<div className="pet-details-action-icon">
													<i className="fa-solid fa-share-nodes" />
												</div>
												<div>Share Records</div>
											</a>
											<a
												className="pet-details-action-card pet-details-action-cyan"
												style={{ cursor: "pointer" }}
												onClick={() => setPrintModal(true)}
											>
												<div className="pet-details-action-icon">
													<i className="fa-solid fa-print" />
												</div>
												<div>Print Report</div>
											</a>
											<a
												className="pet-details-action-card pet-details-action-cyan"
												style={{ cursor: "pointer" }}
												onClick={() => setWieghtModal(true)}
											>
												<div className="pet-details-action-icon">
													<i class="fa-solid fa-weight-scale"></i>
												</div>
												<div>Weight</div>
											</a>
										</div>
									</div>
								</div>

								{/* <!-- Modal --> */}
								<CommonModal
									open={wieghtModal}
									setOpen={setWieghtModal}
									width={500}
								>
									<h5 class="modal-title" id="exampleModalLabel">
										Change Weight
									</h5>
									<div class="modal-body">
										<label className="form-label">Pet Weight</label>
										<select
											className="form-select"
											name="pet_weight_type"
											required
											onChange={(e) => setWeightType(e.target.value)}
											value={weightType}
										>
											<option value="">Select Weight</option>
											<option value="Kg">Kg</option>
											<option value="Pound">Pound</option>
										</select>

										{/* Conditional Input Field */}
										{weightType && (
											<div className="mt-3">
												<label>Enter Weight ({weightType})</label>
												<input
													type="number"
													className="form-control"
													placeholder={`Enter weight in ${weightType}`}
													required
													value={wieght}
													onChange={(e) => setWieght(e.target.value)}
												/>
											</div>
										)}
									</div>
									<button
										type="button"
										class="btn text-white"
										onClick={handleWeightChange}
										style={{ backgroundColor: "#4a90a4" }}
									>
										Change
									</button>
								</CommonModal>

								{/* Medical History */}
								<div className="card p-3">
									<h6 className="fw-bold mb-3">Medical History</h6>

									{medication?.data?.map((item, index) => (
										<div key={index}>
											<h6 className="fw-semibold">{item?.medication_name}</h6>
											<p>{`${item?.dosage} Dosage, ${item?.duration} Times ${item?.frequency}`}</p>
											<hr />
										</div>
									))}
								</div>
								{/* Recent Visits */}
								<div className="card p-3 mt-4">
									<h6 className="fw-bold mb-3">Recent Visits</h6>
									{visitLoading
										? "Loading..."
										: visit?.data?.data?.map((item, index) => (
											<div
												className="bg-light p-3 rounded mb-3"
												index={index}
											>
												<div className="d-flex justify-content-between">
													<strong>General Checkup</strong>
													<small className="text-muted">{`${item?.visit_date}, ${item?.visit_time} `}</small>
												</div>
												<hr />
												<p className="text-muted mb-1">Visit ID:{item?.id}</p>
												<p className="text-muted mb-1">Type: {item?.type}</p>
												<p>
													<strong>Notes:</strong> {item?.reason}
												</p>
											</div>
										))}
								</div>
							</div>
						</div>
					</div>

					{/* Historic Diagnosis Tab Content */}
					<div className="tab-pane fade" id="history">
						<History />
					</div>

					{/* Medications Tab Content */}
					<div className="tab-pane fade" id="medications">
						<Medication />
					</div>

					{/* OcularExamFinding Tabs Content */}
					<div className="tab-pane fade" id="ocularexamfinding">
						<OcularExamFinding />
					</div>

					{/* Pet Information Tab Content */}
					<div className="tab-pane fade" id="additionaldiagnosis">
						<AdditionalDiagnosis />
					</div>

					{/* Diagnosis Tab Content */}
					<div className="tab-pane fade" id="diagnosis">
						<Diagnosis />
					</div>

					{/* Doctor Notes Tab Content */}
					<div className="tab-pane fade" id="doctornotes">
						<DoctorNotes />
					</div>

					{/* Recheck Recommendations Tab Content */}
					<div className="tab-pane fade" id="referrals">
						<Refferals />
					</div>
				</div>

				{/* Modal */}
				<CommonModal open={visitModal} setOpen={setVisitModal} width={600}>
					<h1 className="modal-title fs-5 mb-2" id="exampleModalLabel">
						Add New Visit
					</h1>

					<div className="row">
						<div className="col-md-6">
							<label htmlFor="visitDate" className="mb-2">
								Visit Date
							</label>
							<input
								type="date"
								className="form-control"
								value={visitDate}
								onChange={(e) => setVisitDate(e.target.value)}
							/>
						</div>
						<div className="col-md-6">
							<label htmlFor="visitTime" className="mb-2">
								Visit Time
							</label>
							<input
								type="time"
								className="form-control"
								value={visitTime}
								onChange={(e) => setVisitTime(e.target.value)}
							/>
						</div>
					</div>

					<div className="row mt-2">
						<div className="col-md-6">
							<label htmlFor="visitType" className="mb-2">
								Visit Type
							</label>
							<input
								type="text"
								className="form-control"
								value={visitType}
								onChange={(e) => setVisitType(e.target.value)}
								placeholder="e.g. General Checkup, Emergency, etc."
							/>
						</div>
						<div className="col-md-6">
							<label htmlFor="visitReason" className="mb-2">
								Visit Reason
							</label>
							<textarea
								className="form-control"
								value={visitReason}
								onChange={(e) => setVisitReason(e.target.value)}
								placeholder="Describe the reason for the visit"
								rows={3}
							/>
						</div>
					</div>

					<div className="row mt-2">
						<div className="col-md-12">
							<div className="form-check">
								<input
									className="form-check-input"
									type="checkbox"
									id="consentCheckbox"
									checked={showConsent}
									onChange={() => setShowConsent(!showConsent)}
								/>
								<label className="form-check-label" htmlFor="consentCheckbox">
									Include Consent Form
								</label>
							</div>
						</div>
					</div>

					{showConsent && (
						<div className="container bg-white p-5 shadow rounded">
							<div className="d-flex justify-content-center">
								<img
									src="https://i.ibb.co/Xk758LS2/Visionary-Vet-Services-Logo-Black.png"
									alt=""
									width="150px"
								/>
							</div>
							<h2 className="text-center mb-5">Veterinary Consent Form</h2>
							{/* Clinic Info */}
							<div className="mb-4">
								<p>
									<strong>Clinic Name:</strong> Visionary Vet Hospital
								</p>
								<p>
									<strong>Email:</strong> medicalrecords@visionaryvet.com
								</p>
							</div>
							{/* Owner & Pet Info */}
							<h5 className="mb-3">Owner &amp; Patient Information</h5>
							<div className="row g-3">
								<div className="col-md-6">
									<label className="form-label">Owner’s Full Name</label>
									<input
										type="text"
										className="form-control"
										placeholder="Enter owner name"
									/>
								</div>
								<div className="col-md-6">
									<label className="form-label">Phone Number</label>
									<input
										type="tel"
										className="form-control"
										placeholder="123-456-7890"
									/>
								</div>
								<div className="col-md-6">
									<label className="form-label">Pet’s Name</label>
									<input type="text" className="form-control" />
								</div>
								<div className="col-md-6">
									<label className="form-label">Species / Breed</label>
									<input type="text" className="form-control" />
								</div>
								<div className="col-md-6">
									<label className="form-label">Age / DOB</label>
									<input
										type="text"
										className="form-control"
										placeholder="MM/DD/YYYY"
									/>
								</div>
								<div className="col-md-6">
									<label className="form-label">Sex</label>
									<select className="form-select">
										<option>Male</option>
										<option>Female</option>
										<option>Neutered</option>
										<option>Spayed</option>
									</select>
								</div>
							</div>
							{/* Procedure */}
							<hr className="my-4" />
							<h5>Scheduled Procedure</h5>
							<textarea
								className="form-control mb-3"
								rows={3}
								placeholder="Describe the procedure(s)"
								defaultValue={""}
							/>
							<div className="row g-3">
								<div className="col-md-4">
									<label className="form-label">Procedure Date</label>
									<input type="date" className="form-control" />
								</div>
								<div className="col-md-4">
									<label className="form-label">Attending Veterinarian</label>
									<input type="text" className="form-control" />
								</div>
								<div className="col-md-4">
									<label className="form-label">Estimated Discharge</label>
									<input type="text" className="form-control" />
								</div>
							</div>
							{/* Risks */}
							<hr className="my-4" />
							<h5>Risks &amp; Authorization</h5>
							<p>
								I authorize the veterinarian and staff of Visionary Vet Hospital
								to perform the described procedure(s). I understand the risks of
								anesthesia, unforeseen conditions, and agree to pain management
								and emergency actions as necessary.
							</p>
							{/* Options */}
							<div className="form-check mb-2">
								<input
									className="form-check-input"
									type="checkbox"
									id="bloodwork"
								/>
								<label className="form-check-label" htmlFor="bloodwork">
									Pre-surgical bloodwork approved
								</label>
							</div>
							<div className="form-check mb-2">
								<input
									className="form-check-input"
									type="checkbox"
									id="fluids"
								/>
								<label className="form-check-label" htmlFor="fluids">
									IV fluids approved
								</label>
							</div>
							{/* Add-ons */}
							<h6 className="mt-4">Additional Services</h6>
							<div className="row">
								<div className="col-md-3">
									<div className="form-check">
										<input
											className="form-check-input"
											type="checkbox"
											id="chip"
										/>
										<label className="form-check-label" htmlFor="chip">
											Microchip
										</label>
									</div>
								</div>
								<div className="col-md-3">
									<div className="form-check">
										<input
											className="form-check-input"
											type="checkbox"
											id="nails"
										/>
										<label className="form-check-label" htmlFor="nails">
											Nail Trim
										</label>
									</div>
								</div>
								<div className="col-md-3">
									<div className="form-check">
										<input
											className="form-check-input"
											type="checkbox"
											id="ears"
										/>
										<label className="form-check-label" htmlFor="ears">
											Ear Cleaning
										</label>
									</div>
								</div>
							</div>
							{/* CPR */}
							<hr className="my-4" />
							<h5>Emergency CPR Instructions</h5>
							<div className="form-check mb-2">
								<input
									className="form-check-input"
									type="radio"
									name="cpr"
									id="cprYes"
								/>
								<label className="form-check-label" htmlFor="cprYes">
									Perform CPR if needed (additional cost may apply)
								</label>
							</div>
							<div className="form-check mb-2">
								<input
									className="form-check-input"
									type="radio"
									name="cpr"
									id="cprNo"
								/>
								<label className="form-check-label" htmlFor="cprNo">
									Do not perform CPR
								</label>
							</div>
							{/* Signature */}
							<hr className="my-4" />
							<h5>Consent &amp; Signature</h5>
							<div className="mb-3">
								<label className="form-label">Owner/Agent Signature</label>
								<input
									type="text"
									className="form-control"
									placeholder="Type full name as digital signature"
								/>
							</div>
							<div className="mb-3">
								<label className="form-label">Date</label>
								<input type="date" className="form-control" />
							</div>
							{/* Emergency Contact */}
							<h5 className="mt-4">Emergency Contact During Procedure</h5>
							<div className="row g-3">
								<div className="col-md-6">
									<label className="form-label">Name</label>
									<input type="text" className="form-control" />
								</div>
								<div className="col-md-6">
									<label className="form-label">Phone</label>
									<input type="tel" className="form-control" />
								</div>
							</div>
							{/* Submit */}
							<div className="text-center mt-5">
								<button
									className="btn text-white px-4"
									style={{ backgroundColor: "#4a90a4" }}
								>
									Submit Consent
								</button>
								<button
									className="btn text-white ms-2 px-4"
									style={{ backgroundColor: "#b8b9b9" }}
								>
									Download as PDF
								</button>
							</div>
						</div>
					)}

					<div className="mt-3 text-end">
						<button
							className="btn"
							style={{ backgroundColor: "#4a90a4", color: "#fff" }}
							onClick={() => handleVisitSubmit()}
						>
							Save changes
						</button>
					</div>
				</CommonModal>

				<CommonModal open={note} setOpen={setNote} width={600}>
					<h5 className="mb-3">Medical Note</h5>

					<div className="mb-3">
						<label className="form-label">Date</label>
						<input type="date" name="date" className="form-control" />
					</div>

					<div className="mb-3">
						<label className="form-label">Diagnosis</label>
						<input type="text" name="diagnosis" className="form-control" />
					</div>

					<div className="mb-3">
						<label className="form-label">Treatment</label>
						<textarea
							name="treatment"
							className="form-control"
							rows={3}
						></textarea>
					</div>

					<div className="mb-3">
						<label className="form-label">Follow-Up Instructions</label>
						<textarea
							name="followUp"
							className="form-control"
							rows={2}
						></textarea>
					</div>

					<div className="mb-3">
						<label className="form-label">Additional Notes</label>
						<textarea name="notes" className="form-control" rows={3}></textarea>
					</div>

					<div className="text-end">
						<button type="submit" className="btn btn-primary">
							Save Note
						</button>
					</div>
				</CommonModal>

				{/* <!--Emergency Modal --> */}
				<div
					class="modal fade"
					id="emergencymodal"
					tabindex="-1"
					aria-labelledby="exampleModalLabel"
					aria-hidden="true"
				>
					<div class="modal-dialog modal-dialog-centered">
						<div class="modal-content">
							<div class="modal-header">
								<h5 class="modal-title" id="exampleModalLabel">
									Add Emergency Contact
								</h5>
								<button
									type="button"
									class="btn-close"
									data-bs-dismiss="modal"
									aria-label="Close"
								></button>
							</div>
							<div class="modal-body">
								<form>
									<div class="mb-3">
										<label for="exampleInputEmail1" class="form-label">
											First name
										</label>
										<input
											type="text"
											class="form-control"
											id="exampleInputEmail1"
											aria-describedby="emailHelp"
										/>
									</div>
									<div class="mb-3">
										<label for="exampleInputEmail1" class="form-label">
											Last name
										</label>
										<input
											type="text"
											class="form-control"
											id="exampleInputEmail1"
											aria-describedby="emailHelp"
										/>
									</div>
									<div class="mb-3">
										<label for="exampleInputEmail1" class="form-label">
											Cell phone number
										</label>
										<input
											type="tel"
											class="form-control"
											id="exampleInputEmail1"
											aria-describedby="emailHelp"
										/>
									</div>
									<div class="mb-3">
										<label for="exampleInputEmail1" class="form-label">
											Secondary number
										</label>
										<input
											type="tel"
											class="form-control"
											id="exampleInputEmail1"
											aria-describedby="emailHelp"
										/>
									</div>
									<div className="d-flex justify-content-end">
										<button
											type="button"
											class="btn text-white me-3"
											data-bs-dismiss="modal"
											style={{ backgroundColor: "#b8b9b9" }}
										>
											Close
										</button>
										<button
											type="submit"
											class="btn text-white"
											style={{ backgroundColor: "#4a90a4" }}
										>
											Add
										</button>
									</div>
								</form>
							</div>
						</div>
					</div>
				</div>

				{/* <!--Show Emergency Modal --> */}
				<CommonModal open={emgModal} setOpen={setEmgModal} width={500}>
					<h5 class="modal-title" id="exampleModalLabel">
						Emergency Contact
					</h5>
					<div className="mb-3">
						<label className="form-label">Name</label>
						<input
							type="text"
							className="form-control"
							value={name}
							onChange={(e) => setName(e.target.value)}
							placeholder="Enter your name"
							required
						/>
					</div>

					<div className="mb-3">
						<label className="form-label">Phone Number</label>
						<input
							type="tel"
							className="form-control"
							value={phoneNumber}
							onChange={(e) => setPhoneNumber(e.target.value)}
							placeholder="Enter phone number"
							required
						/>
					</div>

					<button
						type="submit"
						className="btn btn-primary"
						onClick={() => handleEmergencyContact()}
					>
						{isUpdating ? "Submiting..." : "Submit"}
					</button>
				</CommonModal>

				{/* print modal */}

				<CommonModal open={printModal} setOpen={setPrintModal} width={500}  >
					<h3 className="text-center mb-4" >DownLoad Patient Medical History</h3>
					<GeneratePDFButton patientData={history?.data} />
				</CommonModal>
			</div>
		</>
	);
};

export default Overview;
