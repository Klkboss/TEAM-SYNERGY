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

  if (loading) return <div className="centered">Loading members...</div>;
  if (error) return <div className="centered alert alert-error">{error}</div>;

  return (
    <div>
      <h2 className="centered">Team Members</h2>
      {members.length === 0 ? (
        <p className="centered">No members found. <Link to="/add">Add one!</Link></p>
      ) : (
        <div className="card-grid">
          {members.map(member => (
            <div className="card" key={member._id}>
              {member.image ? (
                <img src={`http://localhost:5000/uploads/${member.image}`} alt={member.name} className="card-img" />
              ) : (
                <div className="card-img-placeholder">No Image</div>
              )}
              <div className="card-body">
                <h3>{member.name}</h3>
                <p className="role">{member.role}</p>
                <Link to={`/member/${member._id}`} className="btn btn-outline">View Details</Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ViewMembers;
