import React, { useState } from "react";
import Header from "../../components/Header";
import AdminSidebar from "../components/AdminSidebar";
import {FaUsers,FaUserTie,FaProjectDiagram,FaMoneyBillWave,FaCamera,FaEdit,FaShieldAlt,} from "react-icons/fa";

function AdminProfile() {

  const [openDrawer, setOpenDrawer] = useState(false);

  return (

    <div className="bg-[#f4f7fb] min-h-screen overflow-hidden">

      {/* HEADER */}
      <Header />

      <div className="flex">

        {/* SIDEBAR */}
        <div className="w-72 fixed left-0 top-0 h-full">
          <AdminSidebar />
        </div>

        {/* MAIN CONTENT */}
        <div className="ml-72 mt-24 flex-1 p-8 overflow-y-auto h-[calc(100vh-96px)]">

          {/* PROFILE CARD */}
          <div className="bg-white rounded-[35px] shadow-lg overflow-hidden">

            {/* TOP BANNER */}
            <div className="h-52 bg-gradient-to-r from-[#14b8a6] via-cyan-500 to-blue-500 relative">

              {/* PROFILE IMAGE */}
              <div className="absolute -bottom-16 left-10">

                <div className="relative">

                  <img
                    src="https://i.pravatar.cc/300"
                    className="w-36 h-36 rounded-full border-[6px] border-white object-cover shadow-xl"
                  />

                  <button className="absolute bottom-2 right-2 bg-[#14b8a6] text-white p-3 rounded-full shadow-lg hover:scale-105 transition">

                    <FaCamera />

                  </button>

                </div>

              </div>

            </div>

            {/* PROFILE INFO */}
            <div className="pt-24 pb-8 px-10">

              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">

                {/* LEFT */}
                <div>

                  <div className="flex items-center gap-3">

                    <h1 className="text-4xl font-bold text-gray-800">
                      Admin Jobin
                    </h1>

                    <span className="bg-purple-100 text-purple-600 px-4 py-1 rounded-full text-sm font-medium flex items-center gap-2">

                      <FaShieldAlt />

                      Super Admin

                    </span>

                  </div>

                  <p className="text-gray-500 mt-3 text-lg">
                    admin@gmail.com
                  </p>

                  <p className="text-gray-600 mt-5 max-w-3xl leading-8">

                    Platform administrator managing users, experts, projects,
                    reports and platform analytics across DevHub+ ecosystem.

                  </p>

                </div>

                {/* ACTIONS */}
                <div className="flex gap-4 mt-6 lg:mt-0">

                  <button
                    onClick={() => setOpenDrawer(true)}
                    className="bg-[#14b8a6] hover:bg-[#0f9f91] transition text-white px-6 py-3 rounded-2xl flex items-center gap-3 shadow-md"
                  >

                    <FaEdit />

                    Edit Profile

                  </button>

                  <button className="bg-red-500 hover:bg-red-600 transition text-white px-6 py-3 rounded-2xl shadow-md">

                    Logout

                  </button>

                </div>

              </div>

            </div>

          </div>

          {/* STATS */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-8">

            {/* CARD */}
            <div className="bg-white rounded-3xl shadow-md p-6 hover:shadow-xl transition">

              <div className="flex justify-between items-center">

                <div>

                  <p className="text-gray-500">
                    Total Users
                  </p>

                  <h2 className="text-4xl font-bold text-[#14b8a6] mt-3">
                    12K+
                  </h2>

                </div>

                <div className="bg-[#14b8a61a] p-5 rounded-2xl text-[#14b8a6] text-3xl">

                  <FaUsers />

                </div>

              </div>

            </div>

            {/* CARD */}
            <div className="bg-white rounded-3xl shadow-md p-6 hover:shadow-xl transition">

              <div className="flex justify-between items-center">

                <div>

                  <p className="text-gray-500">
                    Experts
                  </p>

                  <h2 className="text-4xl font-bold text-blue-500 mt-3">
                    1.2K
                  </h2>

                </div>

                <div className="bg-blue-100 p-5 rounded-2xl text-blue-500 text-3xl">

                  <FaUserTie />

                </div>

              </div>

            </div>

            {/* CARD */}
            <div className="bg-white rounded-3xl shadow-md p-6 hover:shadow-xl transition">

              <div className="flex justify-between items-center">

                <div>

                  <p className="text-gray-500">
                    Projects
                  </p>

                  <h2 className="text-4xl font-bold text-purple-500 mt-3">
                    3.2K
                  </h2>

                </div>

                <div className="bg-purple-100 p-5 rounded-2xl text-purple-500 text-3xl">

                  <FaProjectDiagram />

                </div>

              </div>

            </div>

            {/* CARD */}
            <div className="bg-white rounded-3xl shadow-md p-6 hover:shadow-xl transition">

              <div className="flex justify-between items-center">

                <div>

                  <p className="text-gray-500">
                    Revenue
                  </p>

                  <h2 className="text-4xl font-bold text-orange-500 mt-3">
                    ₹8L+
                  </h2>

                </div>

                <div className="bg-orange-100 p-5 rounded-2xl text-orange-500 text-3xl">

                  <FaMoneyBillWave />

                </div>

              </div>

            </div>

          </div>

          {/* QUICK ACTIONS */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-8">

            <div className="bg-white rounded-3xl shadow-md p-8 hover:shadow-xl hover:-translate-y-1 transition cursor-pointer">

              <h2 className="text-2xl font-bold text-gray-800">
                Manage Users
              </h2>

              <p className="text-gray-500 mt-3">
                Block, remove and manage developers
              </p>

            </div>

            <div className="bg-white rounded-3xl shadow-md p-8 hover:shadow-xl hover:-translate-y-1 transition cursor-pointer">

              <h2 className="text-2xl font-bold text-gray-800">
                Manage Posts
              </h2>

              <p className="text-gray-500 mt-3">
                Review reported community posts
              </p>

            </div>

            <div className="bg-white rounded-3xl shadow-md p-8 hover:shadow-xl hover:-translate-y-1 transition cursor-pointer">

              <h2 className="text-2xl font-bold text-gray-800">
                Chats
              </h2>

              <p className="text-gray-500 mt-3">
                Monitor platform conversations
              </p>

            </div>

            <div className="bg-white rounded-3xl shadow-md p-8 hover:shadow-xl hover:-translate-y-1 transition cursor-pointer">

              <h2 className="text-2xl font-bold text-gray-800">
                Reports
              </h2>

              <p className="text-gray-500 mt-3">
                View system analytics and reports
              </p>

            </div>

          </div>

          {/* RECENT ACTIVITY */}
          <div className="bg-white rounded-3xl shadow-md p-8 mt-8">

            <h2 className="text-3xl font-bold text-gray-800 mb-8">
              Recent Activity
            </h2>

            <div className="space-y-6">

              <div className="flex justify-between items-center border-b pb-5">

                <div>

                  <h3 className="font-semibold text-gray-800">
                    User Alex was blocked
                  </h3>

                  <p className="text-sm text-gray-500 mt-1">
                    Violated community guidelines
                  </p>

                </div>

                <span className="text-sm text-gray-400">
                  2 mins ago
                </span>

              </div>

              <div className="flex justify-between items-center border-b pb-5">

                <div>

                  <h3 className="font-semibold text-gray-800">
                    New expert joined
                  </h3>

                  <p className="text-sm text-gray-500 mt-1">
                    MERN stack expert registered
                  </p>

                </div>

                <span className="text-sm text-gray-400">
                  10 mins ago
                </span>

              </div>

              <div className="flex justify-between items-center">

                <div>

                  <h3 className="font-semibold text-gray-800">
                    Reported post removed
                  </h3>

                  <p className="text-sm text-gray-500 mt-1">
                    Spam content removed from feed
                  </p>

                </div>

                <span className="text-sm text-gray-400">
                  30 mins ago
                </span>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* EDIT DRAWER */}
      {openDrawer && (

        <div className="fixed inset-0 z-50 flex justify-end">

          {/* OVERLAY */}
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setOpenDrawer(false)}
          ></div>

          {/* DRAWER */}
          <div
            className="relative w-[420px] bg-white h-full shadow-2xl p-8 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >

            {/* TITLE */}
            <div className="flex justify-between items-center mb-8">

              <h2 className="text-3xl font-bold text-gray-800">
                Edit Profile
              </h2>

              <button
                onClick={() => setOpenDrawer(false)}
                className="text-2xl text-gray-400 hover:text-black"
              >
                ✕
              </button>

            </div>

            {/* PROFILE IMAGE */}
            <div className="flex justify-center mb-8">

              <div className="relative">

                <img
                  src="https://i.pravatar.cc/300"
                  className="w-32 h-32 rounded-full border-4 border-[#14b8a6]"
                />

                <button className="absolute bottom-2 right-2 bg-[#14b8a6] text-white p-3 rounded-full">

                  <FaCamera />

                </button>

              </div>

            </div>

            {/* FORM */}
            <div className="space-y-5">

              <div>

                <label className="text-sm font-medium text-gray-600">
                  Full Name
                </label>

                <input
                  type="text"
                  placeholder="Admin Name"
                  className="w-full border border-gray-200 focus:ring-2 focus:ring-[#14b8a6] outline-none px-4 py-3 rounded-2xl mt-2"
                />

              </div>

              <div>

                <label className="text-sm font-medium text-gray-600">
                  Email
                </label>

                <input
                  type="email"
                  placeholder="admin@gmail.com"
                  className="w-full border border-gray-200 focus:ring-2 focus:ring-[#14b8a6] outline-none px-4 py-3 rounded-2xl mt-2"
                />

              </div>

              <div>

                <label className="text-sm font-medium text-gray-600">
                  Bio
                </label>

                <textarea
                  rows="4"
                  placeholder="Admin bio..."
                  className="w-full border border-gray-200 focus:ring-2 focus:ring-[#14b8a6] outline-none px-4 py-3 rounded-2xl mt-2 resize-none"
                ></textarea>

              </div>

              {/* BUTTON */}
              <button className="w-full bg-[#14b8a6] hover:bg-[#0f9f91] transition text-white py-4 rounded-2xl font-semibold text-lg mt-4">

                Save Changes

              </button>

            </div>

          </div>

        </div>

      )}

    </div>

  )

}

export default AdminProfile