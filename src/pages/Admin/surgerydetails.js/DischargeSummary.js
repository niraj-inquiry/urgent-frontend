import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useGetPatientByIdQuery } from "../../../store/services/patientApi";
import CommonModal from "../../../components/common/modal";
import { useGetAllLaboratoryInventoryQuery } from "../../../store/services/laboratoryinventoryApi"
import { useGetLastSurgeryVisitQuery } from "../../../store/services/sergeryReportApi";
const DischargeSummary = () => {
    const [openAddInstructionModel, seopenAddInstructionModel] = useState(false)
    const [openAddMedicineModel, setopenopenAddMedicineModel] = useState(false)

    const [instructions, setInstructions] = useState([
        "Feed small, frequent meals of prescribed gastrointestinal diet",
        "Ensure fresh water is always available",
        "Limit exercise for the next 48 hours",
        "Monitor for signs of vomiting or diarrhea",
    ]);
    const [param] = useSearchParams();
    const patientId = param.get("patientId");
    const { data: getPatient } = useGetPatientByIdQuery(patientId, {
        skip: !patientId,
    });
    const breed = getPatient?.data?.pet_breed
    const species = getPatient?.data?.pet_species

    const [newInstruction, setNewInstruction] = useState("");

    const handleAddInstruction = () => {
        if (newInstruction.trim() === "") return;
        setInstructions([...instructions, newInstruction.trim()]);
        setNewInstruction("");
        seopenAddInstructionModel(false)
    };

    const handleDeleteInstruction = (indexToDelete) => {
        const updatedList = instructions.filter(
            (_, index) => index !== indexToDelete
        );
        setInstructions(updatedList);
    };

    const [treatments, setTreatments] = useState([
        "IV Fluid Therapy",
        "Antibiotic Treatment",
        "Gastrointestinal Support Medication",
        "Dietary Management",
    ]);

    const [newTreatment, setNewTreatment] = useState("");

    const handleAddTreatment = () => {
        if (newTreatment.trim() === "") return;

        setTreatments([...treatments, newTreatment.trim()]);
        setNewTreatment("");

        // Close the modal manually
        document.getElementById("closeTreatmentModal").click();
    };

    const handleDeleteTreatment = (indexToDelete) => {
        const updatedList = treatments.filter(
            (_, index) => index !== indexToDelete
        );
        setTreatments(updatedList);
    };

    const [medicationName, setmedicationName] = useState("");
    const [dosage, setDosage] = useState("");
    const [frequency, setFrequency] = useState("");
    const [medicationData, setMedicationData] = useState(
        [
            {
                medicationName: "Ondansetron",
                dosage: "4mg",
                frequency: "Once a day"
            },
            {
                medicationName: "Sucralfate",
                dosage: "500mg",
                frequency: "Before meals"
            }
        ]

    )
    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = {
            medicationName: medicationName,
            dosage,
            frequency,
        };
        setMedicationData((prev) => [...prev, formData]);
        setopenopenAddMedicineModel(false)

    };
    const { data: getallMedicines } = useGetAllLaboratoryInventoryQuery()
    const handleDeletemedication = (indexToDelete)=>{
         const updatedList = medicationData.filter(
            (_, index) => index !== indexToDelete
        );
        setMedicationData(updatedList);
    }

    const { data:lastVisitData, isLoading, error } = useGetLastSurgeryVisitQuery(patientId); 
    console.log(lastVisitData?.data)
    console.log(lastVisitData?.data?.surgeon_name, ":surgeon_name")

