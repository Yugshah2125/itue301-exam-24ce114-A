import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function NavBar() {
  const { token, role, customer, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navLinkClass = ({ isActive }, extraClass = '') =>
    `nav-link${extraClass ? ` ${extraClass}` : ''}${isActive ? ' nav-link-active' : ''}`;

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="navbar-brand">
          <Link to="/" className="brand-link">
            <span className="brand-dot" aria-hidden="true" />
            SwiftParcel
          </Link>
        </div>

        <nav className="navbar-links" aria-label="Main navigation">
          <NavLink to="/" end className={(state) => navLinkClass(state)}>
            Login
          </NavLink>
          <NavLink to="/book" className={(state) => navLinkClass(state)}>
            Book Parcel
          </NavLink>
          <NavLink to="/my-parcels" className={(state) => navLinkClass(state)}>
            My Parcels
          </NavLink>
          {role === 'agent' && (
            <NavLink
              to="/agent"
              className={(state) => navLinkClass(state, 'nav-link-agent')}
            >
              Agent Panel
            </NavLink>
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
      </div>
    </header>
  );
}
