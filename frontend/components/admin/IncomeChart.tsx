"use client";
import API from '@/services/api';
import { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';

interface IncomeData {
  date: string;
  income: number;
  orders: number;
}

export default function IncomeChart() {
  const [incomeData, setIncomeData] = useState<IncomeData[]>([]);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState<'7days' | '30days' | 'all'>('30days');

  useEffect(() => {
    const fetchIncomeData = async () => {
      setLoading(true);
      try {
        const res = await API.get('/orders');
        const orders = Array.isArray(res.data) ? res.data : [];
        
        // Filter orders by time range
        const now = new Date();
        let cutoffDate = new Date();
        
        switch (timeRange) {
          case '7days':
            cutoffDate.setDate(now.getDate() - 7);
            break;
          case '30days':
            cutoffDate.setDate(now.getDate() - 30);
            break;
          case 'all':
            cutoffDate = new Date(0); // Start from epoch
            break;
        }
        
        // Filter and group orders by date
        const filteredOrders = orders.filter((order: any) => {
          if (!order.createdAt) return false;
          const orderDate = new Date(order.createdAt);
          return orderDate >= cutoffDate;
        });
        
        // Group by date and calculate income
        const groupedData: { [key: string]: { income: number; orders: number } } = {};
        
        filteredOrders.forEach((order: any) => {
          if (!order.createdAt) return;
          const orderDate = new Date(order.createdAt);
          const dateKey = orderDate.toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric',
            year: timeRange === 'all' ? 'numeric' : undefined
          });
          
          if (!groupedData[dateKey]) {
            groupedData[dateKey] = { income: 0, orders: 0 };
          }
          
          groupedData[dateKey].income += Number(order.totalAmount) || 0;
          groupedData[dateKey].orders += 1;
        });
        
        // Convert to array and sort by date
        const dataArray = Object.entries(groupedData).map(([date, data]) => ({
          date,
          income: data.income,
          orders: data.orders
        }));
        
        // Sort by date (simple string sort works for this format)
        dataArray.sort((a, b) => {
          const dateA = new Date(a.date);
          const dateB = new Date(b.date);
          return dateA.getTime() - dateB.getTime();
        });
        
        setIncomeData(dataArray);
      } catch (err) {
        console.error('Failed to fetch income data:', err);
        setIncomeData([]);
      } finally {
        setLoading(false);
      }
    };
    
    fetchIncomeData();
  }, [timeRange]);
  
  const totalIncome = incomeData.reduce((sum, item) => sum + item.income, 0);
  const totalOrders = incomeData.reduce((sum, item) => sum + item.orders, 0);
  
  if (loading) {
    return (
      <div className="card p-6 shadow-lg border-2 border-gray-100 bg-white">
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-200">
          <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center text-xl">📊</div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Income Chart</h2>
            <p className="text-sm text-gray-500">Visualize your revenue trends</p>
          </div>
        </div>
        <div className="py-12 text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-gray-200 border-t-green-500"></div>
          <p className="mt-4 text-gray-500">Loading chart data...</p>
        </div>
      </div>
    );
  }
  
  return (
    <div className="card p-6 shadow-lg border-2 border-gray-100 bg-white">
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center text-xl">📊</div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Income Chart</h2>
            <p className="text-sm text-gray-500">Visualize your revenue trends</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setTimeRange('7days')}
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition ${
              timeRange === '7days'
                ? 'bg-brand-orange text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            7 Days
          </button>
          <button
            onClick={() => setTimeRange('30days')}
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition ${
              timeRange === '30days'
                ? 'bg-brand-orange text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            30 Days
          </button>
          <button
            onClick={() => setTimeRange('all')}
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition ${
              timeRange === 'all'
                ? 'bg-brand-orange text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All Time
          </button>
        </div>
      </div>
      
      {incomeData.length === 0 ? (
        <div className="py-12 text-center">
          <div className="text-gray-400 text-4xl mb-2">📈</div>
          <p className="text-gray-500 font-medium">No income data available</p>
          <p className="text-sm text-gray-400 mt-1">Orders will appear here once they are created</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg border border-green-200">
              <p className="text-sm font-medium text-green-700 mb-1">Total Income</p>
              <p className="text-2xl font-bold text-green-900">{totalIncome.toLocaleString()} ₫</p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg border border-blue-200">
              <p className="text-sm font-medium text-blue-700 mb-1">Total Orders</p>
              <p className="text-2xl font-bold text-blue-900">{totalOrders}</p>
            </div>
          </div>
          
          <div className="w-full h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={incomeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis 
                  dataKey="date" 
                  stroke="#6b7280"
                  style={{ fontSize: '12px' }}
                />
                <YAxis 
                  stroke="#6b7280"
                  style={{ fontSize: '12px' }}
                  tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                  }}
                  formatter={(value: number, name: string) => {
                    if (name === 'income') {
                      return [`${value.toLocaleString()} ₫`, 'Income'];
                    }
                    return [value, 'Orders'];
                  }}
                />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="income" 
                  stroke="#f97316" 
                  strokeWidth={3}
                  dot={{ fill: '#f97316', r: 4 }}
                  name="Income"
                />
                <Line 
                  type="monotone" 
                  dataKey="orders" 
                  stroke="#1d4ed8" 
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={{ fill: '#1d4ed8', r: 3 }}
                  name="Orders"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          
          {/* Bar Chart for additional visualization */}
          <div className="mt-6 w-full h-64">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Daily Income Breakdown</h3>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={incomeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis 
                  dataKey="date" 
                  stroke="#6b7280"
                  style={{ fontSize: '11px' }}
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis 
                  stroke="#6b7280"
                  style={{ fontSize: '12px' }}
                  tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                  }}
                  formatter={(value: number) => `${value.toLocaleString()} ₫`}
                />
                <Bar 
                  dataKey="income" 
                  fill="#f97316"
                  radius={[4, 4, 0, 0]}
                  name="Income"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </>
      )}
    </div>
  );
}























