import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import EmployeeTable from '../components/EmployeeTable.jsx';
import Loading from '../components/Loading.jsx';
import { employeeApi } from '../services/api.js';

export default function Employees() {
  const [data, setData] = useState(null);
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('');
  const [page, setPage] = useState(1);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setError('');
    try {
      setData(await employeeApi.list({ page, limit: 10, search, department }));
    } catch (requestError) {
      setError(requestError.message);
    }
  }, [page, search, department]);

  useEffect(() => { load(); }, [load]);

  const submitSearch = (event) => {
    event.preventDefault();
    setPage(1);
    setSearch(searchInput.trim());
  };

  const handleDelete = async (employee) => {
    if (!window.confirm(`Delete ${employee.fullName}? This action cannot be undone.`)) return;
    try {
      await employeeApi.remove(employee._id);
      if (data.employees.length === 1 && page > 1) setPage(page - 1);
      else load();
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  return (
    <section>
      <div className="page-heading"><div><h2>Employees</h2><p>Search, review, and manage employee records</p></div><Link to="/employees/add" className="button button-primary">Add Employee</Link></div>
      <div className="filters card">
        <form onSubmit={submitSearch} className="search-form"><input aria-label="Search employee by name" placeholder="Search by employee name" value={searchInput} onChange={(e) => setSearchInput(e.target.value)} /><button className="button button-secondary">Search</button></form>
        <select aria-label="Filter by department" value={department} onChange={(e) => { setDepartment(e.target.value); setPage(1); }}>
          <option value="">All departments</option>
          {data?.departments.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
      </div>
      {error && <div className="alert error">{error}</div>}
      {!data && !error ? <Loading /> : data && <EmployeeTable employees={data.employees} onDelete={handleDelete} />}
      {data && data.pagination.pages > 1 && (
        <div className="pagination">
          <button className="button button-secondary" disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</button>
          <span>Page {page} of {data.pagination.pages}</span>
          <button className="button button-secondary" disabled={page === data.pagination.pages} onClick={() => setPage(page + 1)}>Next</button>
        </div>
      )}
    </section>
  );
}
