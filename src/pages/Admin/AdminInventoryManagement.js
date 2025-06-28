import React from 'react'
import "../style/inventorymanagement.css"
import { useGetInventoryDashboardQuery } from "../../store/services/inventoryApi";

const AdminInventoryManagement = () => {
  const { data: inventory } = useGetInventoryDashboardQuery();
  console.log({ inventory: inventory?.data });

  return (
    <>
      <div style={{ marginTop: "70px" }}>
        <div className="container-fluid">
          <h4 className="mb-3">Inventory Management</h4>
          {/* Stats Row */}
          <div className="row mb-4">
            <div className="col-lg-3 col-md-6 col-sm-6 mb-3 mb-lg-0">
              <div className="stats-card border d-flex justify-content-between align-items-center">
                <div>
                  <div className="stats-title">Total Items</div>
                  <div className="stats-value">
                    {inventory?.data?.totalItems || 0}
                  </div>
                </div>
                <div className="icon-badge badge-blue">
                  <i className="bi bi-box-seam text-primary" />
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 col-sm-6 mb-3 mb-lg-0">
              <div className="stats-card border d-flex justify-content-between align-items-center">
                <div>
                  <div className="stats-title">Low Stock Items</div>
                  <div className="stats-value">
                    {inventory?.data?.lowStockItems || 0}
                  </div>
                </div>
                <div className="icon-badge badge-yellow">
                  <i className="bi bi-exclamation-triangle-fill text-warning" />
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 col-sm-6 mb-3 mb-lg-0">
              <div className="stats-card border d-flex justify-content-between align-items-center">
                <div>
                  <div className="stats-title">Expiring Soon</div>
                  <div className="stats-value">8</div>
                </div>
                <div className="icon-badge badge-red">
                  <i className="bi bi-exclamation-circle-fill text-danger" />
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 col-sm-6">
              <div className="stats-card border d-flex justify-content-between align-items-center">
                <div>
                  <div className="stats-title">Total Value</div>
                  <div className="stats-value">$89,456</div>
                </div>
                <div className="icon-badge badge-green">
                  <i className="bi bi-currency-dollar text-success" />
                </div>
              </div>
            </div>
          </div>
          {/* Charts Row */}
          <div className="row mb-4">
            <div className="col-lg-6 col-md-12 mb-4 mb-lg-0">
              <div className="chart-wrapper border">
                <div className="chart-title">Stock Level Trends</div>
                <div className="chart-container">
                  <div className="text-center">
                    <i
                      className="bi bi-bar-chart-line"
                      style={{ fontSize: 48 }}
                    />
                    <div className="mt-2">Stock Level Trends Chart</div>
                    <small className="text-muted">
                      Weekly stock level monitoring
                    </small>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-md-12">
              <div className="chart-wrapper border">
                <div className="chart-title">Category Distribution</div>
                <div className="chart-container">
                  <div className="text-center">
                    <i className="bi bi-pie-chart" style={{ fontSize: 48 }} />
                    <div className="mt-2">Category Distribution Chart</div>
                    <small className="text-muted">
                      Inventory by category breakdown
                    </small>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Inventory Section */}
          <div className="inventory-section border">
            <div className="inventory-header">
              <div className="inventory-title">Inventory Items List</div>
              <div className="d-flex flex-wrap gap-2">
                <button
                  className="btn fw-semibold"
                  style={{ backgroundColor: "#4a90a4", color: "#fff" }}
                  data-bs-toggle="modal"
                  data-bs-target="#addInventoryModal"
                >
                  <i className="bi bi-plus me-1" /> Add New Item
                </button>
                <button className="btn btn-light-custom">
                  <i className="bi bi-box-arrow-up me-1" /> Export
                </button>
              </div>
            </div>
            {/* Search and Filter Row */}
            <div className="row mb-4">
              <div className="col-lg-6 col-md-12 mb-3 mb-lg-0">
                <div className="input-group">
                  <span className="input-group-text input-group-icon">
                    <i className="bi bi-search text-muted" />
                  </span>
                  <input
                    type="text"
                    className="form-control search-input"
                    placeholder="Search items..."
                  />
                </div>
              </div>
              <div className="col-lg-3 col-md-6 mb-3 mb-lg-0">
                <select className="form-select search-control">
                  <option value="">All Categories</option>
                  <option>Medical Supplies</option>
                  <option>General Supplies</option>
                  <option>Pharmaceuticals</option>
                  <option>Equipment</option>
                  <option>Other</option>
                </select>
              </div>
            </div>
            {/* Inventory Table */}
            <div className="table-responsive">
              <table className="table table-custom">
                <thead>
                  <tr>
                    <th className="table-header">Item Name</th>
                    <th className="table-header">SKU</th>
                    <th className="table-header">Category</th>
                    <th className="table-header">Stock</th>
                    <th className="table-header">Unit Price</th>
                    <th className="table-header">Expiry Date</th>
                    <th className="table-header">Status</th>
                    <th className="table-header">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="table-cell">Surgical Gloves</td>
                    <td className="table-cell">SG-001</td>
                    <td className="table-cell">Medical Supplies</td>
                    <td className="table-cell">250</td>
                    <td className="table-cell">$12.50</td>
                    <td className="table-cell">15-08-2025</td>
                    <td className="table-cell">
                      <span className="status-pill bg-success">Optimal</span>
                    </td>
                    <td className="table-cell">
                      <button
                        className="pet-mgmt-action-btn"
                        data-bs-toggle="modal"
                        data-bs-target="#editInventoryModal"
                      >
                        <i
                          className="fa-solid fa-pen-to-square mx-2"
                          style={{ color: "#d9a440" }}
                        />
                      </button>
                      <button
                        className="pet-mgmt-action-btn"
                        data-bs-toggle="modal"
                        data-bs-target="#deleteModal"
                      >
                        <i className="fa-solid fa-trash text-danger" />
                      </button>
                    </td>
                  </tr>
                  <tr>
                    <td className="table-cell">Antibacterial Wipes</td>
                    <td className="table-cell">AW-002</td>
                    <td className="table-cell">General Supplies</td>
                    <td className="table-cell">45</td>
                    <td className="table-cell">$8.99</td>
                    <td className="table-cell">22-12-2024</td>
                    <td className="table-cell">
                      <span className="status-pill bg-warning">Low Stock</span>
                    </td>
                    <td className="table-cell">
                      <button
                        className="pet-mgmt-action-btn"
                        data-bs-toggle="modal"
                        data-bs-target="#editInventoryModal"
                      >
                        <i
                          className="fa-solid fa-pen-to-square mx-2"
                          style={{ color: "#d9a440" }}
                        />
                      </button>
                      <button
                        className="pet-mgmt-action-btn"
                        data-bs-toggle="modal"
                        data-bs-target="#deleteModal"
                      >
                        <i className="fa-solid fa-trash text-danger" />
                      </button>
                    </td>
                  </tr>
                  <tr>
                    <td className="table-cell">Paracetamol 500mg</td>
                    <td className="table-cell">PM-003</td>
                    <td className="table-cell">Pharmaceuticals</td>
                    <td className="table-cell">0</td>
                    <td className="table-cell">$0.25</td>
                    <td className="table-cell">10-01-2025</td>
                    <td className="table-cell">
                      <span className="status-pill bg-danger">
                        Out of Stock
                      </span>
                    </td>
                    <td className="table-cell">
                      <button
                        className="pet-mgmt-action-btn"
                        data-bs-toggle="modal"
                        data-bs-target="#editInventoryModal"
                      >
                        <i
                          className="fa-solid fa-pen-to-square mx-2"
                          style={{ color: "#d9a440" }}
                        />
                      </button>
                      <button
                        className="pet-mgmt-action-btn"
                        data-bs-toggle="modal"
                        data-bs-target="#deleteModal"
                      >
                        <i className="fa-solid fa-trash text-danger" />
                      </button>
                    </td>
                  </tr>
                  <tr>
                    <td className="table-cell">Blood Pressure Monitor</td>
                    <td className="table-cell">BPM-004</td>
                    <td className="table-cell">Equipment</td>
                    <td className="table-cell">12</td>
                    <td className="table-cell">$89.99</td>
                    <td className="table-cell">N/A</td>
                    <td className="table-cell">
                      <span className="status-pill bg-success">Optimal</span>
                    </td>
                    <td className="table-cell">
                      <button
                        className="pet-mgmt-action-btn"
                        data-bs-toggle="modal"
                        data-bs-target="#editInventoryModal"
                      >
                        <i
                          className="fa-solid fa-pen-to-square mx-2"
                          style={{ color: "#d9a440" }}
                        />
                      </button>
                      <button
                        className="pet-mgmt-action-btn"
                        data-bs-toggle="modal"
                        data-bs-target="#deleteModal"
                      >
                        <i className="fa-solid fa-trash text-danger" />
                      </button>
                    </td>
                  </tr>
                  <tr>
                    <td className="table-cell">Face Masks</td>
                    <td className="table-cell">FM-005</td>
                    <td className="table-cell">Medical Supplies</td>
                    <td className="table-cell">180</td>
                    <td className="table-cell">$0.75</td>
                    <td className="table-cell">30-06-2025</td>
                    <td className="table-cell">
                      <span className="status-pill bg-success">Optimal</span>
                    </td>
                    <td className="table-cell">
                      <button
                        className="pet-mgmt-action-btn"
                        data-bs-toggle="modal"
                        data-bs-target="#editInventoryModal"
                      >
                        <i
                          className="fa-solid fa-pen-to-square mx-2"
                          style={{ color: "#d9a440" }}
                        />
                      </button>
                      <button
                        className="pet-mgmt-action-btn"
                        data-bs-toggle="modal"
                        data-bs-target="#deleteModal"
                      >
                        <i className="fa-solid fa-trash text-danger" />
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            {/* Pagination */}
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3 pet-mgmt-pagination">
              <div className="d-flex align-items-center w-100 w-md-auto">
                <span className="me-2">Show</span>
                <select
                  className="form-select form-select-sm"
                  style={{ width: 70 }}
                >
                  <option value={10} selected="">
                    10
                  </option>
                  <option value={25}>25</option>
                  <option value={50}>50</option>
                </select>
                <span className="ms-2">entries</span>
              </div>
              <nav className="w-100 w-md-auto">
                <ul className="pagination mb-0 justify-content-end">
                  <li className="page-item disabled">
                    <button
                      className="page-link ms-1 rounded text-dark"
                      disabled=""
                    >
                      Previous
                    </button>
                  </li>
                  <li className="page-item active">
                    <button className="page-link ms-1 rounded bg-dark text-white">
                      1
                    </button>
                  </li>
                  <li className="page-item">
                    <button className="page-link ms-1 rounded text-dark">
                      2
                    </button>
                  </li>
                  <li className="page-item">
                    <button className="page-link ms-1 rounded text-dark">
                      3
                    </button>
                  </li>
                  <li className="page-item">
                    <button className="page-link ms-1 rounded text-dark">
                      Next
                    </button>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </div>
      </div>

      {/* Add New Inventory Modal */}
      <div
        className="modal fade"
        id="addInventoryModal"
        tabIndex={-1}
        aria-labelledby="addInventoryModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-lg modal-dialog-centered">
          <div className="modal-content mt-5">
            <div className="modal-header">
              <h5 className="modal-title" id="addInventoryModalLabel">
                Add New Item
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              />
            </div>
            <div className="modal-body">
              <div className="py-4">
                <form id="addInventoryForm">
                  <div className="mb-4">
                    <label htmlFor="itemName" className="form-label fw-medium">
                      Item Name
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="itemName"
                      placeholder="Enter item name"
                      required=""
                    />
                  </div>
                  <div className="row mb-4">
                    <div className="col-md-6 mb-3 mb-md-0">
                      <label htmlFor="sku" className="form-label fw-medium">
                        SKU
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        id="sku"
                        placeholder="Enter SKU"
                        required=""
                      />
                    </div>
                    <div className="col-md-6">
                      <label
                        htmlFor="category"
                        className="form-label fw-medium"
                      >
                        Category
                      </label>
                      <select className="form-select" id="category">
                        <option>Medical Supplies</option>
                        <option>General Supplies</option>
                        <option>Pharmaceuticals</option>
                        <option>Equipment</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>
                  <div className="row mb-4">
                    <div className="col-md-6 mb-3 mb-md-0">
                      <label
                        htmlFor="initialStock"
                        className="form-label fw-medium"
                      >
                        Initial Stock
                      </label>
                      <input
                        type="number"
                        className="form-control"
                        id="initialStock"
                        placeholder="Enter quantity"
                        required=""
                      />
                    </div>
                    <div className="col-md-6">
                      <label
                        htmlFor="unitPrice"
                        className="form-label fw-medium"
                      >
                        Unit Price
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        className="form-control"
                        id="unitPrice"
                        placeholder="Enter unit price"
                        required=""
                      />
                    </div>
                  </div>
                  <div className="row mb-4">
                    <div className="col-md-6 mb-3 mb-md-0">
                      <label
                        htmlFor="manufacturer"
                        className="form-label fw-medium"
                      >
                        Manufacturer
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        id="manufacturer"
                        placeholder="Enter manufacturer"
                      />
                    </div>
                    <div className="col-md-6">
                      <label
                        htmlFor="expiryDate"
                        className="form-label fw-medium"
                      >
                        Expiry Date
                      </label>
                      <input
                        type="date"
                        className="form-control"
                        id="expiryDate"
                      />
                    </div>
                  </div>
                  <div className="mb-4">
                    <label
                      htmlFor="description"
                      className="form-label fw-medium"
                    >
                      Description
                    </label>
                    <textarea
                      className="form-control"
                      id="description"
                      rows={4}
                      placeholder="Enter item description"
                      defaultValue={""}
                    />
                  </div>
                  <div className="mb-4">
                    <label
                      htmlFor="storageLocation"
                      className="form-label fw-medium"
                    >
                      Storage Location
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="storageLocation"
                      placeholder="Enter storage location"
                    />
                  </div>
                  <div className="d-flex justify-content-end gap-2 mt-4">
                    <button
                      type="button"
                      className="btn border"
                      data-bs-dismiss="modal"
                      style={{ backgroundColor: "#b8b9b9", color: "#fff" }}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="btn fw-semibold"
                      style={{ backgroundColor: "#4a90a4", color: "white" }}
                    >
                      Save Item
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Inventory Modal */}
      <div
        className="modal fade"
        id="editInventoryModal"
        tabIndex={-1}
        aria-labelledby="editInventoryModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-lg modal-dialog-centered">
          <div className="modal-content mt-5">
            <div className="modal-header">
              <h5 className="modal-title" id="editInventoryModalLabel">
                Edit Item
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              />
            </div>
            <div className="modal-body">
              <div className="py-4">
                <form id="editInventoryForm">
                  <div className="mb-4">
                    <label className="form-label fw-medium">Item Name</label>
                    <input
                      type="text"
                      className="form-control"
                      name="item_name"
                      defaultValue="Surgical Gloves"
                      required=""
                    />
                  </div>
                  <div className="row mb-4">
                    <div className="col-md-6 mb-3 mb-md-0">
                      <label className="form-label fw-medium">SKU</label>
                      <input
                        type="text"
                        className="form-control"
                        name="sku"
                        defaultValue="SG-001"
                        required=""
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-medium">Category</label>
                      <select className="form-select" name="category">
                        <option selected="">Medical Supplies</option>
                        <option>General Supplies</option>
                        <option>Pharmaceuticals</option>
                        <option>Equipment</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>
                  <div className="row mb-4">
                    <div className="col-md-6 mb-3 mb-md-0">
                      <label className="form-label fw-medium">
                        Current Stock
                      </label>
                      <input
                        type="number"
                        className="form-control"
                        name="initial_stock"
                        defaultValue={250}
                        required=""
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-medium">Unit Price</label>
                      <input
                        type="number"
                        step="0.01"
                        className="form-control"
                        name="unit_price"
                        defaultValue="12.50"
                        required=""
                      />
                    </div>
                  </div>
                  <div className="row mb-4">
                    <div className="col-md-6 mb-3 mb-md-0">
                      <label className="form-label fw-medium">
                        Manufacturer
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        name="manufacturer"
                        defaultValue="MedSupply Co."
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-medium">
                        Expiry Date
                      </label>
                      <input
                        type="date"
                        className="form-control"
                        name="expiry_date"
                        defaultValue="2025-08-15"
                      />
                    </div>
                  </div>
                  <div className="mb-4">
                    <label className="form-label fw-medium">Description</label>
                    <textarea
                      className="form-control"
                      name="description"
                      rows={4}
                      defaultValue={
                        "Disposable surgical gloves for medical procedures"
                      }
                    />
                  </div>
                  <div className="mb-4">
                    <label className="form-label fw-medium">
                      Storage Location
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      name="storage_location"
                      defaultValue="Room A-12"
                    />
                  </div>
                  <div className="d-flex justify-content-end gap-2 mt-4">
                    <button
                      type="button"
                      className="btn border"
                      data-bs-dismiss="modal"
                      style={{ backgroundColor: "#b8b9b9", color: "#fff" }}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="btn fw-semibold"
                      style={{ backgroundColor: "#4a90a4", color: "white" }}
                    >
                      Update Item
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Delete Modal */}
      <div
        className="modal fade"
        id="deleteModal"
        tabIndex={-1}
        aria-labelledby="deleteModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-lg modal-dialog-centered">
          <div className="modal-content mt-5">
            <div className="modal-header">
              <h1 className="modal-title fs-5 text-dark" id="deleteModalLabel">
                Delete Item
              </h1>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              />
            </div>
            <div className="modal-body text-dark">
              Are you sure you want to delete this item?
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                No
              </button>
              <button type="button" className="btn btn-primary">
                Yes
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminInventoryManagement