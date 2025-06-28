import React from 'react'
import { Link } from 'react-router-dom'

const AdminReportingAnalytics = () => {
	return (
		<div className="dashboard-container p-2 p-md-4 min-vh-100 mt-5">
			{/* Header */}
			<div className="dashboard-header row mb-3">
				<h4 className="col-md-8 dashboard-title fs-4 fw-semibold text-dark">
					Reporting Analytics
				</h4>
				{/* <div className="dropdown col-md-4 d-flex justify-content-end">
					<div className="d-flex">
						<button
							className="btn btn-outline-dark dropdown-toggle filter-dropdown me-3"
							type="button"
							id="timeRangeDropdown"
							data-bs-toggle="dropdown"
							aria-expanded="false"
						>
							Last 7 days
						</button>
						<ul className="dropdown-menu" aria-labelledby="timeRangeDropdown">
							<li>
								<a className="dropdown-item" href="#">
									Last 7 days
								</a>
							</li>
							<li>
								<a className="dropdown-item" href="#">
									Last 30 days
								</a>
							</li>
							<li>
								<a className="dropdown-item" href="#">
									Last 90 days
								</a>
							</li>
						</ul>
						<button className="btn text-dark fw-semibold export-btn">
							Export Report
						</button>
					</div>
				</div> */}
			</div>
			{/* Stats Cards */}
			<div className="row g-3">
				{/* Total Patients Card */}
				<div className="col-sm-6 col-md-6 col-lg-3">
					<div className="stat-card border  bg-white rounded p-3 shadow-sm h-100">
						<div className="stat-title text-secondary fs-6 mb-2">
							Total Patients
						</div>
						<div className="d-flex align-items-center">
							<span className="stat-icon me-2">🐾</span>
							<span className="stat-value fs-4 fw-semibold">3,241</span>
							<span className="stat-percentage ms-1 text-success fw-medium">
								+12%
							</span>
						</div>
					</div>
				</div>
				{/* Hospital Capacity Card */}
				<div className="col-sm-6 col-md-6 col-lg-3">
					<div className="stat-card border  bg-white rounded p-3 shadow-sm h-100">
						<div className="stat-title text-secondary fs-6 mb-2">
							Hospital Capacity
						</div>
						<div className="d-flex align-items-center">
							<span className="stat-icon me-2">🏠</span>
							<span className="stat-value fs-4 fw-semibold">78%</span>
							<span className="stat-percentage ms-1 text-danger fw-medium">
								-3%
							</span>
						</div>
					</div>
				</div>
				{/* Treatment Success Rate Card */}
				<div className="col-sm-6 col-md-6 col-lg-3">
					<div className="stat-card border  bg-white rounded p-3 shadow-sm h-100">
						<div className="stat-title text-secondary fs-6 mb-2">
							Treatment Success Rate
						</div>
						<div className="d-flex align-items-center">
							<span className="stat-icon me-2">❤️</span>
							<span className="stat-value fs-4 fw-semibold">92%</span>
							<span className="stat-percentage ms-1 text-success fw-medium">
								+8%
							</span>
						</div>
					</div>
				</div>
				{/* Revenue Card */}
				<div className="col-sm-6 col-md-6 col-lg-3">
					<div className="stat-card border  bg-white rounded p-3 shadow-sm h-100">
						<div className="stat-title text-secondary fs-6 mb-2">Revenue</div>
						<div className="d-flex align-items-center">
							<span className="stat-icon me-2">💲</span>
							<span className="stat-value fs-4 fw-semibold">$1.2M</span>
							<span className="stat-percentage ms-1 text-success fw-medium">
								+15%
							</span>
						</div>
					</div>
				</div>
			</div>
			{/* Charts Row */}
			<div className="row g-3 mt-1">
				{/* Patient Species Distribution Chart */}
				<div className="col-md-12 col-lg-6">
					<div className="chart-container bg-white rounded p-3 p-md-4 shadow-sm mb-3">
						<div className="chart-title fs-5 fw-semibold text-dark mb-3">
							Patient Species Distribution
						</div>
						<div style={{ position: "relative", height: 300, width: "100%" }}>
							<canvas id="speciesChart" />
						</div>
					</div>
				</div>
				{/* Treatment Success Rate Chart */}
				<div className="col-md-12 col-lg-6">
					<div className="chart-container bg-white rounded p-3 p-md-4 shadow-sm mb-3">
						<div className="chart-title fs-5 fw-semibold text-dark mb-3">
							Treatment Success Rate by Service
						</div>
						<div style={{ position: "relative", height: 300, width: "100%" }}>
							{/* <canvas id="treatmentChart" /> */}
						</div>
					</div>
				</div>
			</div>
			{/* Recent Patient Records */}
			<div className="records-container bg-white rounded p-3 p-md-4 shadow-sm mt-3">
				<div className="records-header d-flex justify-content-between align-items-center mb-3">
					<div className="records-title fs-5 fw-semibold text-dark">
						Recent Patient Records
					</div>
					<Link
						to="/admin/patient-management"
						className="view-all text-white px-3 py-1 rounded text-decoration-none"
						style={{backgroundColor: "#b8b9b9"}}
					>
						View all
					</Link>
				</div>
				<div className="table-responsive">
					<table className="table">
						<thead>
							<tr>
								<th className="text-secondary fw-medium fs-6">Patient Name</th>
								<th className="text-secondary fw-medium fs-6">Pet Gender</th>
								<th className="text-secondary fw-medium fs-6">Pet Age</th>
								<th className="text-secondary fw-medium fs-6">Pet Breed</th>
								<th className="text-secondary fw-medium fs-6">Pet Species</th>
								<th className="text-secondary fw-medium fs-6">
									Reproduction Status
								</th>
							</tr>
						</thead>
						<tbody>
							<tr>
								<td>Buddy</td>
								<td>Male</td>
								<td>4 years old</td>
								<td>Labrador</td>
								<td>Dog</td>
								<td>
									<span className="px-2 py-1 bg-opacity-10 text-success rounded fs-6 fw-medium" style={{backgroundColor: "#e8f3ee"}}>
										Neutered
									</span>
								</td>
							</tr>
							<tr>
								<td>Luna</td>
								<td>Female</td>
								<td>2 years old</td>
								<td>Persian</td>
								<td>Cat</td>
								<td>
									<span className="px-2 py-1 bg-opacity-10 text-success rounded fs-6 fw-medium" style={{backgroundColor: "#e8f3ee"}}>
										Spayed
									</span>
								</td>
							</tr>
							<tr>
								<td>Max</td>
								<td>Male</td>
								<td>3 years old</td>
								<td>Beagle</td>
								<td>Dog</td>
								<td>
									<span className="px-2 py-1 bg-opacity-10 text-success rounded fs-6 fw-medium" style={{backgroundColor: "#e8f3ee"}}>
										Intact
									</span>
								</td>
							</tr>
						</tbody>
					</table>
				</div>
			</div>
		</div>
	)
}

export default AdminReportingAnalytics