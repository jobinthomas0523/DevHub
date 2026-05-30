import React, {
  useEffect,
  useState
} from 'react'

import Header from '../../components/Header'
import ExpertSidebar from '../components/ExpertSidebar'

import {
  FaGithub,
  FaLinkedin,
  FaGlobe,
  FaMapMarkerAlt,
  FaEdit
} from "react-icons/fa"

import {
  getProfileAPI,
  updateProfileAPI
} from "../../services/allAPIs"

function ExpertProfile() {
  const [expert, setExpert] = useState({

    name: "",
    email: "",
    role: "",
    bio: "",
    skills: [],
    experience: "",
    hourlyRate: "",
    completedJobs: 0,
    rating: 0,
    location: "",
    github: "",
    linkedin: "",
    specialization: "",
    portfolio: "",
    availability: "",
    profile: ""

  })

  const [profileImage, setProfileImage] =
    useState(null)

  const [openEdit, setOpenEdit] =
    useState(false)

  //GET PROFILE

  const getProfile = async () => {

    try {

      const res =
        await getProfileAPI()

      console.log(res)

      if (res.status === 200) {

        setExpert(res.data)

      }

    } catch (err) {

      console.log(err)

    }

  }

  useEffect(() => {

    getProfile()

  }, [])

  //UPDATE PROFILE

  const handleUpdate = async () => {

    try {

      const reqBody =
        new FormData()

      reqBody.append("name", expert.name)
      reqBody.append("bio", expert.bio)

      reqBody.append(
        "skills",
        JSON.stringify(expert.skills)
      )

      reqBody.append(
        "github",
        expert.github
      )

      reqBody.append(
        "linkedin",
        expert.linkedin
      )

      reqBody.append(
        "location",
        expert.location
      )

      reqBody.append(
        "experience",
        expert.experience
      )

      reqBody.append(
        "specialization",
        expert.specialization
      )

      reqBody.append(
        "portfolio",
        expert.portfolio
      )

      reqBody.append(
        "availability",
        expert.availability
      )

      reqBody.append(
        "hourlyRate",
        expert.hourlyRate
      )
      if (profileImage) {

        reqBody.append(
          "profile",
          profileImage
        )

      }

      const res =
        await updateProfileAPI(
          reqBody
        )

      if (res.status === 200) {

        alert(
          "Profile Updated ✅"
        )

        setOpenEdit(false)

        getProfile()

      }

    } catch (err) {

      console.log(err)

    }

  }

  return (

    <div className='bg-gray-100 min-h-screen'>

      <Header />

      <div className='flex pt-20'>

        {/* SIDEBAR */}
        <ExpertSidebar />

        {/* MAIN */}
        <div className='ml-64 flex-1 px-8 pb-10'>

          <div className='bg-white rounded-3xl shadow-md overflow-hidden'>

            {/* COVER */}
            <div className='h-48 bg-gradient-to-r from-[#14b8a6] to-cyan-500'></div>

            {/* CONTENT */}
            <div className='px-10 pb-10 relative'>

              {/* IMAGE */}
              <img

                src={
                  expert?.profile
                    ?
                    `http://localhost:3000${expert.profile}`
                    :
                    "https://www.svgrepo.com/show/416634/user-profile-avatar.svg"
                }

                alt='expert'

                className='w-40 h-40 rounded-full border-4 border-white object-cover absolute -top-20'
              />

              {/* BUTTON */}
              <div className='flex justify-end pt-6'>

                <button

                  onClick={() =>
                    setOpenEdit(true)
                  }

                  className='bg-[#14b8a6] hover:bg-[#0d9488] text-white px-5 py-2 rounded-xl flex items-center gap-2'
                >

                  <FaEdit />

                  Edit Profile

                </button>

              </div>

              {/* DETAILS */}
              <div className='pt-24'>

                <h1 className='text-4xl font-bold text-gray-800'>
                  {expert.name}
                </h1>

                <p className='text-[#14b8a6] text-lg mt-2 font-medium'>
                  {expert.specialization}
                </p>

                <div className='flex items-center gap-2 text-gray-500 mt-3'>

                  <FaMapMarkerAlt />

                  {expert.location}

                </div>

                <p className='text-gray-600 mt-6 leading-relaxed max-w-4xl'>
                  {expert.bio}
                </p>

                {/* SKILLS */}
                <div className='flex flex-wrap gap-3 mt-6'>

                  {

                    expert.skills?.map(
                      (skill, index) => (

                        <span
                          key={index}
                          className='bg-[#14b8a61a] text-[#14b8a6] px-4 py-2 rounded-full text-sm font-medium'
                        >

                          {skill}

                        </span>

                      )
                    )

                  }

                </div>

                {/* STATS */}
                <div className='grid grid-cols-1 md:grid-cols-4 gap-6 mt-10'>

                  <div className='bg-gray-50 rounded-2xl p-5 text-center'>

                    <h2 className='text-3xl font-bold text-[#14b8a6]'>
                      {expert.experience}
                    </h2>

                    <p className='text-gray-500 mt-2'>
                      Experience
                    </p>

                  </div>

                  <div className='bg-gray-50 rounded-2xl p-5 text-center'>

                    <h2 className='text-3xl font-bold text-[#14b8a6]'>
                      ₹{expert.hourlyRate}
                    </h2>

                    <p className='text-gray-500 mt-2'>
                      Hourly Rate
                    </p>

                  </div>

                  <div className='bg-gray-50 rounded-2xl p-5 text-center'>

                    <h2 className='text-3xl font-bold text-[#14b8a6]'>
                      {expert.completedJobs}
                    </h2>

                    <p className='text-gray-500 mt-2'>
                      Projects
                    </p>

                  </div>

                  <div className='bg-gray-50 rounded-2xl p-5 text-center'>

                    <h2 className='text-3xl font-bold text-[#14b8a6]'>
                      ⭐ {expert.rating}
                    </h2>

                    <p className='text-gray-500 mt-2'>
                      Rating
                    </p>

                  </div>

                </div>

                {/* LINKS */}
                <div className='flex gap-5 mt-10 text-3xl text-gray-600'>

                  {

                    expert.github && (

                      <a
                        href={expert.github}
                        target='_blank'
                        rel='noreferrer'
                      >

                        <FaGithub />

                      </a>

                    )

                  }

                  {

                    expert.linkedin && (

                      <a
                        href={expert.linkedin}
                        target='_blank'
                        rel='noreferrer'
                      >

                        <FaLinkedin />

                      </a>

                    )

                  }

                  {

                    expert.portfolio && (

                      <a
                        href={expert.portfolio}
                        target='_blank'
                        rel='noreferrer'
                      >

                        <FaGlobe />

                      </a>

                    )

                  }

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>


      {

        openEdit && (

          <div className='fixed inset-0 z-50 flex justify-end'>

            {/* OVERLAY */}
            <div
              className='absolute inset-0 bg-black/40'
              onClick={() =>
                setOpenEdit(false)
              }
            ></div>

            {/* DRAWER */}
            <div className='relative w-full max-w-md bg-white h-full overflow-y-auto p-6'>

              {/* HEADER */}
              <div className='flex justify-between items-center mb-8'>

                <h2 className='text-2xl font-bold'>
                  Edit Expert Profile
                </h2>

                <button
                  onClick={() =>
                    setOpenEdit(false)
                  }
                  className='text-2xl'
                >
                  ✕
                </button>

              </div>

              {/* FORM */}
              <div className='space-y-5'>

                {/* IMAGE */}


<div className="mb-6 flex justify-center">

  {/* HIDDEN INPUT */}
  <input

    type="file"

    id="expertProfileUpload"

    hidden

    accept="image/*"

    onChange={(e) => {

      setProfileImage(
        e.target.files[0]
      )

      setExpert({

        ...expert,

        profile:
          e.target.files[0]

      })

    }}

  />

  {/* IMAGE LABEL */}
  <label

    htmlFor="expertProfileUpload"

    className="cursor-pointer relative group"

  >

    {/* IMAGE */}
    <img

      src={

        expert.profile instanceof File

          ?

          URL.createObjectURL(
            expert.profile
          )

          :

          expert?.profile

            ?

            `http://localhost:3000${expert.profile}`

            :

            "https://www.svgrepo.com/show/416634/user-profile-avatar.svg"

      }

      alt="profile"

      className="w-28 h-28 rounded-full object-cover border-4 border-[#14b8a6]"

    />

    {/* OVERLAY */}
    <div className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 flex items-center justify-center transition">

      <p className="text-white text-sm">

        Change

      </p>

    </div>

  </label>

</div>
                {/* NAME */}
                <div>

                  <label>Name</label>

                  <input
                    type='text'
                    value={expert.name}
                    onChange={(e) =>
                      setExpert({
                        ...expert,
                        name: e.target.value
                      })
                    }
                    className='w-full border rounded-xl p-3 mt-2'
                  />

                </div>

                {/* BIO */}
                <div>

                  <label>Bio</label>

                  <textarea
                    rows={4}
                    value={expert.bio}
                    onChange={(e) =>
                      setExpert({
                        ...expert,
                        bio: e.target.value
                      })
                    }
                    className='w-full border rounded-xl p-3 mt-2'
                  />

                </div>

                {/* SKILLS */}
                <div>

                  <label>Skills</label>

                  <input
                    type='text'
                    value={expert.skills.join(", ")}
                    onChange={(e) =>
                      setExpert({
                        ...expert,
                        skills:
                          e.target.value.split(",")
                      })
                    }
                    className='w-full border rounded-xl p-3 mt-2'
                  />

                </div>

                {/* EXPERIENCE */}
                <div>

                  <label>Experience</label>

                  <input
                    type='text'
                    value={expert.experience}
                    onChange={(e) =>
                      setExpert({
                        ...expert,
                        experience: e.target.value
                      })
                    }
                    className='w-full border rounded-xl p-3 mt-2'
                  />

                </div>

                {/* RATE */}
                <div>

                  <label>Hourly Rate</label>

                  <input
                    type='number'
                    value={expert.hourlyRate}
                    onChange={(e) =>
                      setExpert({
                        ...expert,
                        hourlyRate: e.target.value
                      })
                    }
                    className='w-full border rounded-xl p-3 mt-2'
                  />

                </div>

                {/* LOCATION */}
                <div>

                  <label>Location</label>

                  <input
                    type='text'
                    value={expert.location}
                    onChange={(e) =>
                      setExpert({
                        ...expert,
                        location: e.target.value
                      })
                    }
                    className='w-full border rounded-xl p-3 mt-2'
                  />

                </div>

                {/* SPECIALIZATION */}
                <div>

                  <label>Specialization</label>

                  <input
                    type='text'
                    value={expert.specialization}
                    onChange={(e) =>
                      setExpert({
                        ...expert,
                        specialization: e.target.value
                      })
                    }
                    className='w-full border rounded-xl p-3 mt-2'
                  />

                </div>

                {/* GITHUB */}
                <div>

                  <label>Github</label>

                  <input
                    type='text'
                    value={expert.github}
                    onChange={(e) =>
                      setExpert({
                        ...expert,
                        github: e.target.value
                      })
                    }
                    className='w-full border rounded-xl p-3 mt-2'
                  />

                </div>

                {/* LINKEDIN */}
                <div>

                  <label>LinkedIn</label>

                  <input
                    type='text'
                    value={expert.linkedin}
                    onChange={(e) =>
                      setExpert({
                        ...expert,
                        linkedin: e.target.value
                      })
                    }
                    className='w-full border rounded-xl p-3 mt-2'
                  />

                </div>

                {/* PORTFOLIO */}
                <div>

                  <label>Portfolio</label>

                  <input
                    type='text'
                    value={expert.portfolio}
                    onChange={(e) =>
                      setExpert({
                        ...expert,
                        portfolio: e.target.value
                      })
                    }
                    className='w-full border rounded-xl p-3 mt-2'
                  />

                </div>

                {/* SAVE */}
                <button

                  onClick={handleUpdate}

                  className='w-full bg-[#14b8a6] hover:bg-[#0d9488] text-white py-3 rounded-xl'
                >

                  Save Changes

                </button>

              </div>

            </div>

          </div>

        )

      }

    </div>

  )
}

export default ExpertProfile