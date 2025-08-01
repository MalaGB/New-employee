import React, { useEffect, useState } from 'react';
import axios from '../utils/axiosInstance.jsx';
import { getUserRoles } from '../utils/auth.jsx';

const Employeelist = () => {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    department: '',
    age: '',
  });
  const [editingEmployeeId, setEditingEmployeeId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [roles, setRoles] = useState([]);

  useEffect(() => {
    const rolesFromToken = getUserRoles();
    setRoles(rolesFromToken);
  }, []);

  useEffect(() => {
    if (roles.length > 0) {
      fetchEmployees();
      fetchDepartments();
    }
  }, [roles]);

  const isAdmin = roles.includes('ROLE_ADMIN');

  const fetchEmployees = async () => {
    try {
      const res = await axios.get('/employees');
      setEmployees(res.data);
    } catch (err) {
      console.error('Error fetching employees:', err.response || err.message);
    }
  };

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
      await axios.delete(`/employees/${id}`);
      fetchEmployees();
    } catch (err) {
      console.error('Delete failed', err.response || err.message);
    }
  };

  const handleEdit = (emp) => {
    if (!isAdmin) return;
    setFormData({
      firstName: emp.firstName,
      lastName: emp.lastName,
      email: emp.email,
      department: emp.department?.id || '',
      age: emp.age,
    });
    setEditingEmployeeId(emp.id);
    setShowForm(true);
  };

  const handleAddNew = () => {
    if (!isAdmin) return;
    setFormData({ firstName: '', lastName: '', email: '', department: '', age: '' });
    setEditingEmployeeId(null);
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isAdmin) return;

    const selectedDept = departments.find((d) => d.id === parseInt(formData.department));
    const payload = {
      ...formData,
      department: selectedDept,
      age: parseInt(formData.age),
    };

    try {
      if (editingEmployeeId) {
        await axios.put(`/employees/${editingEmployeeId}`, payload);
      } else {
        await axios.post('/employees', payload);
      }
      setShowForm(false);
      fetchEmployees();
    } catch (err) {
      console.error('Error saving employee:', err.response || err.message);
    }
  };

  return (
    <div className="container my-5 text-light bg-dark rounded-4 p-4 shadow-lg">
      <div className="d-flex justify-content-between align-items-center flex-wrap mb-3">
        <h2 className="fw-bold text-white">Employee Directory</h2>
        {isAdmin && (
          <button className="btn btn-success shadow-sm" onClick={handleAddNew}>
            + Add New Employee
          </button>
        )}
      </div>
      <p className="text-secondary mb-4">Manage your team members and their details efficiently.</p>

      {/* Form */}
      {showForm && isAdmin && (
        <form onSubmit={handleSubmit} className="border rounded p-4 mb-4 bg-secondary bg-gradient">
          <h5 className="mb-3 text-white">
            {editingEmployeeId ? 'Edit Employee' : 'Add New Employee'}
          </h5>
          <div className="row g-3">
            <div className="col-md-2">
              <input
                type="text"
                className="form-control text-white bg-dark border-0"
                placeholder="First Name"
                value={formData.firstName}
                required
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
              />
            </div>
            <div className="col-md-2">
              <input
                type="text"
                className="form-control text-white bg-dark border-0"
                placeholder="Last Name"
                value={formData.lastName}
                required
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
              />
            </div>
            <div className="col-md-3">
              <input
                type="email"
                className="form-control text-white bg-dark border-0"
                placeholder="Email"
                value={formData.email}
                required
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
            <div className="col-md-3">
              <select
                className="form-select text-white bg-dark border-0"
                required
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
              >
                <option value="">Select Department</option>
                {departments.map((dept) => (
                  <option key={dept.id} value={dept.id}>
                    {dept.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-md-2">
              <input
                type="number"
                className="form-control text-white bg-dark border-0"
                placeholder="Age"
                value={formData.age}
                required
                onChange={(e) => setFormData({ ...formData, age: e.target.value })}
              />
            </div>
          </div>
          <button type="submit" className="btn btn-primary mt-3">
            {editingEmployeeId ? 'Update' : 'Save'}
          </button>
        </form>
      )}

      {/* Table */}
      <div className="table-responsive">
        <table className="table table-dark table-hover table-bordered align-middle">
          <thead className="table-secondary text-dark">
            <tr>
              <th>ID</th>
              <th>First</th>
              <th>Last</th>
              <th>Email</th>
              <th>Department</th>
              <th>Age</th>
              {isAdmin && <th className="text-center">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {employees.length === 0 ? (
              <tr>
                <td colSpan={isAdmin ? 7 : 6} className="text-center text-muted py-3">
                  No employees found.
                </td>
              </tr>
            ) : (
              employees.map((emp) => (
                <tr key={emp.id}>
                  <td>{emp.id}</td>
                  <td>{emp.firstName}</td>
                  <td>{emp.lastName}</td>
                  <td>{emp.email}</td>
                  <td>{emp.department?.name || 'N/A'}</td>
                  <td>{emp.age}</td>
                  {isAdmin && (
                    <td className="text-center">
                      <button
                        className="btn btn-sm btn-warning me-2"
                        onClick={() => handleEdit(emp)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(emp.id)}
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

export default Employeelist;