console.log(lastVisitData?.data?.surgeon_license_number, ":surgeon_license_number")


    return (
        <div className="container my-5">
            <h5 className="fw-semibold mb-4">Discharge Summary</h5>

            {/* Pet Info */}
            <div className="card border p-4 mb-4">
                <h6 className="fw-bold mb-3">Pet Information</h6>
                <div className="row g-3">
                    <div className="col-md-4">
                        <label className="form-label text-muted">Pet Name</label>
                        <input className="form-control" readOnly placeholder={getPatient?.data?.pet_name} />
                    </div>
                    <div className="col-md-4">
                        <label className="form-label text-muted">Species/Breed</label>
                        <input className="form-control" readOnly placeholder={`${breed}/${species}`} />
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
                        <input
                            type="date"
                            className="form-control"
                            defaultValue="2025-06-24"
                        />
                    </div>
                    <div className="col-md-6">
                        <label className="form-label text-muted">Discharge Date</label>
                        <input
                            type="date"
                            className="form-control"
                            defaultValue="2025-06-27"
                        />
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
                    <div className="d-flex justify-content-between mb-3">
                        <h6 className="fw-bold">Treatment Provided</h6>
                        <button
                            type="button"
                            className="btn text-white"
                            data-bs-toggle="modal"
                            data-bs-target="#addtreatment"
                            style={{ backgroundColor: "#4a90a4" }}
                        >
                            <i className="fa-solid fa-plus"></i> Add
                        </button>
                    </div>

                    <ul className="list-unstyled mb-0">
                        {treatments.map((treatment, index) => (
                            <li
                                key={index}
                                className="d-flex align-items-center justify-content-between mb-2 border-bottom pb-1"
                            >
                                <div className="d-flex align-items-center">
                                    <i className="fa-solid fa-circle me-2 text-dark fs-6" />
                                    {treatment}
                                </div>
                                <button
                                    className="btn btn-sm text-danger"
                                    onClick={() => handleDeleteTreatment(index)}
                                >
                                    <i className="fa-solid fa-trash"></i>
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Add Treatment Modal */}
            <div
                className="modal fade"
                id="addtreatment"
                tabIndex="-1"
                aria-labelledby="exampleModalLabel"
                aria-hidden="true"
            >
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title" id="exampleModalLabel">
                                Add Treatment Provided
                            </h5>
                            <button
                                type="button"
                                className="btn-close"
                                data-bs-dismiss="modal"
                                aria-label="Close"
                                id="closeTreatmentModal"
                            ></button>
                        </div>
                        <div className="modal-body">
                            <label htmlFor="treatmentInput" className="form-label">
                                Enter Treatment
                            </label>
                            <input
                                type="text"
                                className="form-control"
                                id="treatmentInput"
                                value={newTreatment}
                                onChange={(e) => setNewTreatment(e.target.value)}
                            />
                        </div>
                        <div className="modal-footer">
                            <button
                                type="button"
                                className="btn text-white"
                                data-bs-dismiss="modal"
                                style={{ backgroundColor: "#b8b9b9" }}
                            >
                                Close
                            </button>
                            <button
                                type="button"
                                className="btn text-white"
                                style={{ backgroundColor: "#4a90a4" }}
                                onClick={handleAddTreatment}
                            >
                                Add
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Medication Details */}
            <div className="card border p-4 mb-4">
                <div className="d-flex justify-content-between mb-2">
                    <h6 className="fw-bold mb-3">Medication Details</h6>
                    <button onClick={() => setopenopenAddMedicineModel(true)} className="btn btn-primary" style={{ backgroundColor: "#4a90a4" }}> <i className="fa-solid fa-plus"></i> Add</button>
                </div>
                <div className="table-responsive">
                    <table className="table table-bordered mb-0">
                        <thead className="table-light">
                            <tr>
                                <th>Medication</th>
                                <th>Dosage</th>
                                <th>Frequency</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>

                            {medicationData.map((item, index) => {
                                return (
                                    <tr>
                                        <td>
                                            <input
                                                className="form-control"
                                                readOnly
                                                defaultValue={item.medicationName}
                                            />
                                        </td>
                                        <td>
                                            <input className="form-control" readOnly defaultValue={item.dosage} />
                                        </td>
                                        <td>
                                            <input className="form-control" readOnly defaultValue={item.frequency} />
                                        </td>
                                        <td>
                                            <button
                                                className="btn btn-sm text-danger"
                                                onClick={() => handleDeletemedication(index)}
                                                title="Delete"
                                            >
                                                <i className="fa-solid fa-trash"></i>
                                            </button>

                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            <CommonModal open={openAddMedicineModel} setOpen={setopenopenAddMedicineModel}>
                <div>
                    <h4>Add Medication</h4>
                    <hr />
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Medication</label>
                            <select
                                className="form-control"
                                value={medicationName}
                                onChange={(e) => setmedicationName(e.target.value)}
                            >
                                <option value="">Select a medication</option>
                                {getallMedicines?.data?.map((med) => (
                                    <option key={med.id} value={med.item_name}>
                                        {med.item_name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Dosage</label>
                            <input
                                type="text"
                                className="form-control"
                                value={dosage}
                                onChange={(e) => setDosage(e.target.value)}
                            />
                        </div>

                        <div className="form-group">
                            <label>Frequency</label>
                            <input
                                type="text"
                                className="form-control"
                                value={frequency}
                                onChange={(e) => setFrequency(e.target.value)}
                            />
                        </div>

                        <hr />
                        <div className="form-group">
                            <button type="button" className="btn btn-dark btn-sm me-2">
                                Close
                            </button>
                            <button type="submit" className="btn btn-success btn-sm">
                                Add
                            </button>
                        </div>
                    </form>
                </div>

            </CommonModal>

            {/* Care Instructions */}
            <div className="card border p-4 mb-4">
                <div className="mb-3 d-flex justify-content-between">
                    <h6 className="fw-bold">Care Instructions</h6>
                    <button
                        className="btn text-white"
                        // data-bs-toggle="modal"
                        // data-bs-target="#addInstruction"
                        onClick={() => seopenAddInstructionModel(true)}

                        style={{ backgroundColor: "#4a90a4" }}
                    >
                        <i className="fa-solid fa-plus"></i> Add
                    </button>
                </div>

                <ul className="list-group list-group-flush">
                    {instructions.map((item, index) => (
                        <li
                            key={index}
                            className="list-group-item px-0 d-flex justify-content-between align-items-start"
                        >
                            <div className="d-flex align-items-start">
                                <i className="fa-solid fa-circle-check me-2 mt-1 text-dark" />
                                {item}
                            </div>
                            <button
                                className="btn btn-sm text-danger"
                                onClick={() => handleDeleteInstruction(index)}
                                title="Delete"
                            >
                                <i className="fa-solid fa-trash"></i>
                            </button>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Modal */}

            <CommonModal open={openAddInstructionModel} setOpen={seopenAddInstructionModel} width={500}>
                <div
                // className="modal fade"
                // id="addInstruction"
                // tabIndex="-1"
                // aria-labelledby="exampleModalLabel"
                // aria-hidden="true"
                >
                    <div>
                        <div>
                            <div className="modal-header">
                                <h5 className="modal-title" id="exampleModalLabel">
                                    Add Instructions
                                </h5>
                                <button
                                    type="button"
                                    className="btn-close"
                                    onClick={() => seopenAddInstructionModel(false)}
                                    aria-label="Close"

                                ></button>
                            </div>
                            <div className="modal-body">
                                <label htmlFor="instructionInput" className="form-label">
                                    Enter Instruction
                                </label>
                                <input
                                    type="text"
                                    className="form-control"
                                    id="instructionInput"
                                    value={newInstruction}
                                    onChange={(e) => setNewInstruction(e.target.value)}
                                />
                            </div>
                            <div className="modal-footer">
                                <button
                                    type="button"
                                    className="btn text-white"
                                    onClick={() => seopenAddInstructionModel(false)}
                                    style={{ backgroundColor: "#b8b9b9" }}
                                >
                                    Close
                                </button>
                                <button
                                    type="button"
                                    className="btn text-white"
                                    style={{ backgroundColor: "#4a90a4" }}
                                    onClick={handleAddInstruction}
                                >
                                    Add
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </CommonModal>

            {/* Follow-up Details */}
            <div className="card border p-4 mb-4">
                <h6 className="fw-bold mb-3">Follow-up Details</h6>
                <div className="row g-3">
                    <div className="col-md-6">
                        <label className="form-label text-muted">Next Appointment</label>
                        <input
                            className="form-control"
                            type="datetime-local"
                            defaultValue="2025-07-01T10:00"
                        />
                    </div>
                    <div className="col-md-6">
                        <label className="form-label text-muted">Emergency Contact</label>
                        <input
                            className="form-control"
                            type="tel"
                            defaultValue="+91-9876543210"
                        />
                    </div>
                </div>
            </div>

            {/* Veterinarian Info */}
            <div className="card border p-4 mb-4 d-flex justify-content-between align-items-center flex-md-row flex-column">
                <div className="mb-3 mb-md-0">
                    <h6 className="fw-bold mb-2">Veterinarian Information</h6>
                    <div>
                        <label className="form-label text-muted">
                            Treating Veterinarian
                        </label>
                        <input
                            className="form-control mb-2"
                            placeholder={lastVisitData?.data?.surgeon_name}
                            readOnly
                        />
                        <input
                            className="form-control"
                            readOnly
                            placeholder={`License No: ${lastVisitData?.data?.surgeon_license_number}`}
                        />
                    </div>
                </div>
                {/* <div className="text-center">
                    <img
                        src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Signature_Paul_Signature.svg/2560px-Signature_Paul_Signature.svg.png"
                        alt="Digital Signature"
                        style={{ width: 120 }}
                    />
                    <p className="small text-muted mt-1 mb-0">
                        Digital Signature &amp; Stamp
                    </p>
                </div> */}
            </div>

            {/* Print Button */}
            <div className="text-end">
                <button
                    className="btn px-4"
                    style={{ backgroundColor: "#4a90a4", color: "#fff" }}
                >
                    Print
                </button>
            </div>
        </div>
    );
};

export default DischargeSummary;
