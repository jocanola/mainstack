"use client";

import {
  LineChart,
  Line,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useGetTransactions } from "../hooks/useRevenue";
import { useMemo } from "react";
import { Transaction } from "../types/dashboard";

interface ChartDataPoint {
  date: string;
  value: number;
}

export default function RevenueChart() {
  const { data: transactions = [], isLoading } = useGetTransactions();

  // Process transactions into chart data
  const chartData = useMemo(() => {
    if (!transactions.length) return [];

    // Group transactions by date and sum amounts
    const groupedByDate = transactions.reduce<Record<string, number>>((acc, transaction) => {
      // Format date to a consistent format (e.g., "Apr 1, 2022")
      const date = new Date(transaction.date);
      const formattedDate = date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric', 
        year: 'numeric' 
      });
      
      // Sum transaction amounts for the same date
      acc[formattedDate] = (acc[formattedDate] || 0) + transaction.amount;
      return acc;
    }, {});

    // Convert to array format for the chart
    const chartData: ChartDataPoint[] = Object.entries(groupedByDate).map(([date, value]) => ({
      date,
      value,
    }));

    // Sort by date
    return chartData.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [transactions]);

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg p-4">
        <div className="h-[200px] w-full bg-gray-100 rounded-lg flex items-center justify-center">
          <div className="space-y-4 w-full px-8">
            <div className="h-4 bg-gray-200 rounded animate-pulse w-full"></div>
            <div className="h-24 bg-gray-200 rounded animate-pulse w-full"></div>
            <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4 mx-auto"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg ">
      {chartData.length > 0 ? (
        <ResponsiveContainer width="100%" height={200}>
          <LineChart
            data={chartData}
            margin={{ top: 5, right: 30, left: 0, bottom: 0 }}
          >
            <XAxis 
              dataKey="date" 
              stroke="#DBDEE5" 
              style={{ fontSize: "14px", color: "#56616B"}}
              tickMargin={1}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#fff",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
              }}
              formatter={(value: number) => [`$${value.toLocaleString()}`, 'Revenue']}
            />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#ff9966"
              strokeWidth={1}
              dot={false}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      ) : (
        <div className="p-4 text-center text-gray-500">No transaction data available</div>
      )}
    </div>
  );
}
