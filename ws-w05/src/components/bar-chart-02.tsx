"use client";
import React, { useEffect, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const options = {
  responsive: true,
  plugins: {
    legend: { position: 'top' as const },
    title: { display: true, text: 'API 2: Top 10 Highest-Grossing Years (Bar Chart)' },
  },
};

export function BarChart02() {
  const [chartData, setChartData] = useState({
    labels: [] as string[],
    datasets: [
      {
        label: 'Total Gross (USD)',
        data: [] as number[],
        backgroundColor: 'rgba(54, 162, 235, 0.7)',
        borderColor: 'rgb(54, 162, 235)',
        borderWidth: 1,
      },
    ],
  });

  useEffect(() => {
    async function fetchData() {
      const res = await fetch('/api/graph02');
      if (!res.ok) return;
      const jsonData: { release_year: number; sum_total_gross: string }[] = await res.json();
      setChartData({
        labels: jsonData.map((item) => String(item.release_year)),
        datasets: [
          {
            label: 'Total Gross (USD)',
            data: jsonData.map((item) => Number(item.sum_total_gross)),
            backgroundColor: 'rgba(54, 162, 235, 0.7)',
            borderColor: 'rgb(54, 162, 235)',
            borderWidth: 1,
          },
        ],
      });
    }
    fetchData();
  }, []);

  return <Bar data={chartData} options={options} />;
}