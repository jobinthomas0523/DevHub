import React, { useState } from 'react'
import AdminSidebar from '../components/AdminSidebar'
import Header from '../../components/Header'

function AdminManageProjects() {

  const [showModal, setShowModal] = useState(false)

  const projects = [
    {
      id: 1,
      title: "DevHub+ Platform",
      client: "Jobin",
      expert: "Alex",
      budget: "₹25,000",
      status: "active",
      progress: 75
    },
    {
      id: 2,
      title: "Realtime Chat App",
      client: "Sam",
      expert: "John",
      budget: "₹18,000",
      status: "completed",
      progress: 100
    },
    {
      id: 3,
      title: "Ecommerce Dashboard",
      client: "Lee",
      expert: "Max",
      budget: "₹32,000",
      status: "pending",
      progress: 35
    },
    {
      id: 4,
      title: "Portfolio Website",
      client: "Chris",
      expert: "David",
      budget: "₹12,000",
      status: "active",
      progress: 60
    }
  ]

  return (

    <div className="bg-[#f4f7fb] min-h-screen">

      <Header />

      <div className="flex">

        {/* SIDEBAR */}
        <div className="w-72 fixed left-0 top-0 h-full">
          <AdminSidebar />
        </div>

        {/* MAIN CONTENT */}
        <div className="ml-72 mt-24 flex-1 p-8">

          {/* HEADER */}
          <div className="flex justify-between items-center mb-8">

            <div>

              <h1 className="text-4xl font-bold text-gray-800">
                Manage Projects
              </h1>

              <p className="text-gray-500 mt-1">
                Monitor all platform projects and progress
              </p>

            </div>

            {/* STATS */}
            <div className="flex gap-4">

              <div className="bg-white rounded-2xl shadow-md px-6 py-4">

                <p className="text-sm text-gray-500">
                  Total Projects
                </p>

                <h2 className="text-2xl font-bold text-[#14b8a6]">
                  3,240
                </h2>

              </div>

              <div className="bg-white rounded-2xl shadow-md px-6 py-4">

                <p className="text-sm text-gray-500">
                  Active Projects
                </p>

                <h2 className="text-2xl font-bold text-purple-500">
                  1,240
                </h2>

              </div>

            </div>

          </div>

          {/* SEARCH + FILTER */}
          <div className="bg-white rounded-2xl shadow-md p-5 mb-6 flex flex-col md:flex-row justify-between gap-4">

            <input
              type="text"
              placeholder="Search projects..."
              className="border border-gray-200 focus:ring-2 focus:ring-[#14b8a6] outline-none p-3 rounded-xl w-full md:w-80"
            />

            <div className="flex gap-3">

              <select className="border border-gray-200 p-3 rounded-xl">

                <option>All Status</option>
                <option>Active</option>
                <option>Completed</option>
                <option>Pending</option>

              </select>

              <select className="border border-gray-200 p-3 rounded-xl">

                <option>Latest</option>
                <option>Oldest</option>

              </select>

            </div>

          </div>

          {/* PROJECT CARDS */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

            {projects.map((project) => (

              <div
                key={project.id}
                className="bg-white rounded-3xl shadow-md p-6 hover:shadow-xl transition"
              >

                {/* TOP */}
                <div className="flex justify-between items-start">

                  <div>

                    <h2 className="text-2xl font-bold text-gray-800">
                      {project.title}
                    </h2>

                    <p className="text-gray-500 mt-1">
                      Client : {project.client}
                    </p>

                    <p className="text-gray-500">
                      Expert : {project.expert}
                    </p>

                  </div>

                  <span className={`px-4 py-1 rounded-full text-sm font-medium ${
                    project.status === "active"
                      ? "bg-green-100 text-green-600"
                      : project.status === "completed"
                      ? "bg-blue-100 text-blue-600"
                      : "bg-yellow-100 text-yellow-600"
                  }`}>

                    {project.status}

                  </span>

                </div>

                {/* BUDGET */}
                <div className="mt-5">

                  <h3 className="text-gray-500 text-sm">
                    Project Budget
                  </h3>

                  <h2 className="text-3xl font-bold text-[#14b8a6] mt-1">
                    {project.budget}
                  </h2>

                </div>

                {/* PROGRESS */}
                <div className="mt-6">

                  <div className="flex justify-between mb-2">

                    <p className="text-sm text-gray-500">
                      Progress
                    </p>

                    <p className="text-sm font-semibold text-gray-700">
                      {project.progress}%
                    </p>

                  </div>

                  <div className="w-full bg-gray-200 h-3 rounded-full overflow-hidden">

                    <div
                      className="bg-[#14b8a6] h-3 rounded-full"
                      style={{
                        width: `${project.progress}%`
                      }}
                    ></div>

                  </div>

                </div>

                {/* ACTIONS */}
                <div className="flex gap-3 mt-6">

                  <button
                    onClick={() => setShowModal(true)}
                    className="bg-[#14b8a6] hover:bg-[#0f9f91] transition text-white px-4 py-2 rounded-xl"
                  >
                    View
                  </button>

                  <button className="bg-yellow-400 hover:bg-yellow-500 transition text-white px-4 py-2 rounded-xl">
                    Pause
                  </button>

                  <button className="bg-red-500 hover:bg-red-600 transition text-white px-4 py-2 rounded-xl">
                    Remove
                  </button>

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>

      {/* MODAL */}
      {showModal && (

        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

          <div className="bg-white w-[700px] rounded-3xl shadow-2xl p-8 relative">

            {/* CLOSE */}
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-5 text-2xl text-gray-400 hover:text-black"
            >
              ✕
            </button>

            {/* TITLE */}
            <div>

              <h1 className="text-3xl font-bold text-gray-800">
                DevHub+ Platform
              </h1>

              <p className="text-gray-500 mt-2">
                Full MERN stack collaboration platform with realtime chat system.
              </p>

            </div>

            {/* INFO */}
            <div className="grid grid-cols-2 gap-6 mt-8">

              <div className="bg-gray-50 rounded-2xl p-5">

                <p className="text-gray-500 text-sm">
                  Client
                </p>

                <h2 className="text-xl font-semibold mt-1">
                  Jobin
                </h2>

              </div>

              <div className="bg-gray-50 rounded-2xl p-5">

                <p className="text-gray-500 text-sm">
                  Expert
                </p>

                <h2 className="text-xl font-semibold mt-1">
                  Alex
                </h2>

              </div>

              <div className="bg-gray-50 rounded-2xl p-5">

                <p className="text-gray-500 text-sm">
                  Budget
                </p>

                <h2 className="text-xl font-semibold mt-1 text-[#14b8a6]">
                  ₹25,000
                </h2>

              </div>

              <div className="bg-gray-50 rounded-2xl p-5">

                <p className="text-gray-500 text-sm">
                  Deadline
                </p>

                <h2 className="text-xl font-semibold mt-1">
                  30 June 2026
                </h2>

              </div>

            </div>

            {/* PROGRESS */}
            <div className="mt-8">

              <div className="flex justify-between mb-2">

                <p className="text-gray-600">
                  Project Progress
                </p>

                <p className="font-semibold">
                  75%
                </p>

              </div>

              <div className="w-full bg-gray-200 h-4 rounded-full overflow-hidden">

                <div
                  className="bg-[#14b8a6] h-4 rounded-full w-[75%]"
                ></div>

              </div>

            </div>

            {/* ACTIONS */}
            <div className="flex gap-4 mt-8">

              <button className="bg-yellow-400 hover:bg-yellow-500 transition text-white px-6 py-3 rounded-xl">
                Pause Project
              </button>

              <button className="bg-red-500 hover:bg-red-600 transition text-white px-6 py-3 rounded-xl">
                Remove Project
              </button>

            </div>

          </div>

        </div>

      )}

    </div>

  )

}

export default AdminManageProjects