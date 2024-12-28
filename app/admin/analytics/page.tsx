// app/admin/analytics/page.tsx
'use client';

import { Bar } from 'react-chartjs-2';
import { useEffect, useState } from 'react';

export default function AnalyticsPage() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch('/api/orders')
      .then((res) => res.json())
      .then((data) => setOrders(data))
      .catch((err) => console.error(err));
  }, []);

  // Example: count orders per day
  const ordersByDay = orders.reduce((acc: any, order: any) => {
    const date = new Date(order.createdAt).toLocaleDateString();
    acc[date] = acc[date] ? acc[date] + 1 : 1;
    return acc;
  }, {});

  const data = {
    labels: Object.keys(ordersByDay),
    datasets: [
      {
        label: 'Orders per day',
        data: Object.values(ordersByDay),
        backgroundColor: 'rgba(54, 162, 235, 0.6)',
      },
    ],
  };

  return (
    <main>
      <h1>Analytics Dashboard</h1>
      <Bar data={data} />
    </main>
  );
}
