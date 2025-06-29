import React, { useState } from "react";
import "./patientmanagement.css";
import { useSearchParams } from "react-router-dom";
import { useGetPatientByIdQuery } from "../../../store/services/patientApi";
import { useCreateOcularExamMutation } from "../../../store/services/ocularExamApi";

const OcularExamFinding = () => {
  const [param] = useSearchParams();
  const patientId = param.get("patientId");
  const { data: getPatient } = useGetPatientByIdQuery(patientId, {
    skip: !patientId,
  });
  const [createOcularExam, { isLoading, isSuccess, isError, error }] =
    useCreateOcularExamMutation();
  const [formData, setFormData] = useState({
    od_right_eye: "",
    os_left_eye: "",
    document: null,
    status: "active",
  });
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };
  const handleSubmit = async () => {
    const data = new FormData();
    data.append("patient_id", patientId);
    data.append("od_right_eye", formData.od_right_eye);
    data.append("os_left_eye", formData.os_left_eye);
    data.append("status", formData.status);
    if (formData.document) {
      data.append("attachments", formData.document);
    }

    try {
      await createOcularExam(data).unwrap();
      alert("Ocular Exam created");
      setFormData({
        od_right_eye: "",
        os_left_eye: "",
        document: null,
        status: "active",
      });
    } catch (err) {
      console.error("Submission failed:", err);
    }
  };
  return (
    <div className="container-fluid p-4">
      <div className="row">
        {/* Left Column */}
        <div className="col-md-6 mb-4">
          <div className="card p-3">
            <div className="bg-light rounded shadow-sm p-3 mt-4">
              <h6 className="fw-bold text-primary mb-3">
                Previous Ocular Exam
              </h6>
              <div className="table-responsive">
                <table className="table table-bordered align-middle mb-0">
                  <thead className="fw-semibold text-muted">
                    <tr>
                      <th>Test Date</th>
                      <th>OD Findings</th>
                      <th>OS Findings</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Oct 15, 2023</td>
                      <td>Mild conjunctival hyperemia, cornea clear</td>
                      <td>Normal, no abnormalities detected</td>
                      <td>
                        <span className="badge rounded-pill bg-success bg-opacity-25 text-white px-3 py-2">
                          Normal
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>Sep 5, 2023</td>
                      <td>Mild epiphora, slight conjunctival redness</td>
                      <td>Normal, no abnormalities detected</td>
                      <td>
                        <span className="badge rounded-pill bg-warning bg-opacity-25 text-white px-3 py-2">
                          Low Normal(OD)
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Previous Vision Assessment Table */}
            <div className="ocular-exam-card border mt-5">
              <h6 className="fw-bold text-primary mb-3">
                Previous Vision Assessment
              </h6>
              <div className="table table-responsive">
                <table className="table ocular-exam-table table-hover table-bordered my-4">
                  <thead>
                    <tr>
                      <th>Test Date</th>
                      <th>Test Name</th>
                      <th>OD (Right Eye)</th>
                      <th>OS (Left Eye)</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Oct 15, 2023</td>
                      <td>Schirmer Tear Test</td>
                      <td>15mm/min</td>
                      <td>14mm/min</td>
                      <td>
                        <span className="badge bg-success">Normal</span>
                      </td>
                    </tr>
                    <tr>
                      <td>Oct 25, 2023</td>
                      <td>Fluorescein Stain Test</td>
                      <td>Negative</td>
                      <td>Negative</td>
                      <td>
                        <span className="badge bg-success">Normal</span>
                      </td>
                    </tr>
                    <tr>
                      <td>Sep 20, 2023</td>
                      <td>Intraocular Pressure</td>
                      <td>18mmHg</td>
                      <td>19mmHg</td>
                      <td>
                        <span className="badge bg-success">Normal</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Previous Ocular Diagnostics Table */}
            <div className="ocular-exam-card border mt-5">
              <h6 className="fw-bold text-primary mb-3">
                Previous Ocular Diagnostics
              </h6>
              <div className="table table-responsive">
                <table className="table ocular-exam-table table-hover table-bordered my-4">
                  <thead>
                    <tr>
                      <th>Test Date</th>
                      <th>Test Name</th>
                      <th>OD (Right Eye)</th>
                      <th>OS (Left Eye)</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Oct 15, 2023</td>
                      <td>Schirmer Tear Test</td>
                      <td>15mm/min</td>
                      <td>14mm/min</td>
                      <td>
                        <span className="badge bg-success">Normal</span>
                      </td>
                    </tr>
                    <tr>
                      <td>Oct 25, 2023</td>
                      <td>Fluorescein Stain Test</td>
                      <td>Negative</td>
                      <td>Negative</td>
                      <td>
                        <span className="badge bg-success">Normal</span>
                      </td>
                    </tr>
                    <tr>
                      <td>Sep 20, 2023</td>
                      <td>Intraocular Pressure</td>
                      <td>18mmHg</td>
                      <td>19mmHg</td>
                      <td>
                        <span className="badge bg-success">Normal</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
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
        </div>

        {/* Right Column */}
        <div className="col-md-6">
          <div className="ocular-exam-container card p-3">
            <div className="container mt-4">
              {/* Header with Add Test Button */}
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="fw-bold">Ocular Exam Findings</h5>
              </div>

              <hr />

              {/* Visit Details */}

              {/* Ocular Exam Inputs */}
              <div className="bg-light rounded shadow-sm p-3">
                <h6 className="fw-bold text-primary mb-3">Ocular Exam</h6>

                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    OD (Right Eye):
                  </label>
                  <textarea
                    className="form-control"
                    rows="3"
                    name="od_right_eye"
                    placeholder="Enter OD findings"
                    value={formData.od_right_eye}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    OS (Left Eye):
                  </label>
                  <textarea
                    className="form-control"
                    rows="3"
                    name="os_left_eye"
                    placeholder="Enter OS findings"
                    value={formData.os_left_eye}
                    onChange={handleChange}
                  />
                </div>

                <label className="form-label fw-semibold">Upload Picture</label>
                <div className="input-group mb-3">
                  <input
                    type="file"
                    className="form-control"
                    name="document"
                    onChange={handleChange}
                  />
                </div>

                <div className="text-end">
                  <button
                    type="button"
                    className="btn text-white"
                    style={{ backgroundColor: "#4a90a4" }}
                    onClick={handleSubmit}
                    disabled={isLoading}
                  >
                    {isLoading ? "Saving..." : "Add"}
                  </button>
                </div>
              </div>
            </div>

            <hr />

            <div className="bg-light rounded shadow-sm p-3 mt-4">
              <h6 className="fw-bold text-primary mb-3">Vision Assessment</h6>
              <div className="table-responsive">
                <table className="table table-borderless align-middle mb-0">
                  <thead className="fw-semibold text-muted">
                    <tr>
                      <th>Test Name</th>
                      <th>OD (Right Eye)</th>
                      <th>OS (Left Eye)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="fw-semibold">Menace Response</td>
                      <td>
                        <input
                          type="text"
                          className="form-control"
                          id="menace-od"
                          aria-describedby="text"
                          placeholder="Enter..."
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          className="form-control"
                          id="menace-os"
                          aria-describedby="text"
                          placeholder="Enter..."
                        />
                      </td>
                    </tr>
                    <tr>
                      <td className="fw-semibold">Pupillary Light Reflex</td>
                      <td>
                        <input
                          type="text"
                          className="form-control"
                          id="pupil-od"
                          aria-describedby="text"
                          placeholder="Enter..."
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          className="form-control"
                          id="pupil-os"
                          aria-describedby="text"
                          placeholder="Enter..."
                        />
                      </td>
                    </tr>
                    <tr>
                      <td className="fw-semibold">Dazzle Reflex</td>
                      <td>
                        <input
                          type="text"
                          className="form-control"
                          id="dazzle-od"
                          aria-describedby="text"
                          placeholder="Enter..."
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          className="form-control"
                          id="dazzle-os"
                          aria-describedby="text"
                          placeholder="Enter..."
                        />
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div className="text-end me-1 mt-3">
                  <button
                    type="button"
                    class="btn text-white"
                    style={{ backgroundColor: "#4a90a4" }}
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
            <hr />

            {/* Ocular Diagnostics Section */}
            <div className="ocular-exam-card border">
              <h6 className="fw-bold text-primary mb-3">Ocular Diagnostics</h6>
              <div className="row">
                <div className="col-md-4">
                  <div className="my-3">
                    <label htmlFor="test-name" className="fw-semibold">
                      Test Name
                    </label>
                    <p className="my-3">Schirmer Tear Test (mm/min)</p>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="my-3">
                    <label htmlFor="schirmer-od-value" className="fw-semibold">
                      OD (Right Eye)
                    </label>
                    <input
                      type="text"
                      id="schirmer-od-value"
                      className="mt-3 input-lab-test-size form-control"
                      placeholder="Right eye value"
                    />
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="my-3">
                    <label htmlFor="schirmer-os-value" className="fw-semibold">
                      OS (Left Eye)
                    </label>
                    <input
                      type="text"
                      id="schirmer-os-value"
                      className="mt-3 input-lab-test-size form-control"
                      placeholder="Left eye value"
                    />
                  </div>
                </div>
              </div>

              <div className="row">
                <div className="col-md-4">
                  <div>
                    <p className="my-3">Fluorescein Stain Test</p>
                  </div>
                </div>
                <div className="col-md-4">
                  <select
                    className="form-select p-2"
                    aria-label="Fluorescein OD"
                  >
                    <option selected>Select Results</option>
                    <option value="1">Negative</option>
                    <option value="2">Positive</option>
                    <option value="3">Stippled</option>
                  </select>
                </div>
                <div className="col-md-4">
                  <select
                    className="form-select p-2"
                    aria-label="Fluorescein OS"
                  >
                    <option selected>Select Results</option>
                    <option value="1">Negative</option>
                    <option value="2">Positive</option>
                    <option value="3">Stippled</option>
                  </select>
                </div>
              </div>

              <div className="row">
                <div className="col-md-4">
                  <div>
                    <p className="my-3">Intraocular Pressure (mmHg)</p>
                  </div>
                </div>
                <div className="col-md-4">
                  <div>
                    <input
                      type="text"
                      id="pressure-od-value"
                      className="mt-3 input-lab-test-size form-control"
                      placeholder="Right eye value"
                    />
                  </div>
                </div>
                <div className="col-md-4">
                  <div>
                    <input
                      type="text"
                      id="pressure-os-value"
                      className="mt-3 input-lab-test-size form-control"
                      placeholder="Left eye value"
                    />
                  </div>
                </div>
                <div className="text-end me-1 mt-3">
                  <button
                    type="button"
                    class="btn text-white"
                    style={{ backgroundColor: "#4a90a4" }}
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OcularExamFinding;
