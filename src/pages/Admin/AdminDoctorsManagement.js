import React from 'react'

const AdminDoctorsManagement = () => {

	// Chart Configuration
	const ctx = document.getElementById('departmentChart').getContext('2d');
	const departmentChart = new Chart(ctx, {
		type: 'line',
		data: {
			labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
			datasets: [
				{
					label: 'Vaccines',
					data: [120, 150, 170, 190, 210, 230, 250],
					borderColor: 'blue',
					backgroundColor: 'rgba(0, 123, 255, 0.2)',
					fill: true,
					tension: 0.4
				},
				{
					label: 'Medicines',
					data: [100, 130, 160, 180, 220, 240, 280],
					borderColor: 'green',
					backgroundColor: 'rgba(40, 167, 69, 0.2)',
					fill: true,
					tension: 0.4
				},
				{
					label: 'Supplies',
					data: [80, 110, 140, 160, 190, 210, 230],
					borderColor: 'orange',
					backgroundColor: 'rgba(255, 193, 7, 0.2)',
					fill: true,
					tension: 0.4
				}
			]
		},
		options: {
			responsive: true,
			plugins: {
				legend: {
					position: 'top',
				},
				title: {
					display: true,
					text: 'Department Distribution'
				}
			},
			scales: {
				y: {
					beginAtZero: true
				}
			}
		}
	});


	return (
		<>
			<div class="container p-3">
				<h4 class="mb-3 mt-3">Doctor Management</h4>


				<div class="row">
					<div class="col-md-4 col-sm-6 col-12 mb-4">
						<div class="card p-3 d-flex flex-row align-items-center text-center shadow-sm">
							<div class="mr-3 me-3">
								<i class="fa-solid fa-user" style="font-size: 30px; color: blue; background-color: #dbeafe; padding: 15px; border-radius: 50%; display: inline-block;"></i>
							</div>
							<div class="mr-3">
								<h6 class="mt-2">Total Doctors</h6>
								<p>24</p>
							</div>
						</div>
					</div>

					<div class="col-md-4 col-sm-6 col-12 mb-4">
						<div class="card p-3 d-flex flex-row align-items-center text-center shadow-sm">
							<div class="mr-3 me-3">
								<i class="fa-solid fa-calendar" style="font-size: 30px; color: #16a34a; background-color: #dcfce7; padding: 15px; border-radius: 50%; display: inline-block;"></i>
							</div>
							<div class="mr-3 me-3">
								<h6 class="mt-2">Available Today</h6>
								<p>18</p>
							</div>
						</div>
					</div>

					<div class="col-md-4 col-sm-6 col-12 mb-4">
						<div class="card p-3 d-flex flex-row align-items-center text-center shadow-sm">
							<div class="mr-3 me-3">
								<i class="fa-solid fa-clock" style="font-size: 30px; color: #ca8a04; background-color: #fef9c3; padding: 15px; border-radius: 50%; display: inline-block;"></i>
							</div>
							<div class="">
								<h6 class="mt-2">On Leave</h6>
								<p>6</p>
							</div>
						</div>
					</div>
				</div>

				<div class="row mb-4">
					<div class="col-md-6 col-sm-12 mb-4">
						<div class="card p-3">
							<h5>Doctor Schedule</h5>
							<div class="d-flex justify-content-between bg-light p-3">
								<div class="d-flex align-items-center gap-2">
									<div>
										<img src="https://i.ibb.co/KjMFXtJ1/pet-image.jpg" style="width: 40px; height: 40px; border-radius: 50%;" />
									</div>
									<div>
										<h6>Max (Golden Retriever)</h6>
										<p>Vaccination - 10:30 AM</p>
									</div>
								</div>
								<button class="btn" style="background-color: #f3ff47; color: black; font-weight: bold; height: max-content;">View</button>
							</div>
							<div class="d-flex justify-content-between bg-light mt-2 p-3">
								<div class="d-flex align-items-center gap-2">
									<div>
										<img src="https://i.ibb.co/KjMFXtJ1/pet-image.jpg" alt="Pet" style="width: 40px; height: 40px; border-radius: 50%; object-fit: cover;" />
									</div>
									<div>
										<h6 class="mb-0 fw-bold">Luna (Persian Cat)</h6>
										<p class="mb-0 text-muted" style="font-size: 13px;">Check-up - 11:45 AM</p>
									</div>
								</div>
								<button class="btn" style="background-color: #f3ff47; color: black; font-weight: bold; height: max-content;">View</button>
							</div>
						</div>
					</div>

					<div class="col-md-6 mb-4">
						<div class="card p-3">
							<h5>Department Distribution</h5>
							<canvas id="departmentChart" width="400" height="200"></canvas>
						</div>
					</div>
				</div>

				<div class="row">
					<div class="col-md-8 col-sm-12 mb-4">
						<div class="card p-3">
							<div class="d-flex justify-content-between mb-4" style="align-items: baseline;">
								<h5>Doctors List</h5>
								<button class="btn" style="background-color: #f3ff47; color: black; font-weight: bold;">
									<i class="fa-solid fa-plus me-2"></i>
									New Doctor
								</button>
							</div>
							<div class="card p-3">
								<table class="table">
									<thead>
										<tr>
											<th>Doctor Name</th>
											<th>Department</th>
											<th>Experience</th>
											<th>Status</th>
											<th>Action</th>
										</tr>
									</thead>
									<tbody>
										<tr>
											<td>
												<img src="https://i.ibb.co/vnKtHLp/doctor.jpg" alt="Dr. John Smith" class="img-fluid me-2" style="width: 40px; height: 40px; border-radius: 50%;" />
												<span style="color: blue;">Dr. John Smith</span>
											</td>
											<td>Cardiology</td>
											<td>15 Years</td>
											<td>
												<span class="badge p-2 rounded-pill" style="background-color: #dcfce7; color: #28a745;">Available</span>
											</td>
											<td>
												<button class="btn text-info">View Details</button>
											</td>
										</tr>
										<tr>
											<td>
												<img src="https://i.ibb.co/vnKtHLp/doctor.jpg" alt="Dr. Sarah Johnson" class="img-fluid me-2" style="width: 40px; height: 40px; border-radius: 50%;" />
												<span style="color: blue;">Dr. Sarah Johnson</span>
											</td>
											<td>Internal Medicine</td>
											<td>8 Years</td>
											<td>
												<span class="badge p-2 rounded-pill" style="background-color: #fef9c3; color: #8b5516;">On Leave</span>
											</td>
											<td>
												<button class="btn text-info">View Details</button>
											</td>
										</tr>
										<tr>
											<td>
												<img src="https://i.ibb.co/vnKtHLp/doctor.jpg" alt="Dr. Michael Chen" class="img-fluid me-2" style="width: 40px; height: 40px; border-radius: 50%;" />
												<span style="color: blue;">Dr. Michael Chen</span>
											</td>
											<td>Neurology</td>
											<td>12 Years</td>
											<td>
												<span class="badge p-2 rounded-pill" style="background-color: #dcfce7; color: #28a745;">Available</span>
											</td>
											<td>
												<button class="btn text-info">View Details</button>
											</td>
										</tr>
										<tr>
											<td>
												<img src="https://i.ibb.co/vnKtHLp/doctor.jpg" alt="Dr. Emily Brown" class="img-fluid me-2" style="width: 40px; height: 40px; border-radius: 50%;" />
												<span style="color: blue;">Dr. Emily Brown</span>
											</td>
											<td>General Practice</td>
											<td>5 Years</td>
											<td>
												<span class="badge p-2 rounded-pill" style="background-color: #dcfce7; color: #28a745;">Available</span>
											</td>
											<td>
												<button class="btn text-info">View Details</button>
											</td>
										</tr>
									</tbody>
								</table>
							</div>
						</div>
					</div>

					<div class="col-md-4 col-sm-12 mb-4">
						<div class="card p-3">
							<h5>Inventory Status</h5>
							<div>
								<div class="d-flex justify-content-between align-items-center mb-2">
									<h6 class="mb-0">Vaccines</h6>
									<div class="progress" style="flex: 1; margin: 0 10px;">
										<div class="progress-bar" style="width: 75%;"></div>
									</div>
									<p class="mb-0">75%</p>
								</div>
								<div class="d-flex justify-content-between align-items-center mb-2">
									<h6 class="mb-0">Antibiotics</h6>
									<div class="progress" style="flex: 1; margin: 0 10px;">
										<div class="progress-bar bg-warning" style="width: 50%;"></div>
									</div>
									<p class="mb-0">50%</p>
								</div>
								<div class="d-flex justify-content-between align-items-center mb-2">
									<h6 class="mb-0">Bandages</h6>
									<div class="progress" style="flex: 1; margin: 0 10px;">
										<div class="progress-bar bg-danger" style="width: 25%;"></div>
									</div>
									<p class="mb-0">25%</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</>
	)
}

export default AdminDoctorsManagement