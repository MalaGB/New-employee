import React, { useEffect, useState } from 'react';
import axios from '../utils/axiosInstance.jsx';
import { getUserRoles } from '../utils/auth.jsx';

const DepartmentList = () => {
  const [departments, setDepartments] = useState([]);
  const [formData, setFormData] = useState({ name: '' });
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [roles, setRoles] = useState([]);

  useEffect(() => {
    const rolesFromToken = getUserRoles();
    setRoles(rolesFromToken);
  }, []);

  useEffect(() => {
    if (roles.length > 0) {
      fetchDepartments();
    }
  }, [roles]);

  const isAdmin = roles.includes('ROLE_ADMIN');

  const fetchDepartments = async () => {
    try {
      const res = await axios.get('/departments');
      setDepartments(res.data);
    } catch (err) {
      console.error('Error fetching departments:', err.response || err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!isAdmin) return;
    try {
      await axios.delete(`/departments/${id}`);
      fetchDepartments();
    } catch (err) {
      console.error('Delete failed', err.response || err.message);
    }
  };

  const handleEdit = (dept) => {
    if (!isAdmin) return;
    setFormData({ name: dept.name });
    setEditingId(dept.id);
    setShowForm(true);
  };

  const handleAddNew = () => {
    if (!isAdmin) return;
    setFormData({ name: '' });
    setEditingId(null);
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isAdmin) return;

    try {
      if (editingId) {
        await axios.put(`/departments/${editingId}`, formData);
      } else {
        await axios.post('/departments', formData);
      }
      setShowForm(false);
      fetchDepartments();
    } catch (err) {
      console.error('Error saving department:', err.response || err.message);
    }
  };

  return (
    <div className="container my-5 text-light bg-dark rounded-4 p-4 shadow-lg">
      <div className="d-flex justify-content-between align-items-center flex-wrap mb-3">
        <h2 className="fw-bold text-white">Department List</h2>
        {isAdmin && (
          <button className="btn btn-success shadow-sm" onClick={handleAddNew}>
            + Add New Department
          </button>
        )}
      </div>
      <p className="text-secondary mb-4">Manage your organization departments below.</p>

      {showForm && isAdmin && (
        <form onSubmit={handleSubmit} className="border rounded p-4 mb-4 bg-secondary bg-gradient">
          <h5 className="mb-3 text-white">
            {editingId ? 'Edit Department' : 'Add New Department'}
          </h5>
          <div className="row">
            <div className="col-md-6">
              <input
                type="text"
                className="form-control text-white bg-dark border-0"
                placeholder="Department Name"
                value={formData.name}
                required
                onChange={(e) => setFormData({ name: e.target.value })}
              />
            </div>
          </div>
          <button type="submit" className="btn btn-primary mt-3">
            {editingId ? 'Update' : 'Save'}
          </button>
        </form>
      )}

      <div className="table-responsive">
        <table className="table table-dark table-hover table-bordered align-middle">
          <thead className="table-secondary text-dark">
            <tr>
              <th>ID</th>
              <th>Department Name</th>
              {isAdmin && <th className="text-center">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {departments.length === 0 ? (
              <tr>
                <td colSpan={isAdmin ? 3 : 2} className="text-center text-muted py-3">
                  No departments found.
                </td>
              </tr>
            ) : (
              departments.map((dept) => (
                <tr key={dept.id}>
                  <td>{dept.id}</td>
                  <td>{dept.name}</td>
                  {isAdmin && (
                    <td className="text-center">
                      <button
                        className="btn btn-sm btn-warning me-2"
                        onClick={() => handleEdit(dept)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(dept.id)}
                      >
                        Delete
                      </button>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DepartmentList;
