import React, { useEffect, useState } from 'react';
import { useGetProfileQuery, useProfileUpdateMutation } from "../../store/services/authApi";
import "../style/profile.css"
const ProfileAdmin = () => {
    const { data: profile, isLoading, refetch } = useGetProfileQuery();
    const [updateProfile, { isLoading: isUpdating }] = useProfileUpdateMutation();

    // State for form fields
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone_number: '',
        city: '',
        state: '',
        zip_code: '',
        address: ''
    });

    // Initialize form data when profile is loaded
    useEffect(() => {
        if (profile) {
            setFormData({
                name: profile?.data?.name || '',
                email: profile?.data?.email || '',
                phone_number: profile?.data?.phone_number || '',
                city: profile?.data?.city || '',
                state: profile?.data?.state || '',
                zip_code: profile?.data?.zip_code || '',
                address: profile?.data?.address || ''
            });
        }
    }, [profile]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await updateProfile(formData).unwrap();
            await refetch(); // Force refetch to ensure UI is in sync with server
        } catch (err) {
            console.error("Failed to update profile:", err);
            // Add error notification here if needed
        }
    };

    if (isLoading) {
        return <div>Loading profile...</div>;
    }

    return (
        <div style={{ marginTop: "70px" }}>
            <div className="row g-4">
                {/* Profile Card Section - Now using formData as single source of truth */}
                <div className="col-md-5">
                    <div className="profile-card-box shadow-sm p-4">
                        <div className="profile-avatar text-center mb-4">
                            <img
                                src="https://i.ibb.co/QjKQwhzy/images.jpg"
                                className="rounded-circle shadow-sm"
                                alt="Profile"
                            />
                            <h5 className="mt-3 mb-0">{formData.name}</h5>
                            <small className="text-muted">{formData.email}</small>
                        </div>
                        <hr />
                        <div className="profile-info mb-2 d-flex justify-content-between">
                            <span className="text-muted">Phone</span>
                            <span className="fw-semibold">{formData.phone_number || "N/A"}</span>
                        </div>
                        <div className="profile-info mb-2 d-flex justify-content-between">
                            <span className="text-muted">Address</span>
                            <span className="fw-semibold text-end">
                                {formData.address || "N/A"}
                            </span>
                        </div>
                        <div className="profile-info mb-2 d-flex justify-content-between">
                            <span className="text-muted">Zip Code</span>
                            <span className="fw-semibold">{formData.zip_code || "N/A"}</span>
                        </div>
                    </div>
                </div>

                {/* Edit Profile Form Section */}
                <div className="col-md-7">
                    <div className="edit-profile-box shadow-sm p-4">
                        <form onSubmit={handleSubmit}>
                            <h5 className="mb-4">Edit Profile</h5>
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Name</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Email</label>
                                    <input
                                        type="email"
                                        className="form-control"
                                        value={formData.email}
                                        readOnly
                                    />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Phone</label>
                                    <input
                                        type="tel"
                                        className="form-control"
                                        name="phone_number"
                                        value={formData.phone_number}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">City</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="city"
                                        value={formData.city}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">State</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="state"
                                        value={formData.state}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Zip Code</label>
                                    <input
                                        type="number"
                                        className="form-control"
                                        name="zip_code"
                                        value={formData.zip_code}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="col-12 mb-3">
                                    <label className="form-label">Full Address</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="address"
                                        value={formData.address}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>
                            <div className="text-end">
                                <button
                                    type="submit"
                                    className="btn custom-save-btn px-4 shadow"
                                    disabled={isUpdating}
                                >
                                    {isUpdating ? 'Updating...' : (
                                        <>
                                            <i className="fa-solid fa-floppy-disk me-2"></i>Save Changes
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfileAdmin;