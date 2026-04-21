import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="home-page centered">
      <h1>Student Team Management</h1>
      <p>Welcome to the Student Team Members Management Application.</p>
      <div className="button-group">
        <Link to="/add" className="btn btn-primary">Add Member</Link>
        <Link to="/members" className="btn btn-secondary">View Members</Link>
      </div>
    </div>
  );
}

export default Home;
