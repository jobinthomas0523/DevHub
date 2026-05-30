import React, {useEffect,useState} from "react";
import {FaUsers, FaUserTie,FaProjectDiagram,FaMoneyBillWave,FaBell,FaSearch,} from "react-icons/fa";
import {BarChart,Bar,XAxis,YAxis,Tooltip,ResponsiveContainer,CartesianGrid,} from "recharts";
import { motion } from "framer-motion";
import AdminSidebar from "../components/AdminSidebar";
import Header from "../../components/Header";
import {getAdminDashboardAPI} from "../../services/allAPIs";

const data = [
  { name: "Jan", users: 40, projects: 24 },
  { name: "Feb", users: 30, projects: 13 },
  { name: "Mar", users: 50, projects: 35 },
  { name: "Apr", users: 70, projects: 40 },
  { name: "May", users: 90, projects: 60 },
  { name: "Jun", users: 120, projects: 80 },
];

function AdminDashboard() {

  const [dashboardData, setDashboardData] =
    useState({

      totalUsers: 0,

      totalExperts: 0,

      totalPosts: 0,

      totalProjects: 0,

      totalRevenue: 0

    })

  
  // GET DASHBOARD DATA
  const getDashboardData = async () => {

    try {

      const token =
        localStorage.getItem("token")

      if (token) {

        const reqHeader = {

          Authorization: `Bearer ${token}`

        }

        const result =
          await getAdminDashboardAPI(
            reqHeader
          )

        console.log(result)

        if (result.status === 200) {

          setDashboardData(
            result.data
          )

        }

      }

    } catch (err) {

      console.log(err)

    }

  }


  useEffect(() => {

    getDashboardData()

  }, [])

  return (

    <div className="flex mt-10 bg-[#f1f5f9] min-h-screen">

      {/* HEADER */}
      <Header />

      {/* SIDEBAR */}
      <AdminSidebar />

      {/* MAIN CONTENT */}
      <div className="flex-1 p-8 ml-[260px]">

        {/* TOPBAR */}
        <div className="flex justify-between items-center mb-8">

          {/* SEARCH */}
          <div className="bg-white flex items-center gap-3 px-5 py-3 rounded-2xl shadow-md w-[400px]">

            <FaSearch className="text-gray-400" />

            <input
              type="text"
              placeholder="Search anything..."
              className="outline-none w-full bg-transparent"
            />

          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-5">

            <button className="relative bg-white p-4 rounded-2xl shadow-md hover:scale-105 transition">

              <FaBell className="text-xl text-gray-700" />

              <span className="absolute top-2 right-2 w-3 h-3 bg-red-500 rounded-full"></span>

            </button>

            <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-2xl shadow-md">

              <img
                src="https://i.pravatar.cc/150?img=12"
                alt=""
                className="w-12 h-12 rounded-full object-cover"
              />

              <div>

                <h1 className="font-bold text-sm">
                  Admin
                </h1>

                <p className="text-xs text-gray-500">
                  Super Admin
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* WELCOME BANNER */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-[#14b8a6] to-cyan-500 rounded-[30px] p-8 text-white shadow-xl mb-8"
        >

          <h1 className="text-4xl font-bold mb-3">
            Welcome Back Admin 👋
          </h1>

          <p className="text-lg opacity-90">
            Monitor platform activity, manage experts, users and analytics.
          </p>

        </motion.div>

        {/* STATS */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">

          <StatCard
            title="Total Users"
            value={dashboardData.totalUsers}
            icon={<FaUsers />}
            color="bg-blue-500"
          />

          <StatCard
            title="Experts"
            value={dashboardData.totalExperts}
            icon={<FaUserTie />}
            color="bg-[#14b8a6]"
          />

          <StatCard
            title="Projects"
            value={dashboardData.totalProjects}
            icon={<FaProjectDiagram />}
            color="bg-purple-500"
          />

          <StatCard
            title="Revenue"
            value={`₹${dashboardData.totalRevenue}`}
            icon={<FaMoneyBillWave />}
            color="bg-green-500"
          />

        </div>

        {/* CHART + ACTIVITY */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">

          {/* CHART */}
          <div className="xl:col-span-2 bg-white p-6 rounded-[30px] shadow-lg">

            <div className="flex justify-between items-center mb-5">

              <h1 className="text-2xl font-bold">
                Platform Analytics
              </h1>

              <button className="bg-[#14b8a6] text-white px-4 py-2 rounded-xl">
                View Report
              </button>

            </div>

            <ResponsiveContainer width="100%" height={350}>

              <BarChart data={data}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="name" />

                <YAxis />

                <Tooltip />

                <Bar
                  dataKey="users"
                  fill="#14b8a6"
                  radius={[10, 10, 0, 0]}
                />

                <Bar
                  dataKey="projects"
                  fill="#3b82f6"
                  radius={[10, 10, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </div>

          {/* RECENT ACTIVITY */}
          <div className="bg-white p-6 rounded-[30px] shadow-lg">

            <h1 className="text-2xl font-bold mb-6">
              Recent Activities
            </h1>

            <div className="space-y-5">

              <ActivityItem
                text="New expert registered"
                time="2 mins ago"
              />

              <ActivityItem
                text="Project completed"
                time="10 mins ago"
              />

              <ActivityItem
                text="User reported a post"
                time="30 mins ago"
              />

              <ActivityItem
                text="Revenue updated"
                time="1 hour ago"
              />

              <ActivityItem
                text="Expert verified"
                time="2 hours ago"
              />

            </div>

          </div>

        </div>

        {/* TABLE */}
        <div className="bg-white rounded-[30px] shadow-lg p-6">

          <div className="flex justify-between items-center mb-6">

            <h1 className="text-2xl font-bold">
              Top Experts
            </h1>

            <button className="bg-[#14b8a6] text-white px-4 py-2 rounded-xl">
              View All
            </button>

          </div>

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead>

                <tr className="text-left border-b">

                  <th className="py-4">Expert</th>

                  <th>Specialization</th>

                  <th>Projects</th>

                  <th>Rating</th>

                  <th>Earnings</th>

                </tr>

              </thead>

              <tbody>

                <TableRow
                  name="John Doe"
                  skill="MERN Stack"
                  projects="42"
                  rating="4.9"
                  earnings="₹1,20,000"
                />

                <TableRow
                  name="Sarah"
                  skill="UI/UX"
                  projects="31"
                  rating="4.8"
                  earnings="₹92,000"
                />

                <TableRow
                  name="Alex"
                  skill="Backend"
                  projects="27"
                  rating="4.7"
                  earnings="₹81,000"
                />

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>

  );
}

export default AdminDashboard;


const StatCard = ({
  title,
  value,
  icon,
  color
}) => (

  <motion.div
    whileHover={{ y: -5 }}
    className="bg-white rounded-[30px] p-6 shadow-lg flex items-center justify-between"
  >

    <div>

      <p className="text-gray-500 mb-2">
        {title}
      </p>

      <h1 className="text-3xl font-bold">
        {value}
      </h1>

    </div>

    <div className={`${color} text-white p-5 rounded-2xl text-3xl shadow-lg`}>

      {icon}

    </div>

  </motion.div>
);

/* ========================================== */
/* ACTIVITY ITEM */
/* ========================================== */

const ActivityItem = ({
  text,
  time
}) => (

  <div className="flex justify-between items-center border-b pb-3">

    <div>

      <h1 className="font-semibold">
        {text}
      </h1>

      <p className="text-sm text-gray-500">
        {time}
      </p>

    </div>

    <div className="w-3 h-3 bg-[#14b8a6] rounded-full"></div>

  </div>
);

/* ========================================== */
/* TABLE ROW */
/* ========================================== */

const TableRow = ({
  name,
  skill,
  projects,
  rating,
  earnings,
}) => (

  <tr className="border-b hover:bg-gray-50 transition">

    <td className="py-5 font-semibold">
      {name}
    </td>

    <td>{skill}</td>

    <td>{projects}</td>

    <td>{rating}</td>

    <td className="text-[#14b8a6] font-bold">
      {earnings}
    </td>

  </tr>
);