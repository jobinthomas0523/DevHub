
import React from 'react'

import Header from '../../components/Header'

import ExpertSidebar from '../components/ExpertSidebar'

import {
  FaMoneyBillWave,
  FaWallet,
  FaArrowUp,
  FaArrowDown
} from "react-icons/fa"

function ExpertEarnings() {

  //TEMP DATA
  const transactions = [

    {
      id: 1,
      client: "Jobin Thomas",
      amount: 15000,
      status: "Completed",
      date: "12 Aug 2026"
    },

    {
      id: 2,
      client: "Alex",
      amount: 7000,
      status: "Pending",
      date: "10 Aug 2026"
    },

    {
      id: 3,
      client: "Sarah",
      amount: 5000,
      status: "Completed",
      date: "08 Aug 2026"
    }

  ]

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
              Earnings 💰
            </h1>

            <p className='text-gray-500 mt-2'>
              Track your income and payment history
            </p>

          </div>

          {/* STATS */}
          <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-10'>

            {/* TOTAL EARNINGS */}
            <div className='bg-white rounded-2xl shadow-md p-6'>

              <div className='flex items-center justify-between'>

                <div>

                  <p className='text-gray-500 text-sm'>
                    Total Earnings
                  </p>

                  <h2 className='text-3xl font-bold text-[#14b8a6] mt-2'>
                    ₹1,25,000
                  </h2>

                </div>

                <div className='bg-[#14b8a61a] p-4 rounded-full'>

                  <FaMoneyBillWave className='text-3xl text-[#14b8a6]' />

                </div>

              </div>

            </div>

            {/* THIS MONTH */}
            <div className='bg-white rounded-2xl shadow-md p-6'>

              <div className='flex items-center justify-between'>

                <div>

                  <p className='text-gray-500 text-sm'>
                    This Month
                  </p>

                  <h2 className='text-3xl font-bold text-green-500 mt-2'>
                    ₹32,000
                  </h2>

                </div>

                <div className='bg-green-100 p-4 rounded-full'>

                  <FaArrowUp className='text-3xl text-green-500' />

                </div>

              </div>

            </div>

            {/* PENDING */}
            <div className='bg-white rounded-2xl shadow-md p-6'>

              <div className='flex items-center justify-between'>

                <div>

                  <p className='text-gray-500 text-sm'>
                    Pending Payments
                  </p>

                  <h2 className='text-3xl font-bold text-yellow-500 mt-2'>
                    ₹7,000
                  </h2>

                </div>

                <div className='bg-yellow-100 p-4 rounded-full'>

                  <FaWallet className='text-3xl text-yellow-500' />

                </div>

              </div>

            </div>

          </div>

          {/* TRANSACTION TABLE */}
          <div className='bg-white rounded-2xl shadow-md overflow-hidden'>

            {/* TABLE HEADER */}
            <div className='p-6 border-b'>

              <h2 className='text-2xl font-semibold'>
                Transaction History
              </h2>

            </div>

            {/* TABLE */}
            <div className='overflow-x-auto'>

              <table className='w-full'>

                <thead className='bg-gray-50'>

                  <tr>

                    <th className='text-left px-6 py-4 text-sm text-gray-500 font-medium'>
                      Client
                    </th>

                    <th className='text-left px-6 py-4 text-sm text-gray-500 font-medium'>
                      Amount
                    </th>

                    <th className='text-left px-6 py-4 text-sm text-gray-500 font-medium'>
                      Status
                    </th>

                    <th className='text-left px-6 py-4 text-sm text-gray-500 font-medium'>
                      Date
                    </th>

                  </tr>

                </thead>

                <tbody>

                  {transactions.map((item) => (

                    <tr
                      key={item.id}
                      className='border-b hover:bg-gray-50 transition'
                    >

                      {/* CLIENT */}
                      <td className='px-6 py-5 font-medium text-gray-700'>
                        {item.client}
                      </td>

                      {/* AMOUNT */}
                      <td className='px-6 py-5 text-[#14b8a6] font-semibold'>
                        ₹ {item.amount}
                      </td>

                      {/* STATUS */}
                      <td className='px-6 py-5'>

                        <span

                          className={`px-3 py-1 rounded-full text-sm

                            ${item.status === "Completed"

                              ? "bg-green-100 text-green-600"

                              : "bg-yellow-100 text-yellow-600"}

                          `}
                        >

                          {item.status}

                        </span>

                      </td>

                      {/* DATE */}
                      <td className='px-6 py-5 text-gray-500 text-sm'>
                        {item.date}
                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          </div>

          {/* SUMMARY CARDS */}
          <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mt-10'>

            {/* INCOME */}
            <div className='bg-white rounded-2xl shadow-md p-6'>

              <h2 className='text-xl font-semibold mb-4'>
                Income Summary
              </h2>

              <div className='space-y-4'>

                <div className='flex justify-between items-center'>

                  <span className='text-gray-500'>
                    Completed Projects
                  </span>

                  <span className='font-bold'>
                    21
                  </span>

                </div>

                <div className='flex justify-between items-center'>

                  <span className='text-gray-500'>
                    Average Project Value
                  </span>

                  <span className='font-bold'>
                    ₹12,500
                  </span>

                </div>

                <div className='flex justify-between items-center'>

                  <span className='text-gray-500'>
                    Highest Payment
                  </span>

                  <span className='font-bold text-green-500'>
                    ₹35,000
                  </span>

                </div>

              </div>

            </div>

            {/* EXPENSES */}
            <div className='bg-white rounded-2xl shadow-md p-6'>

              <h2 className='text-xl font-semibold mb-4'>
                Payment Insights
              </h2>

              <div className='space-y-4'>

                <div className='flex justify-between items-center'>

                  <span className='text-gray-500'>
                    Pending Withdrawals
                  </span>

                  <span className='font-bold text-yellow-500'>
                    ₹7,000
                  </span>

                </div>

                <div className='flex justify-between items-center'>

                  <span className='text-gray-500'>
                    Last Withdrawal
                  </span>

                  <span className='font-bold'>
                    ₹15,000
                  </span>

                </div>

                <div className='flex justify-between items-center'>

                  <span className='text-gray-500'>
                    Platform Fees
                  </span>

                  <span className='font-bold text-red-500'>
                    ₹2,500
                  </span>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  )
}

export default ExpertEarnings