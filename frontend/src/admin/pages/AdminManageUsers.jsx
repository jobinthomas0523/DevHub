import React, {useEffect,useState} from "react";
import Header from "../../components/Header";
import AdminSidebar from "../components/AdminSidebar";

import {

  getAllUsersAPI,
  blockUserAPI,
  deleteUserAPI

} from "../../services/allAPIs";

function AdminManageUsers() {


  const [users, setUsers] = useState([])

  const [filteredUsers, setFilteredUsers] = useState([])

  const [selectedUser, setSelectedUser] = useState(null)

  const [showModal, setShowModal] = useState(false)

  const [searchKey, setSearchKey] = useState("")

  
  // GET USERS

  const getAllUsers = async () => {

    try {

      const token =
        localStorage.getItem("token")

      if (token) {

        const reqHeader = {

          Authorization: `Bearer ${token}`

        }

        const result =
          await getAllUsersAPI(
            reqHeader
          )

        console.log(result)

        if (result.status === 200) {

          setUsers(result.data)

          setFilteredUsers(result.data)

        }

      }

    } catch (err) {

      console.log(err)

    }

  }

  // BLOCK USER

  const handleBlockUser = async (
    userId
  ) => {

    try {

      const token =
        localStorage.getItem("token")

      const reqHeader = {

        Authorization: `Bearer ${token}`

      }

      const result =
        await blockUserAPI(
          userId,
          reqHeader
        )

      console.log(result)

      getAllUsers()

    } catch (err) {

      console.log(err)

    }

  }

  // DELETE USER

  const handleDeleteUser = async (
    userId
  ) => {

    try {

      const token =
        localStorage.getItem("token")

      const reqHeader = {

        Authorization: `Bearer ${token}`

      }

      const result =
        await deleteUserAPI(
          userId,
          reqHeader
        )

      console.log(result)
      alert("User Deleted")

      getAllUsers()

    } catch (err) {

      console.log(err)

    }

  }

  // SEARCH

  useEffect(() => {

    if (searchKey === "") {

      setFilteredUsers(users)

    } else {

      const filtered =
        users.filter((item) =>

          item.name
            ?.toLowerCase()
            .includes(
              searchKey.toLowerCase()
            )

        )

      setFilteredUsers(filtered)

    }

  }, [searchKey, users])


  useEffect(() => {

    getAllUsers()

  }, [])

  return (

    <div className="bg-[#f4f7fb] min-h-screen">

      <Header />

      <div className="flex">

        {/* SIDEBAR */}
        <div className="w-72 fixed left-0 top-0 h-full">
          <AdminSidebar />
        </div>

        {/* MAIN */}
        <div className="ml-72 mt-24 flex-1 p-8">

          {/* HEADER */}
          <div className="flex justify-between items-center mb-8">

            <div>

              <h1 className="text-4xl font-bold text-gray-800">
                Manage Users
              </h1>

              <p className="text-gray-500 mt-1">
                Manage developers and experts
              </p>

            </div>

            {/* STATS */}
            <div className="flex gap-4">

              <div className="bg-white shadow-md rounded-2xl px-6 py-4">

                <p className="text-sm text-gray-500">
                  Total Users
                </p>

                <h2 className="text-2xl font-bold text-[#14b8a6]">
                  {users.length}
                </h2>

              </div>

            </div>

          </div>

          {/* SEARCH */}
          <div className="bg-white rounded-2xl shadow-md p-5 mb-6">

            <input
              type="text"
              placeholder="Search users..."
              value={searchKey}
              onChange={(e) =>
                setSearchKey(e.target.value)
              }
              className="border border-gray-200 focus:ring-2 focus:ring-[#14b8a6] outline-none p-3 rounded-xl w-full md:w-80"
            />

          </div>

          {/* TABLE */}
          <div className="bg-white rounded-3xl shadow-md overflow-hidden">

            <div className="overflow-x-auto">

              <table className="w-full">

                {/* HEAD */}
                <thead className="bg-[#14b8a6] text-white">

                  <tr>

                    <th className="p-5 text-left">
                      User
                    </th>

                    <th className="p-5 text-left">
                      Email
                    </th>

                    <th className="p-5 text-left">
                      Role
                    </th>

                    <th className="p-5 text-left">
                      Status
                    </th>

                    <th className="p-5 text-left">
                      Actions
                    </th>

                  </tr>

                </thead>

                {/* BODY */}
                <tbody>

                  {

                    filteredUsers.length > 0

                    ?

                    filteredUsers.map((item) => (

                      <tr
                        key={item._id}
                        className="border-b hover:bg-gray-50 transition"
                      >

                        {/* USER */}
                        <td className="p-5 flex items-center gap-4">

                          <img
                            src={

                              item.profile

                                ?

                                `http://localhost:3000${item.profile}`

                                :

                                "https://www.svgrepo.com/show/416634/user-profile-avatar.svg"

                            }
                            className="w-12 h-12 rounded-full object-cover border-2 border-[#14b8a6]"
                          />

                          <div>

                            <h2 className="font-semibold text-gray-800">
                              {item.name}
                            </h2>

                            <p className="text-sm text-gray-500">
                              Joined User
                            </p>

                          </div>

                        </td>

                        {/* EMAIL */}
                        <td className="p-5 text-gray-600">
                          {item.email}
                        </td>

                        {/* ROLE */}
                        <td className="p-5">

                          <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-xs font-medium">
                            {item.role}
                          </span>

                        </td>

                        {/* STATUS */}
                        <td className="p-5">

                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium

                            ${

                              item.status === "blocked"

                                ?

                                "bg-red-100 text-red-600"

                                :

                                "bg-green-100 text-green-600"

                            }

                          `}
                          >

                            {item.status}

                          </span>

                        </td>

                        {/* ACTIONS */}
                        <td className="p-5 flex gap-3">

                          {/* BLOCK */}
                          <button
                            onClick={() =>
                              handleBlockUser(item._id)
                            }
                            className="bg-yellow-400 hover:bg-yellow-500 transition text-white px-4 py-2 rounded-lg text-sm"
                          >

                            {

                              item.status === "blocked"

                                ?

                                "Unblock"

                                :

                                "Block"

                            }

                          </button>

                          {/* DELETE */}
                          <button
                            onClick={() =>
                              handleDeleteUser(item._id)
                            }
                            className="bg-red-500 hover:bg-red-600 transition text-white px-4 py-2 rounded-lg text-sm"
                          >
                            Delete
                          </button>

                          {/* VIEW */}
                          <button
                            onClick={() => {

                              setSelectedUser(item)

                              setShowModal(true)

                            }}
                            className="bg-[#14b8a6] hover:bg-[#0f9f91] transition text-white px-4 py-2 rounded-lg text-sm"
                          >
                            View
                          </button>

                        </td>

                      </tr>

                    ))

                    :

                    <tr>

                      <td
                        colSpan="5"
                        className="text-center p-10 text-gray-500"
                      >

                        No Users Found

                      </td>

                    </tr>

                  }

                </tbody>

              </table>

            </div>

          </div>

        </div>

      </div>

      {/* MODAL */}
      {

        showModal && selectedUser && (

          <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

            <div className="bg-white w-[450px] rounded-3xl shadow-2xl p-8 relative">

              {/* CLOSE */}
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-5 text-2xl"
              >
                ✕
              </button>

              {/* PROFILE */}
              <div className="flex flex-col items-center">

                <img
                  src={

                    selectedUser.profile

                      ?

                      `http://localhost:3000${selectedUser.profile}`

                      :

                      "https://www.svgrepo.com/show/416634/user-profile-avatar.svg"

                  }
                  className="w-28 h-28 rounded-full border-4 border-[#14b8a6]"
                />

                <h2 className="text-2xl font-bold text-gray-800 mt-4">
                  {selectedUser.name}
                </h2>

                <p className="text-gray-500">
                  {selectedUser.email}
                </p>

                <span className="mt-3 bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-sm">
                  {selectedUser.role}
                </span>

              </div>

              {/* BIO */}
              <div className="mt-6">

                <h3 className="font-semibold text-gray-700 mb-2">
                  Bio
                </h3>

                <p className="text-gray-500 text-sm leading-6">

                  {

                    selectedUser.bio

                      ?

                      selectedUser.bio

                      :

                      "No bio added"

                  }

                </p>

              </div>

            </div>

          </div>

        )

      }

    </div>

  )

}

export default AdminManageUsers