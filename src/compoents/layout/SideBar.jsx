import { NavLink } from 'react-router-dom';

export default function Sidebar() {
  const linkClass = ({ isActive }) =>
    `block px-4 py-2 hover:bg-gray-200 ${isActive ? 'font-bold' : ''}`;
  return (
    <aside className="w-64 bg-gray-100 h-screen">
      <h2 className="text-2xl p-4 font-bold">Contracts</h2>
      <nav>
        <NavLink to="/dashboard" className={linkClass}>Contracts</NavLink>
        <span className="block px-4 py-2 text-gray-400">Insights</span>
        <span className="block px-4 py-2 text-gray-400">Reports</span>
        <span className="block px-4 py-2 text-gray-400">Settings</span>
      </nav>
    </aside>
  );
}
