import React from 'react';
import { Doughnut, Bar } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title } from 'chart.js';

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
);

const DynamicWidget = ({ data, category }) => {
  const values = data?.data || [];
  const labels = values.map((_, i) => `Value ${i + 1}`);

  const doughnutData = {
    labels: labels,
    datasets: [{
      data: values,
      backgroundColor: ['#4299e1', '#b7b8bc', '#ef4444', '#f59e0b', '#22c55e'],
      borderWidth: 0,
    }],
  };

  const barData = {
    labels: labels,
    datasets: [{
      label: 'Custom Data',
      data: values,
      backgroundColor: 'rgba(54, 162, 235, 0.5)',
      borderColor: 'rgba(54, 162, 235, 1)',
      borderWidth: 1,
    }],
  };
  
  const registryScanData = {
    labels: labels,
    datasets: [{
      label: 'Custom Data',
      data: values,
      backgroundColor: ['#ef4444', '#f59e0b', '#fcd34d', '#22c55e', '#a3a3a3'],
      barPercentage: 0.8,
      categoryPercentage: 0.8,
    }],
  };

  const registryScanOptions = {
    indexAxis: 'y',
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        display: false,
      },
      y: {
        display: false,
      },
    },
    plugins: {
      legend: { display: false },
      tooltip: { enabled: true },
    },
  };

  switch (category) {
    case 'cspm':
      return <Doughnut data={doughnutData} options={{ responsive: true, cutout: '80%', maintainAspectRatio: false }} />;
    case 'cwpp':
      return <Bar data={barData} options={{ responsive: true, maintainAspectRatio: false }} />;
    case 'registry-scan':
      return (
        <div className="h-40 flex items-center">
          <Bar data={registryScanData} options={registryScanOptions} />
        </div>
      );
    default:
      return <div>No graph available.</div>;
  }
};
export default DynamicWidget;