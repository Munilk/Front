// src/components/FlashCardPieChart.js
import React, { useState } from 'react';
import { Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const FlashCardPieChart = () => {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [chartData, setChartData] = useState(null);

  const generateMockData = () => {
    // Replace this with real logic later
    const total = 100;
    const completed = Math.floor(Math.random() * 100);
    const remaining = total - completed;

    return {
      labels: ['Completed', 'Remaining'],
      datasets: [
        {
          data: [completed, remaining],
          backgroundColor: ['#36A2EB', '#FF6384'],
          hoverBackgroundColor: ['#36A2EB', '#FF6384'],
        }
      ]
    };
  };

  const handleGenerate = () => {
    if (startDate && endDate) {
      setChartData(generateMockData());
    } else {
      alert('Please select both start and end dates.');
    }
  };

  return (
    <div style={{
      width: '400px',
      margin: '50px auto',
      padding: '20px',
      boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
      borderRadius: '10px',
      textAlign: 'center',
      background: '#fff'
    }}>
      <h2>Progress Flash Card</h2>

      <div style={{ marginBottom: '10px' }}>
        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
        />{' '}
        to{' '}
        <input
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
        />
      </div>

      <button onClick={handleGenerate} style={{
        padding: '10px 20px',
        marginBottom: '20px',
        background: '#1976d2',
        color: '#fff',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer'
      }}>
        Generate Chart
      </button>

      {chartData && (
        <div style={{ maxWidth: '300px', margin: '0 auto' }}>
          <Pie data={chartData} />
        </div>
      )}
    </div>
  );
};

export default FlashCardPieChart;
