import React from 'react';
import { NavLink } from 'react-router-dom';

const SidebarLink = ({ to, children }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `block p-2 rounded transition-colors duration-200 ${
        isActive ? 'bg-indigo-600 text-white' : 'hover:bg-gray-700'
      }`
    }
  >
    {children}
  </NavLink>
);

const Sidebar = () => (
  <div className="w-64 h-screen bg-gray-800 text-white flex flex-col p-4">
    <div className="mb-8">
        <h2 className="text-2xl font-bold text-center">
            <span className="text-indigo-400">حاضر</span>
        </h2>
    </div>
    <nav className="flex-grow">
      <ul>
        <li className="mb-2"><SidebarLink to="/dashboard">نظرة عامة</SidebarLink></li>
        <li className="mb-2"><SidebarLink to="/dashboard/groups">إدارة المجموعات</SidebarLink></li>
        <li className="mb-2"><SidebarLink to="/dashboard/join">الانضمام لمجموعة</SidebarLink></li>
        <li className="mb-2"><SidebarLink to="/dashboard/reports">التقارير</SidebarLink></li>
      </ul>
    </nav>
    <div>
        <SidebarLink to="/dashboard/settings">الإعدادات</SidebarLink>
    </div>
  </div>
);

const DashboardLayout = ({ children }) => {
  return (
    <div className="flex bg-gray-100 min-h-screen" dir="rtl">
      <Sidebar />
      <main className="flex-1 p-8">
        {children}
      </main>
    </div>
  );
};

export default DashboardLayout;
