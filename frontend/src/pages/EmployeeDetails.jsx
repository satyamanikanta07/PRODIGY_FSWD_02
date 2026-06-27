import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Loading from '../components/Loading.jsx';
import { employeeApi } from '../services/api.js';

export default function EmployeeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => { employeeApi.get(id).then(setEmployee).catch((err) => setError(err.message)); }, [id]);

  const remove = async () => {
    if (!window.confirm(`Delete ${employee.fullName}? This action cannot be undone.`)) return;
    try { await employeeApi.remove(id); navigate('/employees'); } catch (err) { setError(err.message); }
  };

  if (!employee && !error) return <Loading />;
  const fields = employee ? [
    ['Employee ID', employee.employeeId], ['Email', employee.email], ['Phone', employee.phone],
    ['Department', employee.department], ['Designation', employee.designation],
    ['Salary', new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(employee.salary)],
    ['Joining Date', new Date(employee.joiningDate).toLocaleDateString('en-IN', { dateStyle: 'long' })],
    ['Created At', new Date(employee.createdAt).toLocaleDateString('en-IN', { dateStyle: 'long' })],
    ['Address', employee.address],
  ] : [];

  return (
    <section>
      <div className="page-heading"><div><h2>Employee Details</h2><p>Complete employee record</p></div>{employee && <div className="heading-actions"><Link className="button button-secondary" to={`/employees/${id}/edit`}>Edit</Link><button className="button button-danger" onClick={remove}>Delete</button></div>}</div>
      {error && <div className="alert error">{error}</div>}
      {employee && <div className="details-card card"><div className="profile-header">{employee.profileImage ? <img src={employee.profileImage} alt={employee.fullName} /> : <div className="profile-placeholder">{employee.fullName.charAt(0)}</div>}<div><h3>{employee.fullName}</h3><p>{employee.designation} · {employee.department}</p></div></div><dl className="details-grid">{fields.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></div>}
    </section>
  );
}
