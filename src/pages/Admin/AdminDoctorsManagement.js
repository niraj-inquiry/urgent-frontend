import React from 'react'
import { Link } from 'react-router-dom'

const AdminDoctorsManagement = () => {
	return (
		<>
			<div style={{marginTop: "70px"}}>
				<h4 className="mb-3 mt-3">Doctor Management</h4>
				{/* Statistics Cards */}
				<div className="row">
					<div className="col-md-4 col-sm-6 col-12 mb-4">
						<div className="card border p-3 d-flex flex-row align-items-center text-center shadow-sm">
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
						<div className="card border p-3 d-flex flex-row align-items-center text-center shadow-sm">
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
						<div className="card border p-3 d-flex flex-row align-items-center text-center shadow-sm">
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
						<div className="card border p-3">
							<div
								className="d-flex justify-content-between mb-4"
								style={{ alignItems: "baseline" }}
							>
								<h5>Doctors List</h5>
								<Link to="/admin/newdoctor">
								<button
									className="btn"
									style={{
										background: "#4a90a4",
										color: "#fff",
										fontWeight: "bold"
									}}
								>
									<i className="fa-solid fa-plus me-2" />
									New Doctor
								</button>
								</Link>
							</div>
							<div>
								<input
									type="text"
									className="form-control mb-3"
									placeholder="Search doctor by name or experience..."
								/>
							</div>
							<div className="card border p-3">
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
													src="https://i.ibb.co/SDQZ37pS/ai-generative-portrait-of-confident-male-doctor-in-white-coat-and-stethoscope-standing-with-arms-cro.jpg"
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
													src="https://i.ibb.co/SDQZ37pS/ai-generative-portrait-of-confident-male-doctor-in-white-coat-and-stethoscope-standing-with-arms-cro.jpg"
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
													src="https://i.ibb.co/SDQZ37pS/ai-generative-portrait-of-confident-male-doctor-in-white-coat-and-stethoscope-standing-with-arms-cro.jpg"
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
		</>

	)
}

export default AdminDoctorsManagement