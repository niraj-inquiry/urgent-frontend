import React, { useState } from 'react';
import { useCreateLabSampleMutation, useGetAllLabSamplesQuery } from '../../../store/services/labsampleApi';

const Sample = () => {
  const { data: samplesData, isLoading, isError, refetch } = useGetAllLabSamplesQuery();
  const [createLabSample] = useCreateLabSampleMutation();
  
  const [formData, setFormData] = useState({
    sample_id: '',
    patient_id: '',
    test_type: '',
    collection_date: '',
    collection_method: '',
    collector_name: '',
    priority: 'Normal',
    storage_location: '',
    notes: '',
    special_instructions: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createLabSample(formData).unwrap();
      
      setFormData({
        sample_id: '',
        patient_id: '',
        test_type: '',
        collection_date: '',
        collection_method: '',
        collector_name: '',
        priority: 'Normal',
        storage_location: '',
        notes: '',
        special_instructions: ''
      });
      
      refetch();
      
      document.getElementById('modalClose').click();
    } catch (error) {
      console.error('Failed to add sample:', error);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (isLoading) return <div>Loading samples...</div>;
  if (isError) return <div>Error loading samples</div>;

  return (
    <>
      <div className="container py-4">
        <div className="card p-3 border">
          <div className="d-flex justify-content-between w-100 mb-3">
            <input
              type="text"
              className="form-control mb-3 w-50"
              placeholder="Search sample, patient, test type..."
            />
            <div>
              <button className="btn btn-outline-dark me-2">
                <i className="fa fa-download" /> Export
              </button>
              <button
                type="button"
                className="btn text-white"
                data-bs-toggle="modal"
                data-bs-target="#exampleModal"
                style={{ backgroundColor: "#4a90a4" }}
              >
                <i className="fa fa-plus" /> New Sample
              </button>
            </div>
          </div>
          
          {/* Modal */}
          <div
            className="modal fade"
            id="exampleModal"
            tabIndex={-1}
            aria-labelledby="exampleModalLabel"
            aria-hidden="true"
          >
            <div className="modal-dialog modal-lg modal-dialog-centered">
              <div className="modal-content mt-5">
                <div className="modal-header">
                  <h5 className="modal-title">Add New Sample</h5>
                  <button
                    type="button"
                    className="btn-close"
                    data-bs-dismiss="modal"
                    id="modalClose"
                  />
                </div>
                <div className="modal-body">
                  <form onSubmit={handleSubmit}>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label className="form-label fw-semibold">Sample ID</label>
                        <input
                          type="text"
                          className="form-control"
                          name="sample_id"
                          value={formData.sample_id}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label fw-semibold">Patient ID</label>
                        <input
                          type="number"
                          className="form-control"
                          name="patient_id"
                          value={formData.patient_id}
                          onChange={handleChange}
                          required
                          placeholder="Enter patient ID"
                        />
                      </div>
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
                          <option value="CBC">CBC</option>
                          <option value="Biochemistry">Biochemistry</option>
                          <option value="Microbiology">Microbiology</option>
                        </select>
                      </div>
                      <div className="col-md-6">
                        <label className="form-label fw-semibold">
                          Collection Date &amp; Time
                        </label>
                        <input 
                          type="datetime-local" 
                          className="form-control" 
                          name="collection_date"
                          value={formData.collection_date}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label fw-semibold">
                          Collection Method
                        </label>
                        <select 
                          className="form-select"
                          name="collection_method"
                          value={formData.collection_method}
                          onChange={handleChange}
                          required
                        >
                          <option value="">Select method</option>
                          <option value="Venipuncture">Venipuncture</option>
                          <option value="Cystocentesis">Cystocentesis</option>
                          <option value="Manual">Manual</option>
                          <option value="Automated">Automated</option>
                          <option value="Swab">Swab</option>
                        </select>
                      </div>
                      <div className="col-md-6">
                        <label className="form-label fw-semibold">
                          Collector Name
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Enter collector name"
                          name="collector_name"
                          value={formData.collector_name}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="col-12">
                        <label className="form-label fw-semibold">Priority</label>
                        <div className="d-flex gap-3">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="radio"
                              name="priority"
                              id="normal"
                              value="Normal"
                              checked={formData.priority === 'Normal'}
                              onChange={handleChange}
                            />
                            <label className="form-check-label" htmlFor="normal">
                              Normal
                            </label>
                          </div>
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="radio"
                              name="priority"
                              id="urgent"
                              value="Urgent"
                              checked={formData.priority === 'Urgent'}
                              onChange={handleChange}
                            />
                            <label className="form-check-label" htmlFor="urgent">
                              Urgent
                            </label>
                          </div>
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="radio"
                              name="priority"
                              id="high"
                              value="High"
                              checked={formData.priority === 'High'}
                              onChange={handleChange}
                            />
                            <label className="form-check-label" htmlFor="high">
                              High
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="col-12">
                        <label className="form-label fw-semibold">
                          Storage Location
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Enter location"
                          name="storage_location"
                          value={formData.storage_location}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="col-12">
                        <label className="form-label fw-semibold">
                          Notes/Comments
                        </label>
                        <textarea
                          className="form-control"
                          rows={2}
                          placeholder="Enter notes or comments"
                          name="notes"
                          value={formData.notes}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="col-12">
                        <label className="form-label fw-semibold">
                          Special Instructions
                        </label>
                        <textarea
                          className="form-control"
                          rows={2}
                          placeholder="Enter special instructions"
                          name="special_instructions"
                          value={formData.special_instructions}
                          onChange={handleChange}
                        />
                      </div>
                    </div>
                    <div className="d-flex justify-content-end gap-2 mt-4">
                      <button
                        type="button"
                        className="btn text-white"
                        data-bs-dismiss="modal"
                        style={{ backgroundColor: "#b8b9b9" }}
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="btn text-white"
                        style={{ backgroundColor: "#4a90a4" }}
                      >
                        Save &amp; Add Another
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
          
          {/* Samples Table */}
          <div className="table-responsive mt-4">
            <table className="table table-bordered align-middle">
              <thead>
                <tr>
                  <th>Sample ID</th>
                  <th>Patient Name</th>
                  <th>Test Type</th>
                  <th>Collection Date</th>
                  <th>Priority</th>
                </tr>
              </thead>
              <tbody>
                {samplesData?.data?.map(sample => (
                  <tr key={sample.id}>
                    <td>{sample.sample_id}</td>
                    <td>{sample.patient_name || `Patient ${sample.patient_id}`}</td>
                    <td>{sample.test_type}</td>
                    <td>{formatDate(sample.collection_date)}</td>
                    <td>
                      <span className={`badge ${
                        sample.priority === 'High' || sample.priority === 'Urgent' 
                          ? 'bg-danger' 
                          : 'bg-success'
                      }`}>
                        {sample.priority}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="d-flex justify-content-between mt-2">
            <p>Showing {samplesData?.data?.length || 0} results</p>
            <nav>
              <ul className="pagination pagination-sm mb-0">
                <li className="page-item active">
                  <button className="page-link">1</button>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </>
  );
}

export default Sample;