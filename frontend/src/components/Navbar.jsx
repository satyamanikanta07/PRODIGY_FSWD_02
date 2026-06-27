import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="navbar">
      <h1>Employee Manager</h1>
      <div className="navbar-user">
        <span>{user?.name}</span>
        <button type="button" className="button button-light" onClick={handleLogout}>Logout</button>
      </div>
    </header>
  );
}
