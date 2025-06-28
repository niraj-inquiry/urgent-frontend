import React from 'react'
import "../style/laboratorymanagement.css"
import Dashboard from './laboratorymanagement/Dashboard'
import Sample from './laboratorymanagement/Sample'
import Test from './laboratorymanagement/Test'
import Reports from './laboratorymanagement/Reports'
import Inventory from './laboratorymanagement/Inventory'

const AdminLaboratoryManagement = () => {
	return (
		<>
			<div className="container p-3 mt-5">

				{/* Navigation */}
				<div className="pet-details-nav mb-4">
					<div className="d-flex flex-wrap">
						<ul className="nav nav-pills">
							<li className="nav-item">
								<a
									className="nav-link text-secondary active"
									id="dashboard-tab"
									data-bs-toggle="pill"
									href="#dashboard"
								>
									Dashboard
								</a>
							</li>
							<li className="nav-item">
								<a
									className="nav-link text-secondary"
									id="samples-tab"
									data-bs-toggle="pill"
									href="#samples"
								>
									Samples
								</a>
							</li>
							<li className="nav-item">
								<a
									className="nav-link text-secondary"
									id="test-tab"
									data-bs-toggle="pill"
									href="#test"
								>
									Tests
								</a>
							</li>
							<li className="nav-item">
								<a
									className="nav-link text-secondary"
									id="reports-tab"
									data-bs-toggle="pill"
									href="#reports"
								>
									Reports
								</a>
							</li>
							<li className="nav-item">
								<a
									className="nav-link text-secondary"
									id="inventory-tab"
									data-bs-toggle="pill"
									href="#inventory"
								>
									Inventory
								</a>
							</li>
						</ul>
					</div>
				</div>

				<div className="tab-content">

					{/* Dashboard Tab Content */}
					<div className="tab-pane fade show active" id="dashboard">
						<Dashboard />
					</div>

					{/* Samples Tab Content */}
					<div className="tab-pane fade" id="samples">
						<Sample />
					</div>

					{/* Test Tab Content */}
					<div className="tab-pane fade" id="test">
						<Test />
					</div>


					{/* Reports Tab Content */}
					<div className="tab-pane fade" id="reports">
						<Reports />
					</div>
					
					{/* Inventory Tab Content */}
					<div className="tab-pane fade" id="inventory">
						<Inventory />
					</div>
				</div>
			</div>

		</>
	)
}

export default AdminLaboratoryManagement