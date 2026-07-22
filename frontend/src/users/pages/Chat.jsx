import React, { useState } from "react";
import {
  Search,
  Send,
  MoreHorizontal,
  Phone,
  Video,
  Paperclip,
  Smile,
  MessageCircle,
  Circle,
} from "lucide-react";

import Siderbar from "../components/Siderbar";
import Header from "../../components/Header";

function Chat() {
  const [messages, setMessages] = useState([
    {
      text: "Hey! How is the DevHub+ project going?",
      sender: "other",
      time: "11:42 AM",
    },
    {
      text: "Going well 👋 I'm currently redesigning the platform.",
      sender: "me",
      time: "11:44 AM",
    },
  ]);

  const [input, setInput] = useState("");

  const [activeChat, setActiveChat] = useState({
    name: "John Doe",
    role: "Full Stack Developer",
    avatar: "https://i.pravatar.cc/100?img=5",
    online: true,
  });

  const conversations = [
    {
      id: 1,
      name: "John Doe",
      role: "Full Stack Developer",
      message: "How is the project going?",
      time: "11:42 AM",
      avatar: "https://i.pravatar.cc/100?img=5",
      online: true,
      unread: 2,
    },
    {
      id: 2,
      name: "Alex Morgan",
      role: "React Developer",
      message: "Sounds good. Let's collaborate!",
      time: "10:15 AM",
      avatar: "https://i.pravatar.cc/100?img=12",
      online: true,
      unread: 0,
    },
  ];

  const sendMessage = () => {
    if (!input.trim()) return;

    setMessages([
      ...messages,
      {
        text: input,
        sender: "me",
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
    ]);

    setInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-white">
      <Header />

      {/* MAIN LAYOUT */}
      <div className="grid grid-cols-12 gap-6 pt-24 px-4 lg:px-6 max-w-[1600px] mx-auto">

        {/* SIDEBAR */}
        <aside className="hidden lg:block lg:col-span-2">
          <div className="sticky top-24">
            <Siderbar />
          </div>
        </aside>

        {/* CHAT APPLICATION */}
        <main className="col-span-12 lg:col-span-10">
          <div className="h-[calc(100vh-6.5rem)] bg-zinc-900/70 border border-zinc-800 rounded-2xl overflow-hidden flex">

            {/* CONVERSATIONS */}
            <div className="hidden md:flex w-80 xl:w-96 border-r border-zinc-800 flex-col">

              {/* TITLE */}
              <div className="p-5 border-b border-zinc-800">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-xl font-bold">
                      Messages
                    </h1>

                    <p className="text-xs text-zinc-600 mt-1">
                      Your conversations
                    </p>
                  </div>

                  <button className="w-9 h-9 flex items-center justify-center rounded-lg text-zinc-500 hover:text-white hover:bg-zinc-800 transition">
                    <MoreHorizontal size={19} />
                  </button>
                </div>

                {/* SEARCH */}
                <div className="relative mt-5">
                  <Search
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-600"
                  />

                  <input
                    type="text"
                    placeholder="Search conversations..."
                    className="
                      w-full
                      bg-zinc-950
                      border border-zinc-800
                      rounded-xl
                      py-2.5
                      pl-10
                      pr-3
                      text-sm
                      text-zinc-300
                      placeholder:text-zinc-600
                      outline-none
                      focus:border-violet-500/50
                    "
                  />
                </div>
              </div>

              {/* CHAT LIST */}
              <div className="flex-1 overflow-y-auto p-2">
                {conversations.map((conversation) => {
                  const isActive =
                    activeChat.name === conversation.name;

                  return (
                    <button
                      key={conversation.id}
                      onClick={() =>
                        setActiveChat({
                          name: conversation.name,
                          role: conversation.role,
                          avatar: conversation.avatar,
                          online: conversation.online,
                        })
                      }
                      className={`
                        w-full
                        flex
                        items-center
                        gap-3
                        p-3
                        rounded-xl
                        text-left
                        transition
                        ${
                          isActive
                            ? "bg-violet-500/10"
                            : "hover:bg-zinc-800/60"
                        }
                      `}
                    >
                      {/* AVATAR */}
                      <div className="relative flex-shrink-0">
                        <img
                          src={conversation.avatar}
                          alt={conversation.name}
                          className="w-11 h-11 rounded-xl object-cover"
                        />

                        {conversation.online && (
                          <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 border-[3px] border-zinc-900 rounded-full" />
                        )}
                      </div>

                      {/* INFO */}
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between gap-2">
                          <h3 className="text-sm font-medium text-zinc-200 truncate">
                            {conversation.name}
                          </h3>

                          <span className="text-[10px] text-zinc-600 whitespace-nowrap">
                            {conversation.time}
                          </span>
                        </div>

                        <div className="flex items-center justify-between mt-1">
                          <p className="text-xs text-zinc-600 truncate pr-2">
                            {conversation.message}
                          </p>

                          {conversation.unread > 0 && (
                            <span className="min-w-5 h-5 px-1 flex items-center justify-center bg-violet-600 text-white text-[10px] rounded-full">
                              {conversation.unread}
                            </span>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ACTIVE CHAT */}
            <div className="flex-1 flex flex-col min-w-0">

              {/* CHAT HEADER */}
              <div className="h-[73px] px-5 flex items-center justify-between border-b border-zinc-800">

                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img
                      src={activeChat.avatar}
                      alt={activeChat.name}
                      className="w-10 h-10 rounded-xl object-cover"
                    />

                    {activeChat.online && (
                      <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-zinc-900 rounded-full" />
                    )}
                  </div>

                  <div>
                    <h2 className="text-sm font-semibold text-zinc-200">
                      {activeChat.name}
                    </h2>

                    <div className="flex items-center gap-1.5 mt-1">
                      <Circle
                        size={6}
                        fill="currentColor"
                        className="text-emerald-500"
                      />

                      <span className="text-[11px] text-zinc-600">
                        {activeChat.online
                          ? "Online"
                          : activeChat.role}
                      </span>
                    </div>
                  </div>
                </div>

                {/* CHAT ACTIONS */}
                <div className="flex items-center gap-1">
                  <button className="w-9 h-9 hidden sm:flex items-center justify-center rounded-lg text-zinc-500 hover:text-white hover:bg-zinc-800 transition">
                    <Phone size={18} />
                  </button>

                  <button className="w-9 h-9 hidden sm:flex items-center justify-center rounded-lg text-zinc-500 hover:text-white hover:bg-zinc-800 transition">
                    <Video size={18} />
                  </button>

                  <button className="w-9 h-9 flex items-center justify-center rounded-lg text-zinc-500 hover:text-white hover:bg-zinc-800 transition">
                    <MoreHorizontal size={19} />
                  </button>
                </div>
              </div>

              {/* MESSAGES */}
              <div className="flex-1 overflow-y-auto p-5 sm:p-6">

                {/* DATE */}
                <div className="flex items-center gap-4 mb-7">
                  <div className="h-px bg-zinc-800 flex-1" />

                  <span className="text-[10px] text-zinc-600 uppercase tracking-wider">
                    Today
                  </span>

                  <div className="h-px bg-zinc-800 flex-1" />
                </div>

                <div className="space-y-5">
                  {messages.map((message, index) => (
                    <div
                      key={index}
                      className={`flex ${
                        message.sender === "me"
                          ? "justify-end"
                          : "justify-start"
                      }`}
                    >
                      <div
                        className={`
                          max-w-[75%]
                          sm:max-w-md
                          px-4
                          py-3
                          text-sm
                          leading-6
                          ${
                            message.sender === "me"
                              ? "bg-violet-600 text-white rounded-2xl rounded-br-md"
                              : "bg-zinc-800 text-zinc-300 rounded-2xl rounded-bl-md"
                          }
                        `}
                      >
                        <p>{message.text}</p>

                        <p
                          className={`
                            text-[9px]
                            mt-1.5
                            text-right
                            ${
                              message.sender === "me"
                                ? "text-violet-200"
                                : "text-zinc-600"
                            }
                          `}
                        >
                          {message.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* MESSAGE INPUT */}
              <div className="p-4 border-t border-zinc-800">
                <div className="flex items-end gap-2 bg-zinc-950 border border-zinc-800 rounded-xl p-2 focus-within:border-violet-500/50 transition">

                  <button className="w-9 h-9 flex-shrink-0 flex items-center justify-center rounded-lg text-zinc-500 hover:text-white hover:bg-zinc-800 transition">
                    <Paperclip size={18} />
                  </button>

                  <textarea
                    value={input}
                    onChange={(e) =>
                      setInput(e.target.value)
                    }
                    onKeyDown={handleKeyDown}
                    rows={1}
                    placeholder="Type your message..."
                    className="
                      flex-1
                      max-h-32
                      bg-transparent
                      resize-none
                      border-none
                      outline-none
                      focus:ring-0
                      px-2
                      py-2
                      text-sm
                      text-zinc-200
                      placeholder:text-zinc-600
                    "
                  />

                  <button className="w-9 h-9 hidden sm:flex flex-shrink-0 items-center justify-center rounded-lg text-zinc-500 hover:text-white transition">
                    <Smile size={18} />
                  </button>

                  <button
                    onClick={sendMessage}
                    disabled={!input.trim()}
                    className="
                      w-10 h-10
                      flex-shrink-0
                      flex items-center
                      justify-center
                      rounded-xl
                      bg-violet-600
                      hover:bg-violet-500
                      disabled:bg-zinc-800
                      disabled:text-zinc-600
                      text-white
                      transition
                    "
                  >
                    <Send size={17} />
                  </button>
                </div>

                <p className="hidden sm:block text-[10px] text-zinc-700 mt-2 text-center">
                  Press Enter to send · Shift + Enter for a new line
                </p>
              </div>

            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Chat;