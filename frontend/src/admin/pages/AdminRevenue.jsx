import React, { useEffect, useState } from "react";
import Header from "../../components/Header";
import AdminSidebar from "../components/AdminSidebar";
// import { getRevenueAPI } from "../../services/allAPI";
import { getRevenueAPI } from "../../services/allAPIs";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";


function AdminRevenue() {
    const [revenue, setRevenue] = useState({
    totalRevenue: 0,
    platformFee: 0,
    expertEarnings: 0,
    activeTransactions: 0,
    projects: []
  });

  useEffect(() => {
    getRevenue();
  }, []);

  const getRevenue = async () => {

    try {

      const result = await getRevenueAPI();

      console.log("Revenue Result:", result);

      if (result.status === 200) {

        setRevenue(result.data);

      }

    } catch (err) {

      console.log("Revenue Error:", err);

    }

  };

  const revenueData = [
    {
      month: "Revenue",
      revenue: revenue.totalRevenue
    }
  ];

  const pieData = [
    {
      name: "Platform Fee",
      value: revenue.platformFee
    },
    {
      name: "Expert Earnings",
      value: revenue.expertEarnings
    }
  ];

  const COLORS = ["#14b8a6", "#3b82f6"];


  return (

    <div className="bg-[#f4f7fb] min-h-screen">

      {/* HEADER */}
      <Header />

      <div className="flex">

        {/* SIDEBAR */}
        <div className="w-72 fixed left-0 top-0 h-full">
          <AdminSidebar />
        </div>

        {/* MAIN CONTENT */}
        <div className="ml-72 mt-24 flex-1 p-8">

          {/* PAGE HEADER */}
          <div className="flex justify-between items-center mb-8">

            <div>

              <h1 className="text-4xl font-bold text-gray-800">
                Revenue Analytics
              </h1>

              <p className="text-gray-500 mt-1">
                Track platform revenue and earnings
              </p>

            </div>

            {/* EXPORT BUTTON */}
            {/* <button className="bg-[#14b8a6] hover:bg-[#0f9f91] transition text-white px-6 py-3 rounded-2xl shadow-md">
              Export Report
            </button> */}

          </div>

          {/* STATS */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">

            {/* CARD */}
            <div className="bg-white rounded-3xl shadow-md p-6">

              <p className="text-gray-500 text-sm">
                Total Revenue
              </p>

              <h2 className="text-3xl font-bold text-[#14b8a6] mt-2">
               ₹{revenue.totalRevenue}
              </h2>

              <p className="text-green-500 text-sm mt-3">
                +12% this month
              </p>

            </div>

            {/* CARD */}
            <div className="bg-white rounded-3xl shadow-md p-6">

              <p className="text-gray-500 text-sm">
                Platform Fee
              </p>

              <h2 className="text-3xl font-bold text-blue-500 mt-2">
               ₹{revenue.platformFee}
              </h2>

              <p className="text-green-500 text-sm mt-3">
                +8% this month
              </p>

            </div>

            {/* CARD */}
            <div className="bg-white rounded-3xl shadow-md p-6">

              <p className="text-gray-500 text-sm">
                Expert Earnings
              </p>

              <h2 className="text-3xl font-bold text-purple-500 mt-2">
               ₹{revenue.expertEarnings}
              </h2>

              <p className="text-green-500 text-sm mt-3">
                +15% this month
              </p>

            </div>

            {/* CARD */}
            <div className="bg-white rounded-3xl shadow-md p-6">

              <p className="text-gray-500 text-sm">
                Active Transactions
              </p>

              <h2 className="text-3xl font-bold text-orange-500 mt-2">
                {revenue.activeTransactions}
              </h2>

              <p className="text-green-500 text-sm mt-3">
                +5% this month
              </p>

            </div>

          </div>

          {/* CHARTS */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">

            {/* REVENUE CHART */}
            <div className="xl:col-span-2 bg-white rounded-3xl shadow-md p-6">

              <div className="flex justify-between items-center mb-6">

                <div>

                  <h2 className="text-2xl font-bold text-gray-800">
                    Revenue Overview
                  </h2>

                  <p className="text-gray-500 text-sm mt-1">
                    Monthly platform revenue growth
                  </p>

                </div>

                <select className="border border-gray-200 px-4 py-2 rounded-xl">

                  <option>Last 6 Months</option>
                  <option>Last Year</option>

                </select>

              </div>

              <ResponsiveContainer width="100%" height={350}>

                <AreaChart data={revenueData}>

                  <defs>

                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">

                      <stop
                        offset="5%"
                        stopColor="#14b8a6"
                        stopOpacity={0.4}
                      />

                      <stop
                        offset="95%"
                        stopColor="#14b8a6"
                        stopOpacity={0}
                      />

                    </linearGradient>

                  </defs>

                  <CartesianGrid strokeDasharray="3 3" />

                  <XAxis dataKey="month" />

                  <YAxis />

                  <Tooltip />

                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="#14b8a6"
                    fillOpacity={1}
                    fill="url(#colorRevenue)"
                  />

                </AreaChart>

              </ResponsiveContainer>

            </div>

            {/* PIE CHART */}
            <div className="bg-white rounded-3xl shadow-md p-6">

              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Revenue Sources
              </h2>

              <ResponsiveContainer width="100%" height={300}>

                <PieChart>

                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    dataKey="value"
                    label
                  >

                    {pieData.map((entry, index) => (

                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />

                    ))}

                  </Pie>

                  <Tooltip />

                </PieChart>

              </ResponsiveContainer>

              {/* LEGENDS */}
              <div className="mt-4 space-y-3">

                {pieData.map((item, index) => (

                  <div
                    key={index}
                    className="flex items-center justify-between"
                  >

                    <div className="flex items-center gap-3">

                      <div
                        className="w-4 h-4 rounded-full"
                        style={{
                          backgroundColor: COLORS[index]
                        }}
                      ></div>

                      <p className="text-gray-600">
                        {item.name}
                      </p>

                    </div>

                    <p className="font-semibold">
                      {item.value}%
                    </p>

                  </div>

                ))}

              </div>

            </div>

          </div>

          {/* TRANSACTION TABLE */}
          <div className="bg-white rounded-3xl shadow-md p-6">

            <div className="flex justify-between items-center mb-6">

              <div>

                <h2 className="text-2xl font-bold text-gray-800">
                  Recent Transactions
                </h2>

                <p className="text-gray-500 text-sm mt-1">
                  Latest project payments and revenue
                </p>

              </div>

              <button className="bg-[#14b8a6] hover:bg-[#0f9f91] transition text-white px-5 py-2 rounded-xl">
                View All
              </button>

            </div>

            <div className="overflow-x-auto">

              <table className="w-full">

                <thead className="bg-[#14b8a6] text-white">

                  <tr>

                    <th className="p-4 text-left">
                      Project
                    </th>

                    <th className="p-4 text-left">
                      Client
                    </th>

                    <th className="p-4 text-left">
                      Expert
                    </th>

                    <th className="p-4 text-left">
                      Amount
                    </th>

                    <th className="p-4 text-left">
                      Status
                    </th>

                    <th className="p-4 text-left">
                      Date
                    </th>

                  </tr>

                </thead>

                <tbody>

  {revenue.projects?.map((project) => (

    <tr
      key={project._id}
      className="border-b hover:bg-gray-50 transition"
    >

      <td className="p-5 font-semibold text-gray-800">
        {project.title}
      </td>

      <td className="p-5 text-gray-600">
        {project.client?.name}
      </td>

      <td className="p-5 text-gray-600">
        {project.expert?.name}
      </td>

      <td className="p-5 font-bold text-[#14b8a6]">
        ₹{project.budget}
      </td>

      <td className="p-5">

        <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs">

          {project.paymentStatus || "Paid"}

        </span>

      </td>

      <td className="p-5 text-gray-500">

        {new Date(
          project.updatedAt
        ).toLocaleDateString()}

      </td>

    </tr>

  ))}

</tbody>

              </table>

            </div>

          </div>

        </div>

      </div>

    </div>

  )

}

export default AdminRevenue