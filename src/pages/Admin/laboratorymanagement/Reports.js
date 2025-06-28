import React, { useState, useRef } from 'react';
import { 
  useCreatePetTestReportMutation, 
  useGetAllPetTestReportsQuery 
} from '../../../store/services/testReportApi';

const Reports = () => {
  const { 
    data: reportsData, 
    isLoading, 
    isError, 
    refetch 
  } = useGetAllPetTestReportsQuery();
  const [createPetTestReport] = useCreatePetTestReportMutation();
  
  const [formData, setFormData] = useState({
    pet_id: '',
    test_type: '',
    test_date: '',
    test_result: ''
  });
  const [file, setFile] = useState(null);
  const fileInputRef = useRef(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const formDataToSend = new FormData();
      formDataToSend.append('pet_id', formData.pet_id);
      formDataToSend.append('test_type', formData.test_type);
      formDataToSend.append('test_date', formData.test_date);
      formDataToSend.append('test_result', formData.test_result);
      if (file) {
        formDataToSend.append('document', file);
      }

      await createPetTestReport(formDataToSend).unwrap();
      
      // Reset form
      setFormData({
        pet_id: '',
        test_type: '',
        test_date: '',
        test_result: ''
      });
      setFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      
      // Refresh data
      refetch();
      
      // Close modal
      document.getElementById('closeModal').click();
      alert('Test report created successfully!');
    } catch (error) {
      console.error('Failed to create report:', error);
      alert(`Failed to create report: ${error.data?.message || error.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) return (
    <div className="d-flex justify-content-center mt-5">
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  );

  if (isError) return (
    <div className="container py-4">
      <div className="alert alert-danger" role="alert">
        <h4 className="alert-heading">Error loading reports</h4>
        <p>Failed to fetch test reports. Please try again later.</p>
        <button 
          className="btn btn-primary mt-3"
          onClick={refetch}
        >
          <i className="fa fa-refresh me-2"></i> Retry
        </button>
      </div>
    </div>
  );

  return (
    <>
      <div className="container py-4">
        <div className="card p-3 border">
          <div className="d-flex flex-wrap justify-content-between mb-3 gap-2">
            <div className="d-flex gap-2 justify-content-between w-100">
              <input
                type="text"
                className="form-control mb-3 w-50"
                placeholder="Search by Report ID, patient, type, or result..."
              />
              <button
                type="button"
                className="btn text-white"
                data-bs-toggle="modal"
                data-bs-target="#reportModal"
                style={{ backgroundColor: "#4a90a4", height: "fit-content" }}
              >
                <i className="fa fa-plus" /> New Report
              </button>
            </div>
          </div>
          
          {/* Reports Table */}
          <div className="table-responsive">
            <table className="table table-bordered align-middle">
              <thead>
                <tr>
                  <th>Report ID</th>
                  <th>Patient Name</th>
                  <th>Test Type</th>
                  <th>Date</th>
                  <th>Test Results</th>
                  <th>Report</th>
                </tr>
              </thead>
              <tbody>
                {reportsData?.data?.length > 0 ? (
                  reportsData.data.map(report => (
                    <tr key={report.id}>
                      <td>#REP-{report.id}</td>
                      <td>{report.patient_name || `Pet ${report.pet_id}`}</td>
                      <td>{report.test_type}</td>
                      <td>{new Date(report.test_date).toLocaleDateString()}</td>
                      <td>{report.test_result}</td>
                      <td>
                        {report.attachments ? (
                          <a
                            href={`${process.env.REACT_APP_API_URL || ''}${report.attachments}`}
                            download
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary"
                          >
                            <i className="fa fa-download" />
                          </a>
                        ) : (
                          <span className="text-muted">No file</span>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center">
                      No reports found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          
          {/* Pagination */}
          <div className="d-flex justify-content-between mt-2">
            <p>Showing {reportsData?.data?.length || 0} results</p>
            <nav>
              <ul className="pagination pagination-sm mb-0">
                <li className="page-item disabled">
                  <button className="page-link" disabled>
                    Previous
                  </button>
                </li>
                <li className="page-item active">
                  <button className="page-link">1</button>
                </li>
                <li className="page-item disabled">
                  <button className="page-link" disabled>
                    Next
                  </button>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>
      
      {/* Report Modal */}
      <div
        className="modal fade"
        id="reportModal"
        tabIndex={-1}
        aria-labelledby="reportModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content mt-5">
            <div className="modal-header">
              <h5 className="modal-title fw-bold" id="reportModalLabel">
                Add New Pet Test Report
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
                id="closeModal"
              />
            </div>
            <div className="modal-body">
              <form onSubmit={handleSubmit}>
                {/* Pet ID */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">Pet ID</label>
                  <input
                    type="number"
                    className="form-control"
                    name="pet_id"
                    value={formData.pet_id}
                    onChange={handleChange}
                    required
                  />
                </div>
                
                {/* Test Type & Date */}
                <div className="row g-3 mb-3">
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Test Type</label>
                    <select
                      className="form-select"
                      name="test_type"
                      value={formData.test_type}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select test type</option>
                      <option value="Blood Test">Blood Test</option>
                      <option value="Urine Analysis">Urine Analysis</option>
                      <option value="CBC">Complete Blood Count (CBC)</option>
                      <option value="Biochemistry">Biochemistry Panel</option>
                      <option value="Microbiology">Microbiology</option>
                    </select>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Test Date</label>
                    <input 
                      type="date" 
                      className="form-control" 
                      name="test_date"
                      value={formData.test_date}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                
                {/* Test Results */}
                <div className="mb-4">
                  <label className="form-label fw-semibold">Test Results</label>
                  <textarea
                    className="form-control"
                    rows={3}
                    placeholder="Enter Test Results"
                    name="test_result"
                    value={formData.test_result}
                    onChange={handleChange}
                    required
                  />
                </div>
                
                {/* Attachments */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">Attachments</label>
                  <div
                    className={`border border-dashed p-3 text-center ${file ? 'border-success' : ''}`}
                    style={{ cursor: "pointer" }}
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current.click()}
                  >
                    {file ? (
                      <div className="text-success">
                        <i className="fa fa-file me-2" />
                        {file.name} ({Math.round(file.size / 1024)} KB)
                      </div>
                    ) : (
                      <div className="text-muted small mt-2">
                        Drag and drop files here or click to upload
                        <br />
                        <small>Supports PDF, JPG, PNG files</small>
                      </div>
                    )}
                    <input 
                      type="file" 
                      className="d-none" 
                      ref={fileInputRef}
                      onChange={handleFileChange}
                      accept=".pdf,.jpg,.jpeg,.png"
                    />
                  </div>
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
                    type="submit"
                    className="btn text-white"
                    style={{ backgroundColor: "#4a90a4" }}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Submitting...
                      </>
                    ) : (
                      'Submit Report'
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Reports;