import React from 'react'

const AdminStaffManagement = () => {
	return (
		<>
			<div className="container mt-5">
				<h4>Staff Management</h4>
				<div className="row mt-4">
					<div className="col-md-12 col-sm-12 mb-4">
						<div className="card p-3">
							<div
								className="d-flex justify-content-between mb-4"
								style={{ alignItems: "baseline" }}
							>
								<h5>Staff List</h5>
								<button
									className="btn"
									style={{
										backgroundColor: "#f3ff47",
										color: "black",
										fontWeight: "bold"
									}}
									data-bs-toggle="modal"
									data-bs-target="#addStaffModal"
								>
									<i className="fa-solid fa-plus me-2" />
									Add New Staff
								</button>
							</div>
							<div className="card p-3">
								<table className="table">
									<thead>
										<tr>
											<th>Staff Name</th>
											<th>Email</th>
											<th>Phone</th>
											<th>Gender</th>
											<th>Action</th>
										</tr>
									</thead>
									<tbody>
										<tr>
											<td>
												<img
													src="https://i.ibb.co/vnKtHLp/doctor.jpg"
													alt="Dr. John Smith"
													className="img-fluid me-2"
													style={{ width: 40, height: 40, borderRadius: "50%" }}
												/>
												<span style={{ cursor: "pointer", color: "blue" }}>
													Dr. John Smith
												</span>
											</td>
											<td>johnsmith@gmail.com</td>
											<td>+44 5678904321</td>
											<td>Male</td>
											<td style={{ cursor: "pointer" }}>
												<i
													className="fa-solid fa-pen-to-square text-info"
													data-bs-toggle="modal"
													data-bs-target="#editStaffModal"
												/>
												<i className="fa-solid fa-trash text-danger ms-3" />
											</td>
										</tr>
										<tr>
											<td>
												<img
													src="https://i.ibb.co/vnKtHLp/doctor.jpg"
													alt="Dr. Sarah Johnson"
													className="img-fluid me-2"
													style={{ width: 40, height: 40, borderRadius: "50%" }}
												/>
												<span style={{ cursor: "pointer", color: "blue" }}>
													Dr. Sarah Johnson
												</span>
											</td>
											<td>johnson@gmail.com</td>
											<td>+44 0987654321</td>
											<td>Male</td>
											<td style={{ cursor: "pointer" }}>
												<i
													className="fa-solid fa-pen-to-square text-info"
													data-bs-toggle="modal"
													data-bs-target="#editStaffModal"
												/>
												<i className="fa-solid fa-trash text-danger ms-3" />
											</td>
										</tr>
										<tr>
											<td>
												<img
													src="https://i.ibb.co/vnKtHLp/doctor.jpg"
													alt="Dr. Michael Chen"
													className="img-fluid me-2"
													style={{ width: 40, height: 40, borderRadius: "50%" }}
												/>
												<span style={{ cursor: "pointer", color: "blue" }}>
													Dr. Michael Chen
												</span>
											</td>
											<td>chenmichael@gmail.com</td>
											<td>+44 1234567890</td>
											<td>Male</td>
											<td style={{ cursor: "pointer" }}>
												<i
													className="fa-solid fa-pen-to-square text-info"
													data-bs-toggle="modal"
													data-bs-target="#editStaffModal"
												/>
												<i className="fa-solid fa-trash text-danger ms-3" />
											</td>
										</tr>
										<tr>
											<td>
												<img
													src="https://i.ibb.co/vnKtHLp/doctor.jpg"
													alt="Dr. Emily Brown"
													className="img-fluid me-2"
													style={{ width: 40, height: 40, borderRadius: "50%" }}
												/>
												<span style={{ cursor: "pointer", color: "blue" }}>
													Dr. Emily Brown
												</span>
											</td>
											<td>emilybrown@gmail.com</td>
											<td>+44 1234544567</td>
											<td>Female</td>
											<td style={{ cursor: "pointer" }}>
												<i
													className="fa-solid fa-pen-to-square text-info"
													data-bs-toggle="modal"
													data-bs-target="#editStaffModal"
												/>
												<i className="fa-solid fa-trash text-danger ms-3" />
											</td>
										</tr>
									</tbody>
								</table>
							</div>
						</div>
					</div>
				</div>
				{/* Add Staff Modal */}
				<div
					className="modal fade"
					id="addStaffModal"
					tabIndex={-1}
					aria-labelledby="addStaffModalLabel"
					aria-hidden="true"
				>
					<div className="modal-dialog modal-lg">
						<div className="modal-content">
							<div className="modal-header">
								<h5 className="modal-title" id="addStaffModalLabel">
									Add New Staff
								</h5>
								<button
									type="button"
									className="btn-close"
									data-bs-dismiss="modal"
									aria-label="Close"
								/>
							</div>
							<div className="modal-body">
								<div className="container py-5">
									<form>
										<div className="mb-3 text-center">
											<label htmlFor="staff-photo">
												<i
													className="bi bi-camera-fill fs-3"
													style={{ cursor: "pointer" }}
												/>
											</label>
											<input
												type="file"
												id="staff-photo"
												accept="image/*"
												hidden=""
											/>
											<p>Upload photo</p>
										</div>
										<div className="row">
											<div className="col mb-3">
												<label className="form-label">Staff Name</label>
												<input
													type="text"
													className="form-control"
													name="name"
													required=""
												/>
											</div>
											<div className="col mb-3">
												<label className="form-label">Email</label>
												<input
													type="email"
													className="form-control"
													name="email"
													required=""
												/>
											</div>
										</div>
										<div className="row">
											<div className="col mb-3">
												<label className="form-label">Phone Number</label>
												<input
													type="tel"
													className="form-control"
													name="phone_Number"
													required=""
												/>
											</div>
											<div className="col mb-3">
												<label className="form-label">Gender</label>
												<select className="form-select" name="gender" required="">
													<option value="">Select Gender</option>
													<option value="Male">Male</option>
													<option value="Female">Female</option>
												</select>
											</div>
										</div>
										<div className="row">
											<div className="col mb-3">
												<label className="form-label">Date of Birth</label>
												<input type="date" className="form-control" name="dob" />
											</div>
											<div className="col mb-3">
												<label className="form-label">Password</label>
												<input
													type="password"
													className="form-control"
													name="password"
												/>
											</div>
										</div>
										<div className="mb-3">
											<label className="form-label">Upload Document</label>
											<input className="form-control" type="file" />
										</div>
										<div className="text-end">
											<button
												type="submit"
												className="btn"
												style={{ backgroundColor: "rgb(243, 255, 71)" }}
											>
												Add Staff
											</button>
										</div>
									</form>
								</div>
							</div>
						</div>
					</div>
				</div>
				{/* Edit Staff Modal */}
				<div
					className="modal fade"
					id="editStaffModal"
					tabIndex={-1}
					aria-labelledby="editStaffModalLabel"
					aria-hidden="true"
				>
					<div className="modal-dialog">
						<div className="modal-content">
							<div className="modal-header">
								<h5 className="modal-title" id="editStaffModalLabel">
									Edit Details
								</h5>
								<button
									type="button"
									className="btn-close"
									data-bs-dismiss="modal"
									aria-label="Close"
								/>
							</div>
							<div className="modal-body">
								<form>
									<div className="row">
										<div className="col mb-3">
											<label htmlFor="edit-staff-name" className="form-label">
												Staff Name
											</label>
											<input
												type="text"
												className="form-control"
												id="edit-staff-name"
												placeholder="Enter Staff Name"
											/>
										</div>
										<div className="col mb-3">
											<label htmlFor="edit-staff-email" className="form-label">
												Email
											</label>
											<input
												type="email"
												className="form-control"
												id="edit-staff-email"
												placeholder="Enter Email"
											/>
										</div>
									</div>
									<div className="row">
										<div className="col mb-3">
											<label htmlFor="edit-staff-phone" className="form-label">
												Phone Number
											</label>
											<input
												type="tel"
												className="form-control"
												id="edit-staff-phone"
												placeholder="Enter Phone Number"
											/>
										</div>
										<div className="col mb-3">
											<label htmlFor="edit-staff-gender" className="form-label">
												Gender
											</label>
											<select className="form-select" id="edit-staff-gender">
												<option value="">Select Gender</option>
												<option value="Male">Male</option>
												<option value="Female">Female</option>
											</select>
										</div>
									</div>
								</form>
							</div>
							<div className="modal-footer">
								<button
									type="button"
									className="btn btn-outline-dark"
									data-bs-dismiss="modal"
								>
									Close
								</button>
								<button
									type="button"
									className="btn"
									style={{ backgroundColor: "rgb(243, 255, 71)" }}
								>
									Save changes
								</button>
							</div>
						</div>
					</div>
				</div>
			</div>

		</>
	)
}

export default AdminStaffManagement