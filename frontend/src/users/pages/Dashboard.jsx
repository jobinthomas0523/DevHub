import React, { useEffect, useState } from "react";
import Siderbar from "../components/Siderbar";
import Updatecard from "../components/Updatecard";
import Header from "../../components/Header";
import { motion } from "framer-motion";

import {
  Flame,
  TrendingUp,
  Users,
  Code2,
  Sparkles,
} from "lucide-react";
import { getPostsAPI } from "../../services/allAPIs";
import CreatePost from "../components/CreatePost";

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
    <div className="min-h-screen bg-[#09090B] text-white">
      {/* HEADER */}
      <Header />

      {/* BACKGROUND GLOW */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-200px] left-[20%] w-[500px] h-[500px] bg-violet-600/10 blur-[150px] rounded-full" />

        <div className="absolute bottom-[-200px] right-[10%] w-[500px] h-[500px] bg-cyan-500/5 blur-[150px] rounded-full" />
      </div>

      {/* MAIN LAYOUT */}
      <div className="relative grid grid-cols-12 gap-6 pt-24 px-4 lg:px-6 max-w-[1600px] mx-auto">
        
        {/* LEFT SIDEBAR */}
        <aside className="hidden lg:block lg:col-span-2">
          <div className="sticky top-24">
            <Siderbar />
          </div>
        </aside>

        {/* CENTER FEED */}
        <main className="col-span-12 md:col-span-8 lg:col-span-7">
          <div className="w-full max-w-2xl mx-auto">
            
            {/* FEED HEADER */}
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles size={18} className="text-violet-400" />

                <span className="text-sm font-medium text-violet-400">
                  DEVHUB+ COMMUNITY
                </span>
              </div>

              <h1 className="text-3xl font-bold tracking-tight">
                Your Feed
              </h1>

              <p className="text-zinc-500 mt-2">
                Discover what developers are building, learning, and sharing.
              </p>
            </div>
            
            {/* CREATE POST */}
<CreatePost refresh={getPosts} />

            {/* FEED FILTERS */}
            <div className="flex items-center gap-2 mb-6 overflow-x-auto">
              <button className="px-4 py-2 rounded-full bg-violet-600 text-sm font-medium text-white">
                For You
              </button>

              <button className="px-4 py-2 rounded-full bg-zinc-900 border border-zinc-800 text-sm text-zinc-400 hover:text-white hover:border-zinc-700 transition">
                Following
              </button>

              <button className="px-4 py-2 rounded-full bg-zinc-900 border border-zinc-800 text-sm text-zinc-400 hover:text-white hover:border-zinc-700 transition">
                Trending
              </button>
            </div>

            {/* POSTS */}
            <div className="space-y-5">
              {posts.length > 0 ? (
                posts.map((post, index) => (
                  <motion.div
                    key={post._id}
                    initial={{
                      y: 20,
                      opacity: 0,
                    }}
                    animate={{
                      y: 0,
                      opacity: 1,
                    }}
                    transition={{
                      duration: 0.3,
                      delay: index * 0.04,
                    }}
                  >
                    <Updatecard
                      post={post}
                      refresh={getPosts}
                    />
                  </motion.div>
                ))
              ) : (
                /* EMPTY STATE */
                <div className="border border-zinc-800 bg-zinc-900/50 rounded-2xl py-16 px-6 text-center">
                  <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-violet-500/10 flex items-center justify-center">
                    <Code2
                      size={26}
                      className="text-violet-400"
                    />
                  </div>

                  <h3 className="text-lg font-semibold">
                    No posts yet
                  </h3>

                  <p className="text-sm text-zinc-500 mt-2">
                    Be the first developer to share something with the
                    community.
                  </p>
                </div>
              )}
            </div>
          </div>
        </main>

        {/* RIGHT SIDEBAR */}
        <aside className="hidden md:block md:col-span-4 lg:col-span-3">
          <div className="sticky top-24 space-y-5">

            {/* TRENDING */}
            <div className="bg-zinc-900/70 border border-zinc-800 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-5">
                <TrendingUp
                  size={18}
                  className="text-violet-400"
                />

                <h3 className="font-semibold">
                  Trending Topics
                </h3>
              </div>

              <div className="space-y-4">
                {[
                  ["#ReactJS", "2.4k posts"],
                  ["#WebDevelopment", "1.8k posts"],
                  ["#AI", "1.5k posts"],
                  ["#NodeJS", "980 posts"],
                ].map(([topic, count]) => (
                  <div
                    key={topic}
                    className="group cursor-pointer"
                  >
                    <p className="text-sm font-medium group-hover:text-violet-400 transition">
                      {topic}
                    </p>

                    <span className="text-xs text-zinc-600">
                      {count}
                    </span>
                  </div>
                ))}
              </div>

              <button className="text-sm text-violet-400 mt-5 hover:text-violet-300">
                Show more
              </button>
            </div>

            {/* SUGGESTED DEVELOPERS */}
            <div className="bg-zinc-900/70 border border-zinc-800 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-4">
                <Users
                  size={18}
                  className="text-cyan-400"
                />

                <h3 className="font-semibold">
                  Developers to Follow
                </h3>
              </div>

              <p className="text-sm text-zinc-500 leading-relaxed">
                Discover developers and experts based on your interests and
                skills.
              </p>

              <button className="mt-4 w-full py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-sm font-medium transition">
                Explore Developers
              </button>
            </div>

            {/* ACTIVE PROJECTS */}
            <div className="bg-gradient-to-br from-violet-600/10 to-cyan-500/5 border border-violet-500/20 rounded-2xl p-5">
              <div className="flex items-center gap-2">
                <Flame
                  size={18}
                  className="text-orange-400"
                />

                <h3 className="font-semibold">
                  Active Projects
                </h3>
              </div>

              <p className="text-sm text-zinc-500 mt-3 leading-relaxed">
                Find exciting open-source projects and collaborate with other
                developers.
              </p>

              <button className="mt-4 text-sm font-medium text-violet-400 hover:text-violet-300">
                Browse Projects →
              </button>
            </div>

          </div>
        </aside>
      </div>
    </div>
  );
}

export default Dashboard;