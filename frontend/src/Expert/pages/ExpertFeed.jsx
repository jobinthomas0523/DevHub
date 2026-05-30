
import React, { useEffect, useState } from 'react'

import Header from '../../components/Header'

import ExpertSidebar from '../components/ExpertSidebar'

import Updatecard from '../../users/components/Updatecard'

import { MdDynamicFeed } from "react-icons/md"

import { FaFire } from "react-icons/fa"

import { getPostsAPI } from '../../services/allAPIs'

function ExpertFeed() {

  const [posts, setPosts] = useState([])

  // GET POSTS
  const getPosts = async () => {

    const res = await getPostsAPI()

    if (res.status === 200) {

      setPosts(res.data)

    } else {

      console.log(res)

    }

  }

  useEffect(() => {

    getPosts()

  }, [])

  return (

    <div className='bg-gray-100 min-h-screen'>

      <Header />

      <div className='flex pt-20'>

        {/* SIDEBAR */}
        <ExpertSidebar />

        {/* MAIN */}
        <div className='ml-64 flex-1 px-8 pb-10'>

          {/* HEADER */}
          <div className='bg-white rounded-3xl shadow-md p-8 mb-8'>

            <div className='flex items-center gap-4 mb-4'>

              <div className='bg-[#14b8a61a] p-4 rounded-2xl'>

                <MdDynamicFeed className='text-4xl text-[#14b8a6]' />

              </div>

              <div>

                <h1 className='text-4xl font-bold text-gray-800'>
                  Developer Feed 🚀
                </h1>

                <p className='text-gray-500 mt-2'>
                  Discover what developers are building and interact with the community.
                </p>

              </div>

            </div>

            {/* INFO CARDS */}
            <div className='grid grid-cols-1 md:grid-cols-3 gap-5 mt-8'>

              {/* POSTS */}
              <div className='bg-gray-50 rounded-2xl p-5'>

                <h2 className='text-3xl font-bold text-[#14b8a6]'>
                  {posts.length}
                </h2>

                <p className='text-gray-500 mt-2'>
                  Total Posts
                </p>

              </div>

              {/* ACTIVE DEVELOPERS */}
              <div className='bg-gray-50 rounded-2xl p-5'>

                <h2 className='text-3xl font-bold text-[#14b8a6]'>
                  120+
                </h2>

                <p className='text-gray-500 mt-2'>
                  Active Developers
                </p>

              </div>

              {/* TRENDING */}
              <div className='bg-gray-50 rounded-2xl p-5 flex items-center justify-between'>

                <div>

                  <h2 className='text-3xl font-bold text-[#14b8a6]'>
                    Trending
                  </h2>

                  <p className='text-gray-500 mt-2'>
                    Latest community activity
                  </p>

                </div>

                <FaFire className='text-4xl text-orange-500' />

              </div>

            </div>

          </div>

          {/* FEED POSTS */}
          <div className='space-y-6'>

            {

              posts.length > 0

                ?

                posts.map((post) => (

                  <Updatecard
                    key={post._id}
                    post={post}
                    refresh={getPosts}
                  />

                ))

                :

                <div className='bg-white rounded-2xl shadow-md p-10 text-center'>

                  <h2 className='text-2xl font-semibold text-gray-700'>
                    No Posts Yet 🚀
                  </h2>

                  <p className='text-gray-500 mt-3'>
                    Developers haven't shared any updates yet.
                  </p>

                </div>

            }

          </div>

        </div>

        {/* RIGHT SIDEBAR */}
        <div className='hidden xl:block w-[320px] p-6'>

          {/* TRENDING DEVELOPERS */}
          <div className='bg-white rounded-2xl shadow-md p-6 mb-6'>

            <h2 className='text-xl font-bold mb-5'>
              Top Developers 🌟
            </h2>

            <div className='space-y-4'>

              {

                [1, 2, 3, 4].map((item) => (

                  <div
                    key={item}
                    className='flex items-center gap-3'
                  >

                    <img
                      src={`https://i.pravatar.cc/150?img=${item}`}
                      alt='developer'
                      className='w-12 h-12 rounded-full object-cover'
                    />

                    <div>

                      <h3 className='font-medium'>
                        Developer {item}
                      </h3>

                      <p className='text-sm text-gray-500'>
                        MERN Stack Developer
                      </p>

                    </div>

                  </div>

                ))

              }

            </div>

          </div>

          {/* COMMUNITY TIPS */}
          <div className='bg-white rounded-2xl shadow-md p-6'>

            <h2 className='text-xl font-bold mb-4'>
              Community Tips 💡
            </h2>

            <ul className='space-y-4 text-sm text-gray-600'>

              <li>
                ✔ Interact with developers through comments
              </li>

              <li>
                ✔ Discover talented developers organically
              </li>

              <li>
                ✔ Build professional connections
              </li>

              <li>
                ✔ Stay updated with latest projects
              </li>

            </ul>

          </div>

        </div>

      </div>

    </div>

  )
}

export default ExpertFeed