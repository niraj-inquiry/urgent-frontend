import React from 'react'

const Inventory = () => {
    return (
        <>
            <div className="container py-4">
                <div className="card p-3 border">
                    {/* Top Filters & Button */}
                    <div className="d-flex justify-content-between mb-3 gap-2">
                        <input
                            type="text"
                            className="form-control mb-3 w-50"
                            placeholder="Search by ID, name, category, or status..."
                        />
                        <div>
                            <button className="btn btn-outline-dark me-3">
                                <i className="fa fa-download" /> Export
                            </button>
                            <button
                                className="btn text-white"
                                style={{ backgroundColor: "#4a90a4" }}
                                data-bs-toggle="modal"
                                data-bs-target="#addItemModal"
                            >
                                <i className="fa fa-plus" /> Add New Item
                            </button>
                        </div>
                    </div>
                    {/* Table */}
                    <div className="table-responsive">
                        <table className="table table-bordered align-middle">
                            <thead>
                                <tr>
                                    <th>Item ID</th>
                                    <th>Item Name</th>
                                    <th>Category</th>
                                    <th>Quantity</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>#INV-001</td>
                                    <td>Test Tubes</td>
                                    <td>Glassware</td>
                                    <td>200</td>
                                    <td>
                                        <span className="badge bg-success">Optimal</span>
                                    </td>
                                </tr>
                                <tr>
                                    <td>#INV-002</td>
                                    <td>Reagent A</td>
                                    <td>Reagents</td>
                                    <td>15</td>
                                    <td>
                                        <span className="badge bg-warning text-dark">Low Stock</span>
                                    </td>
                                </tr>
                                <tr>
                                    <td>#INV-003</td>
                                    <td>Centrifuge</td>
                                    <td>Equipment</td>
                                    <td>0</td>
                                    <td>
                                        <span className="badge bg-danger">Out of Stock</span>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    {/* Pagination */}
                    <div className="d-flex justify-content-between mt-2 flex-wrap">
                        <p>Showing 1 to 3 of 3 items</p>
                        <nav>
                            <ul className="pagination pagination-sm mb-0">
                                <li className="page-item disabled">
                                    <button className="page-link" disabled="">
                                        Previous
                                    </button>
                                </li>
                                <li className="page-item active">
                                    <button className="page-link">1</button>
                                </li>
                                <li className="page-item disabled">
                                    <button className="page-link" disabled="">
                                        Next
                                    </button>
                                </li>
                            </ul>
                        </nav>
                    </div>
                </div>
                {/* Modal */}
                <div
                    className="modal fade"
                    id="addItemModal"
                    tabIndex={-1}
                    aria-labelledby="addItemModalLabel"
                    aria-hidden="true"
                >
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title fw-bold" id="addItemModalLabel">
                                    Add New Inventory Item
                                </h5>
                                <button
                                    type="button"
                                    className="btn-close"
                                    data-bs-dismiss="modal"
                                    aria-label="Close"
                                />
                            </div>
                            <div className="modal-body">
                                <form>
                                    <div className="mb-3">
                                        <label className="form-label fw-semibold">Item Name</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="Enter Item Name"
                                        />
                                    </div>
                                    <div className="row g-3">
                                        <div className="col-md-6">
                                            <label className="form-label fw-semibold">Category</label>
                                            <select className="form-select">
                                                <option>Reagents</option>
                                                <option>Glassware</option>
                                                <option>Equipment</option>
                                                <option>Consumables</option>
                                            </select>
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label fw-semibold">Quantity</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Enter Quantity"
                                            />
                                        </div>
                                    </div>
                                    <div className="mb-3 mt-3">
                                        <label className="form-label fw-semibold">Unit Price</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="Enter Unit Price"
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label fw-semibold">Description</label>
                                        <textarea
                                            className="form-control"
                                            rows={3}
                                            placeholder="Enter Description"
                                            defaultValue={""}
                                        />
                                    </div>
                                    <div className="d-flex justify-content-end gap-2">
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
                                            Add Item
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Inventory
