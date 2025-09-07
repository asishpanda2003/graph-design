import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const data = {
  labels: ['Failed', 'Warning', 'Not available', 'Passed'],
  datasets: [
    {
      data: [1089, 68, 38, 7253],
      backgroundColor: ['#ef4444', '#f59e0b', '#78716c', '#22c55e'],
      borderWidth: 0,
    },
  ],
};

const CloudRiskAssessment = () => {
  return (
    <div className="flex items-center space-x-4">
      <div className="w-24 h-24 relative">
        <Doughnut data={data} options={{ responsive: true, cutout: '80%', maintainAspectRatio: false }} />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl font-bold text-gray-800">9659</span>
        </div>
      </div>
      <div className="flex-1 space-y-1 text-sm">
        <p className="text-gray-600"><span className="inline-block w-2 h-2 bg-[#ef4444] rounded-full mr-2"></span>Failed (1089)</p>
        <p className="text-gray-600"><span className="inline-block w-2 h-2 bg-[#f59e0b] rounded-full mr-2"></span>Warning (68)</p>
        <p className="text-gray-600"><span className="inline-block w-2 h-2 bg-[#78716c] rounded-full mr-2"></span>Not available (38)</p>
        <p className="text-gray-600"><span className="inline-block w-2 h-2 bg-[#22c55e] rounded-full mr-2"></span>Passed (7253)</p>
      </div>
    </div>
  );
};
export default CloudRiskAssessment;