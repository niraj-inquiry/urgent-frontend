import React from "react";
import "./diagnosistabs.css"
const PetInformation = () => {
  return (
    <>
      {/* Pet Information Tab Content */}
        <div className="container">
          <div className="card p-3" id="pdfContent">
            {/* Header */}
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div>
                <h5 className="fw-bold">Pet Information</h5>
                <p className="mb-0 text-muted">
                  Manage patient details and medical history
                </p>
              </div>
              <div className="d-flex gap-2">
                <button className="btn" style={{backgroundColor: "#b8b9b9", color: "white"}}>
                  <i className="fa-solid fa-print me-1" /> Print
                </button>
              </div>
            </div>
            {/* Accordion */}
            <div className="accordion" id="accordionExample">
              {/* Pet Info */}
              <div className="accordion-item">
                <h2 className="accordion-header" id="headingOne">
                  <button
                    className="accordion-button fw-semibold"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapseOne"
                  >
                    Pet Information
                  </button>
                </h2>
                <div
                  id="collapseOne"
                  className="accordion-collapse collapse show"
                >
                  <div className="accordion-body">
                    <div className="row g-3">
                      <div className="col-md-3">
                        <strong>Pet Name</strong>
                        <br />
                        Bruno
                      </div>
                      <div className="col-md-3">
                        <strong>Pet Age</strong>
                        <br />4 years old
                      </div>
                      <div className="col-md-3">
                        <strong>Pet Gender</strong>
                        <br />
                        Male
                      </div>
                      <div className="col-md-3">
                        <strong>Date of Birth</strong>
                        <br />
                        2021-04-12
                      </div>
                      <div className="col-md-3">
                        <strong>Pet Species</strong>
                        <br />
                        Dog
                      </div>
                      <div className="col-md-3">
                        <strong>Pet Breed</strong>
                        <br />
                        Labrador
                      </div>
                      <div className="col-md-3">
                        <strong>Reproduction Status</strong>
                        <br />
                        Neutered
                      </div>
                      <div className="col-md-3">
                        <strong>Patient ID</strong>
                        <br />
                        P-1043
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Owner Info */}
              <div className="accordion-item">
                <h2 className="accordion-header" id="headingTwo">
                  <button
                    className="accordion-button collapsed fw-semibold"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapseTwo"
                  >
                    Owner Information
                  </button>
                </h2>
                <div id="collapseTwo" className="accordion-collapse collapse">
                  <div className="accordion-body">
                    <div className="row g-3 mt-2">
                      <div className="col-md-4">
                        <strong>Owner Name</strong>
                        <br />
                        John Doe
                      </div>
                      <div className="col-md-4">
                        <strong>Contact Number</strong>
                        <br />
                        +91 9876543210
                      </div>
                      <div className="col-md-4">
                        <strong>Email Address</strong>
                        <br />
                        john.doe@email.com
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Vet Info */}
              <div className="accordion-item">
                <h2 className="accordion-header" id="headingThree">
                  <button
                    className="accordion-button collapsed fw-semibold"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapseThree"
                  >
                    Veterinarian Information
                  </button>
                </h2>
                <div id="collapseThree" className="accordion-collapse collapse">
                  <div className="accordion-body">
                    <h5 className="my-3">Primary Veterinarian</h5>
                    <form>
                      <div className="row g-3">
                        <div className="col-md-4">
                          <strong>Name</strong>
                          <br />
                          Dr. Smith
                        </div>
                        <div className="col-md-4">
                          <strong>Contact Number</strong>
                          <br />
                          +91 9123456789
                        </div>
                        <div className="col-md-4">
                          <strong>Clinic</strong>
                          <br />
                          City Vet Clinic
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
            {/* Medications */}
            <div className="row g-3 my-4">
              <div className="col-md-12">
                <div className="border rounded p-3 bg-light">
                  <h6 className="fw-bold mb-3">Current Medications</h6>
                  <div className="d-flex justify-content-between">
                    <p className="mb-1">
                      <span className="fw-semibold">Paracetamol</span>
                      <br />
                      <small>Dosage - 1 tab, Frequency - Twice daily</small>
                    </p>
                    <span className="badge text-bg-success">Active</span>
                  </div>
                  <div className="d-flex justify-content-between">
                    <p className="mb-1">
                      <span className="fw-semibold">Amoxicillin</span>
                      <br />
                      <small>Dosage - 500mg, Frequency - Once daily</small>
                    </p>
                    <span className="badge text-bg-success">Active</span>
                  </div>
                </div>
              </div>
            </div>
            {/* Diagnosis Info */}
            <div className="border rounded p-3 mb-4 bg-white">
              <h6 className="fw-bold mb-3">Diagnosis Information</h6>
              <div className="table-responsive">
                <table className="table table-bordered mb-0">
                  <thead>
                    <tr>
                      <th>Body Part</th>
                      <th>Diagnosis Name</th>
                      <th>Treating Veterinarian</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Chest</td>
                      <td>Canine Influenza</td>
                      <td>Dr. Smith</td>
                      <td>
                        <span className="badge text-white bg-success">Active</span>
                      </td>
                    </tr>
                    <tr>
                      <td>Leg</td>
                      <td>Arthritis</td>
                      <td>Dr. Smith</td>
                      <td>
                        <span className="badge text-white bg-success">Active</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            {/* Appointments */}
            <div className="border rounded p-3 mb-4 bg-white">
              <h6 className="fw-bold mb-3">Recent Appointments</h6>
              <div className="table-responsive">
                <table className="table table-bordered mb-0">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Provider</th>
                      <th>Type</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>2025-06-12 10:00 AM</td>
                      <td>Dr. Smith</td>
                      <td>Regular Checkup</td>
                      <td>
                        <span className="badge text-white bg-success">Completed</span>
                      </td>
                    </tr>
                    <tr>
                      <td>2025-05-28 09:30 AM</td>
                      <td>Dr. Smith</td>
                      <td>Follow-up</td>
                      <td>
                        <span className="badge text-white bg-success">Completed</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
    </>
  );
};

export default PetInformation;
