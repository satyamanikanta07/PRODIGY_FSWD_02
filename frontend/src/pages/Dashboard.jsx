import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Loading from '../components/Loading.jsx';
import { employeeApi } from '../services/api.js';

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    employeeApi.list({ page: 1, limit: 5 }).then(setData).catch((err) => setError(err.message));
  }, []);

  if (!data && !error) return <Loading />;

  return (
    <section>
      <div className="page-heading"><div><h2>Dashboard</h2><p>Employee organization overview</p></div><Link to="/employees/add" className="button button-primary">Add Employee</Link></div>
      {error && <div className="alert error">{error}</div>}
      {data && (
        <>
          <div className="stats-grid">
            <article className="stat-card"><span>Total Employees</span><strong>{data.pagination.total}</strong></article>
            <article className="stat-card"><span>Total Departments</span><strong>{data.departments.length}</strong></article>
            <article className="stat-card"><span>Recently Added</span><strong>{data.employees.length}</strong></article>
          </div>
          <div className="card recent-card">
            <div className="card-heading"><h3>Recently Added Employees</h3><Link to="/employees">View all</Link></div>
            {data.employees.length ? data.employees.map((employee) => (
              <Link className="recent-row" to={`/employees/${employee._id}`} key={employee._id}>
                <div className="avatar">{employee.fullName.charAt(0).toUpperCase()}</div>
                <div><strong>{employee.fullName}</strong><small>{employee.designation} · {employee.department}</small></div>
                <span>{new Date(employee.createdAt).toLocaleDateString('en-IN')}</span>
              </Link>
            )) : <div className="empty-state">No employees have been added yet.</div>}
          </div>
        </>
      )}
    </section>
  );
}
