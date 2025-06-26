import React from 'react'

const AdminDiagnosisManagement = () => {
	return (
		<div class='container mt-4'>
			<h4>Diagnosis Management</h4>
			<div class="row mt-4">
				<div class="col-md-12 col-sm-12 mb-4">
					<div class="card p-3">
						<div class="d-flex justify-content-between mb-4" style="align-items: baseline">
							<h5>Patient List</h5>
							<input type="text" class="form-control mb-3 w-50" placeholder="Search pet, owner, phone..."
                        />

						</div>
						<div class="card p-3">
							<div class="table-responsive">
								<table class="table">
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
											<img src='' crossorigin="anonymous" alt=""
											class="img-fluid me-2"
                                            style="width: 40px; height: 40px; border-radius: 50%;" />
											<span>pet name</span>
										</td>
										<td></td>
										<td></td>
										<td></td>
										<td style="cursor: pointer">
											<a>
											<i class="fa-solid fa-eye" style="color: #4a90a4;"></i>
										</a>
									</td>
								</tr>
							</tbody>
						</table>
					</div>
				</div>
			</div>
		</div>
    </div >
</div >
		)
}

export default AdminDiagnosisManagement