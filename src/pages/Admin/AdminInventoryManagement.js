import React, { useEffect, useState } from "react";
import "../style/inventorymanagement.css";
import {
  useCreateInventoryMutation,
  useDeleteInventoryMutation,
  useGetAllInventoryQuery,
  useGetInventoryDashboardQuery,
  useUpdateInventoryMutation,
} from "../../store/services/inventoryApi";
import CommonModal from "../../components/common/modal";

const AdminInventoryManagement = () => {
  const { data: inventory } = useGetInventoryDashboardQuery();
  const { data: getInventory, isLoading } = useGetAllInventoryQuery();
  console.log({ inventory: getInventory?.data });
  const [updateInventory] = useUpdateInventoryMutation();
  const [deleteInv] = useDeleteInventoryMutation();
  const [createInventory] = useCreateInventoryMutation();
  const [edit, setEdit] = useState(false);
  const [del, setDel] = useState(false);
  const [inv, setInv] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({
    item_name: "",
    sku: "",
    category: "",
    initial_stock: "",
    unit_price: "",
    manufacturer: "",
    expiry_date: "",
    description: "",
    storage_location: "",
  });
  const handleEditData = (item) => {
    setEdit(true);
    setEditId(item.id);
    setFormData({
      item_name: item.item_name,
      sku: item.sku,
      category: item.category,
      initial_stock: item.initial_stock,
      unit_price: item.unit_price,
      manufacturer: item.manufacturer,
      expiry_date: item.expiry_date,
      description: item.description,
      storage_location: item.storage_location,
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateInventory({ id: editId, ...formData }).unwrap();
      // Show success toast/snackbar
      setEdit(false); // close modal
    } catch (error) {
      console.error("Failed to update item:", error);
      // Show error toast/snackbar
    }
  };

  const handleDelete = async () => {
    try {
      await deleteInv(editId).unwrap();
      // Show success toast/snackbar
      setDel(false); // close modal
    } catch (error) {
      console.error("Failed to update item:", error);
      // Show error toast/snackbar
    }
  };
  const handleChangeInv = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };
  const handleSubmitInv = async (e) => {
    e.preventDefault();
    try {
      await createInventory(formData).unwrap();
      setFormData({
        item_name: "",
        sku: "",
        category: "Medical Supplies",
        initial_stock: "",
        unit_price: "",
        manufacturer: "",
        expiry_date: "",
        description: "",
        storage_location: "",
      });
      setInv(false);
    } catch (error) {
      console.error("Failed to create inventory item:", error);
    }
  };
  const handleCancel = () => {
    setInv(false);
    setFormData({
      item_name: "",
      sku: "",
      category: "Medical Supplies",
      initial_stock: "",
      unit_price: "",
      manufacturer: "",
      expiry_date: "",
      description: "",
      storage_location: "",
    });
  };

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
                  <div className="stats-value">
                    {inventory?.data?.expiringSoon || 0}
                  </div>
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
                  <div className="stats-value">
                    {inventory?.data?.totalValue || "$ 0"}
                  </div>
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
                  onClick={() => setInv(true)}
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
                  {isLoading
                    ? "Loading..."
                    : getInventory?.data?.map((item, index) => (
                        <tr key={index}>
                          <td className="table-cell">{item?.item_name}</td>
                          <td className="table-cell">{item?.sku}</td>
                          <td className="table-cell">{item?.category}</td>
                          <td className="table-cell">{item?.initial_stock}</td>
                          <td className="table-cell">$ {item?.unit_price}</td>
                          <td className="table-cell">{item?.expiry_date}</td>
                          <td className="table-cell">
                            <span className="status-pill bg-success">
                              {item?.stock_status}
                            </span>
                          </td>
                          <td className="table-cell">
                            <button
                              className="pet-mgmt-action-btn"
                              onClick={() => handleEditData(item)}
                            >
                              <i
                                className="fa-solid fa-pen-to-square mx-2"
                                style={{ color: "#d9a440" }}
                              />
                            </button>
                            <button
                              className="pet-mgmt-action-btn"
                              onClick={() => {
                                setDel(true);
                                setEditId(item?.id);
                              }}
                            >
                              <i className="fa-solid fa-trash text-danger" />
                            </button>
                          </td>
                        </tr>
                      ))}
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

      <CommonModal open={inv} setOpen={setInv} width={600}>
        <h5 className="modal-title" id="addInventoryModalLabel">
          Add New Item
        </h5>
        <form id="addInventoryForm" onSubmit={handleSubmitInv}>
          <div className="mb-4">
            <label htmlFor="item_name" className="form-label fw-medium">
              Item Name
            </label>
            <input
              type="text"
              className="form-control"
              id="item_name"
              placeholder="Enter item name"
              value={formData.item_name}
              onChange={handleChangeInv}
              required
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
                value={formData.sku}
                onChange={handleChangeInv}
                required
              />
            </div>
            <div className="col-md-6">
              <label htmlFor="category" className="form-label fw-medium">
                Category
              </label>
              <select
                className="form-select"
                id="category"
                value={formData.category}
                onChange={handleChangeInv}
              >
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
              <label htmlFor="initial_stock" className="form-label fw-medium">
                Initial Stock
              </label>
              <input
                type="number"
                className="form-control"
                id="initial_stock"
                placeholder="Enter quantity"
                value={formData.initial_stock}
                onChange={handleChangeInv}
                required
              />
            </div>
            <div className="col-md-6">
              <label htmlFor="unit_price" className="form-label fw-medium">
                Unit Price
              </label>
              <input
                type="number"
                step="0.01"
                className="form-control"
                id="unit_price"
                placeholder="Enter unit price"
                value={formData.unit_price}
                onChange={handleChangeInv}
                required
              />
            </div>
          </div>
          <div className="row mb-4">
            <div className="col-md-6 mb-3 mb-md-0">
              <label htmlFor="manufacturer" className="form-label fw-medium">
                Manufacturer
              </label>
              <input
                type="text"
                className="form-control"
                id="manufacturer"
                placeholder="Enter manufacturer"
                value={formData.manufacturer}
                onChange={handleChangeInv}
              />
            </div>
            <div className="col-md-6">
              <label htmlFor="expiry_date" className="form-label fw-medium">
                Expiry Date
              </label>
              <input
                type="date"
                className="form-control"
                id="expiry_date"
                value={formData.expiry_date}
                onChange={handleChangeInv}
              />
            </div>
          </div>
          <div className="mb-4">
            <label htmlFor="description" className="form-label fw-medium">
              Description
            </label>
            <textarea
              className="form-control"
              id="description"
              rows={4}
              placeholder="Enter item description"
              value={formData.description}
              onChange={handleChangeInv}
            />
          </div>
          <div className="mb-4">
            <label htmlFor="storage_location" className="form-label fw-medium">
              Storage Location
            </label>
            <input
              type="text"
              className="form-control"
              id="storage_location"
              placeholder="Enter storage location"
              value={formData.storage_location}
              onChange={handleChangeInv}
            />
          </div>
          <div className="d-flex justify-content-end gap-2 mt-4">
            <button
              type="button"
              className="btn border"
              onClick={handleCancel}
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
      </CommonModal>

      {/* Edit Inventory Modal */}
      <CommonModal open={edit} setOpen={setEdit} width={600}>
        <h5 className="modal-title" id="editInventoryModalLabel">
          Edit Item
        </h5>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="form-label fw-medium">Item Name</label>
            <input
              type="text"
              className="form-control"
              name="item_name"
              value={formData.item_name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="row mb-4">
            <div className="col-md-6 mb-3 mb-md-0">
              <label className="form-label fw-medium">SKU</label>
              <input
                type="text"
                className="form-control"
                name="sku"
                value={formData.sku}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6">
              <label className="form-label fw-medium">Category</label>
              <select
                className="form-select"
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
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
              <label className="form-label fw-medium">Current Stock</label>
              <input
                type="number"
                className="form-control"
                name="initial_stock"
                value={formData.initial_stock}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6">
              <label className="form-label fw-medium">Unit Price</label>
              <input
                type="number"
                step="0.01"
                className="form-control"
                name="unit_price"
                value={formData.unit_price}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="row mb-4">
            <div className="col-md-6 mb-3 mb-md-0">
              <label className="form-label fw-medium">Manufacturer</label>
              <input
                type="text"
                className="form-control"
                name="manufacturer"
                value={formData.manufacturer}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label fw-medium">Expiry Date</label>
              <input
                type="date"
                className="form-control"
                name="expiry_date"
                value={formData.expiry_date}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="form-label fw-medium">Description</label>
            <textarea
              className="form-control"
              name="description"
              rows={4}
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          <div className="mb-4">
            <label className="form-label fw-medium">Storage Location</label>
            <input
              type="text"
              className="form-control"
              name="storage_location"
              value={formData.storage_location}
              onChange={handleChange}
            />
          </div>

          <div className="d-flex justify-content-end gap-2 mt-4">
            <button
              type="button"
              className="btn border"
              data-bs-dismiss="modal"
              style={{ backgroundColor: "#b8b9b9", color: "#fff" }}
              onClick={() => setEdit(false)}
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
      </CommonModal>

      <CommonModal open={del} setOpen={setDel} width={400}>
        <h1 className="modal-title fs-5 text-dark" id="deleteModalLabel">
          Delete Item
        </h1>
        <div className="modal-body text-dark">
          Are you sure you want to delete this item?
        </div>
        <div className="modal-footer">
          <button
            type="button"
            className="btn btn-secondary"
            data-bs-dismiss="modal"
            onClick={() => setDel(false)}
          >
            No
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleDelete}
          >
            Yes
          </button>
        </div>
      </CommonModal>

      {/* Delete Modal */}
    </>
  );
};

export default AdminInventoryManagement;
