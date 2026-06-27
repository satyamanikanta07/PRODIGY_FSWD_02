import { NavLink } from 'react-router-dom';

export default function Sidebar() {
  const linkClass = ({ isActive }) => `sidebar-link${isActive ? ' active' : ''}`;
  return (
    <aside className="sidebar">
      <NavLink to="/dashboard" className={linkClass}>Dashboard</NavLink>
      <NavLink to="/employees" end className={linkClass}>Employees</NavLink>
      <NavLink to="/employees/add" className={linkClass}>Add Employee</NavLink>
    </aside>
  );
}
