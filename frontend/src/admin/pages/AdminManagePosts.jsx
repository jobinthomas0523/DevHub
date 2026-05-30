import React, {useEffect, useState} from "react";
import Header from "../../components/Header";
import AdminSidebar from "../components/AdminSidebar";
import {getPostsAPI,deletePostAPI} from "../../services/allAPIs";

function AdminManagePosts() {

  // STATES
  const [posts, setPosts] = useState([])

  const [filteredPosts, setFilteredPosts] =
    useState([])

  const [showModal, setShowModal] =
    useState(false)

  const [selectedPost, setSelectedPost] =
    useState(null)

  const [searchKey, setSearchKey] =
    useState("")

  
  // GET POSTS

  const getAllPosts = async () => {

    try {

      const result =
        await getPostsAPI()

      console.log(result)

      if (result.status === 200) {

        setPosts(result.data)

        setFilteredPosts(result.data)

      }

    } catch (err) {

      console.log(err)

    }

  }

 
  // DELETE POST
  
  const handleDeletePost = async (id) => {

    try {

      const result =
        await deletePostAPI(id)

      console.log(result)

      if (result.status === 200) {

        getAllPosts()

      }

    } catch (err) {

      console.log(err)

    }

  }

  
  // SEARCH
  useEffect(() => {

    if (searchKey === "") {

      setFilteredPosts(posts)

    } else {

      const filtered =
        posts.filter((item) =>

          item.content
            ?.toLowerCase()
            .includes(
              searchKey.toLowerCase()
            )

        )

      setFilteredPosts(filtered)

    }

  }, [searchKey, posts])


  // INITIAL LOAD

  useEffect(() => {

    getAllPosts()

  }, [])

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

          {/* PAGE HEADER */}
          <div className="flex justify-between items-center mb-8">

            <div>

              <h1 className="text-4xl font-bold text-gray-800">
                Manage Posts
              </h1>

              <p className="text-gray-500 mt-1">
                Manage all community posts
              </p>

            </div>

            {/* STATS */}
            <div className="bg-white shadow-md rounded-2xl px-6 py-4">

              <p className="text-sm text-gray-500">
                Total Posts
              </p>

              <h2 className="text-2xl font-bold text-[#14b8a6]">
                {posts.length}
              </h2>

            </div>

          </div>

          {/* SEARCH */}
          <div className="bg-white rounded-2xl shadow-md p-5 mb-6">

            <input
              type="text"
              placeholder="Search posts..."
              value={searchKey}
              onChange={(e) =>
                setSearchKey(e.target.value)
              }
              className="border border-gray-200 focus:ring-2 focus:ring-[#14b8a6] outline-none p-3 rounded-xl w-full md:w-80"
            />

          </div>

          {/* POSTS */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

            {

              filteredPosts.length > 0

              ?

              filteredPosts.map((item) => (

                <div
                  key={item._id}
                  className="bg-white rounded-3xl shadow-md p-6 hover:shadow-xl transition"
                >

                  {/* USER */}
                  <div className="flex justify-between items-center">

                    <div className="flex items-center gap-4">

                      <img
                        src={
                          item.user?.profile

                            ?

                            `http://localhost:3000${item.user.profile}`

                            :

                            "https://www.svgrepo.com/show/416634/user-profile-avatar.svg"
                        }
                        className="w-14 h-14 rounded-full border-2 border-[#14b8a6] object-cover"
                      />

                      <div>

                        <h2 className="font-semibold text-gray-800">
                          {item.user?.name}
                        </h2>

                        <p className="text-sm text-gray-500">
                          Community Post
                        </p>

                      </div>

                    </div>

                    <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs">
                      Active
                    </span>

                  </div>

                  {/* CONTENT */}
                  <div className="mt-5">

                    <p className="text-gray-600 leading-7">

                      {item.content}

                    </p>

                  </div>

                  {/* IMAGE */}
                  {

                    item.image && (

                      <div className="mt-5">

                        <img
                          src={`http://localhost:3000${item.image}`}
                          className="rounded-2xl w-full h-60 object-cover"
                        />

                      </div>

                    )

                  }

                  {/* STATS */}
                  <div className="flex gap-6 mt-5 text-sm text-gray-500">

                    <p>
                      ❤️ {item.likes || 0} Likes
                    </p>

                    <p>
                      💬 {item.comments?.length || 0} Comments
                    </p>

                  </div>
                  

                  {/* ACTIONS */}
                  <div className="flex gap-3 mt-6">

                    <button
                      onClick={() => {

                        setSelectedPost(item)

                        setShowModal(true)

                      }}
                      className="bg-[#14b8a6] hover:bg-[#0f9f91] transition text-white px-4 py-2 rounded-xl"
                    >
                      View
                    </button>

                    <button
                      onClick={() =>
                        handleDeletePost(item._id)
                      }
                      className="bg-red-500 hover:bg-red-600 transition text-white px-4 py-2 rounded-xl"
                    >
                      Delete
                    </button>

                  </div>

                </div>

              ))

              :

              <div className="text-gray-500">
                No Posts Found
              </div>

            }

          </div>

        </div>

      </div>

      {/* MODAL */}
      {

        showModal && selectedPost && (

          <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

            <div className="bg-white w-[700px] rounded-3xl p-8 relative shadow-2xl">

              {/* CLOSE */}
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-5 text-2xl text-gray-400 hover:text-black"
              >
                ✕
              </button>

              {/* USER */}
              <div className="flex items-center gap-4">

                <img
                  src={
                    selectedPost.user?.profile

                      ?

                      `http://localhost:3000${selectedPost.user.profile}`

                      :

                      "https://www.svgrepo.com/show/416634/user-profile-avatar.svg"
                  }
                  className="w-16 h-16 rounded-full border-2 border-[#14b8a6]"
                />

                <div>

                  <h2 className="text-xl font-bold">
                    {selectedPost.user?.name}
                  </h2>

                  <p className="text-gray-500 text-sm">
                    Community Post
                  </p>

                </div>

              </div>

              {/* CONTENT */}
              <div className="mt-6">

                <p className="text-gray-600 leading-8 text-lg">

                  {selectedPost.content}

                </p>

              </div>

              {/* IMAGE */}
              {

                selectedPost.image && (

                  <div className="mt-6">

                    <img
                      src={`http://localhost:3000${selectedPost.image}`}
                      className="rounded-2xl w-full h-80 object-cover"
                    />

                  </div>

                )

              }

              {/* STATS */}
              <div className="flex gap-8 mt-6 text-gray-500">

                <p>
                  ❤️ {selectedPost.likes || 0} Likes
                </p>

                <p>
                  💬 {selectedPost.comments?.length || 0} Comments
                </p>

              </div>
              {/* COMMENTS */}
<div className="mt-6">

  <h3 className="font-bold text-lg mb-3">
    Comments
  </h3>

  {
    selectedPost.comments?.length > 0 ?

    <div className="space-y-3 max-h-60 overflow-y-auto">

      {
        selectedPost.comments.map((comment,index)=>(
          
          <div
            key={index}
            className="bg-gray-100 p-3 rounded-xl"
          >

            <h4 className="font-semibold text-sm text-[#14b8a6]">
              {comment.user?.name || "User"}
            </h4>

            <p className="text-gray-700">
              {comment.text}
            </p>

          </div>
        ))
      }

    </div>

    :

    <p className="text-gray-500">
      No comments yet
    </p>
  }

</div>

              {/* ACTIONS */}
              <div className="flex gap-4 mt-8">

                <button
                  onClick={() =>
                    handleDeletePost(selectedPost._id)
                  }
                  className="bg-red-500 hover:bg-red-600 transition text-white px-6 py-3 rounded-xl"
                >
                  Delete Post
                </button>

              </div>

            </div>

          </div>

        )

      }

    </div>

  )

}

export default AdminManagePosts