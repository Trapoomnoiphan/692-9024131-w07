"use client";
import React, { useEffect, useState } from 'react';
import { Chart as ChartJS, ArcElement, Title, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Title, Tooltip, Legend);

const options = {
  responsive: true,
  plugins: {
    legend: { position: 'right' as const },
    title: { display: true, text: 'API 3: Total Movie Gross Share by Decade (Doughnut Chart)' },
  },
};

export function DoughnutChart03() {
  const [chartData, setChartData] = useState({
    labels: [] as string[],
    datasets: [
      {
        label: 'Total Gross (USD)',
        data: [] as number[],
        backgroundColor: [
          'rgba(255, 99, 132, 0.8)',
          'rgba(54, 162, 235, 0.8)',
          'rgba(255, 206, 86, 0.8)',
          'rgba(75, 192, 192, 0.8)',
          'rgba(153, 102, 255, 0.8)',
        ],
        borderWidth: 1,
      },
    ],
  });

  useEffect(() => {
    async function fetchData() {
      const res = await fetch('/api/graph03');
      if (!res.ok) return;
      const jsonData: { decade: string; sum_total_gross: string }[] = await res.json();
      setChartData({
        labels: jsonData.map((item) => item.decade),
        datasets: [
          {
            label: 'Total Gross (USD)',
            data: jsonData.map((item) => Number(item.sum_total_gross)),
            backgroundColor: [
              'rgba(255, 99, 132, 0.8)',
              'rgba(54, 162, 235, 0.8)',
              'rgba(255, 206, 86, 0.8)',
              'rgba(75, 192, 192, 0.8)',
              'rgba(153, 102, 255, 0.8)',
            ],
            borderWidth: 1,
          },
        ],
      });
    }
    fetchData();
  }, []);

  return <Doughnut data={chartData} options={options} />;
}