import React, { useEffect, useState } from 'react'
import Siderbar from '../components/Siderbar'
import Updatecard from '../components/Updatecard'
import Header from '../../components/Header'
import { motion } from "framer-motion";
import { getPostsAPI } from '../../services/allAPIs'

function Dashboard() {

  const [posts, setPosts] = useState([]);

  const getPosts = async () => {
    const result = await getPostsAPI();
    if (result.status === 200) {
      setPosts(result.data);
    }
  };

  useEffect(() => {
    getPosts();
  }, []);

  return (
    <div className="bg-gray-100 min-h-screen">

      <Header />

      {/* MAIN GRID LAYOUT */}
      <div className="grid grid-cols-12 gap-6 pt-20 px-6">

        {/* SIDEBAR */}
        <div className="col-span-2">
          <div className="sticky top-20">
            <Siderbar />
          </div>
        </div>

        {/* CENTER FEED */}
        <div className="col-span-7 flex justify-center">
          <div className="w-full max-w-xl">

            <h1 className="text-3xl font-bold text-center mb-6">
              Your Feed
            </h1>

            <div className="space-y-6">

              {posts.length > 0 ? (
                posts.map((post) => (
                  <motion.div
                    key={post._id}
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Updatecard post={post} refresh={getPosts} />
                  </motion.div>
                ))
              ) : (
                <p className="text-center text-gray-500 mt-10">
                  No posts yet 🚀
                </p>
              )}

            </div>

          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="col-span-3">
          <div className="sticky top-20">
            <div className="bg-white p-4 rounded-lg shadow">
              <h3 className="font-semibold mb-2">🔥 Suggestions</h3>
              <p className="text-sm text-gray-500">
                Experts and trending posts will appear here
              </p>
            </div>
          </div>
        </div>

      </div>

    </div>
  )
}

export default Dashboard