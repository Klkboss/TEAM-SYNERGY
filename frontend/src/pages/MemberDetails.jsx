import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import memberService from '../services/memberService';

function MemberDetails() {
  const { id } = useParams();
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to permanently delete this team member? This cannot be undone.")) {
      try {
        await memberService.deleteMember(id);
        navigate('/members');
      } catch (err) {
        alert("Server failed to delete this member.");
      }
    }
  };

  useEffect(() => {
    const fetchMember = async () => {
      try {
        const data = await memberService.getMemberById(id);
        setMember(data);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || 'Member not found');
        setLoading(false);
      }
    };
    fetchMember();
  }, [id]);

  if (loading) return <div style={{textAlign: 'center', marginTop: '50px', fontWeight: 600, color: '#64748b'}}>Loading member details...</div>;
  if (error) return <div className="alert alert-error">{error}</div>;

  return (
    <div className="member-details">
      <div className="details-card">
        {member.image ? (
          <img src={`http://localhost:5000/uploads/${member.image}`} alt={member.name} className="details-img" />
        ) : (
          <div className="details-img-placeholder">
             <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#cbd5e1" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
             <span style={{color: '#94a3b8', marginTop: '15px'}}>No Photo Available</span>
          </div>
        )}
        <div className="details-info">
          <h3>{member.name}</h3>
          <div className="role-badge">{member.role}</div>
          
          <div className="info-grid">
            <div className="info-item">
              <div className="info-label">Email</div>
              <div className="info-value">{member.email}</div>
            </div>
            {member.phone && (
              <div className="info-item">
                <div className="info-label">Contact</div>
                <div className="info-value">{member.phone}</div>
              </div>
            )}
            {member.description && (
              <div className="info-item">
                <div className="info-label">About</div>
                <div className="info-value">{member.description}</div>
              </div>
            )}
          </div>
        </div>
      </div>
      <div>
        <Link to="/members" className="btn-secondary">← Back to Members Directory</Link>
        <button onClick={handleDelete} className="btn-danger">Delete Profile</button>
      </div>
    </div>
  );
}

export default MemberDetails;
