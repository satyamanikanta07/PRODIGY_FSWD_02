import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import EmployeeForm from '../components/EmployeeForm.jsx';
import Loading from '../components/Loading.jsx';
import { employeeApi } from '../services/api.js';

export default function EditEmployee() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    employeeApi.get(id).then((record) => setEmployee({ ...record, joiningDate: record.joiningDate.slice(0, 10) })).catch((err) => setError(err.message));
  }, [id]);

  const submit = async (values) => {
    await employeeApi.update(id, values);
    navigate(`/employees/${id}`);
  };

  return <section><div className="page-heading"><div><h2>Edit Employee</h2><p>Update employee information</p></div></div>{error && <div className="alert error">{error}</div>}{!employee && !error ? <Loading /> : employee && <EmployeeForm initialData={employee} onSubmit={submit} submitLabel="Save Changes" />}</section>;
}
