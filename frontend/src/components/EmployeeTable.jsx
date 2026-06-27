import { Link } from 'react-router-dom';

const formatDate = (date) => new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium' }).format(new Date(date));
const formatSalary = (salary) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(salary);

export default function EmployeeTable({ employees, onDelete }) {
  if (!employees.length) return <div className="empty-state">No employees found.</div>;

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Employee ID</th><th>Name</th><th>Department</th><th>Designation</th>
            <th>Salary</th><th>Joining Date</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => (
            <tr key={employee._id}>
              <td>{employee.employeeId}</td>
              <td><strong>{employee.fullName}</strong><small>{employee.email}</small></td>
              <td>{employee.department}</td>
              <td>{employee.designation}</td>
              <td>{formatSalary(employee.salary)}</td>
              <td>{formatDate(employee.joiningDate)}</td>
              <td className="actions">
                <Link className="text-link" to={`/employees/${employee._id}`}>View</Link>
                <Link className="text-link" to={`/employees/${employee._id}/edit`}>Edit</Link>
                <button type="button" className="link-button danger" onClick={() => onDelete(employee)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
