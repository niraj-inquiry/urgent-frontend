import React, { useState } from "react";
import "./patientmanagement.css";
import { useSearchParams } from "react-router-dom";
import { useGetPatientByIdQuery } from "../../../store/services/patientApi";
import {
  useCreateOcularassesmentMutation,
  useCreateOcularDiagonosisMutation,
  useCreateOcularExamMutation,
  useGetOcularassesmentByPatientIdQuery,
  useGetOcularDiagonosisByPatientIdQuery,
  useGetOcularExamByPatientIdQuery,
} from "../../../store/services/ocularExamApi";
import moment from "moment";

const OcularExamFinding = () => {
  const [param] = useSearchParams();
  const patientId = param.get("patientId");
  const tests = ["Menace Response", "Pupillary Light Reflex", "Dazzle Reflex"];
  // For sorting
  const [sortOrder, setSortOrder] = useState("desc");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortOrderAss, setSortOrderAss] = useState("desc");
  const [currentPageAss, setCurrentPageAss] = useState(1);
  const [sortOrderDia, setSortOrderDia] = useState("desc");
  const [currentPageDia, setCurrentPageDia] = useState(1);
  const itemsPerPage = 5;
  const itemsPerPageAss = 5;
  const itemsPerPageDia = 5;



  const [formData1, setFormData1] = useState(
    tests.reduce((acc, test) => {
      acc[test] = { od: "", os: "" };
      return acc;
    }, {})
  );
  const handleChange1 = (test, field, value) => {
    setFormData1((prev) => ({
      ...prev,
      [test]: {
        ...prev[test],
        [field]: value,
      },
    }));
  };
  const [createOcularassesment, { isLoading: isLoadingocularass }] =
    useCreateOcularassesmentMutation();
  const [status, setStatus] = useState("pending");
  const { data: getPatient } = useGetPatientByIdQuery(patientId, {
    skip: !patientId,
  });
  const { data: ocularExam } = useGetOcularExamByPatientIdQuery(patientId, {
    skip: !patientId,
  });
  const { data: getOcularAss } = useGetOcularassesmentByPatientIdQuery(
    patientId,
    {
      skip: !patientId,
    }
  );
  const { data: ocularDia } = useGetOcularDiagonosisByPatientIdQuery(
    patientId,
    {
      skip: !patientId,
    }
  );

  const sortedOcularExam = [...(ocularExam?.data || [])].sort((a, b) => {
    return sortOrder === "asc"
      ? new Date(a.created_at) - new Date(b.created_at)
      : new Date(b.created_at) - new Date(a.created_at);
  });

  const sortedAssessment = [...(getOcularAss?.data || [])].sort((a, b) => {
    return sortOrderAss === "asc"
      ? new Date(a.createdAt) - new Date(b.createdAt)
      : new Date(b.createdAt) - new Date(a.createdAt);
  });

  const paginateAssessment = (data) => {
    const start = (currentPageAss - 1) * itemsPerPageAss;
    return data.slice(start, start + itemsPerPageAss);
  };
  const sortedDiagnostics = [...(ocularDia?.data || [])].sort((a, b) => {
    return sortOrderDia === "asc"
      ? new Date(a.createdAt) - new Date(b.createdAt)
      : new Date(b.createdAt) - new Date(a.createdAt);
  });

  const paginateDiagnostics = (data) => {
    const start = (currentPageDia - 1) * itemsPerPageDia;
    return data.slice(start, start + itemsPerPageDia);
  };

  const paginate = (data) => {
    const start = (currentPage - 1) * itemsPerPage;
    return data.slice(start, start + itemsPerPage);
  };
  const [createOcularExam, { isLoading, isSuccess, isError, error }] =
    useCreateOcularExamMutation();
  const [createOcularDiagonosis, { isLoading: isSubmittingDiag }] =
    useCreateOcularDiagonosisMutation();
  const handleDiagChange = (test, eye, value) => {
    setOcularDiagnostics((prev) => ({
      ...prev,
      [test]: {
        ...prev[test],
        [eye]: value,
      },
    }));
  };

  const [formData, setFormData] = useState({
    od_right_eye: "",
    os_left_eye: "",
    document: null,
    status: "active",
  });
  const [ocularDiagnostics, setOcularDiagnostics] = useState({
    schirmer: { od: "", os: "" },
    fluorescein: { od: "", os: "" },
    pressure: { od: "", os: "" },
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };
  const handleSubmit1 = async () => {
    try {
      for (const testName of tests) {
        const testData = formData1[testName]; // ✅ Fix here

        if (!testData) {
          console.warn(`Missing form data for: ${testName}`);
          continue;
        }

        const payload = {
          patient_id: patientId,
          test_name: testName,
          od_right_eye: testData.od,
          os_left_eye: testData.os,
          status,
        };

        console.log("Sending payload:", payload); // Optional debug
        await createOcularassesment(payload).unwrap();
      }

      alert("Ocular assessments submitted successfully!");
    } catch (error) {
      alert("Submission failed");
      console.error("API Error:", error);
    }
  };

  const handleSubmit = async () => {
    const data = new FormData();
    data.append("patient_id", parseInt(patientId));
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
  const handleDiagSubmit = async () => {
    try {
      const allTests = [
        {
          test_name: "Schirmer Tear Test",
          od_right_eye: ocularDiagnostics.schirmer.od,
          os_left_eye: ocularDiagnostics.schirmer.os,
        },
        {
          test_name: "Fluorescein Stain Test",
          od_right_eye: ocularDiagnostics.fluorescein.od,
          os_left_eye: ocularDiagnostics.fluorescein.os,
        },
        {
          test_name: "Intraocular Pressure",
          od_right_eye: ocularDiagnostics.pressure.od,
          os_left_eye: ocularDiagnostics.pressure.os,
        },
      ];

      const filledTests = allTests.filter(
        (test) => test.od_right_eye || test.os_left_eye
      );

      if (filledTests.length === 0) {
        alert("Please fill at least one test before submitting.");
        return;
      }

      for (const test of filledTests) {
        await createOcularDiagonosis({
          patient_id: patientId,
          ...test,
          status: "pending",
        }).unwrap();
      }

      alert("Submitted only filled Ocular Diagnostics successfully!");
    } catch (error) {
      alert("Submission failed");
      console.error(error);
    }
  };

  console.log({ ocularDia: ocularDia?.data });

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
                    {paginate(sortedOcularExam).map((exam, index) => (
                      <tr key={index}>
                        <td>
                          {exam?.created_at
                            ? moment(exam.created_at).format("MM-DD-YYYY")
                            : "N/A"}
                        </td>
                        <td>{exam?.od_right_eye}</td>
                        <td>{exam?.os_left_eye || "Normal, no abnormalities detected"}</td>
                        <td>
                          <span className="badge rounded-pill bg-success bg-opacity-25 text-white px-3 py-2">
                            {exam?.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {/* Pagination and Sort Controls */}
                <div className="d-flex justify-content-between align-items-center mt-2">
                  <div className="d-flex align-items-center gap-2">
                    <button
                      className="btn btn-sm btn-outline-primary"
                      onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                      disabled={currentPage === 1}
                    >
                      Prev
                    </button>
                    <span className="fw-semibold">Page {currentPage}</span>
                    <button
                      className="btn btn-sm btn-outline-primary"
                      onClick={() => setCurrentPage((prev) => prev + 1)}
                      disabled={
                        currentPage * itemsPerPage >= (ocularExam?.data?.length || 0)
                      }
                    >
                      Next
                    </button>
                  </div>

                  <div>
                    <button
                      className="btn btn-sm text-muted"
                      onClick={() => {
                        setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
                        setCurrentPage(1); // Reset to first page on sort change
                      }}
                    >
                      Sort by Date: {sortOrder === "asc" ? "↑" : "↓"}
                    </button>
                  </div>
                </div>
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
                      <th>
                        Test Date{" "}
                        <button
                          className="btn btn-sm btn-link text-decoration-none"
                          onClick={() => {
                            setSortOrderAss(sortOrderAss === "asc" ? "desc" : "asc");
                            setCurrentPageAss(1);
                          }}
                        >
                          {sortOrderAss === "asc" ? "↑" : "↓"}
                        </button>
                      </th>
                      <th>Test Name</th>
                      <th>OD (Right Eye)</th>
                      <th>OS (Left Eye)</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginateAssessment(sortedAssessment).map((assessment, index) => (
                      <tr key={index}>
                        <td>
                          {assessment?.createdAt
                            ? moment(assessment.createdAt).format("MM-DD-YYYY")
                            : "N/A"}
                        </td>
                        <td>{assessment?.test_name}</td>
                        <td>{assessment?.od_right_eye}</td>
                        <td>{assessment?.os_left_eye}</td>
                        <td>
                          <span className="badge bg-success">
                            {assessment?.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {/* Pagination Controls */}
                <div className="d-flex justify-content-between align-items-center mt-2">
                  <div>
                    <button
                      className="btn btn-sm btn-outline-primary me-2"
                      onClick={() =>
                        setCurrentPageAss((prev) => Math.max(prev - 1, 1))
                      }
                      disabled={currentPageAss === 1}
                    >
                      Prev
                    </button>
                    <span>Page {currentPageAss}</span>
                    <button
                      className="btn btn-sm btn-outline-primary ms-2"
                      onClick={() => setCurrentPageAss((prev) => prev + 1)}
                      disabled={
                        currentPageAss * itemsPerPageAss >=
                        (getOcularAss?.data?.length || 0)
                      }
                    >
                      Next
                    </button>
                  </div>
                </div>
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
                      <th>
                        Test Date{" "}
                        <button
                          className="btn btn-sm btn-link text-decoration-none"
                          onClick={() => {
                            setSortOrderDia(sortOrderDia === "asc" ? "desc" : "asc");
                            setCurrentPageDia(1);
                          }}
                        >
                          {sortOrderDia === "asc" ? "↑" : "↓"}
                        </button>
                      </th>
                      <th>Test Name</th>
                      <th>OD (Right Eye)</th>
                      <th>OS (Left Eye)</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginateDiagnostics(sortedDiagnostics).map((diagnosis, index) => (
                      <tr key={index}>
                        <td>
                          {diagnosis?.createdAt
                            ? moment(diagnosis.createdAt).format("MM-DD-YYYY")
                            : "N/A"}
                        </td>
                        <td>{diagnosis?.test_name}</td>
                        <td>{diagnosis?.od_right_eye}</td>
                        <td>{diagnosis?.os_left_eye}</td>
                        <td>
                          <span className="badge bg-success">{diagnosis?.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {/* Pagination Controls */}
                <div className="d-flex justify-content-between align-items-center mt-2">
                  <div>
                    <button
                      className="btn btn-sm btn-outline-primary me-2"
                      onClick={() => setCurrentPageDia((prev) => Math.max(prev - 1, 1))}
                      disabled={currentPageDia === 1}
                    >
                      Prev
                    </button>
                    <span>Page {currentPageDia}</span>
                    <button
                      className="btn btn-sm btn-outline-primary ms-2"
                      onClick={() => setCurrentPageDia((prev) => prev + 1)}
                      disabled={
                        currentPageDia * itemsPerPageDia >= (ocularDia?.data?.length || 0)
                      }
                    >
                      Next
                    </button>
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
                    {Object.entries(formData1).map(([test, values]) => (
                      <tr key={test}>
                        <td className="fw-semibold">{test}</td>
                        <td>
                          <input
                            type="text"
                            className="form-control"
                            value={values.od}
                            onChange={(e) =>
                              handleChange1(test, "od", e.target.value)
                            }
                            placeholder="Enter..."
                          />
                        </td>
                        <td>
                          <input
                            type="text"
                            className="form-control"
                            value={values.os}
                            onChange={(e) =>
                              handleChange1(test, "os", e.target.value)
                            }
                            placeholder="Enter..."
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div className="d-flex justify-content-between align-items-center mt-3">
                  <div>
                    <label>Status: </label>
                    <select
                      className="form-select w-auto d-inline ms-2"
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                    >
                      <option value="pending">Pending</option>
                      <option value="completed">Completed</option>
                      <option value="normal">Normal</option>
                      <option value="abnormal">Abnormal</option>
                    </select>
                  </div>

                  <button
                    type="button"
                    className="btn text-white"
                    style={{ backgroundColor: "#4a90a4" }}
                    onClick={() => handleSubmit1()}
                    disabled={isLoadingocularass}
                  >
                    {isLoadingocularass ? "Submitting..." : "Add"}
                  </button>
                </div>
              </div>
            </div>
            <hr />

            {/* Ocular Diagnostics Section */}
            <div className="ocular-exam-card border mt-4">
              <h6 className="fw-bold text-primary mb-3">Ocular Diagnostics</h6>

              {/* Schirmer Tear Test */}
              <div className="row mb-3">
                <div className="col-md-4">
                  <p className="fw-semibold mb-1">
                    Schirmer Tear Test (mm/min)
                  </p>
                </div>
                <div className="col-md-4">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="OD (Right Eye)"
                    value={ocularDiagnostics.schirmer.od}
                    onChange={(e) =>
                      handleDiagChange("schirmer", "od", e.target.value)
                    }
                  />
                </div>
                <div className="col-md-4">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="OS (Left Eye)"
                    value={ocularDiagnostics.schirmer.os}
                    onChange={(e) =>
                      handleDiagChange("schirmer", "os", e.target.value)
                    }
                  />
                </div>
              </div>

              {/* Fluorescein Stain Test */}
              <div className="row mb-3">
                <div className="col-md-4">
                  <p className="fw-semibold mb-1">Fluorescein Stain Test</p>
                </div>
                <div className="col-md-4">
                  <select
                    className="form-select"
                    value={ocularDiagnostics.fluorescein.od}
                    onChange={(e) =>
                      handleDiagChange("fluorescein", "od", e.target.value)
                    }
                  >
                    <option value="">Select OD</option>
                    <option value="Negative">Negative</option>
                    <option value="Positive">Positive</option>
                    <option value="Stippled">Stippled</option>
                  </select>
                </div>
                <div className="col-md-4">
                  <select
                    className="form-select"
                    value={ocularDiagnostics.fluorescein.os}
                    onChange={(e) =>
                      handleDiagChange("fluorescein", "os", e.target.value)
                    }
                  >
                    <option value="">Select OS</option>
                    <option value="Negative">Negative</option>
                    <option value="Positive">Positive</option>
                    <option value="Stippled">Stippled</option>
                  </select>
                </div>
              </div>

              {/* Intraocular Pressure */}
              <div className="row mb-3">
                <div className="col-md-4">
                  <p className="fw-semibold mb-1">
                    Intraocular Pressure (mmHg)
                  </p>
                </div>
                <div className="col-md-4">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="OD (Right Eye)"
                    value={ocularDiagnostics.pressure.od}
                    onChange={(e) =>
                      handleDiagChange("pressure", "od", e.target.value)
                    }
                  />
                </div>
                <div className="col-md-4">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="OS (Left Eye)"
                    value={ocularDiagnostics.pressure.os}
                    onChange={(e) =>
                      handleDiagChange("pressure", "os", e.target.value)
                    }
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="text-end">
                <button
                  type="button"
                  className="btn text-white"
                  style={{ backgroundColor: "#4a90a4" }}
                  onClick={handleDiagSubmit}
                  disabled={isSubmittingDiag}
                >
                  {isSubmittingDiag ? "Submitting..." : "Add"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OcularExamFinding;
