import React from 'react'

const AdminProfile = () => {
    return (
        <>
            <div className="container" style={{marginTop: "100px"}}>
                <div className="pet-form-container">
                    <form>
                        <div className="row">
                            <h5 className="mb-3">Profile</h5>
                            <div className="col-12 mb-3">
                                <label className="form-label">Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    defaultValue="John Doe"
                                    required=""
                                />
                            </div>
                            <div className="col-12 mb-3">
                                <label className="form-label">Email</label>
                                <input
                                    type="email"
                                    className="form-control"
                                    defaultValue="john.doe@example.com"
                                    readOnly=""
                                />
                            </div>
                            <div className="col-12 mb-3">
                                <label className="form-label">Phone Number</label>
                                <input
                                    type="tel"
                                    className="form-control"
                                    defaultValue="+91-9876543210"
                                    required=""
                                />
                            </div>
                        </div>
                        {/* Modal Trigger Button */}
                        <button
                            type="button"
                            className="btn text-white"
                            style={{ backgroundColor: "#4a90a4" }}
                            data-bs-toggle="modal"
                            data-bs-target="#exampleModal"
                        >
                            <i className="fa-solid fa-user-pen me-2" /> Edit Profile
                        </button>
                    </form>
                </div>
                {/* Modal */}
                <div
                    className="modal fade"
                    id="exampleModal"
                    tabIndex={-1}
                    aria-labelledby="exampleModalLabel"
                    aria-hidden="true"
                >
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title" id="exampleModalLabel">
                                    Edit Profile
                                </h5>
                                <button
                                    type="button"
                                    className="btn-close"
                                    data-bs-dismiss="modal"
                                    aria-label="Close"
                                />
                            </div>
                            <div className="modal-body">
                                <div className="row">
                                    <div className="col-12 mb-3">
                                        <label className="form-label">Name</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            name="admin_email"
                                            defaultValue="John Doe"
                                            required=""
                                        />
                                    </div>
                                    <div className="col-12 mb-3">
                                        <label className="form-label">Phone Number</label>
                                        <input
                                            type="tel"
                                            className="form-control"
                                            name="pet_tel"
                                            defaultValue="+91-9876543210"
                                            required=""
                                        />
                                    </div>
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
                                    type="button"
                                    className="btn text-white"
                                    style={{ backgroundColor: "#4a90a4" }}
                                >
                                    Save changes
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>

    )
}

export default AdminProfile
