import React from 'react'

function RequestCard() {

  return (

    <div className='bg-white p-5 rounded-xl shadow'>

      <div className='flex justify-between items-center'>

        <div>

          <h2 className='font-semibold text-lg'>
            MERN Ecommerce Website
          </h2>

          <p className='text-sm text-gray-500 mt-1'>
            Client: Jobin Thomas
          </p>

          <p className='text-sm text-gray-500'>
            Budget: ₹15000
          </p>

        </div>

        <div className='flex gap-2'>

          <button className='bg-green-500 text-white px-4 py-2 rounded-lg'>
            Accept
          </button>

          <button className='bg-red-500 text-white px-4 py-2 rounded-lg'>
            Reject
          </button>

        </div>

      </div>

    </div>

  )
}

export default RequestCard