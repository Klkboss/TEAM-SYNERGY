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
  const [isSubmitting, setIsSubmitting] = useState(false);
  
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
    setIsSubmitting(true);

    if (!formData.name || !formData.role || !formData.email) {
      setError('Please fill out all required fields: Name, Roll Number, Email.');
      setIsSubmitting(false);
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
      setTimeout(() => navigate('/members'), 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create member');
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <h2 className="add-page-title">Add <span>Team Member</span></h2>
      
      <div className="member-form-card" style={{animation: 'slideUpFade 0.5s cubic-bezier(0.16, 1, 0.3, 1) both'}}>
        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}
        
        <form onSubmit={handleSubmit} style={{ textAlign: 'left' }}>
          <div className="form-group" style={{'--i': 1}}>
            <label style={{ display: 'block', fontWeight: 800, marginBottom: '8px', fontSize: '1.05rem', color: '#000' }}>Title / Name</label>
            <input type="text" name="name" placeholder="Enter member name" value={formData.name} onChange={handleChange} required disabled={isSubmitting} />
          </div>
          <div className="form-group" style={{'--i': 2}}>
            <label style={{ display: 'block', fontWeight: 800, marginBottom: '8px', fontSize: '1.05rem', color: '#000' }}>Roll Number / Role</label>
            <input type="text" name="role" placeholder="e.g. Project Manager" value={formData.role} onChange={handleChange} required disabled={isSubmitting} />
          </div>
          <div className="form-group" style={{'--i': 3}}>
            <label style={{ display: 'block', fontWeight: 800, marginBottom: '8px', fontSize: '1.05rem', color: '#000' }}>Email Address</label>
            <input type="email" name="email" placeholder="name@example.com" value={formData.email} onChange={handleChange} required disabled={isSubmitting} />
          </div>
          <div className="form-group" style={{'--i': 4}}>
            <label style={{ display: 'block', fontWeight: 800, marginBottom: '8px', fontSize: '1.05rem', color: '#000' }}>Contact Number</label>
            <input type="text" name="phone" placeholder="Phone details" value={formData.phone} onChange={handleChange} disabled={isSubmitting} />
          </div>
          <div className="form-group" style={{'--i': 5}}>
            <label style={{ display: 'block', fontWeight: 800, marginBottom: '8px', fontSize: '1.05rem', color: '#000' }}>Notes</label>
            <textarea name="description" placeholder="Project details or description..." value={formData.description} onChange={handleChange} disabled={isSubmitting}></textarea>
          </div>
          
          <div className="form-group" style={{'--i': 6}}>
            <label style={{ display: 'block', fontWeight: 800, marginBottom: '8px', fontSize: '1.05rem', color: '#000' }}>Profile Image</label>
            <div className="file-input-wrapper">
              <input type="file" onChange={handleImageChange} accept="image/png, image/jpeg, image/jpg" disabled={isSubmitting} />
            </div>
          </div>
          
          <button type="submit" className="btn-submit" disabled={isSubmitting} style={{'--i': 7}}>
            {isSubmitting ? <span className="spinner"></span> : 'SUBMIT NEW MEMBER'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddMember;
