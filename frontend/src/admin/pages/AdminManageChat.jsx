import React from "react";
import AdminSidebar from "../components/AdminSidebar";
import Header from "../../components/Header";

function AdminManageChat() {

  return (

    <div className="bg-[#f4f7fb] h-screen overflow-hidden">

      {/* HEADER */}
      <Header />

      <div className="flex">

        {/* SIDEBAR */}
        <div className="w-72 fixed left-0 top-0 h-full">
          <AdminSidebar />
        </div>

        {/* MAIN CONTENT */}
        <div className="ml-72 mt-20 flex-1 flex h-[calc(100vh-80px)] p-6 gap-6">

          {/* LEFT SIDEBAR */}
          <div className="w-[340px] bg-white rounded-3xl shadow-md flex flex-col overflow-hidden">

            {/* TOP */}
            <div className="p-5 border-b">

              <h1 className="text-2xl font-bold text-gray-800">
                Manage Chats
              </h1>

              <p className="text-sm text-gray-500 mt-1">
                Monitor conversations and reports
              </p>

              {/* SEARCH */}
              <input
                type="text"
                placeholder="Search chats..."
                className="mt-5 w-full border border-gray-200 focus:ring-2 focus:ring-[#14b8a6] outline-none px-4 py-3 rounded-2xl"
              />

            </div>

            {/* CHAT LIST */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">

              {[1,2,3,4,5].map((item) => (

                <div
                  key={item}
                  className="bg-[#f8fafc] hover:bg-[#14b8a61a] transition rounded-2xl p-4 cursor-pointer border border-transparent hover:border-[#14b8a6]"
                >

                  <div className="flex justify-between items-start">

                    <div className="flex gap-3">

                      {/* AVATARS */}
                      <div className="flex -space-x-3">

                        <img
                          src="https://i.pravatar.cc/100?img=1"
                          className="w-12 h-12 rounded-full border-2 border-white"
                        />

                        <img
                          src="https://i.pravatar.cc/100?img=2"
                          className="w-12 h-12 rounded-full border-2 border-white"
                        />

                      </div>

                      {/* INFO */}
                      <div>

                        <h2 className="font-semibold text-gray-800">
                          Jobin ↔ Alex
                        </h2>

                        <p className="text-sm text-gray-500 mt-1 truncate w-40">
                          Bug fixed successfully 🚀
                        </p>

                      </div>

                    </div>

                    {/* STATUS */}
                    <div className="w-3 h-3 bg-green-500 rounded-full mt-2"></div>

                  </div>

                  {/* TIME */}
                  <p className="text-xs text-gray-400 mt-3">
                    2 mins ago
                  </p>

                </div>

              ))}

            </div>

          </div>

          {/* CHAT VIEW */}
          <div className="flex-1 bg-white rounded-3xl shadow-md flex flex-col overflow-hidden">

            {/* CHAT HEADER */}
            <div className="p-5 border-b flex justify-between items-center">

              <div className="flex items-center gap-4">

                <div className="flex -space-x-3">

                  <img
                    src="https://i.pravatar.cc/100?img=1"
                    className="w-14 h-14 rounded-full border-2 border-white"
                  />

                  <img
                    src="https://i.pravatar.cc/100?img=2"
                    className="w-14 h-14 rounded-full border-2 border-white"
                  />

                </div>

                <div>

                  <h1 className="text-xl font-bold text-gray-800">
                    Jobin ↔ Alex
                  </h1>

                  <p className="text-sm text-green-500">
                    Active Conversation
                  </p>

                </div>

              </div>

              {/* ACTIONS */}
              <div className="flex gap-3">

                <button className="bg-yellow-400 hover:bg-yellow-500 transition text-white px-4 py-2 rounded-xl">
                  Flag Chat
                </button>

                <button className="bg-red-500 hover:bg-red-600 transition text-white px-4 py-2 rounded-xl">
                  Delete Chat
                </button>

              </div>

            </div>

            {/* MESSAGES */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-[#f8fafc]">

              {/* LEFT MESSAGE */}
              <div className="flex items-start gap-3">

                <img
                  src="https://i.pravatar.cc/100?img=1"
                  className="w-10 h-10 rounded-full"
                />

                <div>

                  <div className="bg-white shadow-sm rounded-2xl px-5 py-3 max-w-md">

                    <p className="text-gray-700">
                      Hello 👋
                    </p>

                  </div>

                  <p className="text-xs text-gray-400 mt-2">
                    10:20 AM
                  </p>

                </div>

              </div>

              {/* RIGHT MESSAGE */}
              <div className="flex justify-end">

                <div>

                  <div className="bg-[#14b8a6] text-white rounded-2xl px-5 py-3 max-w-md">

                    <p>
                      Hi! Bug fixed successfully 🚀
                    </p>

                  </div>

                  <p className="text-xs text-gray-400 mt-2 text-right">
                    10:21 AM
                  </p>

                </div>

              </div>

              {/* LEFT MESSAGE */}
              <div className="flex items-start gap-3">

                <img
                  src="https://i.pravatar.cc/100?img=1"
                  className="w-10 h-10 rounded-full"
                />

                <div>

                  <div className="bg-white shadow-sm rounded-2xl px-5 py-3 max-w-md">

                    <p className="text-gray-700">
                      Can you deploy it today?
                    </p>

                  </div>

                  <p className="text-xs text-gray-400 mt-2">
                    10:22 AM
                  </p>

                </div>

              </div>

              {/* RIGHT MESSAGE */}
              <div className="flex justify-end">

                <div>

                  <div className="bg-[#14b8a6] text-white rounded-2xl px-5 py-3 max-w-md">

                    <p>
                      Yes, deployment will be completed by evening.
                    </p>

                  </div>

                  <p className="text-xs text-gray-400 mt-2 text-right">
                    10:23 AM
                  </p>

                </div>

              </div>

            </div>

            {/* BOTTOM ACTIONS */}
            <div className="p-5 border-t bg-white flex justify-between items-center">

              {/* STATS */}
              <div className="flex gap-6 text-sm text-gray-500">

                <p>
                  💬 245 Messages
                </p>

                <p>
                  📁 12 Files Shared
                </p>

                <p>
                  ⚠️ 0 Reports
                </p>

              </div>

              {/* ADMIN ACTIONS */}
              <div className="flex gap-3">

                <button className="bg-gray-700 hover:bg-black transition text-white px-5 py-2 rounded-xl">
                  Block User
                </button>

                <button className="bg-red-500 hover:bg-red-600 transition text-white px-5 py-2 rounded-xl">
                  Remove Messages
                </button>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  );

}

export default AdminManageChat;