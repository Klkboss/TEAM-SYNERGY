import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import memberService from '../services/memberService';

function AddMember() {
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    email: '',
    phone: '',
    description: ''
  });
  const [image, setImage] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.name || !formData.role || !formData.email) {
      setError('Please fill out all required fields: Name, Role, Email.');
      return;
    }

    const data = new FormData();
    data.append('name', formData.name);
    data.append('role', formData.role);
    data.append('email', formData.email);
    data.append('phone', formData.phone);
    data.append('description', formData.description);
    if (image) {
      data.append('image', image);
    }

    try {
      await memberService.createMember(data);
      setSuccess('Member added successfully!');
      setTimeout(() => navigate('/members'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create member');
    }
  };

  return (
    <div className="centered">
      <h2>Add New Member</h2>
      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}
      
      <form onSubmit={handleSubmit} className="member-form">
        <div className="form-group">
          <label>Name *</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Role *</label>
          <input type="text" name="role" value={formData.role} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Email *</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Phone</label>
          <input type="text" name="phone" value={formData.phone} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea name="description" value={formData.description} onChange={handleChange}></textarea>
        </div>
        <div className="form-group">
          <label>Profile Image</label>
          <input type="file" onChange={handleImageChange} accept="image/png, image/jpeg, image/jpg" />
        </div>
        
        <button type="submit" className="btn btn-primary">Save Member</button>
      </form>
    </div>
  );
}

export default AddMember;
