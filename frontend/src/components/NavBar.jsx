import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function NavBar() {
  const { token, role, customer, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="navbar">
      <div className="navbar-brand">
        <Link to="/" className="brand-link">
          SwiftParcel
        </Link>
      </div>

      <nav className="navbar-links" aria-label="Main navigation">
        <Link to="/" className="nav-link">
          Login
        </Link>
        <Link to="/book" className="nav-link">
          Book Parcel
        </Link>
        <Link to="/my-parcels" className="nav-link">
          My Parcels
        </Link>
        {role === 'agent' && (
          <Link to="/agent" className="nav-link nav-link-agent">
            Agent Panel
          </Link>
        )}
      </nav>

      <div className="navbar-actions">
        {token && (
          <>
            {customer?.name && (
              <span className="nav-user">Hi, {customer.name}</span>
            )}
            <button
              type="button"
              onClick={handleLogout}
              className="btn btn-outline btn-sm"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </header>
  );
}
