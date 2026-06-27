import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const [values, setValues] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  if (isAuthenticated) return <Navigate to="/dashboard" replace />;

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    if (!values.email || !values.password) return setError('Email and password are required.');
    setLoading(true);
    try {
      await login(values);
      navigate(location.state?.from?.pathname || '/dashboard', { replace: true });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={submit}>
        <h1>Admin Login</h1>
        <p>Sign in to manage employees.</p>
        {error && <div className="alert error">{error}</div>}
        <label className="form-field"><span>Email</span><input type="email" value={values.email} onChange={(e) => setValues({ ...values, email: e.target.value })} /></label>
        <label className="form-field"><span>Password</span><input type="password" value={values.password} onChange={(e) => setValues({ ...values, password: e.target.value })} /></label>
        <button className="button button-primary full-button" disabled={loading}>{loading ? 'Signing in...' : 'Login'}</button>
        <p className="auth-switch">No account? <Link to="/register">Register an admin</Link></p>
      </form>
    </div>
  );
}
