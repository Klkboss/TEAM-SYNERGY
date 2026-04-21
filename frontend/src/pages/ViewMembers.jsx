import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import memberService from '../services/memberService';

function ViewMembers() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      const data = await memberService.getAllMembers();
      setMembers(data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch members');
      setLoading(false);
    }
  };

  if (loading) return (
    <div>
      <h2 className="view-title">MEET OUR <span>AMAZING TEAM</span></h2>
      <div className="card-grid">
        {[1,2,3,4,5,6].map(i => (
          <div className="card skeleton-card" key={i}>
            <div className="skeleton-img"></div>
            <div className="skeleton-body">
                <div className="skeleton-text title"></div>
                <div className="skeleton-text role"></div>
                <div className="skeleton-btn"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  if (error) return <div className="alert alert-error">{error}</div>;

  return (
    <div>
      <h2 className="view-title">MEET OUR <span>AMAZING TEAM</span></h2>
      {members.length === 0 ? (
        <p style={{textAlign: 'center', color: '#64748b', animation: 'fadeIn 0.5s ease'}}>No members found. <Link to="/add" style={{color: '#4F46E5', fontWeight: 600}}>Add one!</Link></p>
      ) : (
        <div className="card-grid">
          {members.map((member, index) => (
            <div className="card" key={member._id} style={{ '--i': index }}>
              <div className="card-img-wrapper">
                {member.image ? (
                  <img src={`http://localhost:5000/uploads/${member.image}`} alt={member.name} className="card-img" />
                ) : (
                  <div className="card-img-placeholder">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                    <span style={{marginTop: '10px'}}>No Image</span>
                  </div>
                )}
              </div>
              <div className="card-body">
                <h3>{member.name}</h3>
                <div className="role">Roll: {member.role}</div>
                <div>
                  <Link to={`/member/${member._id}`} className="btn-view">VIEW PROFILE</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ViewMembers;
