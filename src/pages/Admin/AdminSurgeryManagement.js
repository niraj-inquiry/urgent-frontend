import React from 'react'
import "../style/surgerymanagement.css"

const AdminSurgeryManagement = () => {
	return (
		<>
			<div class="container mt-4">
				<h4 class="mb-4">Surgery Management</h4>

				<div class="row mt-4">
					<div class="col-md-12 col-sm-12 mb-4">
						<div class="card p-3">
							<div class="d-flex justify-content-between mb-4" style={{alignItems: "baseline"}}>
								<h5 class="mb-0">Patient List</h5>
							</div>

							<div class="card p-3">
								<div class="table-container">
									<table class="table table-hover">
										<thead>
											<tr>
												<th scope="col">Pet Name</th>
												<th scope="col">Owner</th>
												<th scope="col">Phone</th>
												<th scope="col">Gender</th>
												<th scope="col">Action</th>
											</tr>
										</thead>
										<tbody>
											<tr>
												<td>
													<img
														src="https://placedog.net/40/40"
														alt="Max"
														class="pet-avatar me-2"
													/>
													<span class="patient-name">Max</span>
												</td>
												<td>John Smith</td>
												<td>+44 5678904321</td>
												<td>Male</td>
												<td>
													<a href="surgerymanagement.html" class="text-decoration-none">
														<i class="fa-solid fa-eye text-primary action-icon"></i>
													</a>
												</td>
											</tr>
											<tr>
												<td>
													<img
														src="https://placedog.net/41/41"
														alt="Rocky"
														class="pet-avatar me-2"
													/>
													<span class="patient-name">Rocky</span>
												</td>
												<td>Michael Brown</td>
												<td>+44 0987654321</td>
												<td>Male</td>
												<td>
													<a href="surgerymanagement.html" class="text-decoration-none">
														<i class="fa-solid fa-eye text-primary action-icon"></i>
													</a>
												</td>
											</tr>
											<tr>
												<td>
													<img
														src="https://i.ibb.co/vryZvdv/download.jpg"
														alt="Luna"
														class="pet-avatar me-2"
													/>
													<span class="patient-name">Luna</span>
												</td>
												<td>Emily Johnson</td>
												<td>+44 1234567890</td>
												<td>Female</td>
												<td>
													<a href="surgerymanagement.html" class="text-decoration-none">
														<i class="fa-solid fa-eye text-primary action-icon"></i>
													</a>
												</td>
											</tr>
											<tr>
												<td>
													<img
														src="https://i.ibb.co/WpRcm72C/images.jpg"
														alt="Bella"
														class="pet-avatar me-2"
													/>
													<span class="patient-name">Bella</span>
												</td>
												<td>Sarah Wilson</td>
												<td>+44 1234544567</td>
												<td>Female</td>
												<td>
													<a href="surgerymanagement.html" class="text-decoration-none">
														<i class="fa-solid fa-eye text-primary action-icon"></i>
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
		</>
	)
}

export default AdminSurgeryManagement