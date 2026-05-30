import React, { useEffect, useState } from 'react'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import Siderbar from '../components/Siderbar'
import Updatecard from '../components/Updatecard'
import { Textarea, TextInput } from 'flowbite-react'

import {
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt
} from "react-icons/fa"

import {
  getProfileAPI,
  getPostsAPI,
  updateProfileAPI
} from '../../services/allAPIs'

import { useNavigate } from 'react-router-dom'

function ViewProfile() {

  const navigate = useNavigate()

  const [openDrawer, setOpenDrawer] = useState(false)

  const [profile, setProfile] = useState({})

  const [posts, setPosts] = useState([])

  const [editProfile, setEditProfile] = useState({
    name: "",
    bio: "",
    skills: "",
    github: "",
    linkedin: "",
    location: "",
    profile: ""
  })

  // GET PROFILE

  const getProfile = async () => {

    const res = await getProfileAPI()

    if (res.status === 200) {

      setProfile(res.data)

      setEditProfile({
        name: res.data?.name || "",
        bio: res.data?.bio || "",
        skills: res.data?.skills?.join(", ") || "",
        github: res.data?.github || "",
        linkedin: res.data?.linkedin || "",
        location: res.data?.location || "",
        profile: ""
      })

    } else {

      console.log(res)

    }

  }

  //GET MY POSTS

  const getMyPosts = async () => {

    const res = await getPostsAPI()

    if (res.status === 200) {

      const myPosts = res.data.filter(
        (p) => p.user?._id === profile?._id
      )

      setPosts(myPosts)

    } else {

      console.log(res)

    }

  }

  useEffect(() => {
    getProfile()
  }, [])

  useEffect(() => {

    if (profile?._id) {
      getMyPosts()
    }

  }, [profile])

  // LOGOUT 

  const handleLogout = () => {

    localStorage.removeItem("token")
    localStorage.removeItem("user")

    navigate('/')

  }

  // UPDATE PROFILE

  const handleUpdateProfile = async () => {

    const formData = new FormData()

    formData.append(
      "name",
      editProfile.name || profile.name
    )

    formData.append(
      "bio",
      editProfile.bio || profile.bio
    )

    formData.append(
      "location",
      editProfile.location || profile.location
    )

    formData.append(
      "github",
      editProfile.github || profile.github
    )

    formData.append(
      "linkedin",
      editProfile.linkedin || profile.linkedin
    )

    formData.append(
      "skills",
      JSON.stringify(
        (
          editProfile.skills ||
          profile.skills?.join(",")
        )
          .split(",")
          .map((s) => s.trim())
      )
    )

    // PROFILE IMAGE
    if (editProfile.profile instanceof File) {

      formData.append(
        "profile",
        editProfile.profile
      )

    }

    const res = await updateProfileAPI(formData)

    if (res.status === 200) {

      setProfile(res.data)

      setOpenDrawer(false)

    } else {

      console.log(res)

    }

  }

  return (

    <div className="bg-gray-100 min-h-screen">

      <Header />

      <div className="flex pt-20">

        {/* SIDEBAR */}
        <div className="w-64 fixed left-0 top-20 h-full">
          <Siderbar />
        </div>

        {/* MAIN */}
        <div className="ml-64 flex-1 px-6 pb-10">

          {/* PROFILE CARD */}
          <div className="bg-white rounded-2xl shadow-md overflow-hidden">

            {/* COVER */}
            <div className="h-40 bg-gradient-to-r from-[#14b8a6] to-cyan-500"></div>

            <div className="px-8 pb-6 relative">

              {/* PROFILE IMAGE */}
              <img
                src={
                  profile?.profile
                    ? `http://localhost:3000${profile.profile}`
                    : "https://www.svgrepo.com/show/416634/user-profile-avatar.svg"
                }
                alt="profile"
                className="w-32 h-32 rounded-full border-4 border-white object-cover absolute -top-16"
              />

              {/* ACTIONS */}
              <div className="flex justify-end gap-3 pt-4">

                <button

                  onClick={() => setOpenDrawer(true)}

                  className="bg-[#14b8a6] hover:bg-[#0d9488] text-white px-5 py-2 rounded-lg"
                >
                  Edit Profile
                </button>

                <button
                  onClick={handleLogout}
                  className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg"
                >
                  Logout
                </button>

              </div>

              {/* DETAILS */}
              <div className="pt-20">

                <h2 className="text-3xl font-bold text-gray-800">
                  {profile?.name || "No Name"}
                </h2>

                <p className="text-gray-500 mt-1">
                  {profile?.email}
                </p>

                <div className="flex items-center gap-2 text-gray-500 text-sm mt-2">
                  <FaMapMarkerAlt />
                  {profile?.location || "India"}
                </div>

                {/* BIO */}
                <p className="text-gray-600 mt-4 leading-relaxed max-w-3xl">
                  {profile?.bio || "No bio added"}
                </p>

                {/* SKILLS */}
                <div className="flex flex-wrap gap-3 mt-5">

                  {profile?.skills?.length > 0 ? (

                    profile.skills.map((skill, index) => (

                      <span
                        key={index}
                        className="bg-[#14b8a617] text-[#14b8a6] px-4 py-1 rounded-full text-sm font-medium"
                      >
                        {skill}
                      </span>

                    ))

                  ) : (

                    <p className="text-sm text-gray-400">
                      No skills added
                    </p>

                  )}

                </div>

                {/* SOCIALS */}
                <div className="flex gap-5 mt-5 text-2xl text-gray-600">

                  {profile?.github && (
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <FaGithub />
                    </a>
                  )}

                  {profile?.linkedin && (
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <FaLinkedin />
                    </a>
                  )}

                </div>

              </div>

            </div>

          </div>

          {/* STATS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">

            <div className="bg-white rounded-xl shadow p-6 text-center">

              <h3 className="text-3xl font-bold text-[#14b8a6]">
                {posts.length}
              </h3>

              <p className="text-gray-500 mt-1">
                Posts
              </p>

            </div>

            <div className="bg-white rounded-xl shadow p-6 text-center">

              <h3 className="text-3xl font-bold text-[#14b8a6]">

                {
                  posts.reduce(
                    (acc, p) => acc + p.likes,
                    0
                  )
                }

              </h3>

              <p className="text-gray-500 mt-1">
                Likes
              </p>

            </div>

            <div className="bg-white rounded-xl shadow p-6 text-center">

              <h3 className="text-3xl font-bold text-[#14b8a6]">

                {
                  posts.reduce(
                    (acc, p) => acc + p.comments.length,
                    0
                  )
                }

              </h3>

              <p className="text-gray-500 mt-1">
                Comments
              </p>

            </div>

          </div>

          {/* POSTS */}
          <div className="space-y-5 mt-8">

            {posts.length > 0 ? (

              posts.map((post) => (

                <Updatecard
                  key={post._id}
                  post={post}
                  isOwner={true}
                  refresh={getMyPosts}
                />

              ))

            ) : (

              <p className="text-center text-gray-500">
                No posts yet 🚀
              </p>

            )}

          </div>

        </div>

      </div>

      {/* DRAWER*/}

      {
        openDrawer && (

          <div className="fixed inset-0 z-50 flex justify-end">

            {/* OVERLAY */}
            <div
              className="absolute inset-0 bg-black/40"
              onClick={() => setOpenDrawer(false)}
            ></div>

            {/* DRAWER */}
            <div className="relative w-full max-w-md bg-white h-full shadow-2xl overflow-y-auto p-6">

              {/* HEADER */}
              <div className="flex justify-between items-center mb-6">

                <h2 className="text-2xl font-bold">
                  Edit Profile
                </h2>

                <button
                  onClick={() => setOpenDrawer(false)}
                  className="text-xl"
                >
                  ✕
                </button>

              </div>

              {/* PROFILE IMAGE */}
              <div className="mb-6 flex justify-center">

                <input
                  type="file"
                  id="profileUpload"
                  hidden
                  accept="image/*"
                  onChange={(e) =>
                    setEditProfile({
                      ...editProfile,
                      profile: e.target.files[0]
                    })
                  }
                />

                <label
                  htmlFor="profileUpload"
                  className="cursor-pointer relative group"
                >

                  <img
                    src={
                      editProfile.profile instanceof File

                        ? URL.createObjectURL(editProfile.profile)

                        : profile?.profile

                          ? `http://localhost:3000${profile.profile}`

                          : "https://www.svgrepo.com/show/416634/user-profile-avatar.svg"
                    }

                    alt="profile"

                    className="w-28 h-28 rounded-full object-cover border-4 border-[#14b8a6]"
                  />

                  <div className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 flex items-center justify-center transition">

                    <p className="text-white text-sm">
                      Change
                    </p>

                  </div>

                </label>

              </div>

              {/* NAME */}
              <div className="mb-4">

                <label className="text-sm font-medium">
                  Name
                </label>

                <TextInput
                  value={editProfile.name}
                  onChange={(e) =>
                    setEditProfile({
                      ...editProfile,
                      name: e.target.value
                    })
                  }
                />

              </div>

              {/* BIO */}
              <div className="mb-4">

                <label className="text-sm font-medium">
                  Bio
                </label>

                <Textarea
                  rows={4}
                  value={editProfile.bio}
                  onChange={(e) =>
                    setEditProfile({
                      ...editProfile,
                      bio: e.target.value
                    })
                  }
                />

              </div>

              {/* SKILLS */}
              <div className="mb-4">

                <label className="text-sm font-medium">
                  Skills
                </label>

                <TextInput
                  value={editProfile.skills}
                  onChange={(e) =>
                    setEditProfile({
                      ...editProfile,
                      skills: e.target.value
                    })
                  }
                  placeholder="React, Node, MongoDB"
                />

              </div>

              {/* LOCATION */}
              <div className="mb-4">

                <label className="text-sm font-medium">
                  Location
                </label>

                <TextInput
                  value={editProfile.location}
                  onChange={(e) =>
                    setEditProfile({
                      ...editProfile,
                      location: e.target.value
                    })
                  }
                />

              </div>

              {/* GITHUB */}
              <div className="mb-4">

                <label className="text-sm font-medium">
                  Github
                </label>

                <TextInput
                  value={editProfile.github}
                  onChange={(e) =>
                    setEditProfile({
                      ...editProfile,
                      github: e.target.value
                    })
                  }
                />

              </div>

              {/* LINKEDIN */}
              <div className="mb-6">

                <label className="text-sm font-medium">
                  LinkedIn
                </label>

                <TextInput
                  value={editProfile.linkedin}
                  onChange={(e) =>
                    setEditProfile({
                      ...editProfile,
                      linkedin: e.target.value
                    })
                  }
                />

              </div>

              {/* SAVE */}
              <button
                onClick={handleUpdateProfile}
                className="w-full bg-[#14b8a6] hover:bg-[#0d9488] text-white py-3 rounded-lg font-medium"
              >
                Save Changes
              </button>

            </div>

          </div>

        )
      }

      <Footer />

    </div>
  )
}

export default ViewProfile