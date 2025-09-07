import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const data = {
  labels: ['Connected (2)', 'Not Connected (2)'],
  datasets: [
    {
      data: [2, 2],
      backgroundColor: ['#4299e1', '#b7b8bc'],
      borderWidth: 0,
    },
  ],
};

const CloudAccounts = () => {
  return (
    <div className="flex items-center space-x-4">
      <div className="w-24 h-24">
        <Doughnut data={data} options={{ responsive: true, cutout: '80%', maintainAspectRatio: false }} />
      </div>
      <div className="flex-1 space-y-2">
        <p className="text-gray-600 text-sm">
          <span className="inline-block w-3 h-3 bg-[#4299e1] rounded-full mr-2"></span>
          Connected (2)
        </p>
        <p className="text-gray-600 text-sm">
          <span className="inline-block w-3 h-3 bg-[#b7b8bc] rounded-full mr-2"></span>
          Not Connected (2)
        </p>
      </div>
    </div>
  );
};
export default CloudAccounts;