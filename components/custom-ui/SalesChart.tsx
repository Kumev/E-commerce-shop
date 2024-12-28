// components/custom-ui/SalesChart.tsx
"use client";

import "chart.js/auto"; // auto-register common Chart.js features
import { Bar } from "react-chartjs-2";
import React from "react";

interface SalesChartProps {
  data: Array<{ month: string; sales: number }>;
}

export default function SalesChart({ data }: SalesChartProps) {
  // Example data = [
  //   { month: "January", sales: 1000 },
  //   { month: "February", sales: 2000 },
  //   { month: "March", sales: 0 },
  //   ...
  // ]

  // The "labels" are all 12 months
  const labels = data.map((item) => item.month);
  const salesData = data.map((item) => item.sales);

  const chartData = {
    labels,
    datasets: [
      {
        label: "Sales",
        data: salesData,
        backgroundColor: "rgba(54, 162, 235, 0.6)",
      },
    ],
  };

  const options = {
    responsive: true,
    scales: {
      x: {
        type: "category" as const, // We are using string labels
        ticks: {
          color: "#000", // black text
        },
      },
      y: {
        type: "linear" as const,
        beginAtZero: true,
        ticks: {
          color: "#000", // black text
        },
      },
    },
    plugins: {
      legend: {
        labels: {
          color: "#000", // black text for legend
        },
      },
    },
  };

  return <Bar data={chartData} options={options} />;
}
