"use client";

import "chart.js/auto";  
import { Bar } from "react-chartjs-2";
import React from "react";

export default function TestChart() {
  // Some simple dummy data
  const data = {
    labels: ["Jan", "Feb", "Mar"],
    datasets: [
      {
        label: "Sales",
        data: [10, 20, 30],
        backgroundColor: "rgba(54, 162, 235, 0.6)",
      },
    ],
  };

  const options = {
    scales: {
      x: {
        type: "category" as const,
      },
      y: {
        type: "linear" as const,
        beginAtZero: true,
      },
    },
  };

  return <Bar data={data} options={options} />;
}
