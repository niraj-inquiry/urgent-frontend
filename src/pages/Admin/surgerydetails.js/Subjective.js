import React from 'react'
import { Link } from 'react-router-dom'
import Objective from './Objective'
import Assessment from './Assessment'
import Plan from './Plan'
import SurgeryReport from './SurgeryReport'
import DischargeSummary from './DischargeSummary'
import SurgeryVisit from './SurgerVisit'

const Subjective = () => {
    return (
        <>
            <div style={{ marginTop: "70px" }}>
                <div className="d-flex justify-content-between">
                    <h4>Surgery Management</h4>
                    <Link to="/admin/surgery-management">
                        <button
                            className="btn"
                            style={{
                                height: "fit-content",
                                backgroundColor: "#b8b9b9",
                                color: "#fff"
                            }}
                        >
                            <i className="fa-solid fa-arrow-left me-2" />
                            Back
                        </button>
                    </Link>
                </div>
                {/* Navigation */}
                <div className="row my-4">
                    <div className="col-md-8 d-flex align-items-center">
                        <img
                            src="https://i.ibb.co/kgTXVmpz/download.jpg"
                            alt="Max"
                            className="pet-avatar1 border"
                        />
                        <div className="info ms-3">
                            <h5 className="mb-1">Max</h5>
                            <p className="text-muted mb-2">ID: PT-101 • Male • Dog • 4 years</p>
                        </div>
                    </div>
                    <div className="col-md-4 d-flex align-items-end justify-content-end">
                        <button
                            type="button"
                            className="btn text-white"
                            style={{ backgroundColor: "#4a90a4" }}
                            data-bs-toggle="modal" data-bs-target="#surgeryvisit"
                        >
                            <i className="fa-solid fa-plus me-1" />
                            <span className="fw-semibold">Add New Surgery Visit</span>
                        </button>
                    </div>
                </div>


                {/* <!-- Surgery Visit Modal --> */}
                <div class="modal fade" id="surgeryvisit" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                    <div class="modal-dialog modal-dialog-centered">
                        <div class="modal-content">
                            <div class="modal-header">
                                <h5 class="modal-title" id="exampleModalLabel">Add New Surgery Visit</h5>
                                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                            </div>
                            <div class="modal-body">
                                <form>
                                    <div class="mb-3">
                                        <label for="name" class="form-label">Patient</label>
                                        <input type="text" class="form-control" id="name" aria-describedby="name" value='Max' />
                                    </div>
                                    <div class="mb-3">
                                        <label for="date" class="form-label">Date</label>
                                        <input type="date" class="form-control" id="date" aria-describedby="date" />
                                    </div>
                                    <div class="mb-3">
                                        <label for="file" class="form-label">Attachment</label>
                                        <input type="file" class="form-control" id="file" aria-describedby="file" />
                                    </div>
                                    <div class="mb-3">
                                        <label for="date" class="form-label">Note</label>
                                        <textarea class="form-control" placeholder="Leave a note here" id="floatingTextarea2"></textarea>
                                    </div>
                                </form>
                            </div>
                            <div class="modal-footer">
                                <button type="button" class="btn text-white" data-bs-dismiss="modal" style={{ backgroundColor: "#b8b9b9" }}>Close</button>
                                <button type="button" class="btn text-white" style={{ backgroundColor: "#4a90a4" }}>Add</button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="pet-details-nav mb-4">
                    <div className="d-flex flex-wrap">
                        <ul className="nav nav-pills">
                            <li className="nav-item">
                                <a
                                    className="nav-link text-secondary active"
                                    id="diagnosis-tab"
                                    data-bs-toggle="pill"
                                    href="#subjective"
                                >
                                    Subjective
                                </a>
                            </li>
                            <li className="nav-item">
                                <a
                                    className="nav-link text-secondary"
                                    id="historic-tab"
                                    data-bs-toggle="pill"
                                    href="#objective"
                                >
                                    Objective
                                </a>
                            </li>
                            <li className="nav-item">
                                <a
                                    className="nav-link text-secondary"
                                    id="medications-tab"
                                    data-bs-toggle="pill"
                                    href="#assessment"
                                >
                                    Assessment
                                </a>
                            </li>
                            <li className="nav-item">
                                <a
                                    className="nav-link text-secondary"
                                    id="notes-tab"
                                    data-bs-toggle="pill"
                                    href="#plan"
                                >
                                    Plan
                                </a>
                            </li>
                            <li className="nav-item">
                                <a
                                    className="nav-link text-secondary"
                                    id="information-tab"
                                    data-bs-toggle="pill"
                                    href="#surgeryreport"
                                >
                                    Surgery Report
                                </a>
                            </li>
                            <li className="nav-item">
                                <a
                                    className="nav-link text-secondary"
                                    id="recommendations-tab"
                                    data-bs-toggle="pill"
                                    href="#dischargesummary"
                                >
                                    Discharge Summary
                                </a>
                            </li>
                            <li className="nav-item">
                                <a
                                    className="nav-link text-secondary"
                                    id="surgeryvisit1-tab"
                                    data-bs-toggle="pill"
                                    href="#surgeryvisit1"
                                >
                                    Surgery Visit
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
                <div class="tab-content">
                    {/* Subjective Tab Content */}
                    <div className="tab-pane fade show active" id="subjective">
                        <div className="container my-4">
                            <div className="card p-4 shadow-sm border-0">
                                <div className="row mb-3">
                                    <div className="col-md-3">
                                        <small className="text-muted">Pet Name</small>
                                        <p className="mb-2 fw-semibold">Max</p>
                                        <small className="text-muted">Vaccine Status</small>
                                        <p className="mb-2 fw-semibold text-success">Up to Date</p>
                                    </div>
                                    <div className="col-md-3">
                                        <small className="text-muted">Species / Breed</small>
                                        <p className="mb-2 fw-semibold">Dog / Labrador</p>
                                        <small className="text-muted">Owner</small>
                                        <p className="mb-2 fw-semibold">Jane Smith</p>
                                    </div>
                                    <div className="col-md-3">
                                        <small className="text-muted">Age / Gender</small>
                                        <p className="mb-2 fw-semibold">4 years / Male (Neutered)</p>
                                        <small className="text-muted">Patient ID</small>
                                        <p className="mb-2 fw-semibold">PT-101</p>
                                    </div>
                                    <div className="col-md-3">
                                        <small className="text-muted">Weight</small>
                                        <p className="mb-2 fw-semibold">22 kg</p>
                                        <small className="text-muted">Last Visit</small>
                                        <p className="mb-2 fw-semibold">2025-03-15</p>
                                    </div>
                                </div>
                                <div className="mb-4">
                                    <label className="form-label fw-semibold">Reason for Visit</label>
                                    <textarea
                                        className="form-control"
                                    />
                                </div>
                                <div className="d-flex justify-content-end">
                                    <button
                                        className="btn fw-semibold"
                                        style={{ backgroundColor: "#4a90a4", color: "#fff" }}
                                    >
                                        Next <i className="fa-solid fa-arrow-right ms-1" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Objective Tab Content */}
                    <div class="tab-pane fade" id="objective">
                        <Objective />
                    </div>


                    {/* Assessment Tab Content */}
                    <div class="tab-pane fade" id="assessment">
                        <Assessment />
                    </div>

                    {/* Plan Tab Content */}
                    <div class="tab-pane fade" id="plan">
                        <Plan />
                    </div>

                    {/* Surgeryreport Tab Content */}
                    <div class="tab-pane fade" id="surgeryreport">
                        <SurgeryReport />
                    </div>

                    {/* Dischargesummary Tab Content */}
                    <div class="tab-pane fade" id="dischargesummary">
                        <DischargeSummary />
                    </div>

                    {/* Surgeryvisit1 Tab Content */}
                    <div className="tab-pane fade" id="surgeryvisit1">
                        <SurgeryVisit />
                    </div>
                </div>
            </div>
        </>
    )
}

export default Subjective
