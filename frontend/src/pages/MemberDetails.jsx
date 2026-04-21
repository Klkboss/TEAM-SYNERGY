import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import memberService from '../services/memberService';

function MemberDetails() {
  const { id } = useParams();
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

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

  if (loading) return <div className="centered">Loading details...</div>;
  if (error) return <div className="centered alert alert-error">{error}</div>;

  return (
    <div className="centered member-details">
      <h2>Member Details</h2>
      <div className="details-card">
        {member.image ? (
          <img src={`http://localhost:5000/uploads/${member.image}`} alt={member.name} className="details-img" />
        ) : (
          <div className="details-img-placeholder">No Image Available</div>
        )}
        <div className="details-info">
          <h3>{member.name}</h3>
          <p><strong>Role:</strong> {member.role}</p>
          <p><strong>Email:</strong> {member.email}</p>
          {member.phone && <p><strong>Phone:</strong> {member.phone}</p>}
          {member.description && <p><strong>Description:</strong> {member.description}</p>}
        </div>
      </div>
      <Link to="/members" className="btn btn-secondary mt-10">Back to Members</Link>
    </div>
  );
}

export default MemberDetails;
