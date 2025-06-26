import React from 'react'

const AdminDoctorsManagement = () => {
	return (
		<>
			<div className="container p-3">
				<h4 className="mb-3 mt-3">Doctor Management</h4>
				{/* Statistics Cards */}
				<div className="row">
					<div className="col-md-4 col-sm-6 col-12 mb-4">
						<div className="card p-3 d-flex flex-row align-items-center text-center shadow-sm">
							<div className="mr-3 me-3">
								<i
									className="fa-solid fa-user"
									style={{
										fontSize: 30,
										background: "#4a90a4",
										color: "#fff",
										padding: 15,
										borderRadius: "50%",
										display: "inline-block"
									}}
								/>
							</div>
							<div className="mr-3">
								<h6 className="mt-2">Total Doctors</h6>
								<p>10</p>
							</div>
						</div>
					</div>
					<div className="col-md-4 col-sm-6 col-12 mb-4">
						<div className="card p-3 d-flex flex-row align-items-center text-center shadow-sm">
							<div className="mr-3 me-3">
								<i
									className="fa-solid fa-calendar"
									style={{
										fontSize: 30,
										background: "#4a90a4",
										color: "#fff",
										padding: 15,
										borderRadius: "50%",
										display: "inline-block"
									}}
								/>
							</div>
							<div className="mr-3 me-3">
								<h6 className="mt-2">Available Today</h6>
								<p>7</p>
							</div>
						</div>
					</div>
					<div className="col-md-4 col-sm-6 col-12 mb-4">
						<div className="card p-3 d-flex flex-row align-items-center text-center shadow-sm">
							<div className="mr-3 me-3">
								<i
									className="fa-solid fa-clock"
									style={{
										fontSize: 30,
										background: "#4a90a4",
										color: "#fff",
										padding: 15,
										borderRadius: "50%",
										display: "inline-block"
									}}
								/>
							</div>
							<div>
								<h6 className="mt-2">On Leave</h6>
								<p>3</p>
							</div>
						</div>
					</div>
				</div>
				{/* Doctors List and Inventory */}
				<div className="row">
					<div className="col-md-12 col-sm-12 mb-4">
						<div className="card p-3">
							<div
								className="d-flex justify-content-between mb-4"
								style={{ alignItems: "baseline" }}
							>
								<h5>Doctors List</h5>
								<button
									className="btn"
									style={{
										background: "#4a90a4",
										color: "#fff",
										fontWeight: "bold"
									}}
									data-bs-toggle="modal"
									data-bs-target="#addDoctorModal"
								>
									<i className="fa-solid fa-plus me-2" />
									New Doctor
								</button>
							</div>
							<div>
								<input
									type="text"
									className="form-control mb-3"
									placeholder="Search doctor by name or experience..."
								/>
							</div>
							<div className="card p-3">
								<table className="table">
									<thead>
										<tr>
											<th>Doctor ID</th>
											<th>Doctor Name</th>
											<th>Department</th>
											<th>Experience</th>
											<th>Status</th>
										</tr>
									</thead>
									<tbody>
										<tr>
											<td>D-101</td>
											<td>
												<img
													src="https://via.placeholder.com/40"
													alt="profile"
													className="img-fluid me-2"
													style={{ width: 40, height: 40, borderRadius: "50%" }}
												/>
												<span style={{ color: "blue", cursor: "pointer" }}>
													Dr. John Doe
												</span>
											</td>
											<td>Cardiology</td>
											<td>8 Years</td>
											<td>
												<span
													className="badge p-2 rounded-pill"
													style={{ backgroundColor: "#dcfce7", color: "#28a745" }}
												>
													Available
												</span>
											</td>
										</tr>
										<tr>
											<td>D-102</td>
											<td>
												<img
													src="https://via.placeholder.com/40"
													alt="profile"
													className="img-fluid me-2"
													style={{ width: 40, height: 40, borderRadius: "50%" }}
												/>
												<span style={{ color: "blue", cursor: "pointer" }}>
													Dr. Sarah Smith
												</span>
											</td>
											<td>Neurology</td>
											<td>5 Years</td>
											<td>
												<span
													className="badge p-2 rounded-pill"
													style={{ backgroundColor: "#dcfce7", color: "#28a745" }}
												>
													Available
												</span>
											</td>
										</tr>
										<tr>
											<td>D-103</td>
											<td>
												<img
													src="https://via.placeholder.com/40"
													alt="profile"
													className="img-fluid me-2"
													style={{ width: 40, height: 40, borderRadius: "50%" }}
												/>
												<span style={{ color: "blue", cursor: "pointer" }}>
													Dr. Ramesh Kumar
												</span>
											</td>
											<td>Orthopedics</td>
											<td>10 Years</td>
											<td>
												<span
													className="badge p-2 rounded-pill"
													style={{ backgroundColor: "#fff3cd", color: "#ffc107" }}
												>
													On Leave
												</span>
											</td>
										</tr>
									</tbody>
								</table>
							</div>
						</div>
					</div>
				</div>
			</div>
			{/* Bootstrap 5 Add Doctor Modal */}
			<div
				className="modal fade"
				id="addDoctorModal"
				tabIndex={-1}
				aria-labelledby="addDoctorModalLabel"
				aria-hidden="true"
			>
				<div className="modal-dialog">
					<div className="modal-content">
						<div className="modal-header">
							<h5 className="modal-title" id="addDoctorModalLabel">
								Add New Doctor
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
								<div className="mb-3">
									<label className="form-label">Doctor Name</label>
									<input
										type="text"
										className="form-control"
										placeholder="Enter name"
									/>
								</div>
								<div className="mb-3">
									<label className="form-label">Department</label>
									<input
										type="text"
										className="form-control"
										placeholder="Enter department"
									/>
								</div>
								<div className="mb-3">
									<label className="form-label">Experience (Years)</label>
									<input
										type="number"
										className="form-control"
										placeholder="Enter experience"
									/>
								</div>
								<div className="mb-3">
									<label className="form-label">Status</label>
									<select className="form-select">
										<option selected="">Select status</option>
										<option>Available</option>
										<option>On Leave</option>
									</select>
								</div>
								<div className="modal-footer px-0">
									<button
										type="button"
										className="btn btn-secondary"
										data-bs-dismiss="modal"
									>
										Cancel
									</button>
									<button
										type="button"
										className="btn"
										style={{ background: "#4a90a4", color: "#fff" }}
									>
										Add Doctor
									</button>
								</div>
							</form>
						</div>
					</div>
				</div>
			</div>
		</>

	)
}

export default AdminDoctorsManagement