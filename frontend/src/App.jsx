import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import AddMember from './pages/AddMember';
import ViewMembers from './pages/ViewMembers';
import MemberDetails from './pages/MemberDetails';
import './App.css';

function AppContent() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className="app-container">
      {!isHome && (
        <header className="main-header">
          <nav>
            <h2>Team Synergy</h2>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/add">Add Member</Link></li>
              <li><Link to="/members">View Members</Link></li>
            </ul>
          </nav>
        </header>
      )}

      <main className={isHome ? 'home-main' : 'page-main'}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<AddMember />} />
          <Route path="/members" element={<ViewMembers />} />
          <Route path="/member/:id" element={<MemberDetails />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
