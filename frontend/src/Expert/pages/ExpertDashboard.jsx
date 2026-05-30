import React, { useEffect, useState } from 'react'

import Header from '../../components/Header'
import ExpertSidebar from '../components/ExpertSidebar'
import StatCard from '../components/StatCard'

import {

  getExpertRequestsAPI,
  updateRequestStatusAPI,
  getExpertProjectsAPI

} from '../../services/allAPIs'

function ExpertDashboard() {

  const [requests, setRequests] = useState([])

  const [projects, setProjects] = useState([])

  const [loading, setLoading] = useState(true)

  //GET DASHBOARD DATA
  const getDashboardData = async () => {

    try {

      const reqRes = await getExpertRequestsAPI()
      const projectRes = await getExpertProjectsAPI()

      if (reqRes.status === 200) {

        setRequests(reqRes.data)

      }

      if (projectRes.status === 200) {

        setProjects(projectRes.data)

      }

    } catch (err) {

      console.log(err)

    } finally {

      setLoading(false)

    }

  }

  useEffect(() => {

    getDashboardData()

  }, [])

  //ACCEPT / REJECT REQUEST

  const handleStatusUpdate = async (
    id,
    status
  ) => {

    try {

      const res =
        await updateRequestStatusAPI(
          id,
          { status }
        )

      if (res.status === 200) {

        getDashboardData()

      }

    } catch (err) {

      console.log(err)

    }

  }

  // STATS

  const pendingRequests =
    requests.filter(
      (r) => r.status === "pending"
    ).length

  const activeProjects =
    projects.filter(
      (p) => p.status === "active"
    ).length

  const completedProjects =
    projects.filter(
      (p) => p.status === "completed"
    ).length

  const totalEarnings =
    projects
      .filter((p) => p.status === "completed")
      .reduce(
        (total, item) =>
          total + item.budget,
        0
      )

  return (

    <div className='bg-gray-100 min-h-screen'>

      <Header />

      <div className='flex pt-20'>

        {/* SIDEBAR */}
        <ExpertSidebar />

        {/* MAIN */}
        <div className='ml-64 flex-1 px-8 pb-10'>

          {/* TITLE */}
          <div className='mb-8'>

            <h1 className='text-3xl font-bold'>
              Expert Dashboard 🚀
            </h1>

            <p className='text-gray-500 mt-2'>
              Manage requests, projects and earnings.
            </p>

          </div>

          {/* STATS */}
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8'>

            <StatCard
              title='Pending Requests'
              value={pendingRequests}
            />

            <StatCard
              title='Active Projects'
              value={activeProjects}
            />

            <StatCard
              title='Completed Projects'
              value={completedProjects}
            />

            <StatCard
              title='Total Earnings'
              value={`₹${totalEarnings}`}
            />

          </div>

          {/* REQUESTS */}
          <div>

            <h2 className='text-2xl font-semibold mb-5'>
              Incoming Requests 📩
            </h2>

            {

              loading

                ?

                <div>
                  Loading...
                </div>

                :

                requests.filter(
                  (r) => r.status === "pending"
                ).length === 0

                  ?

                  <div className='bg-white p-6 rounded-2xl shadow text-center text-gray-500'>

                    No pending requests

                  </div>

                  :

                  <div className='space-y-4'>

                    {

                      requests

                        .filter(
                          (r) =>
                            r.status === "pending"
                        )

                        .map((request) => (

                          <div
                            key={request._id}
                            className='bg-white rounded-2xl shadow p-6 flex flex-col md:flex-row md:items-center md:justify-between'
                          >

                            {/* LEFT */}
                            <div>

                              <h3 className='text-xl font-semibold'>
                                {request.title}
                              </h3>

                              <p className='text-gray-500 mt-1'>
                                Client:
                                {" "}
                                {request.client?.name}
                              </p>

                              <p className='text-gray-500'>
                                Budget:
                                {" "}
                                ₹{request.budget}
                              </p>

                            </div>

                            {/* RIGHT */}
                            <div className='flex gap-3 mt-4 md:mt-0'>

                              {/* ACCEPT */}
                              <button

                                onClick={() =>
                                  handleStatusUpdate(
                                    request._id,
                                    "accepted"
                                  )
                                }

                                className='bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-lg'
                              >

                                Accept

                              </button>

                              {/* REJECT */}
                              <button

                                onClick={() =>
                                  handleStatusUpdate(
                                    request._id,
                                    "rejected"
                                  )
                                }

                                className='bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg'
                              >

                                Reject

                              </button>

                            </div>

                          </div>

                        ))

                    }

                  </div>

            }

          </div>

        </div>

      </div>

    </div>

  )

}

export default ExpertDashboard