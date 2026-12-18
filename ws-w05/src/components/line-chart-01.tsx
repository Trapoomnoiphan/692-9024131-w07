"use client";
import React, { useEffect, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const options = {
  responsive: true,
  plugins: {
    legend: { position: 'top' as const },
    title: { display: true, text: 'API 1: Total Movie Gross by Release Year (Line Chart)' },
  },
};

export function LineChart01() {
  const [chartData, setChartData] = useState({
    labels: [] as string[],
    datasets: [
      {
        label: 'Total Gross (USD)',
        data: [] as number[],
        borderColor: 'rgb(255, 99, 132)',
        backgroundColor: 'rgba(255, 99, 132, 0.5)',
      },
    ],
  });

  useEffect(() => {
    async function fetchData() {
      const res = await fetch('/api/graph01');
      if (!res.ok) return;
      const jsonData: { release_year: number; sum_total_gross: string }[] = await res.json();
      setChartData({
        labels: jsonData.map((item) => String(item.release_year)),
        datasets: [
          {
            label: 'Total Gross (USD)',
            data: jsonData.map((item) => Number(item.sum_total_gross)),
            borderColor: 'rgb(255, 99, 132)',
            backgroundColor: 'rgba(255, 99, 132, 0.5)',
          },
        ],
      });
    }
    fetchData();
  }, []);

  return <Line data={chartData} options={options} />;
}