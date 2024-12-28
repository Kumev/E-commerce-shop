"use client";

import { useEffect, useState } from "react";
import SalesChart from "@/components/custom-ui/SalesChart";
import { CircleDollarSign, ShoppingBag, UserPlus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

interface DashboardData {
  totalRevenue: number;
  totalOrders: number;
  totalCustomers: number;
  // e.g. [{ month: 1, sales: 1000 }, { month: 2, sales: 2000 }, ...]
  monthlySales: Array<{ month: number; sales: number }>;
}

// Fetch dashboard data from live API
async function fetchDashboardData(): Promise<DashboardData> {
  const res = await fetch("/api/admin/dashboard");
  if (!res.ok) {
    throw new Error("Failed to fetch dashboard data");
  }
  return res.json();
}

// Transform to always have Jan..Dec: { month: string, sales: number }
function transformMonthlyData(
  rawData: Array<{ month: number; sales: number }>
): Array<{ month: string; sales: number }> {
  // Map monthNumber -> sales
  const salesMap: Record<number, number> = {};
  for (const item of rawData) {
    salesMap[item.month] = item.sales;
  }

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  // For each month 1..12, fill missing with 0
  return months.map((name, idx) => {
    const monthNumber = idx + 1; // index is 0-based
    return {
      month: name,
      sales: salesMap[monthNumber] || 0,
    };
  });
}

export default function AdminDashboard() {
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [totalOrders, setTotalOrders] = useState(0);
  const [totalCustomers, setTotalCustomers] = useState(0);
  const [graphData, setGraphData] = useState<Array<{ month: string; sales: number }>>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const data = await fetchDashboardData();
        setTotalRevenue(data.totalRevenue);
        setTotalOrders(data.totalOrders);
        setTotalCustomers(data.totalCustomers);
        // Transform monthlySales to always have Jan..Dec
        setGraphData(transformMonthlyData(data.monthlySales));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) {
    return <p className="text-black">Loading Dashboard...</p>;
  }

  return (
    <div className="w-full text-black"> 
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <Separator className="mb-6" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Total Revenue Card */}
        <Card>
          <CardHeader className="flex flex-row justify-between items-center">
            <CardTitle className="text-black">Total Revenue</CardTitle>
            <CircleDollarSign className="h-6 w-6 text-black" />
          </CardHeader>
          <CardContent>
            <p className="text-xl font-bold text-black">${totalRevenue}</p>
          </CardContent>
        </Card>

        {/* Total Orders Card */}
        <Card>
          <CardHeader className="flex flex-row justify-between items-center">
            <CardTitle className="text-black">Total Orders</CardTitle>
            <ShoppingBag className="h-6 w-6 text-black" />
          </CardHeader>
          <CardContent>
            <p className="text-xl font-bold text-black">{totalOrders}</p>
          </CardContent>
        </Card>

        {/* Total Customers Card */}
        <Card>
          <CardHeader className="flex flex-row justify-between items-center">
            <CardTitle className="text-black">Total Customers</CardTitle>
            <UserPlus className="h-6 w-6 text-black" />
          </CardHeader>
          <CardContent>
            <p className="text-xl font-bold text-black">{totalCustomers}</p>
          </CardContent>
        </Card>
      </div>

      {/* Sales Chart */}
      <Card className="mt-10">
        <CardHeader>
          <CardTitle className="text-black">Sales Chart ($)</CardTitle>
        </CardHeader>
        <CardContent>
          <SalesChart data={graphData} />
        </CardContent>
      </Card>
    </div>
  );
}
