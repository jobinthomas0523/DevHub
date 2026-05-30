import React, { useEffect, useState } from "react";

import Header from "../../components/Header";

import Siderbar from "../components/Siderbar";

import Updatecard from "../components/Updatecard";

import CreatePost from "../components/CreatePost";


import {

  createCheckoutSessionAPI,
  getPostsAPI,
  getUserProjectsAPI

} from "../../services/allAPIs";

function MyPosts() {

  const [posts, setPosts] = useState([])

  const [projects, setProjects] = useState([])

  const [activeTab, setActiveTab] =
    useState("posts")

  //Logged user
  const user =
    JSON.parse(
      localStorage.getItem("user")
    ) || {}

  //GET MY POSTS

  const getMyPosts = async () => {

    try {

      const res = await getPostsAPI()

      if (res?.status === 200) {

       const loggedUserId = String(
  user.id || user._id
)

        const myPosts = res.data.filter(
          (post) => {

            const postUserId =
              String(

                typeof post.user === "object"

                  ? post.user._id

                  : post.user

              )

            return (
              postUserId === loggedUserId
            )

          }
        )

        setPosts(myPosts)

      }

    } catch (err) {

      console.log(err)

    }

  }

  //GET USER PROJECTS

  const getProjects = async () => {

    try {

      const res =
        await getUserProjectsAPI()

      if (res.status === 200) {

        setProjects(res.data)

      }

    } catch (err) {

      console.log(err)

    }

  }

  
// HANDLE PAYMENT

const handlePayment = async (
  projectId
) => {

  try {

    const token =
      localStorage.getItem("token")

    const reqHeader = {

      Authorization: `Bearer ${token}`

    }

    const res =
      await createCheckoutSessionAPI(

        { projectId },

        reqHeader

      )

    if (res.status === 200) {

      window.location.href =
        res.data.url

    }

  } catch (err) {

    console.log(err)

  }

}

  // LOAD DATA

  useEffect(() => {

    getMyPosts()

    getProjects()

  }, [])

  return (

    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen">

      <Header />

      <div className="flex pt-20">

        {/* SIDEBAR */}
        <Siderbar />

        {/* MAIN */}
        <div className="flex-1 max-w-3xl mx-auto px-6">

          {/* TITLE */}
          <h1 className="text-3xl font-bold text-center mb-6">

            My Workspace 🚀

          </h1>

          {/* CREATE POST */}
          {

  user.role !== "expert" && (

    <CreatePost refresh={getMyPosts} />

  )

}

          {/* STATS */}
          <div className="bg-white p-4 rounded-lg shadow flex justify-around text-center mt-4">

            {/* POSTS */}
            <div>

              <p className="font-semibold">
                {posts.length}
              </p>

              <p className="text-sm text-gray-500">
                Posts
              </p>

            </div>

            {/* LIKES */}
            <div>

              <p className="font-semibold">

                {
                  posts.reduce(

                    (acc, post) =>

                      acc + (post.likes || 0),

                    0

                  )
                }

              </p>

              <p className="text-sm text-gray-500">
                Likes
              </p>

            </div>

            {/* COMMENTS */}
            <div>

              <p className="font-semibold">

                {
                  posts.reduce(

                    (acc, post) =>

                      acc +
                      (
                        post.comments?.length || 0
                      ),

                    0

                  )
                }

              </p>

              <p className="text-sm text-gray-500">
                Comments
              </p>

            </div>

          </div>

          {/* TABS */}
          <div className="flex gap-4 mt-6 mb-4 justify-center">

            {/* POSTS TAB */}
            <button

              onClick={() =>
                setActiveTab("posts")
              }

              className={`px-4 py-2 rounded

              ${

                activeTab === "posts"

                  ? "bg-blue-500 text-white"

                  : "bg-gray-200"

              }

            `}
            >

              My Posts

            </button>

            {/* PROJECTS TAB */}
            <button

              onClick={() =>
                setActiveTab("projects")
              }

              className={`px-4 py-2 rounded

              ${

                activeTab === "projects"

                  ? "bg-blue-500 text-white"

                  : "bg-gray-200"

              }

            `}
            >

              My Projects

            </button>

          </div>

          {/* CONTENT */}
          <div className="space-y-5 pb-10">

            {/* POSTS */}

            {

              activeTab === "posts" && (

                posts.length > 0

                  ?

                  posts.map((post) => (

                    <Updatecard

                      key={post._id}

                      post={post}

                      refresh={getMyPosts}

                    />

                  ))

                  :

                  <p className="text-center text-gray-500 mt-10">

                    No posts yet 🚀

                  </p>

              )

            }

            {/* PROJECTS */}

            {

              activeTab === "projects" && (

                projects.length > 0

                  ?

                  projects.map((project) => (

                    <div

                      key={project._id}

                      className="bg-white p-5 rounded-xl shadow"

                    >

                      {/* TITLE */}
                      <h2 className="text-xl font-bold">

                        {project.title}

                      </h2>

                      {/* DESCRIPTION */}
                      <p className="text-gray-500 mt-2">

                        {
                          project.description
                        }

                      </p>

                      {/* INFO */}
{/* INFO */}
<div className="flex flex-wrap gap-3 mt-4 text-sm">

  {/* BUDGET */}
  <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full">

    ₹ {project.budget}

  </span>

  {/* STATUS */}
  <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full">

    {project.status}

  </span>

  {/* PROGRESS */}
  <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full">

    Progress:
    {" "}
    {project.progress}%

  </span>

  {/* PAYMENT STATUS */}
  <span
    className={`px-3 py-1 rounded-full

    ${

      project.paymentStatus === "paid"

        ?

        "bg-green-100 text-green-600"

        :

        "bg-yellow-100 text-yellow-600"

    }

  `}
  >

    Payment:
    {" "}

    {project.paymentStatus}

  </span>

</div>

{/*PAYMENT BUTTON */}
{

  project.paymentStatus !== "paid"

  &&

  user.role !== "expert"

  &&

  (

    <button

      onClick={() =>
        handlePayment(project._id)
      }

      className="
        mt-5
        bg-[#14b8a6]
        hover:bg-[#0f9f91]
        text-white
        px-5
        py-2
        rounded-xl
        transition
      "
    >

      Pay Now 💳

    </button>

  )

}

                    </div>

                  ))

                  :

                  <p className="text-center text-gray-500">

                    No projects yet 🚀

                  </p>

              )

            }

          </div>

        </div>

      </div>

    </div>

  )

}

export default MyPosts