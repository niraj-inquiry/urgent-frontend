import React from 'react'
import "../style/surgerymanagement.css"

const AdminSurgeryManagement = () => {
	return (
		<div style={{marginTop: "70px"}}>
			<h4 className="mb-4">Surgery Management</h4>
			<div className="row mt-4">
				<div className="col-md-12 col-sm-12 mb-4">
					<div className="card p-3">
						<div
							className="d-flex justify-content-between mb-4"
							style={{ alignItems: "baseline" }}
						>
							<h5 className="mb-0">Patient List</h5>
							<input
								type="text"
								className="form-control mb-3 w-50"
								placeholder="Search pet, owner, phone..."
							/>
						</div>
						<div className="card p-3">
							<div className="table-responsive">
								<table className="table">
									<thead>
										<tr>
											<th>Pet Name</th>
											<th>Owner</th>
											<th>Phone</th>
											<th>Gender</th>
											<th>Action</th>
										</tr>
									</thead>
									<tbody>
										<tr>
											<td>
												<img
													src="https://via.placeholder.com/40"
													alt="pet1"
													className="img-fluid me-2"
													style={{ width: 40, height: 40, borderRadius: "50%" }}
												/>
												<span>Tommy</span>
											</td>
											<td>John Doe</td>
											<td>9876543210</td>
											<td>Male</td>
											<td style={{ cursor: "pointer" }}>
												<a href="/admin/surgery_details/1">
													<i
														className="fa-solid fa-eye"
														style={{ color: "#4a90a4" }}
													/>
												</a>
											</td>
										</tr>
										<tr>
											<td>
												<img
													src="https://via.placeholder.com/40"
													alt="pet2"
													className="img-fluid me-2"
													style={{ width: 40, height: 40, borderRadius: "50%" }}
												/>
												<span>Luna</span>
											</td>
											<td>Jane Smith</td>
											<td>9123456780</td>
											<td>Female</td>
											<td style={{ cursor: "pointer" }}>
												<a href="/admin/surgery_details/2">
													<i
														className="fa-solid fa-eye"
														style={{ color: "#4a90a4" }}
													/>
												</a>
											</td>
										</tr>
										<tr>
											<td>
												<img
													src="https://via.placeholder.com/40"
													alt="pet3"
													className="img-fluid me-2"
													style={{ width: 40, height: 40, borderRadius: "50%" }}
												/>
												<span>Max</span>
											</td>
											<td>Robert Brown</td>
											<td>9988776655</td>
											<td>Male</td>
											<td style={{ cursor: "pointer" }}>
												<a href="/admin/surgery_details/3">
													<i
														className="fa-solid fa-eye"
														style={{ color: "#4a90a4" }}
													/>
												</a>
											</td>
										</tr>
									</tbody>
								</table>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>


	)
}

export default AdminSurgeryManagement