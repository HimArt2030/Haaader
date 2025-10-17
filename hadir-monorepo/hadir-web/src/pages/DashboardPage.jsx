import React from 'react';
import DashboardLayout from '../components/DashboardLayout';

const DashboardPage = () => {
  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold text-gray-800">نظرة عامة</h1>
      <p className="mt-2 text-gray-600">
        مرحباً بك في لوحة تحكم حاضر. من هنا يمكنك إدارة كل شيء.
      </p>
      {/* More dashboard widgets will go here */}
    </DashboardLayout>
  );
};

export default DashboardPage;
