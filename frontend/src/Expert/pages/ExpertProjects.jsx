
import React, { useState, useEffect } from 'react'

import Header from '../../components/Header'

import ExpertSidebar from '../components/ExpertSidebar'

import { getExpertProjectsAPI, updateProjectProgressAPI } from '../../services/allAPIs'

import {
  FaSearch,
  FaClock,
  FaCheckCircle,
  FaSpinner,
  FaFolderOpen
} from "react-icons/fa"

function ExpertProjects() {

  const [filter, setFilter] = useState("all")
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)

  //get projects
  const getProjects = async () => {

    const res = await getExpertProjectsAPI()

    if (res.status === 200) {

      // ADD DEFAULT STATUS
      const updatedProjects = res.data.map(
  (project) => ({

    ...project,

    status:

      project.status === "completed"

        ? "completed"

        : project.progress > 0

          ? "in progress"

          : "pending"

  })
)

      setProjects(updatedProjects)

    } else {

      console.log(res)

    }

    setLoading(false)

  }

  useEffect(() => {
    getProjects()
  }, [])

  const handleProgressUpdate = async (
    id,
    currentProgress
  ) => {

    let newProgress = prompt(
      "Enter progress percentage",
      currentProgress
    )

    if (!newProgress) return

    const res = await updateProjectProgressAPI(

      id,

      {

        progress: Number(newProgress)

      }

    )

    if (res.status === 200) {

      getProjects()

    } else {

      console.log(res)

    }

  }



  // FILTER
  const filteredProjects =

    filter === "all"

      ? projects

      : projects.filter(
        (p) => p.status === filter
      )

  return (

    <div className='bg-gray-100 min-h-screen'>

      <Header />

      <div className='flex pt-20'>

        {/* SIDEBAR */}
        <ExpertSidebar />

        {/* MAIN */}
        <div className='ml-64 flex-1 px-8 pb-10'>

          {/* HEADER */}
          <div className='mb-8'>

            <h1 className='text-3xl font-bold'>
              Projects 📁
            </h1>

            <p className='text-gray-500 mt-2'>
              Manage all active and completed projects
            </p>

          </div>

          {/* STATS */}
          <div className='grid grid-cols-1 md:grid-cols-4 gap-5 mb-8'>

            {/* TOTAL */}
            <div className='bg-white p-5 rounded-2xl shadow'>

              <div className='flex items-center justify-between'>

                <div>

                  <p className='text-gray-500 text-sm'>
                    Total Projects
                  </p>

                  <h2 className='text-3xl font-bold text-[#14b8a6] mt-2'>
                    {projects.length}
                  </h2>

                </div>

                <FaFolderOpen className='text-3xl text-[#14b8a6]' />

              </div>

            </div>

            {/* PENDING */}
            <div className='bg-white p-5 rounded-2xl shadow'>

              <div className='flex items-center justify-between'>

                <div>

                  <p className='text-gray-500 text-sm'>
                    Pending
                  </p>

                  <h2 className='text-3xl font-bold text-yellow-500 mt-2'>
                    {
                      projects.filter(
                        (p) => p.status === "pending"
                      ).length
                    }
                  </h2>

                </div>

                <FaClock className='text-3xl text-yellow-500' />

              </div>

            </div>

            {/* ACTIVE */}
            <div className='bg-white p-5 rounded-2xl shadow'>

              <div className='flex items-center justify-between'>

                <div>

                  <p className='text-gray-500 text-sm'>
                    In Progress
                  </p>

                  <h2 className='text-3xl font-bold text-blue-500 mt-2'>
                    {
                      projects.filter(
                        (p) => p.status === "in progress"
                      ).length
                    }
                  </h2>

                </div>

                <FaSpinner className='text-3xl text-blue-500' />

              </div>

            </div>

            {/* COMPLETED */}
            <div className='bg-white p-5 rounded-2xl shadow'>

              <div className='flex items-center justify-between'>

                <div>

                  <p className='text-gray-500 text-sm'>
                    Completed
                  </p>

                  <h2 className='text-3xl font-bold text-green-500 mt-2'>
                    {
                      projects.filter(
                        (p) => p.status === "completed"
                      ).length
                    }
                  </h2>

                </div>

                <FaCheckCircle className='text-3xl text-green-500' />

              </div>

            </div>

          </div>

          {/* SEARCH + FILTER */}
          <div className='bg-white rounded-2xl shadow p-4 flex flex-wrap gap-4 items-center mb-8'>

            {/* SEARCH */}
            <div className='flex items-center border rounded-lg px-3 py-2 flex-1 min-w-[250px]'>

              <FaSearch className='text-gray-400 mr-2' />

              <input
                type='text'
                placeholder='Search projects...'
                className='outline-none w-full'
              />

            </div>

            {/* FILTER */}
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className='border rounded-lg px-4 py-2'
            >

              <option value='all'>All</option>

              <option value='pending'>
                Pending
              </option>

              <option value='in progress'>
                In Progress
              </option>

              <option value='completed'>
                Completed
              </option>

            </select>

          </div>

          {/* PROJECT CARDS */}
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>

            {

              loading

                ?

                <div className='text-center col-span-2 py-10'>

                  Loading Projects...

                </div>

                :

                filteredProjects.map((project) => (

                  <div
                    key={project._id}
                    className='bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 p-6'
                  >

                    {/* CLIENT */}
                    <div className='flex items-center gap-4 mb-5'>

                      <img
                        src={
                          project.client?.profile

                            ? `http://localhost:3000${project.client.profile}`

                            : "https://i.pravatar.cc/150"
                        }
                        alt='client'
                        className='w-14 h-14 rounded-full object-cover'
                      />

                      <div>

                        <h2 className='font-semibold text-lg'>
                          {project.client?.name}
                        </h2>

                        <p className='text-sm text-gray-500'>
                          Client
                        </p>

                      </div>

                    </div>

                    {/* TITLE */}
                    <h3 className='text-xl font-bold text-gray-800 mb-3'>
                      {project.title}
                    </h3>

                    {/* DESCRIPTION */}
                    <p className='text-gray-600 text-sm leading-relaxed mb-5'>
                      {project.description}
                    </p>

                    {/* INFO */}
                    <div className='flex flex-wrap gap-3 mb-5 text-sm'>

                      <span className='bg-[#14b8a61a] text-[#14b8a6] px-3 py-1 rounded-full'>
                        ₹ {project.budget}
                      </span>

                      <span className='bg-gray-100 text-gray-600 px-3 py-1 rounded-full'>
                        📅 {project.deadline}
                      </span>

                      <span

                        className={`px-3 py-1 rounded-full capitalize

                    ${project.status === "pending" &&
                          "bg-yellow-100 text-yellow-600"}

                    ${project.status === "in progress" &&
                          "bg-blue-100 text-blue-600"}

                    ${project.status === "completed" &&
                          "bg-green-100 text-green-600"}

                  `}
                      >

                        {project.status}

                      </span>

                    </div>

                    {/* PROGRESS */}
                    <div className='mb-5'>

                      <div className='flex justify-between text-sm mb-2'>

                        <span className='text-gray-500'>
                          Progress
                        </span>

                        <span className='font-medium'>
                          {project.progress}%
                        </span>

                      </div>

                      <div className='w-full bg-gray-200 rounded-full h-3'>

                        <div
                          className='bg-[#14b8a6] h-3 rounded-full'
                          style={{
                            width: `${project.progress}%`
                          }}
                        ></div>

                      </div>

                    </div>

                    {/* ACTIONS */}
                    <div className='flex gap-3'>

                      <button
                        className='flex-1 border border-gray-300 py-2 rounded-lg hover:bg-gray-100'
                      >
                        View
                      </button>

                      <button
                        onClick={() =>
                          handleProgressUpdate(
                            project._id,
                            project.progress
                          )
                        }
                        className='flex-1 bg-[#14b8a6] text-white py-2 rounded-lg hover:bg-[#0d9488]'
                      >
                        Update Progress
                      </button>

                    </div>

                  </div>

                ))
                }

          </div>

        </div>

      </div>

    </div>

  )
}

export default ExpertProjects