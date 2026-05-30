

import React, {
  useEffect,
  useState
} from 'react'

import Header from '../../components/Header'
import ExpertSidebar from '../components/ExpertSidebar'

import {

  FaSearch,
  FaClock,
  FaCheckCircle,
  FaTimesCircle,
  FaBriefcase

} from "react-icons/fa"

import {

  getExpertRequestsAPI,

  updateRequestStatusAPI

} from "../../services/allAPIs"

function ExpertRequests() {

  // STATES
  const [filter, setFilter] = useState("all")

  const [requests, setRequests] = useState([])

  const [loading, setLoading] = useState(true)

  // GET REQUESTS
  const getRequests = async () => {

    const res = await getExpertRequestsAPI()

    if (res.status === 200) {

      setRequests(res.data)

    } else {

      console.log(res)

    }

    setLoading(false)

  }

  useEffect(() => {

    getRequests()

  }, [])

  // UPDATE STATUS
  const handleStatusUpdate = async (
    id,
    status
  ) => {

    const res = await updateRequestStatusAPI(

      id,

      { status }

    )

    if (res.status === 200) {

      getRequests()

    } else {

      console.log(res)

    }

  }
  // FILTER LOGIC
  const filteredRequests = filter === "all"

    ? requests

    : requests.filter(
        (req) => req.status === filter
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
              Requests 📩
            </h1>

            <p className='text-gray-500 mt-2'>
              Manage all incoming project requests
            </p>

          </div>

          {/* STATS */}
          <div className='grid grid-cols-1 md:grid-cols-4 gap-5 mb-8'>

            {/* PENDING */}
            <div className='bg-white p-5 rounded-2xl shadow'>

              <div className='flex items-center justify-between'>

                <div>

                  <p className='text-gray-500 text-sm'>
                    Pending
                  </p>

                  <h2 className='text-3xl font-bold text-yellow-500 mt-2'>

                    {

                      requests.filter(
                        (r) => r.status === "pending"
                      ).length

                    }

                  </h2>

                </div>

                <FaClock className='text-3xl text-yellow-500' />

              </div>

            </div>

            {/* ACCEPTED */}
            <div className='bg-white p-5 rounded-2xl shadow'>

              <div className='flex items-center justify-between'>

                <div>

                  <p className='text-gray-500 text-sm'>
                    Accepted
                  </p>

                  <h2 className='text-3xl font-bold text-green-500 mt-2'>

                    {

                      requests.filter(
                        (r) => r.status === "accepted"
                      ).length

                    }

                  </h2>

                </div>

                <FaCheckCircle className='text-3xl text-green-500' />

              </div>

            </div>

            {/* REJECTED */}
            <div className='bg-white p-5 rounded-2xl shadow'>

              <div className='flex items-center justify-between'>

                <div>

                  <p className='text-gray-500 text-sm'>
                    Rejected
                  </p>

                  <h2 className='text-3xl font-bold text-red-500 mt-2'>

                    {

                      requests.filter(
                        (r) => r.status === "rejected"
                      ).length

                    }

                  </h2>

                </div>

                <FaTimesCircle className='text-3xl text-red-500' />

              </div>

            </div>

            {/* TOTAL */}
            <div className='bg-white p-5 rounded-2xl shadow'>

              <div className='flex items-center justify-between'>

                <div>

                  <p className='text-gray-500 text-sm'>
                    Total
                  </p>

                  <h2 className='text-3xl font-bold text-blue-500 mt-2'>

                    {requests.length}

                  </h2>

                </div>

                <FaBriefcase className='text-3xl text-blue-500' />

              </div>

            </div>

          </div>

          {/* FILTER BAR */}
          <div className='bg-white rounded-2xl shadow p-4 flex flex-wrap gap-4 items-center mb-8'>

            {/* SEARCH */}
            <div className='flex items-center border rounded-lg px-3 py-2 flex-1 min-w-[250px]'>

              <FaSearch className='text-gray-400 mr-2' />

              <input
                type='text'
                placeholder='Search requests...'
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
              <option value='pending'>Pending</option>
              <option value='accepted'>Accepted</option>
              <option value='rejected'>Rejected</option>

            </select>

          </div>

          {/* REQUESTS */}
          {

            loading

            ?

            <div className='text-center py-10 text-xl font-semibold text-gray-500'>

              Loading Requests...

            </div>

            :

            <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>

              {

                filteredRequests.length > 0

                ?

                filteredRequests.map((req) => (

                  <div
                    key={req._id}
                    className='bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 p-6'
                  >

                    {/* CLIENT */}
                    <div className='flex items-center gap-4 mb-5'>

                      <img

                        src={

                          req.client?.profile

                          ?

                          `http://localhost:3000${req.client.profile}`

                          :

                          "https://i.pravatar.cc/150"

                        }

                        alt='client'

                        className='w-14 h-14 rounded-full object-cover'

                      />

                      <div>

                        <h2 className='font-semibold text-lg'>

                          {req.client?.name}

                        </h2>

                        <p className='text-sm text-gray-500'>

                          Client

                        </p>

                      </div>

                    </div>

                    {/* TITLE */}
                    <h3 className='text-xl font-bold text-gray-800 mb-3'>

                      {req.title}

                    </h3>

                    {/* DESCRIPTION */}
                    <p className='text-gray-600 text-sm leading-relaxed mb-5'>

                      {req.description}

                    </p>

                    {/* DETAILS */}
                    <div className='flex flex-wrap gap-4 text-sm mb-5'>

                      <span className='bg-[#14b8a61a] text-[#14b8a6] px-3 py-1 rounded-full'>

                        ₹ {req.budget}

                      </span>

                      <span className='bg-gray-100 text-gray-600 px-3 py-1 rounded-full'>

                        ⏳ {req.deadline}

                      </span>

                      <span

                        className={`px-3 py-1 rounded-full capitalize

                          ${req.status === "pending" && "bg-yellow-100 text-yellow-600"}

                          ${req.status === "accepted" && "bg-green-100 text-green-600"}

                          ${req.status === "rejected" && "bg-red-100 text-red-600"}

                        `}
                      >

                        {req.status}

                      </span>

                    </div>

                    {/* ACTIONS */}
                    {

                      req.status === "pending"

                      &&

                      <div className='flex gap-3'>

                        <button

                          onClick={() =>
                            handleStatusUpdate(
                              req._id,
                              "accepted"
                            )
                          }

                          className='flex-1 bg-green-500 text-white py-2 rounded-lg hover:bg-green-600'
                        >

                          Accept

                        </button>

                        <button

                          onClick={() =>
                            handleStatusUpdate(
                              req._id,
                              "rejected"
                            )
                          }

                          className='flex-1 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600'
                        >

                          Reject

                        </button>

                      </div>

                    }

                  </div>

                ))

                :

                <div className='text-center col-span-2 py-20 text-gray-500 text-xl'>

                  No Requests Found 📭

                </div>

              }

            </div>

          }

        </div>

      </div>

    </div>

  )
}

export default ExpertRequests