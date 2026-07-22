import React, { useEffect, useMemo, useState } from "react";
import {
  Search,
  FolderKanban,
  CalendarDays,
  IndianRupee,
  UserRound,
  Clock3,
  CheckCircle2,
  CircleDot,
  Sparkles,
} from "lucide-react";

import Header from "../../components/Header";
import Sidebar from "../components/Siderbar";
import { getUserProjectsAPI } from "../../services/allAPIs";

function ViewProject() {
  const [projects, setProjects] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");

  const getProjects = async () => {
    try {
      const res = await getUserProjectsAPI();

      if (res.status === 200) {
        setProjects(res.data);
      } else {
        console.log("Get projects error:", res);
      }
    } catch (error) {
      console.log("Get projects error:", error);
    }
  };

  useEffect(() => {
    getProjects();
  }, []);

  // Search and status filter
  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        project?.title?.toLowerCase().includes(search) ||
        project?.description?.toLowerCase().includes(search);

      const matchesStatus =
        selectedStatus === "All" ||
        project?.status?.toLowerCase() ===
          selectedStatus.toLowerCase();

      return matchesSearch && matchesStatus;
    });
  }, [projects, searchTerm, selectedStatus]);

  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "completed":
        return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";

      case "in progress":
      case "active":
        return "bg-violet-500/10 text-violet-400 border-violet-500/20";

      case "pending":
        return "bg-amber-500/10 text-amber-400 border-amber-500/20";

      default:
        return "bg-zinc-800 text-zinc-400 border-zinc-700";
    }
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

        {/* MAIN */}
        <main className="col-span-12 lg:col-span-10 pb-12">

          {/* PAGE HEADER */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles
                size={18}
                className="text-violet-400"
              />

              <span className="text-sm font-medium text-violet-400">
                DEVHUB+ WORKSPACE
              </span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight">
              My Projects
            </h1>

            <p className="text-zinc-500 mt-2 max-w-2xl">
              Track your active projects, monitor progress, and
              collaborate with experts.
            </p>
          </div>

          {/* PROJECT STATS */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-7">

            <div className="bg-zinc-900/70 border border-zinc-800 rounded-2xl p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-zinc-500">
                    Total Projects
                  </p>

                  <h3 className="text-2xl font-bold mt-2">
                    {projects.length}
                  </h3>
                </div>

                <div className="w-11 h-11 bg-violet-500/10 rounded-xl flex items-center justify-center">
                  <FolderKanban
                    size={20}
                    className="text-violet-400"
                  />
                </div>
              </div>
            </div>

            <div className="bg-zinc-900/70 border border-zinc-800 rounded-2xl p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-zinc-500">
                    Active
                  </p>

                  <h3 className="text-2xl font-bold mt-2">
                    {
                      projects.filter(
                        (project) =>
                          project?.status?.toLowerCase() ===
                            "active" ||
                          project?.status?.toLowerCase() ===
                            "in progress"
                      ).length
                    }
                  </h3>
                </div>

                <div className="w-11 h-11 bg-cyan-500/10 rounded-xl flex items-center justify-center">
                  <CircleDot
                    size={20}
                    className="text-cyan-400"
                  />
                </div>
              </div>
            </div>

            <div className="bg-zinc-900/70 border border-zinc-800 rounded-2xl p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-zinc-500">
                    Completed
                  </p>

                  <h3 className="text-2xl font-bold mt-2">
                    {
                      projects.filter(
                        (project) =>
                          project?.status?.toLowerCase() ===
                          "completed"
                      ).length
                    }
                  </h3>
                </div>

                <div className="w-11 h-11 bg-emerald-500/10 rounded-xl flex items-center justify-center">
                  <CheckCircle2
                    size={20}
                    className="text-emerald-400"
                  />
                </div>
              </div>
            </div>

          </div>

          {/* SEARCH & FILTER */}
          <div className="bg-zinc-900/70 border border-zinc-800 rounded-2xl p-4 mb-6">
            <div className="flex flex-col sm:flex-row gap-3">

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
                  placeholder="Search your projects..."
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
                  "
                />
              </div>

              {/* STATUS */}
              <select
                value={selectedStatus}
                onChange={(e) =>
                  setSelectedStatus(e.target.value)
                }
                className="
                  sm:w-48
                  bg-zinc-950
                  border border-zinc-800
                  rounded-xl
                  px-4 py-3
                  text-sm
                  text-zinc-300
                  outline-none
                  focus:border-violet-500/50
                "
              >
                <option value="All">
                  All Projects
                </option>

                <option value="Pending">
                  Pending
                </option>

                <option value="In Progress">
                  In Progress
                </option>

                <option value="Completed">
                  Completed
                </option>
              </select>

            </div>
          </div>

          {/* PROJECT GRID */}
          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">

              {filteredProjects.map((project) => (
                <div
                  key={project._id}
                  className="
                    bg-zinc-900/70
                    border border-zinc-800
                    rounded-2xl
                    p-5
                    hover:border-violet-500/30
                    transition-all
                    duration-300
                  "
                >

                  {/* TOP */}
                  <div className="flex items-start justify-between gap-4">

                    <div className="flex items-start gap-3">
                      <div className="w-11 h-11 flex-shrink-0 rounded-xl bg-violet-500/10 flex items-center justify-center">
                        <FolderKanban
                          size={20}
                          className="text-violet-400"
                        />
                      </div>

                      <div>
                        <h3 className="font-semibold text-zinc-100">
                          {project.title ||
                            "Untitled Project"}
                        </h3>

                        <p className="text-xs text-zinc-600 mt-1">
                          Project ID:{" "}
                          {project._id?.slice(-6)}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`
                        px-2.5 py-1
                        border
                        rounded-full
                        text-[11px]
                        whitespace-nowrap
                        ${getStatusStyle(project.status)}
                      `}
                    >
                      {project.status || "Pending"}
                    </span>

                  </div>

                  {/* DESCRIPTION */}
                  <p className="text-sm text-zinc-500 leading-6 mt-5 line-clamp-2">
                    {project.description ||
                      "No project description available."}
                  </p>

                  {/* DETAILS */}
                  <div className="grid grid-cols-2 gap-3 mt-5">

                    {/* EXPERT */}
                    <div className="bg-zinc-950/60 rounded-xl p-3">
                      <div className="flex items-center gap-2 text-zinc-600">
                        <UserRound size={14} />

                        <span className="text-[11px]">
                          Expert
                        </span>
                      </div>

                      <p className="text-sm font-medium text-zinc-300 mt-2 truncate">
                        {project?.expert?.name ||
                          "Not assigned"}
                      </p>
                    </div>

                    {/* BUDGET */}
                    <div className="bg-zinc-950/60 rounded-xl p-3">
                      <div className="flex items-center gap-1 text-zinc-600">
                        <IndianRupee size={14} />

                        <span className="text-[11px]">
                          Budget
                        </span>
                      </div>

                      <p className="text-sm font-medium text-zinc-300 mt-2">
                        ₹{project.budget || 0}
                      </p>
                    </div>

                  </div>

                  {/* DEADLINE */}
                  <div className="flex items-center gap-2 mt-5 text-xs text-zinc-500">
                    <CalendarDays size={15} />

                    <span>
                      Deadline:{" "}
                      {project.deadline || "Not specified"}
                    </span>
                  </div>

                  {/* PROGRESS */}
                  <div className="mt-5">

                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Clock3
                          size={14}
                          className="text-zinc-500"
                        />

                        <span className="text-xs text-zinc-500">
                          Project Progress
                        </span>
                      </div>

                      <span className="text-xs font-medium text-violet-400">
                        {project.progress || 0}%
                      </span>
                    </div>

                    <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-violet-600 to-indigo-500 rounded-full transition-all"
                        style={{
                          width: `${
                            project.progress || 0
                          }%`,
                        }}
                      />
                    </div>

                  </div>

                </div>
              ))}

            </div>
          ) : (
            /* EMPTY STATE */
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl py-20 px-6 text-center">

              <div className="w-14 h-14 mx-auto rounded-2xl bg-violet-500/10 flex items-center justify-center">
                <FolderKanban
                  size={25}
                  className="text-violet-400"
                />
              </div>

              <h3 className="font-semibold mt-4">
                No projects found
              </h3>

              <p className="text-sm text-zinc-600 mt-2 max-w-sm mx-auto">
                Your projects will appear here after an expert
                hire request becomes a project.
              </p>

            </div>
          )}

        </main>
      </div>
    </div>
  );
}

export default ViewProject;