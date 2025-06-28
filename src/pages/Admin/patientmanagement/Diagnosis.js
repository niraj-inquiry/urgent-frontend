import React from "react";
import { useSearchParams } from "react-router-dom";
import {
  useGetDiagonosisByPatientIdQuery,
  useCreateDiagnosisMutation,
} from "../../../store/services/dignosisApi";

const Diagnosis = () => {
  const [param] = useSearchParams();
  const patientId = param.get("patientId");
  const { data: getDiagonosis, isLoading } = useGetDiagonosisByPatientIdQuery(
    patientId,
    {
      skip: !patientId,
    }
  );
  const [createDiagnosis, { isLoading: isCreating }] =
    useCreateDiagnosisMutation();
  // console.log({ getDiagonosis: getDiagonosis?.data });

  // State for diagnosis form
  const [bodyPart, setBodyPart] = React.useState("");
  const [diagnosisNameInput, setDiagnosisNameInput] = React.useState("");
  const [diagnosisNames, setDiagnosisNames] = React.useState([]);
  const [notes, setNotes] = React.useState("");

  // Add diagnosis name to badge list
  const handleAddDiagnosisName = (e) => {
    e.preventDefault();
    if (
      diagnosisNameInput.trim() &&
      !diagnosisNames.includes(diagnosisNameInput.trim())
    ) {
      setDiagnosisNames([...diagnosisNames, diagnosisNameInput.trim()]);
      setDiagnosisNameInput("");
    }
  };

  // Remove diagnosis name badge
  const handleRemoveDiagnosisName = (name) => {
    setDiagnosisNames(diagnosisNames.filter((n) => n !== name));
  };

  // Handle form submit
  const handleDiagnosisSubmit = async (e) => {
    e.preventDefault();
    if (!bodyPart || diagnosisNames.length === 0 || !patientId) return;
    const payload = {
      diagnosis_body_part: bodyPart,
      diagnosis_name: diagnosisNames,
      user_id: Number(patientId),
      // notes, // Uncomment if your backend accepts notes
    };
    try {
      await createDiagnosis(payload).unwrap();
      setBodyPart("");
      setDiagnosisNames([]);
      setDiagnosisNameInput("");
      setNotes("");
    } catch (error) {
      console.error("Failed to create diagnosis", error);
    }
  };

  return (
    <>
      <div className="container py-4">
        <div className="row">
          <div className="col-lg-8">
            {/* Add Diagnosis Form */}
            <div className="card p-4 mb-4">
              <h5 className="section-title">Add Diagnosis</h5>
              <form onSubmit={handleDiagnosisSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-bold">Body Part</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. Chest or Throat"
                    value={bodyPart}
                    onChange={(e) => setBodyPart(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label fw-bold">Diagnosis Name</label>
                  <div className="d-flex gap-2">
                    <input
                      type="text"
                      className="form-control mb-2"
                      placeholder="Enter diagnosis name..."
                      value={diagnosisNameInput}
                      onChange={(e) => setDiagnosisNameInput(e.target.value)}
                    />
                    <button
                      className="btn btn-primary mb-2"
                      type="button"
                      onClick={handleAddDiagnosisName}
                      disabled={!diagnosisNameInput.trim()}
                    >
                      Add
                    </button>
                  </div>
                  {/* Badge display list */}
                  <div className="mt-2">
                    {diagnosisNames.map((name, idx) => (
                      <span className="badge bg-primary me-1" key={idx}>
                        {name}
                        <button
                          type="button"
                          className="btn-close btn-close-white btn-sm ms-1"
                          onClick={() => handleRemoveDiagnosisName(name)}
                        />
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mb-3">
                  <label className="form-label fw-bold">Notes</label>
                  <textarea
                    className="form-control"
                    placeholder="Enter Note"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>
                <div className="d-flex gap-2">
                  <button
                    type="submit"
                    className="btn btn-custom fw-semibold"
                    disabled={isCreating}
                  >
                    {isCreating ? "Saving..." : "+ Add Custom"}
                  </button>
                </div>
              </form>
            </div>
            {/* Current Diagnoses Card */}
            <div className="card p-4 mb-4">
              <h5 className="section-title">Current Diagnoses</h5>
              {isLoading
                ? "Loading..."
                : getDiagonosis?.data?.map((diagnosis, index) => (
                    <div
                      className="bg-light p-2 rounded border mt-3"
                      key={index}
                    >
                      <h6 className="fw-bold mb-2">
                        {diagnosis?.diagnosis_body_part}
                      </h6>
                      {diagnosis?.diagnosis_name?.map((name, idx) => (
                        <span
                          className="badge rounded-pill  m-1"
                          style={{ color: "#000" }}
                          key={idx}
                        >
                          {name}
                        </span>
                      ))}

                      <p className="fw-lighter">
                        Note - {diagnosis?.notes || "No notes available"}
                      </p>
                    </div>
                  ))}
            </div>
          </div>
          {/* Sidebar */}
          <div className="col-lg-4">
            {/* Related Information Card */}
            <div className="card p-4 mb-4">
              <h5 className="section-title">Related Information</h5>
              <div className="bg-light p-2 rounded border mt-2">
                <h6 className="fw-bold mb-2">Medications</h6>
                <ul className="list-unstyled mb-3">
                  <li>
                    <i className="fa-solid fa-pills text-danger me-2" />
                    Paracetamol
                  </li>
                  <li>
                    <i className="fa-solid fa-pills text-danger me-2" />
                    Ibuprofen
                  </li>
                  <li>
                    <i className="fa-solid fa-pills text-danger me-2" />
                    Amoxicillin
                  </li>
                </ul>
              </div>
              <div className="bg-light p-2 rounded border mt-3">
                <h6 className="fw-bold mb-2">Recent Lab Results</h6>
                <ul className="list-unstyled">
                  <li>
                    <i
                      className="fa-solid fa-flask me-2"
                      style={{ color: "purple" }}
                    />
                    Blood Test
                  </li>
                  <li>
                    <i
                      className="fa-solid fa-flask me-2"
                      style={{ color: "purple" }}
                    />
                    X-Ray
                  </li>
                  <li>
                    <i
                      className="fa-solid fa-flask me-2"
                      style={{ color: "purple" }}
                    />
                    Urine Test
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="text-end mt-3">
          <button
            className="btn"
            style={{ backgroundColor: "#4a90a4", color: "#fff" }}
          >
            <i class="fa-solid fa-download"></i> Download
          </button>
        </div>
      </div>
    </>
  );
};

export default Diagnosis;
