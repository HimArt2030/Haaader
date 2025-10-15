import React from 'react';

// This is a placeholder for the Sidebar component we will create next
const Sidebar = () => (
  <div className="w-64 h-screen bg-gray-800 text-white p-4">
    <h2 className="text-xl font-bold mb-4">لوحة تحكم حاضر</h2>
    <nav>
      <ul>
        <li className="mb-2"><a href="#" className="block p-2 rounded hover:bg-gray-700">نظرة عامة</a></li>
        <li className="mb-2"><a href="#" className="block p-2 rounded hover:bg-gray-700">المجموعات</a></li>
        <li className="mb-2"><a href="#" className="block p-2 rounded hover:bg-gray-700">التقارير</a></li>
        <li className="mb-2"><a href="#" className="block p-2 rounded hover:bg-gray-700">الإعدادات</a></li>
      </ul>
    </nav>
  </div>
);

const DashboardLayout = ({ children }) => {
  return (
    <div className="flex bg-gray-100" dir="rtl">
      <Sidebar />
      <main className="flex-1 p-8">
        {children}
      </main>
    </div>
  );
};

export default DashboardLayout;
