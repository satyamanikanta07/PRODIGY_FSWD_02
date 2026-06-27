import { useNavigate } from 'react-router-dom';
import EmployeeForm from '../components/EmployeeForm.jsx';
import { employeeApi } from '../services/api.js';

export default function AddEmployee() {
  const navigate = useNavigate();
  const submit = async (values) => {
    const result = await employeeApi.create(values);
    navigate(`/employees/${result.employee._id}`);
  };
  return <section><div className="page-heading"><div><h2>Add Employee</h2><p>Create a new employee record</p></div></div><EmployeeForm onSubmit={submit} submitLabel="Add Employee" /></section>;
}
