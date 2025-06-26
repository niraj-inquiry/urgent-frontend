import React from 'react'
import "../style/login.css"

const AdminAppointment = () => {
	return (
		<>
			<div class="container">
				<div class="appointment-header d-flex justify-content-between mb-3 mt-3">
					<h4>Book Appointment</h4>
					<div class="me-3 d-flex align-items-center">
						<img src="https://i.ibb.co/nqgpZFJc/download.jpg" alt="Patient" width="40" class="patient-avatar" />
						<div class="ms-2">Patient ID: #12345</div>
					</div>
				</div>

				<div class="row">
					<div class="col-md-3">
						<div class="content-panel">
							<h5 class="section-title">Schedule Filters</h5>

							<div class="filter-checkbox">
								<input
									type="checkbox"
									id="recheckFilter"
									class="checkbox-recheck"
								/>
								<label for="recheckFilter" class="checkbox-label">Recheck</label>
							</div>

							<div class="filter-checkbox">
								<input
									type="checkbox"
									id="newPatientFilter"
									class="checkbox-new"
								/>
								<label for="newPatientFilter" class="checkbox-label">New Patient</label>
							</div>

							<div class="filter-checkbox">
								<input
									type="checkbox"
									id="nurseVisitFilter"
									class="checkbox-nurse"
								/>
								<label for="nurseVisitFilter" class="checkbox-label">Nurse Visit</label>
							</div>

							<div class="filter-checkbox">
								<input
									type="checkbox"
									id="emergencySlotFilter"
									class="checkbox-emergency"
								/>
								<label for="emergencySlotFilter" class="checkbox-label">Emergency Slot</label>
							</div>
						</div>

						<div class="bg-white p-3 rounded-3 shadow-sm">
							<div class="d-flex justify-content-between align-items-center">
								<h5 class="fw-semibold">Slots</h5>
								<button
									class="btn fw-semibold shadow-sm"
									data-bs-toggle="modal"
									data-bs-target="#addSlotModal"
									style={{backgroundColor: "rgb(243, 255, 71"}}
								>
									+
								</button>
							</div>

							<div class="row mt-4">
								<div class="col-4">
									<h6>Duration</h6>
									<div class="row">
										<div class="col-12 mb-2">
											<span>15 min</span>
										</div>
										<div class="col-12 mb-2">
											<span>30 min</span>
										</div>
										<div class="col-12 mb-2">
											<span>45 min</span>
										</div>
										<div class="col-12 mb-2">
											<span>60 min</span>
										</div>
									</div>
								</div>
								<div class="col-4">
									<h6>Status</h6>
									<div class="row">
										<div class="col-12 mb-2">
											<span class="text-success">Open</span>
										</div>
										<div class="col-12 mb-2">
											<span class="text-danger">Close</span>
										</div>
										<div class="col-12 mb-2">
											<span class="text-success">Open</span>
										</div>
										<div class="col-12 mb-2">
											<span class="text-danger">Close</span>
										</div>
									</div>
								</div>
								<div class="col-4 text-end">
									<h6>Action</h6>
									<div class="row">
										<div class="col-12 mb-2">
											<span class="action-icons">
												<i class="fa-solid fa-pen-to-square me-2"></i>
												<i class="fa-solid fa-trash"></i>
											</span>
										</div>
										<div class="col-12 mb-2">
											<span class="action-icons">
												<i class="fa-solid fa-pen-to-square me-2"></i>
												<i class="fa-solid fa-trash"></i>
											</span>
										</div>
										<div class="col-12 mb-2">
											<span class="action-icons">
												<i class="fa-solid fa-pen-to-square me-2"></i>
												<i class="fa-solid fa-trash"></i>
											</span>
										</div>
										<div class="col-12 mb-2">
											<span class="action-icons">
												<i class="fa-solid fa-pen-to-square me-2"></i>
												<i class="fa-solid fa-trash"></i>
											</span>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>

					<div class="col-md-6">
						<div class="content-panel">
							<h5 class="section-title">Schedule Calendar</h5>
							<div class="text-center p-5 bg-light rounded">
								<i class="fa-regular fa-calendar-days fa-3x text-muted mb-3"></i>
								<p class="text-muted">Calendar component would be integrated here</p>
								<small class="text-muted">Click on dates to schedule appointments</small>
							</div>
						</div>
					</div>

					<div class="col-md-3">
						<div class="content-panel">
							<h5 class="section-title">Recent Appointments</h5>

							<div class="appointment-summary">
								<div class="appointment-name">Checkup - Max</div>
								<div class="appointment-details">Dec 18, 2024 at 10:00 AM</div>
								<div class="appointment-doctor">Dr. Smith</div>
							</div>

							<div class="appointment-summary">
								<div class="appointment-name">Vaccination - Bella</div>
								<div class="appointment-details">Dec 17, 2024 at 2:30 PM</div>
								<div class="appointment-doctor">Dr. Johnson</div>
							</div>

							<div class="appointment-summary">
								<div class="appointment-name">Surgery Follow-up - Charlie</div>
								<div class="appointment-details">Dec 16, 2024 at 11:15 AM</div>
								<div class="appointment-doctor">Dr. Wilson</div>
							</div>
						</div>
					</div>
				</div>
			</div>

			<div class="modal fade" id="addSlotModal" tabindex="-1" aria-labelledby="addSlotModalLabel" aria-hidden="true">
				<div class="modal-dialog">
					<div class="modal-content">
						<div class="modal-header">
							<h5 class="modal-title" id="addSlotModalLabel">Add Slot</h5>
							<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
						</div>
						<div class="modal-body">
							<div class="mb-3">
								<h6>Duration</h6>
								<select class="form-select" aria-label="Duration selection">
									<option selected>Select Duration</option>
									<option value="1">15 min</option>
									<option value="2">30 min</option>
									<option value="3">45 min</option>
									<option value="4">60 min</option>
								</select>
							</div>
							<div class="mb-3">
								<h6>Status</h6>
								<select class="form-select" aria-label="Status selection">
									<option selected>Select Status</option>
									<option value="1">Open</option>
									<option value="2">Close</option>
								</select>
							</div>
							<div class="mb-3">
								<h6>Time Slot</h6>
								<input type="time" class="form-control" />
							</div>
							<div class="mb-3">
								<h6>Date</h6>
								<input type="date" class="form-control" />
							</div>
						</div>
						<div class="modal-footer">
							<button type="button" class="btn btn-dark" data-bs-dismiss="modal">Close</button>
							<button type="button" class="btn text-dark fw-semibold" style={{backgroundColor: "rgb(243, 255, 71"}}>
								Add Slot
							</button>
						</div>
					</div>
				</div>
			</div>
		</>
	)
}

export default AdminAppointment