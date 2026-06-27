import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Register() {
  const [values, setValues] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  if (isAuthenticated) return <Navigate to="/dashboard" replace />;

  const update = (event) => setValues({ ...values, [event.target.name]: event.target.value });
  const submit = async (event) => {
    event.preventDefault();
    setError('');
    if (!values.name || !values.email || !values.password) return setError('All fields are required.');
    if (!/^\S+@\S+\.\S+$/.test(values.email)) return setError('Enter a valid email address.');
    if (values.password.length < 6) return setError('Password must be at least 6 characters.');
    if (values.password !== values.confirmPassword) return setError('Passwords do not match.');
    setLoading(true);
    try {
      await register({ name: values.name, email: values.email, password: values.password });
      navigate('/dashboard', { replace: true });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={submit}>
        <h1>Admin Registration</h1>
        <p>Create an account to manage employees.</p>
        {error && <div className="alert error">{error}</div>}
        <label className="form-field"><span>Name</span><input name="name" value={values.name} onChange={update} /></label>
        <label className="form-field"><span>Email</span><input name="email" type="email" value={values.email} onChange={update} /></label>
        <label className="form-field"><span>Password</span><input name="password" type="password" value={values.password} onChange={update} /></label>
        <label className="form-field"><span>Confirm Password</span><input name="confirmPassword" type="password" value={values.confirmPassword} onChange={update} /></label>
        <button className="button button-primary full-button" disabled={loading}>{loading ? 'Creating account...' : 'Register'}</button>
        <p className="auth-switch">Already registered? <Link to="/login">Login</Link></p>
      </form>
    </div>
  );
}
