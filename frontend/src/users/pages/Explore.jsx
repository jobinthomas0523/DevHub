import React, { useEffect, useMemo, useState } from "react";
import Header from "../../components/Header";
import Sidebar from "../components/Siderbar";

import {
  Search,
  SlidersHorizontal,
  Star,
  BriefcaseBusiness,
  IndianRupee,
  X,
  Send,
  UserRoundCheck,
  Sparkles,
  Eye,
} from "lucide-react";

import {
  getExpertsAPI,
  createHireRequestAPI,
} from "../../services/allAPIs";

function ExploreExperts() {
  const [experts, setExperts] = useState([]);
  const [selectedExpert, setSelectedExpert] = useState(null);

  // MODALS
  const [openViewModal, setOpenViewModal] = useState(false);
  const [openHireModal, setOpenHireModal] = useState(false);

  // FILTERS
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSkill, setSelectedSkill] = useState("All Skills");

  // HIRE REQUEST
  const [requestData, setRequestData] = useState({
    title: "",
    description: "",
    budget: "",
    deadline: "",
  });

  // FETCH EXPERTS
  const getExperts = async () => {
    const res = await getExpertsAPI();

    if (res.status === 200) {
      setExperts(res.data);
    } else {
      console.log(res);
    }
  };

  useEffect(() => {
    getExperts();
  }, []);

  // GET UNIQUE SKILLS
  const availableSkills = useMemo(() => {
    const skills = experts.flatMap((expert) => expert.skills || []);

    return ["All Skills", ...new Set(skills)];
  }, [experts]);

  // FILTER EXPERTS
  const filteredExperts = useMemo(() => {
    return experts.filter((expert) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        expert.name?.toLowerCase().includes(search) ||
        expert.skills?.some((skill) =>
          skill.toLowerCase().includes(search)
        );

      const matchesSkill =
        selectedSkill === "All Skills" ||
        expert.skills?.includes(selectedSkill);

      return matchesSearch && matchesSkill;
    });
  }, [experts, searchTerm, selectedSkill]);

  // VIEW EXPERT
  const handleView = (expert) => {
    setSelectedExpert(expert);
    setOpenViewModal(true);
  };

  // OPEN HIRE
  const handleHireOpen = (expert) => {
    setSelectedExpert(expert);
    setOpenHireModal(true);
  };

  // SEND HIRE REQUEST
  const handleHireRequest = async () => {
    if (!selectedExpert) return;

    const body = {
      expert: selectedExpert._id,
      title: requestData.title,
      description: requestData.description,
      budget: requestData.budget,
      deadline: requestData.deadline,
    };

    const res = await createHireRequestAPI(body);

    if (res.status === 201) {
      alert("Hire request sent successfully 🚀");

      setOpenHireModal(false);

      setRequestData({
        title: "",
        description: "",
        budget: "",
        deadline: "",
      });
    } else {
      console.log(res);
    }
  };

  // PROFILE IMAGE
  const getProfileImage = (expert) => {
    return expert?.profile
      ? `http://localhost:3000${expert.profile}`
      : "https://i.pravatar.cc/150";
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-white">
      <Header />

      {/* BACKGROUND GLOW */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-200px] left-[25%] w-[500px] h-[500px] bg-violet-600/10 blur-[150px] rounded-full" />

        <div className="absolute bottom-[-200px] right-[10%] w-[500px] h-[500px] bg-cyan-500/5 blur-[150px] rounded-full" />
      </div>

      {/* MAIN LAYOUT */}
      <div className="relative grid grid-cols-12 gap-6 pt-24 px-4 lg:px-6 max-w-[1600px] mx-auto">

        {/* SIDEBAR */}
        <aside className="hidden lg:block lg:col-span-2">
          <div className="sticky top-24">
            <Sidebar />
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className="col-span-12 lg:col-span-10 pb-12">

          {/* PAGE HEADER */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles
                size={18}
                className="text-violet-400"
              />

              <span className="text-sm font-medium text-violet-400">
                DEVHUB+ EXPERT NETWORK
              </span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight">
              Explore Experts
            </h1>

            <p className="text-zinc-500 mt-2 max-w-2xl">
              Connect with experienced developers, discover specialized
              skills, and find the right expert for your next project.
            </p>
          </div>

          {/* SEARCH & FILTER */}
          <div className="bg-zinc-900/70 border border-zinc-800 rounded-2xl p-4 mb-7">
            <div className="flex flex-col md:flex-row gap-3">

              {/* SEARCH */}
              <div className="relative flex-1">
                <Search
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
                />

                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) =>
                    setSearchTerm(e.target.value)
                  }
                  placeholder="Search experts or skills..."
                  className="
                    w-full
                    bg-zinc-950
                    border border-zinc-800
                    rounded-xl
                    py-3
                    pl-11
                    pr-4
                    text-sm
                    text-zinc-200
                    placeholder:text-zinc-600
                    outline-none
                    focus:border-violet-500/50
                    focus:ring-2
                    focus:ring-violet-500/10
                    transition
                  "
                />
              </div>

              {/* SKILL FILTER */}
              <div className="relative md:w-56">
                <SlidersHorizontal
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none"
                />

                <select
                  value={selectedSkill}
                  onChange={(e) =>
                    setSelectedSkill(e.target.value)
                  }
                  className="
                    w-full
                    appearance-none
                    bg-zinc-950
                    border border-zinc-800
                    rounded-xl
                    py-3
                    pl-11
                    pr-4
                    text-sm
                    text-zinc-300
                    outline-none
                    focus:border-violet-500/50
                  "
                >
                  {availableSkills.map((skill) => (
                    <option key={skill} value={skill}>
                      {skill}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* RESULTS INFO */}
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="font-semibold text-zinc-200">
                Available Experts
              </h2>

              <p className="text-xs text-zinc-600 mt-1">
                {filteredExperts.length}{" "}
                {filteredExperts.length === 1
                  ? "expert"
                  : "experts"}{" "}
                found
              </p>
            </div>
          </div>

          {/* EXPERT GRID */}
          {filteredExperts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

              {filteredExperts.map((expert) => (
                <div
                  key={expert._id}
                  className="
                    group
                    bg-zinc-900/70
                    border border-zinc-800
                    rounded-2xl
                    p-5
                    hover:border-violet-500/30
                    hover:-translate-y-1
                    transition-all
                    duration-300
                  "
                >

                  {/* PROFILE */}
                  <div className="flex items-start justify-between">

                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <img
                          src={getProfileImage(expert)}
                          alt={expert.name}
                          className="w-14 h-14 rounded-xl object-cover ring-1 ring-zinc-700"
                        />

                        <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-[3px] border-zinc-900" />
                      </div>

                      <div>
                        <h3 className="font-semibold text-zinc-100">
                          {expert.name}
                        </h3>

                        <div className="flex items-center gap-1.5 mt-1">
                          <UserRoundCheck
                            size={13}
                            className="text-violet-400"
                          />

                          <span className="text-xs text-violet-400">
                            Verified Expert
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* RATING */}
                    <div className="flex items-center gap-1 bg-zinc-800/70 px-2 py-1 rounded-lg">
                      <Star
                        size={13}
                        className="text-amber-400"
                        fill="currentColor"
                      />

                      <span className="text-xs font-medium">
                        {expert.rating || 0}
                      </span>
                    </div>
                  </div>

                  {/* SKILLS */}
                  <div className="flex flex-wrap gap-2 mt-5 min-h-[56px]">
                    {expert.skills?.length > 0 ? (
                      expert.skills
                        .slice(0, 4)
                        .map((skill, index) => (
                          <span
                            key={index}
                            className="
                              h-fit
                              px-2.5 py-1
                              rounded-lg
                              bg-violet-500/10
                              border border-violet-500/10
                              text-violet-400
                              text-xs
                            "
                          >
                            {skill}
                          </span>
                        ))
                    ) : (
                      <span className="text-xs text-zinc-600">
                        No skills added
                      </span>
                    )}
                  </div>

                  {/* STATS */}
                  <div className="grid grid-cols-2 gap-3 mt-5">

                    <div className="bg-zinc-950/60 rounded-xl p-3">
                      <div className="flex items-center gap-2 text-zinc-500">
                        <BriefcaseBusiness size={14} />

                        <span className="text-[11px]">
                          Completed
                        </span>
                      </div>

                      <p className="font-semibold text-sm mt-1.5">
                        {expert.completedJobs || 0} Jobs
                      </p>
                    </div>

                    <div className="bg-zinc-950/60 rounded-xl p-3">
                      <div className="flex items-center gap-1 text-zinc-500">
                        <IndianRupee size={14} />

                        <span className="text-[11px]">
                          Hourly Rate
                        </span>
                      </div>

                      <p className="font-semibold text-sm mt-1.5">
                        ₹{expert.hourlyRate || 0}/hr
                      </p>
                    </div>

                  </div>

                  {/* ACTIONS */}
                  <div className="grid grid-cols-2 gap-3 mt-5">

                    <button
                      onClick={() => handleView(expert)}
                      className="
                        flex items-center
                        justify-center
                        gap-2
                        py-2.5
                        rounded-xl
                        border border-zinc-700
                        text-sm
                        text-zinc-300
                        hover:bg-zinc-800
                        hover:text-white
                        transition
                      "
                    >
                      <Eye size={16} />
                      View
                    </button>

                    <button
                      onClick={() =>
                        handleHireOpen(expert)
                      }
                      className="
                        flex items-center
                        justify-center
                        gap-2
                        py-2.5
                        rounded-xl
                        bg-violet-600
                        hover:bg-violet-500
                        text-sm
                        font-medium
                        text-white
                        transition
                      "
                    >
                      <Send size={15} />
                      Hire
                    </button>

                  </div>

                </div>
              ))}

            </div>
          ) : (
            /* EMPTY STATE */
            <div className="border border-zinc-800 bg-zinc-900/50 rounded-2xl py-20 text-center">
              <Search
                size={30}
                className="mx-auto text-zinc-700"
              />

              <h3 className="font-semibold mt-4">
                No experts found
              </h3>

              <p className="text-sm text-zinc-600 mt-2">
                Try changing your search or skill filter.
              </p>
            </div>
          )}

        </main>
      </div>

      {/* VIEW EXPERT MODAL */}
      {openViewModal && selectedExpert && (
        <div
          className="
            fixed inset-0
            z-[100]
            bg-black/70
            backdrop-blur-sm
            flex items-center
            justify-center
            p-4
          "
          onClick={() => setOpenViewModal(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="
              relative
              w-full
              max-w-lg
              bg-zinc-900
              border border-zinc-800
              rounded-2xl
              shadow-2xl
              p-6
            "
          >

            {/* CLOSE */}
            <button
              onClick={() =>
                setOpenViewModal(false)
              }
              className="
                absolute
                top-4 right-4
                w-9 h-9
                flex items-center
                justify-center
                rounded-lg
                text-zinc-500
                hover:text-white
                hover:bg-zinc-800
                transition
              "
            >
              <X size={19} />
            </button>

            {/* PROFILE */}
            <div className="flex items-center gap-4">
              <img
                src={getProfileImage(selectedExpert)}
                alt={selectedExpert.name}
                className="w-20 h-20 rounded-2xl object-cover ring-1 ring-zinc-700"
              />

              <div>
                <h2 className="text-xl font-bold">
                  {selectedExpert.name}
                </h2>

                <div className="flex items-center gap-2 mt-2">
                  <UserRoundCheck
                    size={15}
                    className="text-violet-400"
                  />

                  <span className="text-sm text-violet-400">
                    Verified Expert
                  </span>
                </div>
              </div>
            </div>

            {/* STATS */}
            <div className="grid grid-cols-3 gap-3 mt-6">
              <div className="bg-zinc-950 rounded-xl p-3 text-center">
                <p className="font-semibold">
                  {selectedExpert.rating || 0}
                </p>
                <p className="text-[11px] text-zinc-600 mt-1">
                  Rating
                </p>
              </div>

              <div className="bg-zinc-950 rounded-xl p-3 text-center">
                <p className="font-semibold">
                  {selectedExpert.completedJobs || 0}
                </p>
                <p className="text-[11px] text-zinc-600 mt-1">
                  Jobs
                </p>
              </div>

              <div className="bg-zinc-950 rounded-xl p-3 text-center">
                <p className="font-semibold">
                  ₹{selectedExpert.hourlyRate || 0}
                </p>
                <p className="text-[11px] text-zinc-600 mt-1">
                  Per Hour
                </p>
              </div>
            </div>

            {/* BIO */}
            <div className="mt-6">
              <h3 className="text-sm font-semibold">
                About
              </h3>

              <p className="text-sm text-zinc-500 leading-6 mt-2">
                {selectedExpert.bio ||
                  "This expert hasn't added a bio yet."}
              </p>
            </div>

            {/* SKILLS */}
            <div className="mt-6">
              <h3 className="text-sm font-semibold">
                Skills
              </h3>

              <div className="flex flex-wrap gap-2 mt-3">
                {selectedExpert.skills?.map(
                  (skill, index) => (
                    <span
                      key={index}
                      className="
                        px-3 py-1.5
                        rounded-lg
                        bg-violet-500/10
                        text-violet-400
                        text-xs
                      "
                    >
                      {skill}
                    </span>
                  )
                )}
              </div>
            </div>

            {/* HIRE BUTTON */}
            <button
              onClick={() => {
                setOpenViewModal(false);
                handleHireOpen(selectedExpert);
              }}
              className="
                w-full
                mt-7
                py-3
                rounded-xl
                bg-violet-600
                hover:bg-violet-500
                text-sm
                font-medium
                transition
              "
            >
              Hire {selectedExpert.name}
            </button>

          </div>
        </div>
      )}

      {/* HIRE MODAL */}
      {openHireModal && selectedExpert && (
        <div
          className="
            fixed inset-0
            z-[100]
            bg-black/70
            backdrop-blur-sm
            flex items-center
            justify-center
            p-4
          "
          onClick={() => setOpenHireModal(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="
              relative
              w-full
              max-w-lg
              bg-zinc-900
              border border-zinc-800
              rounded-2xl
              shadow-2xl
              p-6
              max-h-[90vh]
              overflow-y-auto
            "
          >

            {/* CLOSE */}
            <button
              onClick={() =>
                setOpenHireModal(false)
              }
              className="
                absolute
                top-4 right-4
                w-9 h-9
                flex items-center
                justify-center
                rounded-lg
                text-zinc-500
                hover:text-white
                hover:bg-zinc-800
                transition
              "
            >
              <X size={19} />
            </button>

            <h2 className="text-xl font-bold">
              Hire Expert
            </h2>

            <p className="text-sm text-zinc-500 mt-1">
              Send a project request to this expert.
            </p>

            {/* EXPERT INFO */}
            <div className="flex items-center gap-3 mt-6 p-3 bg-zinc-950 rounded-xl">
              <img
                src={getProfileImage(selectedExpert)}
                alt={selectedExpert.name}
                className="w-11 h-11 rounded-xl object-cover"
              />

              <div>
                <h3 className="text-sm font-semibold">
                  {selectedExpert.name}
                </h3>

                <p className="text-xs text-violet-400 mt-1">
                  Verified Expert
                </p>
              </div>
            </div>

            {/* FORM */}
            <div className="space-y-4 mt-6">

              <div>
                <label className="text-xs text-zinc-500">
                  Project Title
                </label>

                <input
                  type="text"
                  placeholder="e.g. Build a React dashboard"
                  value={requestData.title}
                  onChange={(e) =>
                    setRequestData({
                      ...requestData,
                      title: e.target.value,
                    })
                  }
                  className="
                    w-full
                    mt-2
                    bg-zinc-950
                    border border-zinc-800
                    rounded-xl
                    p-3
                    text-sm
                    outline-none
                    focus:border-violet-500/50
                  "
                />
              </div>

              <div>
                <label className="text-xs text-zinc-500">
                  Project Description
                </label>

                <textarea
                  rows={4}
                  placeholder="Describe your project and requirements..."
                  value={requestData.description}
                  onChange={(e) =>
                    setRequestData({
                      ...requestData,
                      description: e.target.value,
                    })
                  }
                  className="
                    w-full
                    mt-2
                    bg-zinc-950
                    border border-zinc-800
                    rounded-xl
                    p-3
                    text-sm
                    resize-none
                    outline-none
                    focus:border-violet-500/50
                  "
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <div>
                  <label className="text-xs text-zinc-500">
                    Budget
                  </label>

                  <input
                    type="number"
                    placeholder="₹ Budget"
                    value={requestData.budget}
                    onChange={(e) =>
                      setRequestData({
                        ...requestData,
                        budget: e.target.value,
                      })
                    }
                    className="
                      w-full
                      mt-2
                      bg-zinc-950
                      border border-zinc-800
                      rounded-xl
                      p-3
                      text-sm
                      outline-none
                      focus:border-violet-500/50
                    "
                  />
                </div>

                <div>
                  <label className="text-xs text-zinc-500">
                    Deadline
                  </label>

                  <input
                    type="text"
                    placeholder="e.g. 2 weeks"
                    value={requestData.deadline}
                    onChange={(e) =>
                      setRequestData({
                        ...requestData,
                        deadline: e.target.value,
                      })
                    }
                    className="
                      w-full
                      mt-2
                      bg-zinc-950
                      border border-zinc-800
                      rounded-xl
                      p-3
                      text-sm
                      outline-none
                      focus:border-violet-500/50
                    "
                  />
                </div>

              </div>

              {/* SUBMIT */}
              <button
                onClick={handleHireRequest}
                disabled={
                  !requestData.title.trim() ||
                  !requestData.description.trim()
                }
                className="
                  w-full
                  flex items-center
                  justify-center
                  gap-2
                  py-3
                  rounded-xl
                  bg-violet-600
                  hover:bg-violet-500
                  disabled:bg-zinc-800
                  disabled:text-zinc-600
                  disabled:cursor-not-allowed
                  text-sm
                  font-medium
                  transition
                "
              >
                <Send size={16} />
                Send Hire Request
              </button>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default ExploreExperts;