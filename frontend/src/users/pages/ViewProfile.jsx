import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Header from "../../components/Header";
import Siderbar from "../components/Siderbar";
import Updatecard from "../components/Updatecard";

import {
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaEdit,
  FaSignOutAlt,
  FaCamera,
  FaFileAlt,
  FaHeart,
  FaComment,
  FaTimes,
  FaSave,
} from "react-icons/fa";

import {
  getProfileAPI,
  getPostsAPI,
  updateProfileAPI,
} from "../../services/allAPIs";

function ViewProfile() {
  const navigate = useNavigate();

  const [openDrawer, setOpenDrawer] = useState(false);
  const [profile, setProfile] = useState({});
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  const [editProfile, setEditProfile] = useState({
    name: "",
    bio: "",
    skills: "",
    github: "",
    linkedin: "",
    location: "",
    profile: "",
  });

  // =========================================
  // GET PROFILE
  // =========================================

  const getProfile = async () => {
    try {
      setLoading(true);

      const res = await getProfileAPI();

      if (res.status === 200) {
        setProfile(res.data);

        setEditProfile({
          name: res.data?.name || "",
          bio: res.data?.bio || "",
          skills: res.data?.skills?.join(", ") || "",
          github: res.data?.github || "",
          linkedin: res.data?.linkedin || "",
          location: res.data?.location || "",
          profile: "",
        });
      } else {
        console.log("Profile error:", res);
      }
    } catch (error) {
      console.log("Profile error:", error);
    } finally {
      setLoading(false);
    }
  };

  // =========================================
  // GET MY POSTS
  // =========================================

  const getMyPosts = async () => {
    try {
      const res = await getPostsAPI();

      if (res.status === 200) {
        const myPosts = res.data.filter(
          (post) =>
            post?.user?._id === profile?._id ||
            post?.user === profile?._id
        );

        setPosts(myPosts);
      } else {
        console.log("Posts error:", res);
      }
    } catch (error) {
      console.log("Posts error:", error);
    }
  };

  useEffect(() => {
    getProfile();
  }, []);

  useEffect(() => {
    if (profile?._id) {
      getMyPosts();
    }
  }, [profile?._id]);

  // =========================================
  // LOGOUT
  // =========================================

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/");
  };

  // =========================================
  // UPDATE PROFILE
  // =========================================

  const handleUpdateProfile = async () => {
    try {
      setUpdating(true);

      const formData = new FormData();

      formData.append(
        "name",
        editProfile.name || profile.name || ""
      );

      formData.append(
        "bio",
        editProfile.bio || profile.bio || ""
      );

      formData.append(
        "location",
        editProfile.location || profile.location || ""
      );

      formData.append(
        "github",
        editProfile.github || profile.github || ""
      );

      formData.append(
        "linkedin",
        editProfile.linkedin || profile.linkedin || ""
      );

      const skillsString =
        editProfile.skills ||
        profile.skills?.join(",") ||
        "";

      const skillsArray = skillsString
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean);

      formData.append(
        "skills",
        JSON.stringify(skillsArray)
      );

      // PROFILE IMAGE
      if (editProfile.profile instanceof File) {
        formData.append(
          "profile",
          editProfile.profile
        );
      }

      const res =
        await updateProfileAPI(formData);

      if (res.status === 200) {
        setProfile(res.data);

        setEditProfile({
          name: res.data?.name || "",
          bio: res.data?.bio || "",
          skills:
            res.data?.skills?.join(", ") || "",
          github: res.data?.github || "",
          linkedin: res.data?.linkedin || "",
          location: res.data?.location || "",
          profile: "",
        });

        setOpenDrawer(false);
      } else {
        console.log(
          "Update profile error:",
          res
        );
      }
    } catch (error) {
      console.log(
        "Update profile error:",
        error
      );
    } finally {
      setUpdating(false);
    }
  };

  // =========================================
  // PROFILE IMAGE
  // =========================================

  const getProfileImage = () => {
    if (profile?.profile) {
      return `http://localhost:3000${profile.profile}`;
    }

    return "https://www.svgrepo.com/show/416634/user-profile-avatar.svg";
  };

  // =========================================
  // STATS
  // =========================================

  const totalLikes = posts.reduce(
    (total, post) =>
      total + (post?.likes || 0),
    0
  );

  const totalComments = posts.reduce(
    (total, post) =>
      total +
      (post?.comments?.length || 0),
    0
  );

  return (
    <div className="min-h-screen bg-[#09090B] text-white">

      {/* HEADER */}
      <Header />

      {/* BACKGROUND EFFECT */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">

        <div className="
          absolute
          -top-40
          left-[20%]
          w-[500px]
          h-[500px]
          bg-violet-600/10
          blur-[150px]
          rounded-full
        " />

        <div className="
          absolute
          -bottom-40
          right-[10%]
          w-[500px]
          h-[500px]
          bg-indigo-600/5
          blur-[150px]
          rounded-full
        " />

      </div>

      {/* ================================= */}
      {/* MAIN LAYOUT */}
      {/* ================================= */}

      <div className="
        relative
        grid
        grid-cols-12
        gap-6
        pt-24
        px-4
        lg:px-6
        max-w-[1600px]
        mx-auto
      ">

        {/* SIDEBAR */}

        <aside className="
          hidden
          lg:block
          lg:col-span-2
        ">

          <div className="sticky top-24">
            <Siderbar />
          </div>

        </aside>

        {/* MAIN CONTENT */}

        <main className="
          col-span-12
          lg:col-span-10
          pb-12
        ">

          {loading ? (

            /* LOADING */

            <div className="
              h-[500px]
              flex
              items-center
              justify-center
            ">

              <div className="text-center">

                <div className="
                  w-8
                  h-8
                  mx-auto
                  border-2
                  border-zinc-700
                  border-t-violet-500
                  rounded-full
                  animate-spin
                " />

                <p className="
                  text-sm
                  text-zinc-600
                  mt-4
                ">
                  Loading profile...
                </p>

              </div>

            </div>

          ) : (

            <>

              {/* ================================= */}
              {/* PROFILE CARD */}
              {/* ================================= */}

              <section className="
                bg-zinc-900/70
                border
                border-zinc-800
                rounded-2xl
                overflow-hidden
              ">

                {/* COVER */}

                <div className="
                  relative
                  h-44
                  sm:h-52
                  bg-gradient-to-r
                  from-violet-950
                  via-violet-800
                  to-indigo-900
                  overflow-hidden
                ">

                  {/* COVER GLOW */}

                  <div className="
                    absolute
                    -top-24
                    right-[15%]
                    w-72
                    h-72
                    bg-violet-400/20
                    blur-[90px]
                    rounded-full
                  " />

                  <div className="
                    absolute
                    -bottom-24
                    left-[15%]
                    w-72
                    h-72
                    bg-indigo-400/20
                    blur-[90px]
                    rounded-full
                  " />

                  {/* GRID */}

                  <div
                    className="
                      absolute
                      inset-0
                      opacity-[0.05]
                    "
                    style={{
                      backgroundImage:
                        "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
                      backgroundSize:
                        "30px 30px",
                    }}
                  />

                  {/* LABEL */}

                  <div className="
                    absolute
                    top-5
                    right-5
                    px-3
                    py-1.5
                    rounded-full
                    bg-black/20
                    backdrop-blur
                    border
                    border-white/10
                    text-[11px]
                  ">
                    DevHub+ Developer
                  </div>

                </div>

                {/* PROFILE BODY */}

                <div className="
                  relative
                  px-5
                  sm:px-8
                  pb-8
                ">

                  {/* PROFILE IMAGE */}

                  <div className="
                    absolute
                    -top-16
                    sm:-top-20
                  ">

                    <div className="relative">

                      <img
                        src={getProfileImage()}
                        alt={profile?.name || "Profile"}
                        className="
                          w-28
                          h-28
                          sm:w-36
                          sm:h-36
                          rounded-2xl
                          object-cover
                          bg-zinc-800
                          border-4
                          border-zinc-900
                          shadow-2xl
                        "
                      />

                      {/* ONLINE */}

                      <span className="
                        absolute
                        bottom-1
                        right-1
                        w-4
                        h-4
                        bg-emerald-500
                        rounded-full
                        border-[3px]
                        border-zinc-900
                      " />

                    </div>

                  </div>

                  {/* ACTIONS */}

                  <div className="
                    flex
                    justify-end
                    gap-2
                    pt-4
                    min-h-[70px]
                  ">

                    <button
                      onClick={() =>
                        setOpenDrawer(true)
                      }
                      className="
                        flex
                        items-center
                        gap-2
                        px-4
                        py-2.5
                        rounded-xl
                        bg-violet-600
                        hover:bg-violet-500
                        text-sm
                        font-medium
                        transition
                      "
                    >

                      <FaEdit />

                      Edit Profile

                    </button>

                    <button
                      onClick={handleLogout}
                      className="
                        flex
                        items-center
                        gap-2
                        px-4
                        py-2.5
                        rounded-xl
                        border
                        border-zinc-700
                        text-zinc-400
                        hover:text-red-400
                        hover:border-red-500/30
                        hover:bg-red-500/5
                        text-sm
                        transition
                      "
                    >

                      <FaSignOutAlt />

                      <span className="hidden sm:inline">
                        Logout
                      </span>

                    </button>

                  </div>

                  {/* USER DETAILS */}

                  <div className="mt-5">

                    <h1 className="
                      text-2xl
                      sm:text-3xl
                      font-bold
                      tracking-tight
                    ">
                      {profile?.name ||
                        "No Name"}
                    </h1>

                    <p className="
                      text-sm
                      text-zinc-500
                      mt-1
                    ">
                      {profile?.email}
                    </p>

                    {/* LOCATION */}

                    <div className="
                      flex
                      items-center
                      gap-2
                      text-sm
                      text-zinc-500
                      mt-3
                    ">

                      <FaMapMarkerAlt />

                      <span>
                        {profile?.location ||
                          "Location not added"}
                      </span>

                    </div>

                    {/* BIO */}

                    <p className="
                      text-sm
                      sm:text-[15px]
                      text-zinc-400
                      leading-7
                      mt-5
                      max-w-3xl
                    ">
                      {profile?.bio ||
                        "No bio added yet. Tell the DevHub+ community about yourself."}
                    </p>

                    {/* SKILLS */}

                    <div className="
                      flex
                      flex-wrap
                      gap-2
                      mt-5
                    ">

                      {profile?.skills?.length >
                      0 ? (

                        profile.skills.map(
                          (skill, index) => (

                            <span
                              key={index}
                              className="
                                px-3
                                py-1.5
                                rounded-lg
                                bg-violet-500/10
                                border
                                border-violet-500/10
                                text-violet-400
                                text-xs
                                font-medium
                              "
                            >
                              {skill}
                            </span>

                          )
                        )

                      ) : (

                        <p className="
                          text-sm
                          text-zinc-600
                        ">
                          No skills added
                        </p>

                      )}

                    </div>

                    {/* SOCIAL LINKS */}

                    <div className="
                      flex
                      flex-wrap
                      gap-3
                      mt-6
                    ">

                      {profile?.github && (

                        <a
                          href={profile.github}
                          target="_blank"
                          rel="noreferrer"
                          className="
                            flex
                            items-center
                            gap-2
                            px-4
                            py-2
                            rounded-xl
                            bg-zinc-950
                            border
                            border-zinc-800
                            text-sm
                            text-zinc-400
                            hover:text-white
                            hover:border-zinc-700
                            transition
                          "
                        >

                          <FaGithub />

                          GitHub

                        </a>

                      )}

                      {profile?.linkedin && (

                        <a
                          href={profile.linkedin}
                          target="_blank"
                          rel="noreferrer"
                          className="
                            flex
                            items-center
                            gap-2
                            px-4
                            py-2
                            rounded-xl
                            bg-zinc-950
                            border
                            border-zinc-800
                            text-sm
                            text-zinc-400
                            hover:text-white
                            hover:border-zinc-700
                            transition
                          "
                        >

                          <FaLinkedin />

                          LinkedIn

                        </a>

                      )}

                    </div>

                  </div>

                </div>

              </section>

              {/* ================================= */}
              {/* STATS */}
              {/* ================================= */}

              <section className="
                grid
                grid-cols-1
                sm:grid-cols-3
                gap-4
                mt-6
              ">

                {/* POSTS */}

                <div className="
                  bg-zinc-900/70
                  border
                  border-zinc-800
                  rounded-2xl
                  p-5
                ">

                  <div className="
                    flex
                    items-center
                    justify-between
                  ">

                    <div>

                      <p className="
                        text-xs
                        text-zinc-500
                      ">
                        Total Posts
                      </p>

                      <h3 className="
                        text-2xl
                        font-bold
                        mt-2
                      ">
                        {posts.length}
                      </h3>

                    </div>

                    <div className="
                      w-11
                      h-11
                      rounded-xl
                      bg-violet-500/10
                      flex
                      items-center
                      justify-center
                      text-violet-400
                    ">

                      <FaFileAlt />

                    </div>

                  </div>

                </div>

                {/* LIKES */}

                <div className="
                  bg-zinc-900/70
                  border
                  border-zinc-800
                  rounded-2xl
                  p-5
                ">

                  <div className="
                    flex
                    items-center
                    justify-between
                  ">

                    <div>

                      <p className="
                        text-xs
                        text-zinc-500
                      ">
                        Total Likes
                      </p>

                      <h3 className="
                        text-2xl
                        font-bold
                        mt-2
                      ">
                        {totalLikes}
                      </h3>

                    </div>

                    <div className="
                      w-11
                      h-11
                      rounded-xl
                      bg-pink-500/10
                      flex
                      items-center
                      justify-center
                      text-pink-400
                    ">

                      <FaHeart />

                    </div>

                  </div>

                </div>

                {/* COMMENTS */}

                <div className="
                  bg-zinc-900/70
                  border
                  border-zinc-800
                  rounded-2xl
                  p-5
                ">

                  <div className="
                    flex
                    items-center
                    justify-between
                  ">

                    <div>

                      <p className="
                        text-xs
                        text-zinc-500
                      ">
                        Total Comments
                      </p>

                      <h3 className="
                        text-2xl
                        font-bold
                        mt-2
                      ">
                        {totalComments}
                      </h3>

                    </div>

                    <div className="
                      w-11
                      h-11
                      rounded-xl
                      bg-cyan-500/10
                      flex
                      items-center
                      justify-center
                      text-cyan-400
                    ">

                      <FaComment />

                    </div>

                  </div>

                </div>

              </section>

              {/* ================================= */}
              {/* POSTS */}
              {/* ================================= */}

              <section className="mt-8">

                <div className="mb-5">

                  <h2 className="
                    text-xl
                    font-bold
                  ">
                    My Activity
                  </h2>

                  <p className="
                    text-sm
                    text-zinc-600
                    mt-1
                  ">
                    Posts you've shared with the
                    DevHub+ community.
                  </p>

                </div>

                <div className="
                  max-w-3xl
                  space-y-5
                ">

                  {posts.length > 0 ? (

                    posts.map((post) => (

                      <Updatecard
                        key={post._id}
                        post={post}
                        refresh={getMyPosts}
                      />

                    ))

                  ) : (

                    <div className="
                      bg-zinc-900/50
                      border
                      border-zinc-800
                      rounded-2xl
                      py-16
                      text-center
                    ">

                      <div className="
                        w-14
                        h-14
                        mx-auto
                        rounded-2xl
                        bg-violet-500/10
                        flex
                        items-center
                        justify-center
                        text-violet-400
                      ">

                        <FaFileAlt />

                      </div>

                      <h3 className="
                        font-semibold
                        mt-4
                      ">
                        No posts yet
                      </h3>

                      <p className="
                        text-sm
                        text-zinc-600
                        mt-2
                      ">
                        Your posts will appear here.
                      </p>

                    </div>

                  )}

                </div>

              </section>

            </>

          )}

        </main>

      </div>

      {/* ================================= */}
      {/* EDIT PROFILE DRAWER */}
      {/* ================================= */}

      {openDrawer && (

        <div className="
          fixed
          inset-0
          z-[100]
          flex
          justify-end
        ">

          {/* OVERLAY */}

          <div
            className="
              absolute
              inset-0
              bg-black/70
              backdrop-blur-sm
            "
            onClick={() =>
              setOpenDrawer(false)
            }
          />

          {/* DRAWER */}

          <div className="
            relative
            w-full
            max-w-md
            h-full
            bg-zinc-900
            border-l
            border-zinc-800
            shadow-2xl
            overflow-y-auto
          ">

            {/* HEADER */}

            <div className="
              sticky
              top-0
              z-10
              flex
              items-center
              justify-between
              p-5
              bg-zinc-900/95
              backdrop-blur
              border-b
              border-zinc-800
            ">

              <div>

                <h2 className="
                  text-lg
                  font-bold
                ">
                  Edit Profile
                </h2>

                <p className="
                  text-xs
                  text-zinc-600
                  mt-1
                ">
                  Update your profile information
                </p>

              </div>

              <button
                onClick={() =>
                  setOpenDrawer(false)
                }
                className="
                  w-9
                  h-9
                  flex
                  items-center
                  justify-center
                  rounded-lg
                  text-zinc-500
                  hover:text-white
                  hover:bg-zinc-800
                "
              >

                <FaTimes />

              </button>

            </div>

            {/* DRAWER CONTENT */}

            <div className="p-6">

              {/* PROFILE IMAGE */}

              <div className="
                flex
                flex-col
                items-center
                mb-8
              ">

                <input
                  type="file"
                  id="profileUpload"
                  hidden
                  accept="image/*"
                  onChange={(e) =>
                    setEditProfile({
                      ...editProfile,
                      profile:
                        e.target.files[0],
                    })
                  }
                />

                <label
                  htmlFor="profileUpload"
                  className="
                    cursor-pointer
                    relative
                    group
                  "
                >

                  <img
                    src={
                      editProfile.profile instanceof
                      File
                        ? URL.createObjectURL(
                            editProfile.profile
                          )
                        : getProfileImage()
                    }
                    alt="Profile"
                    className="
                      w-28
                      h-28
                      rounded-2xl
                      object-cover
                      border-2
                      border-zinc-700
                    "
                  />

                  <div className="
                    absolute
                    inset-0
                    bg-black/60
                    rounded-2xl
                    opacity-0
                    group-hover:opacity-100
                    flex
                    flex-col
                    items-center
                    justify-center
                    transition
                  ">

                    <FaCamera />

                    <span className="
                      text-xs
                      mt-2
                    ">
                      Change Photo
                    </span>

                  </div>

                </label>

              </div>

              {/* FORM */}

              <div className="space-y-5">

                {/* NAME */}

                <div>

                  <label className="
                    block
                    text-xs
                    text-zinc-400
                    mb-2
                  ">
                    Name
                  </label>

                  <input
                    type="text"
                    value={editProfile.name}
                    onChange={(e) =>
                      setEditProfile({
                        ...editProfile,
                        name: e.target.value,
                      })
                    }
                    className="
                      w-full
                      bg-zinc-950
                      border
                      border-zinc-800
                      rounded-xl
                      p-3
                      text-sm
                      text-zinc-200
                      outline-none
                      focus:border-violet-500/50
                    "
                  />

                </div>

                {/* BIO */}

                <div>

                  <label className="
                    block
                    text-xs
                    text-zinc-400
                    mb-2
                  ">
                    Bio
                  </label>

                  <textarea
                    rows={4}
                    value={editProfile.bio}
                    onChange={(e) =>
                      setEditProfile({
                        ...editProfile,
                        bio: e.target.value,
                      })
                    }
                    className="
                      w-full
                      bg-zinc-950
                      border
                      border-zinc-800
                      rounded-xl
                      p-3
                      text-sm
                      text-zinc-200
                      resize-none
                      outline-none
                      focus:border-violet-500/50
                    "
                  />

                </div>

                {/* SKILLS */}

                <div>

                  <label className="
                    block
                    text-xs
                    text-zinc-400
                    mb-2
                  ">
                    Skills
                  </label>

                  <input
                    type="text"
                    value={editProfile.skills}
                    onChange={(e) =>
                      setEditProfile({
                        ...editProfile,
                        skills: e.target.value,
                      })
                    }
                    placeholder="React, Node.js, MongoDB"
                    className="
                      w-full
                      bg-zinc-950
                      border
                      border-zinc-800
                      rounded-xl
                      p-3
                      text-sm
                      text-zinc-200
                      outline-none
                      focus:border-violet-500/50
                    "
                  />

                  <p className="
                    text-[10px]
                    text-zinc-700
                    mt-2
                  ">
                    Separate skills using commas.
                  </p>

                </div>

                {/* LOCATION */}

                <div>

                  <label className="
                    block
                    text-xs
                    text-zinc-400
                    mb-2
                  ">
                    Location
                  </label>

                  <input
                    type="text"
                    value={editProfile.location}
                    onChange={(e) =>
                      setEditProfile({
                        ...editProfile,
                        location:
                          e.target.value,
                      })
                    }
                    className="
                      w-full
                      bg-zinc-950
                      border
                      border-zinc-800
                      rounded-xl
                      p-3
                      text-sm
                      text-zinc-200
                      outline-none
                      focus:border-violet-500/50
                    "
                  />

                </div>

                {/* GITHUB */}

                <div>

                  <label className="
                    block
                    text-xs
                    text-zinc-400
                    mb-2
                  ">
                    GitHub
                  </label>

                  <input
                    type="text"
                    value={editProfile.github}
                    onChange={(e) =>
                      setEditProfile({
                        ...editProfile,
                        github:
                          e.target.value,
                      })
                    }
                    placeholder="GitHub profile URL"
                    className="
                      w-full
                      bg-zinc-950
                      border
                      border-zinc-800
                      rounded-xl
                      p-3
                      text-sm
                      text-zinc-200
                      outline-none
                      focus:border-violet-500/50
                    "
                  />

                </div>

                {/* LINKEDIN */}

                <div>

                  <label className="
                    block
                    text-xs
                    text-zinc-400
                    mb-2
                  ">
                    LinkedIn
                  </label>

                  <input
                    type="text"
                    value={editProfile.linkedin}
                    onChange={(e) =>
                      setEditProfile({
                        ...editProfile,
                        linkedin:
                          e.target.value,
                      })
                    }
                    placeholder="LinkedIn profile URL"
                    className="
                      w-full
                      bg-zinc-950
                      border
                      border-zinc-800
                      rounded-xl
                      p-3
                      text-sm
                      text-zinc-200
                      outline-none
                      focus:border-violet-500/50
                    "
                  />

                </div>

              </div>

              {/* SAVE */}

              <button
                onClick={handleUpdateProfile}
                disabled={updating}
                className="
                  w-full
                  mt-7
                  flex
                  items-center
                  justify-center
                  gap-2
                  py-3
                  rounded-xl
                  bg-violet-600
                  hover:bg-violet-500
                  disabled:bg-zinc-800
                  disabled:text-zinc-600
                  text-sm
                  font-medium
                  transition
                "
              >

                {updating ? (

                  <>
                    <span className="
                      w-4
                      h-4
                      border-2
                      border-zinc-500
                      border-t-white
                      rounded-full
                      animate-spin
                    " />

                    Saving...
                  </>

                ) : (

                  <>
                    <FaSave />

                    Save Changes
                  </>

                )}

              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default ViewProfile;