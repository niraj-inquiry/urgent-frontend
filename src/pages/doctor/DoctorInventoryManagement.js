import React from 'react'
import "../style/inventorymanagement.css"

const DoctorInventoryManagement = () => {
  return (
    <>
      <div className="mt-5 py-4">
        <h4>Inventory Management</h4>
        <div className="row mb-4">
          <div className="col-md-3">
            <div className="stats-card d-flex justify-content-between">
              <div>
                <div className="stats-title">Total Items</div>
                <div className="stats-value">120</div>
              </div>
              <div className="icon-badge text-primary">
                <i className="bi bi-box-seam" />
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="stats-card d-flex justify-content-between">
              <div>
                <div className="stats-title">Low Stock Items</div>
                <div className="stats-value">15</div>
              </div>
              <div className="icon-badge text-warning">
                <i className="bi bi-exclamation-triangle-fill" />
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="stats-card d-flex justify-content-between">
              <div>
                <div className="stats-title">Expiring Soon</div>
                <div className="stats-value">8</div>
              </div>
              <div className="icon-badge text-danger">
                <i className="bi bi-exclamation-circle-fill" />
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="stats-card d-flex justify-content-between">
              <div>
                <div className="stats-title">Total Value</div>
                <div className="stats-value">$12,500</div>
              </div>
              <div className="icon-badge text-success">
                <i className="bi bi-currency-dollar" />
              </div>
            </div>
          </div>
        </div>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="mb-0">Inventory Items List</h5>
          <button
            className="btn btn-primary"
            data-bs-toggle="modal"
            data-bs-target="#addInventoryModal"
          >
            <i className="bi bi-plus" /> Add New Item
          </button>
        </div>
        <div className="table-responsive">
          <table className="table table-bordered table-custom">
            <thead>
              <tr>
                <th>Item Name</th>
                <th>SKU</th>
                <th>Category</th>
                <th>Stock</th>
                <th>Unit Price</th>
                <th>Expiry Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Syringe</td>
                <td>MED123</td>
                <td>Medical Supplies</td>
                <td>100</td>
                <td>$0.50</td>
                <td>15-08-2025</td>
                <td>
                  <span className="status-pill bg-success">Optimal</span>
                </td>
                <td>
                  <button
                    className="btn btn-sm text-primary"
                    data-bs-toggle="modal"
                    data-bs-target="#editInventoryModal"
                  >
                    <i className="bi bi-pencil-square" />
                  </button>
                  <button
                    className="btn btn-sm text-danger"
                    data-bs-toggle="modal"
                    data-bs-target="#deleteModal"
                  >
                    <i className="bi bi-trash" />
                  </button>
                </td>
              </tr>
              <tr>
                <td>Gloves</td>
                <td>GEN456</td>
                <td>General Supplies</td>
                <td>20</td>
                <td>$1.20</td>
                <td>30-09-2025</td>
                <td>
                  <span className="status-pill bg-warning">Low Stock</span>
                </td>
                <td>
                  <button
                    className="btn btn-sm text-primary"
                    data-bs-toggle="modal"
                    data-bs-target="#editInventoryModal"
                  >
                    <i className="bi bi-pencil-square" />
                  </button>
                  <button
                    className="btn btn-sm text-danger"
                    data-bs-toggle="modal"
                    data-bs-target="#deleteModal"
                  >
                    <i className="bi bi-trash" />
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      {/* Add Inventory Modal */}
      <div
        className="modal fade"
        id="addInventoryModal"
        tabIndex={-1}
        aria-hidden="true"
      >
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Add New Item</h5>
              <button className="btn-close" data-bs-dismiss="modal" />
            </div>
            <div className="modal-body">
              <p>Form content goes here...</p>
            </div>
          </div>
        </div>
      </div>
      {/* Edit Inventory Modal */}
      <div
        className="modal fade"
        id="editInventoryModal"
        tabIndex={-1}
        aria-hidden="true"
      >
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Edit Item</h5>
              <button className="btn-close" data-bs-dismiss="modal" />
            </div>
            <div className="modal-body">
              <p>Edit form content goes here...</p>
            </div>
          </div>
        </div>
      </div>
      {/* Delete Modal */}
      <div
        className="modal fade"
        id="deleteModal"
        tabIndex={-1}
        aria-hidden="true"
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Delete Item</h5>
              <button className="btn-close" data-bs-dismiss="modal" />
            </div>
            <div className="modal-body">
              Are you sure you want to delete this item?
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" data-bs-dismiss="modal">
                No
              </button>
              <button className="btn btn-danger">Yes</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DoctorInventoryManagement;