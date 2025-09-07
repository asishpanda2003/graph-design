import React from 'react';
import useDashboardStore from '../store/dashboardStore';
import DashboardLayout from '../components/dashboard/DashboardLayout';

const DashboardPage = () => {
  const { dashboard } = useDashboardStore();

  return (
    <div className="bg-gray-100 min-h-screen font-sans">
      <header className="bg-white shadow-sm py-4 px-6 flex justify-between items-center">
        <h1 className="text-xl font-bold text-gray-800">CNAPP Dashboard</h1>
      </header>
      <main className="p-6">
        <DashboardLayout dashboard={dashboard} />
      </main>
    </div>
  );
};
export default DashboardPage;