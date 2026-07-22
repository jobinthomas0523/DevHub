import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  Bell,
  MessageCircle,
  ChevronDown,
  User,
  Settings,
  LogOut,
  Code2,
  Menu,
} from "lucide-react";

function Header() {
  const [profileOpen, setProfileOpen] = useState(false);
  const navigate = useNavigate();

  // Replace later with logged-in user data
  const user = {
    name: "Jobin Thomas",
    role: "Developer",
    avatar:
      "https://flowbite.com/docs/images/people/profile-picture-5.jpg",
  };

  const handleLogout = () => {
    // Add your existing logout logic here
    console.log("Logout");
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-[#09090B]/90 backdrop-blur-xl border-b border-zinc-800/80">
      <div className="h-full max-w-[1600px] mx-auto px-4 lg:px-6 flex items-center">

        {/* LEFT - LOGO */}
        <div className="flex items-center gap-3 lg:w-[16.666%]">
          
          {/* MOBILE MENU */}
          <button className="lg:hidden w-9 h-9 flex items-center justify-center rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition">
            <Menu size={20} />
          </button>

          <Link
            to="/dashboard"
            className="flex items-center gap-2.5"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/10">
              <Code2 size={20} className="text-white" />
            </div>

            <div className="hidden sm:block">
              <h1 className="text-lg font-bold text-white leading-none">
                DevHub
                <span className="text-violet-400">+</span>
              </h1>
            </div>
          </Link>
        </div>

        {/* CENTER - SEARCH */}
        <div className="flex-1 flex justify-center px-4">
          <div className="relative w-full max-w-xl">
            <Search
              size={17}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500"
            />

            <input
              type="text"
              placeholder="Search developers, projects, posts..."
              className="
                w-full
                bg-zinc-900
                border border-zinc-800
                rounded-xl
                py-2.5
                pl-10
                pr-4
                text-sm
                text-white
                placeholder:text-zinc-600
                outline-none
                focus:border-violet-500/60
                focus:ring-2
                focus:ring-violet-500/10
                transition
              "
            />

            <div className="hidden md:flex absolute right-3 top-1/2 -translate-y-1/2 items-center">
              <span className="text-[10px] text-zinc-600 border border-zinc-700 rounded-md px-1.5 py-0.5">
                CTRL K
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT ACTIONS */}
        <div className="flex items-center justify-end gap-2">

          {/* MESSAGES */}
          <button
            onClick={() => navigate("/chat")}
            className="
              hidden sm:flex
              relative
              w-10 h-10
              items-center justify-center
              rounded-xl
              text-zinc-400
              hover:text-white
              hover:bg-zinc-800
              transition
            "
          >
            <MessageCircle size={19} />
          </button>

          {/* NOTIFICATIONS */}
          <button
            onClick={() => navigate("/notifications")}
            className="
              relative
              w-10 h-10
              flex items-center justify-center
              rounded-xl
              text-zinc-400
              hover:text-white
              hover:bg-zinc-800
              transition
            "
          >
            <Bell size={19} />

            {/* Notification indicator */}
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-violet-500 rounded-full border-2 border-[#09090B]" />
          </button>

          {/* DIVIDER */}
          <div className="hidden sm:block h-7 w-px bg-zinc-800 mx-1" />

          {/* PROFILE */}
          <div className="relative">
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="
                flex items-center
                gap-2.5
                p-1.5
                rounded-xl
                hover:bg-zinc-800/70
                transition
              "
            >
              <img
                src={user.avatar}
                alt={user.name}
                className="w-8 h-8 rounded-lg object-cover ring-1 ring-zinc-700"
              />

              <div className="hidden lg:block text-left">
                <p className="text-sm font-medium text-zinc-200 leading-tight">
                  {user.name}
                </p>

                <p className="text-[11px] text-zinc-500">
                  {user.role}
                </p>
              </div>

              <ChevronDown
                size={15}
                className={`
                  hidden lg:block
                  text-zinc-500
                  transition-transform
                  ${profileOpen ? "rotate-180" : ""}
                `}
              />
            </button>

            {/* PROFILE DROPDOWN */}
            {profileOpen && (
              <div
                className="
                  absolute
                  right-0
                  top-12
                  w-56
                  bg-zinc-900
                  border border-zinc-800
                  rounded-xl
                  shadow-2xl
                  shadow-black/40
                  overflow-hidden
                "
              >
                {/* USER INFO */}
                <div className="p-4 border-b border-zinc-800">
                  <p className="text-sm font-medium text-white">
                    {user.name}
                  </p>

                  <p className="text-xs text-zinc-500 mt-1">
                    {user.role}
                  </p>
                </div>

                {/* MENU */}
                <div className="p-2">
                  <Link
                    to="/profile/1"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-zinc-400 hover:text-white hover:bg-zinc-800 transition"
                  >
                    <User size={17} />
                    View Profile
                  </Link>

                  <Link
                    to="/settings"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-zinc-400 hover:text-white hover:bg-zinc-800 transition"
                  >
                    <Settings size={17} />
                    Settings
                  </Link>
                </div>

                {/* LOGOUT */}
                <div className="p-2 border-t border-zinc-800">
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-red-400 hover:bg-red-500/10 transition"
                  >
                    <LogOut size={17} />
                    Sign out
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </header>
  );
}

export default Header;