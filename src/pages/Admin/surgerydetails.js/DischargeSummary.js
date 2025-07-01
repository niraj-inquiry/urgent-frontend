import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { useGetPatientByIdQuery } from '../../../store/services/patientApi';

const DischargeSummary = () => {
    const [param] = useSearchParams();
    const patientId = param.get("patientId");
    const { data: getPatient } = useGetPatientByIdQuery(patientId, {
        skip: !patientId,
    });
    const breed = getPatient?.data?.pet_breed
    const species = getPatient?.data?.pet_species

    return (
        <div className="container my-5">
            <h5 className="fw-semibold mb-4">Discharge Summary</h5>

            {/* Pet Info */}
            <div className="card border p-4 mb-4">
                <h6 className="fw-bold mb-3">Pet Information</h6>
                <div className="row g-3">
                    <div className="col-md-4">
                        <label className="form-label text-muted">Pet Name</label>
                        <input className="form-control" placeholder={getPatient?.data?.pet_name} readOnly />
                    </div>
                    <div className="col-md-4">
                        <label className="form-label text-muted">Species/Breed</label>
                        <input className="form-control" readOnly placeholder={` ${breed} / ${species}`} />
                    </div>
                    <div className="col-md-4">
                        <label className="form-label text-muted">Age</label>
                        <input className="form-control" readOnly placeholder={getPatient?.data?.pet_age} />
                    </div>
                    <div className="col-md-4">
                        <label className="form-label text-muted">Gender</label>
                        <input className="form-control" readOnly placeholder={getPatient?.data?.pet_gender} />
                    </div>
                    <div className="col-md-4">
                        <label className="form-label text-muted">Owner</label>
                        <input className="form-control" readOnly placeholder={getPatient?.data?.name} />
                    </div>
                    <div className="col-md-4">
                        <label className="form-label text-muted">Patient ID</label>
                        <input className="form-control" readOnly placeholder={getPatient?.data?.id} />
                    </div>
                </div>
            </div>

            {/* Treatment Summary */}
            <div className="card border p-4 mb-4">
                <h6 className="fw-bold mb-3">Treatment Summary</h6>
                <div className="row g-3 mb-3">
                    <div className="col-md-6">
                        <label className="form-label text-muted">Admission Date</label>
                        <input type="date" className="form-control" defaultValue="2025-06-24" />
                    </div>
                    <div className="col-md-6">
                        <label className="form-label text-muted">Discharge Date</label>
                        <input type="date" className="form-control" defaultValue="2025-06-27" />
                    </div>
                    <div className="col-12">
                        <label className="form-label text-muted">Primary Diagnosis</label>
                        <input
                            className="form-control"
                            defaultValue="Acute Gastroenteritis with mild dehydration"
                        />
                    </div>
                </div>
                <div>
                    <label className="form-label text-muted mb-1">Treatment Provided</label>
                    <ul className="list-unstyled mb-0">
                        <li className="d-flex align-items-center mb-2">
                            <i className="fa-solid fa-circle me-2 text-dark fs-6" />
                            IV Fluid Therapy
                        </li>
                        <li className="d-flex align-items-center mb-2">
                            <i className="fa-solid fa-circle me-2 text-dark fs-6" />
                            Antibiotic Treatment
                        </li>
                        <li className="d-flex align-items-center mb-2">
                            <i className="fa-solid fa-circle me-2 text-dark fs-6" />
                            Gastrointestinal Support Medication
                        </li>
                        <li className="d-flex align-items-center mb-2">
                            <i className="fa-solid fa-circle me-2 text-dark fs-6" />
                            Dietary Management
                        </li>
                    </ul>
                </div>
            </div>

            {/* Medication Details */}
            <div className="card border p-4 mb-4">
                <h6 className="fw-bold mb-3">Medication Details</h6>
                <div className="table-responsive">
                    <table className="table table-bordered mb-0">
                        <thead className="table-light">
                            <tr>
                                <th>Medication</th>
                                <th>Dosage</th>
                                <th>Frequency</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><input className="form-control" defaultValue="Metronidazole" /></td>
                                <td><input className="form-control" defaultValue="250mg" /></td>
                                <td><input className="form-control" defaultValue="Twice a day" /></td>
                            </tr>
                            <tr>
                                <td><input className="form-control" defaultValue="Ondansetron" /></td>
                                <td><input className="form-control" defaultValue="4mg" /></td>
                                <td><input className="form-control" defaultValue="Once a day" /></td>
                            </tr>
                            <tr>
                                <td><input className="form-control" defaultValue="Sucralfate" /></td>
                                <td><input className="form-control" defaultValue="500mg" /></td>
                                <td><input className="form-control" defaultValue="Before meals" /></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Care Instructions */}
            <div className="card border p-4 mb-4">
                <h6 className="fw-bold mb-3">Care Instructions</h6>
                <ul className="list-group list-group-flush">
                    <li className="list-group-item px-0 d-flex align-items-start">
                        <i className="fa-solid fa-circle-check me-2 mt-1 text-dark" />
                        Feed small, frequent meals of prescribed gastrointestinal diet
                    </li>
                    <li className="list-group-item px-0 d-flex align-items-start">
                        <i className="fa-solid fa-circle-check me-2 mt-1 text-dark" />
                        Ensure fresh water is always available
                    </li>
                    <li className="list-group-item px-0 d-flex align-items-start">
                        <i className="fa-solid fa-circle-check me-2 mt-1 text-dark" />
                        Limit exercise for the next 48 hours
                    </li>
                    <li className="list-group-item px-0 d-flex align-items-start">
                        <i className="fa-solid fa-circle-check me-2 mt-1 text-dark" />
                        Monitor for signs of vomiting or diarrhea
                    </li>
                </ul>
            </div>

            {/* Follow-up Details */}
            <div className="card border p-4 mb-4">
                <h6 className="fw-bold mb-3">Follow-up Details</h6>
                <div className="row g-3">
                    <div className="col-md-6">
                        <label className="form-label text-muted">Next Appointment</label>
                        <input className="form-control" type="datetime-local" defaultValue="2025-07-01T10:00" />
                    </div>
                    <div className="col-md-6">
                        <label className="form-label text-muted">Emergency Contact</label>
                        <input className="form-control" type="tel" defaultValue="+91-9876543210" />
                    </div>
                </div>
            </div>

            {/* Veterinarian Info */}
            <div className="card border p-4 mb-4 d-flex justify-content-between align-items-center flex-md-row flex-column">
                <div className="mb-3 mb-md-0">
                    <h6 className="fw-bold mb-2">Veterinarian Information</h6>
                    <div>
                        <label className="form-label text-muted">Treating Veterinarian</label>
                        <input className="form-control mb-2" defaultValue="Dr. Sarah Johnson" />
                        <input className="form-control" defaultValue="License No: VET2024-8756" />
                    </div>
                </div>
                <div className="text-center">
                    <img
                        src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Signature_Paul_Signature.svg/2560px-Signature_Paul_Signature.svg.png"
                        alt="Digital Signature"
                        style={{ width: 120 }}
                    />
                    <p className="small text-muted mt-1 mb-0">Digital Signature &amp; Stamp</p>
                </div>
            </div>

            {/* Print Button */}
            <div className="text-end">
                <button className="btn px-4" style={{ backgroundColor: "#4a90a4", color: "#fff" }}>
                    Print
                </button>
            </div>
        </div>
    );
};

export default DischargeSummary;
