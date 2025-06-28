import React, { useState } from 'react';
import { 
  useCreateLaboratoryInventoryMutation, 
  useGetAllLaboratoryInventoryQuery 
} from '../../../store/services/laboratoryinventoryApi';

const Inventory = () => {
  const { 
    data: inventoryData, 
    isLoading, 
    isError, 
    refetch 
  } = useGetAllLaboratoryInventoryQuery();
  const [createLaboratoryInventory] = useCreateLaboratoryInventoryMutation();
  
  const [formData, setFormData] = useState({
    item_name: '',
    category: '',
    quantity: '',
    unit_price: '',
    description: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createLaboratoryInventory({
        ...formData,
        quantity: Number(formData.quantity),
        unit_price: Number(formData.unit_price)
      }).unwrap();
      
      setFormData({
        item_name: '',
        category: '',
        quantity: '',
        unit_price: '',
        description: ''
      });
      
      refetch();
      
      document.getElementById('closeModal').click();
      alert('Item added successfully!');
    } catch (error) {
      console.error('Failed to add item:', error);
      alert(`Failed to add item: ${error.data?.message || error.message}`);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Optimal':
        return 'bg-success';
      case 'Low Stock':
        return 'bg-warning text-dark';
      case 'Out of Stock':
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
        <h4 className="alert-heading">Error loading inventory</h4>
        <p>Failed to fetch inventory data. Please try again later.</p>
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
          
          {/* Inventory Table */}
          <div className="table-responsive">
            <table className="table table-bordered align-middle">
              <thead>
                <tr>
                  <th>Item ID</th>
                  <th>Item Name</th>
                  <th>Category</th>
                  <th>Quantity</th>
                  <th>Unit Price</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {inventoryData?.data?.length > 0 ? (
                  inventoryData.data.map(item => (
                    <tr key={item.id}>
                      <td>#INV-{item.id}</td>
                      <td>{item.item_name}</td>
                      <td>{item.category}</td>
                      <td>{item.quantity}</td>
                      <td>${item.unit_price.toFixed(2)}</td>
                      <td>
                        <span className={`badge ${getStatusBadge(item.stock_status)}`}>
                          {item.stock_status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center">
                      No inventory items found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          
          {/* Pagination */}
          <div className="d-flex justify-content-between mt-2 flex-wrap">
            <p>Showing {inventoryData?.data?.length || 0} items</p>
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
        
        {/* Add Item Modal */}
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
                  id="closeModal"
                />
              </div>
              <div className="modal-body">
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Item Name</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter Item Name"
                      name="item_name"
                      value={formData.item_name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Category</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Enter Category"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Quantity</label>
                      <input
                        type="number"
                        className="form-control"
                        placeholder="Enter Quantity"
                        name="quantity"
                        value={formData.quantity}
                        onChange={handleChange}
                        required
                        min="0"
                      />
                    </div>
                  </div>
                  <div className="mb-3 mt-3">
                    <label className="form-label fw-semibold">Unit Price ($)</label>
                    <input
                      type="number"
                      className="form-control"
                      placeholder="Enter Unit Price"
                      name="unit_price"
                      value={formData.unit_price}
                      onChange={handleChange}
                      required
                      min="0"
                      step="0.01"
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Description</label>
                    <textarea
                      className="form-control"
                      rows={3}
                      placeholder="Enter Description"
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      required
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
  );
}

export default Inventory;