import React, { useState } from 'react';
import {
    useCreateTestMutation,
    useGetAllTestsQuery,
    useUpdateTestMutation
} from '../../../store/services/testApi';

const Test = () => {
    const {
        data: testsData,
        isLoading,
        isError,
        refetch
    } = useGetAllTestsQuery();
    const [createTest] = useCreateTestMutation();
    const [updateTest] = useUpdateTestMutation();

    const [formData, setFormData] = useState({
        patient_id: '',
        test_type: '',
        test_priority: 'High',
        scheduled_date: '',
        scheduled_time: '',
        clinical_notes: '',
        doctor_id: '',
        department: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await createTest(formData).unwrap();
            setFormData({
                patient_id: '',
                test_type: '',
                test_priority: 'High',
                scheduled_date: '',
                scheduled_time: '',
                clinical_notes: '',
                doctor_id: '',
                department: ''
            });
            refetch();
            document.getElementById('modalClose').click();
            alert('Test scheduled successfully!');
        } catch (error) {
            console.error('Failed to schedule test:', error);
            alert(`Failed to schedule test: ${error.data?.message || error.message}`);
        }
    };

    const handleStatusChange = async (testId, newStatus) => {
        try {
            await updateTest({
                id: testId,
                data: { status: newStatus }
            }).unwrap();
            refetch();
        } catch (error) {
            console.error('Failed to update test status:', error);
            alert(`Failed to update status: ${error.data?.message || error.message}`);
        }
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case 'Completed':
                return 'bg-success';
            case 'Pending':
                return 'bg-warning text-dark';
            case 'In-complete':
                return 'bg-danger';
            default:
                return 'bg-secondary';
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
                <h4 className="alert-heading">Error loading tests</h4>
                <p>Failed to fetch test data. Please try again later.</p>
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
            <div className="container py-4 border rounded-3 mt-4 bg-white">
                <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
                    <input
                        type="text"
                        className="form-control mb-3 w-50"
                        placeholder="Search by Test ID, patient, type, or status..."
                    />
                    <div>
                        <button className="btn btn-outline-dark me-3">
                            <i className="fa fa-download" /> Export
                        </button>
                        <button
                            type="button"
                            className="btn text-white"
                            style={{ backgroundColor: "#4a90a4" }}
                            data-bs-toggle="modal"
                            data-bs-target="#testModal"
                        >
                            <i className="fa fa-plus" /> New Test
                        </button>
                    </div>
                </div>

                {/* New Test Modal */}
                <div className="modal fade" id="testModal" tabIndex={-1} aria-hidden="true">
                    <div className="modal-dialog modal-lg">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title" style={{ marginTop: "20px" }}>New Test</h5>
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
                                            <label className="form-label fw-semibold">Patient ID</label>
                                            <input
                                                type="number"
                                                className="form-control"
                                                name="patient_id"
                                                value={formData.patient_id}
                                                onChange={handleChange}
                                                required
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
                                                <option value="CBC">Complete Blood Count (CBC)</option>
                                                <option value="Biochemistry">Biochemistry Panel</option>
                                                <option value="Microbiology">Microbiology</option>
                                            </select>
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label fw-semibold">Priority</label>
                                            <select
                                                className="form-select"
                                                name="test_priority"
                                                value={formData.test_priority}
                                                onChange={handleChange}
                                                required
                                            >
                                                <option value="High">High</option>
                                                <option value="Urgent">Urgent</option>
                                                <option value="Normal">Normal</option>
                                                <option value="Low">Low</option>
                                            </select>
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label fw-semibold">Scheduled Date</label>
                                            <input
                                                type="date"
                                                className="form-control"
                                                name="scheduled_date"
                                                value={formData.scheduled_date}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label fw-semibold">Scheduled Time</label>
                                            <input
                                                type="time"
                                                className="form-control"
                                                name="scheduled_time"
                                                value={formData.scheduled_time}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label fw-semibold">Doctor ID</label>
                                            <input
                                                type="number"
                                                className="form-control"
                                                name="doctor_id"
                                                value={formData.doctor_id}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label fw-semibold">Department</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                name="department"
                                                value={formData.department}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>
                                        <div className="col-12">
                                            <label className="form-label fw-semibold">Clinical Notes</label>
                                            <textarea
                                                className="form-control"
                                                rows={3}
                                                name="clinical_notes"
                                                value={formData.clinical_notes}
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
                                            Schedule Test
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tests Table */}
                <div className="table-responsive">
                    <table className="table table-bordered align-middle">
                        <thead>
                            <tr>
                                <th>Test ID</th>
                                <th>Patient Name</th>
                                <th>Test Type</th>
                                <th>Date & Time</th>
                                <th>Status</th>
                                <th>Change Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {testsData?.data?.map(test => (
                                <tr key={test.id}>
                                    <td>TEST-{test.id}</td>
                                    <td>{test.patient_name || `Patient ${test.patient_id}`}</td>
                                    <td>{test.test_type}</td>
                                    <td>
                                        {test.scheduled_date}
                                        {test.scheduled_time && ` ${test.scheduled_time.slice(0, 5)}`}
                                    </td>
                                    <td>
                                        <span className={`badge ${getStatusBadge(test.status)}`}>
                                            {test.status || 'Scheduled'}
                                        </span>
                                    </td>
                                    <td>
                                        <select
                                            className="form-select"
                                            value={test.status || ''}
                                            onChange={(e) => handleStatusChange(test.id, e.target.value)}
                                        >
                                            <option value="">Set Status</option>
                                            <option value="Scheduled">Scheduled</option>
                                            <option value="Pending">Pending</option>
                                            <option value="In Progress">In Progress</option>
                                            <option value="Completed">Completed</option>
                                            <option value="In-complete">In-complete</option>
                                            <option value="Cancelled">Cancelled</option>
                                        </select>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}

export default Test;