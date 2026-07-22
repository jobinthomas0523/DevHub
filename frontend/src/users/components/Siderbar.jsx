import React from "react";
import { NavLink } from "react-router-dom";
import {
  Home,
  FileText,
  Compass,
  MessageCircle,
  User,
  FolderKanban,
  Bell,
  Bookmark,
  Crown,
  Settings,
  Code2,
} from "lucide-react";

function Siderbar() {
  const mainLinks = [
    {
      name: "Home",
      path: "/dashboard",
      icon: Home,
    },
    {
      name: "Explore",
      path: "/explore",
      icon: Compass,
    },
    {
      name: "My Posts",
      path: "/myposts",
      icon: FileText,
    },
    {
      name: "Projects",
      path: "/projects",
      icon: FolderKanban,
    },
    {
      name: "Messages",
      path: "/chat",
      icon: MessageCircle,
    },
    {
      name: "Notifications",
      path: "/notifications",
      icon: Bell,
    },
  ];

  const secondaryLinks = [
    {
      name: "Saved",
      path: "/saved",
      icon: Bookmark,
    },
    {
      name: "Premium",
      path: "/premium",
      icon: Crown,
    },
  ];

  const bottomLinks = [
    {
      name: "Profile",
      path: "/profile/1",
      icon: User,
    },
    {
      name: "Settings",
      path: "/settings",
      icon: Settings,
    },
  ];

  const renderLink = (item) => {
    const Icon = item.icon;

    return (
      <NavLink
        key={item.name}
        to={item.path}
        className={({ isActive }) =>
          `group flex items-center gap-3 px-3 py-2.5 rounded-xl
          text-sm font-medium transition-all duration-200
          ${
            isActive
              ? "bg-violet-500/15 text-violet-400"
              : "text-zinc-400 hover:text-white hover:bg-zinc-800/70"
          }`
        }
      >
        {({ isActive }) => (
          <>
            <div
              className={`flex items-center justify-center w-8 h-8 rounded-lg transition
              ${
                isActive
                  ? "bg-violet-500/15"
                  : "group-hover:bg-zinc-800"
              }`}
            >
              <Icon size={18} strokeWidth={2} />
            </div>

            <span>{item.name}</span>

            {isActive && (
              <div className="ml-auto w-1.5 h-1.5 rounded-full bg-violet-400" />
            )}
          </>
        )}
      </NavLink>
    );
  };

  return (
    <aside className="w-full">
      <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-2xl p-3 backdrop-blur-xl">

        {/* BRAND */}
        <div className="flex items-center gap-3 px-3 py-3 mb-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/10">
            <Code2 size={20} className="text-white" />
          </div>

          <div>
            <h2 className="font-bold text-white leading-none">
              DevHub
              <span className="text-violet-400">+</span>
            </h2>

            <span className="text-[10px] uppercase tracking-[0.15em] text-zinc-600">
              Developer Community
            </span>
          </div>
        </div>

        {/* MAIN NAVIGATION */}
        <nav className="space-y-1">
          {mainLinks.map(renderLink)}
        </nav>

        {/* DIVIDER */}
        <div className="h-px bg-zinc-800 my-4" />

        {/* SECONDARY NAVIGATION */}
        <nav className="space-y-1">
          {secondaryLinks.map(renderLink)}
        </nav>

        {/* PREMIUM CARD */}
        <div className="mt-4 p-4 rounded-xl bg-gradient-to-br from-violet-600/15 to-indigo-600/5 border border-violet-500/20">
          <div className="flex items-center gap-2 mb-2">
            <Crown size={16} className="text-violet-400" />

            <span className="text-sm font-semibold text-white">
              DevHub+ Pro
            </span>
          </div>

          <p className="text-xs text-zinc-500 leading-relaxed">
            Unlock premium tools and grow your developer network.
          </p>

          <NavLink
            to="/premium"
            className="block mt-3 text-center py-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white transition"
          >
            Upgrade
          </NavLink>
        </div>

        {/* DIVIDER */}
        <div className="h-px bg-zinc-800 my-4" />

        {/* BOTTOM NAVIGATION */}
        <nav className="space-y-1">
          {bottomLinks.map(renderLink)}
        </nav>

      </div>
    </aside>
  );
}

export default Siderbar;