import React from 'react'

import { useState } from "react";
import Siderbar from '../components/Siderbar';
import Header from '../../components/Header';
import Footer from '../../components/Footer';



function Chat() {
    const [messages, setMessages] = useState([
    { text: "Hello!", sender: "other" },
    { text: "Hi 👋", sender: "me" }
  ]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;

    setMessages([...messages, { text: input, sender: "me" }]);
    setInput("");
  };
  return (
    <div>
      <Header/>
      <div className="flex min-h-screen bg-gray-100 pt-20">

      {/* Sidebar */}
      <Siderbar />

      <div className="ml-60 flex w-full min-h-0">

        {/* Chat List */}
        <div className="w-80 bg-white border-r p-4 min-h-full">
          <h2 className="font-semibold mb-4">Chats</h2>

          <div className="space-y-3">
            <div className="p-2 hover:bg-gray-100 rounded cursor-pointer">
              John Doe
            </div>
            <div className="p-2 hover:bg-gray-100 rounded cursor-pointer">
              Alex
            </div>
          </div>
        </div>

        {/* Chat Window */}
        <div className="flex-1 flex flex-col min-h-0">

          {/* Header */}
          <div className="bg-white p-4 border-b font-semibold">
            John Doe
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 min-h-0">

            {messages.map((msg, index) => (
              <div
                key={index}
                className={`max-w-xs p-2 rounded-lg ${
                  msg.sender === "me"
                    ? "bg-blue-500 text-white ml-auto"
                    : "bg-gray-200"
                }`}
              >
                {msg.text}
              </div>
            ))}

          </div>

          {/* Input */}
          <div className="p-4 bg-white border-t flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 border p-2 rounded-md"
              placeholder="Type a message..."
            />
            <button
              onClick={sendMessage}
              className="bg-blue-500 text-white px-4 rounded-md"
            >
              Send
            </button>
          </div>

        </div>

      </div>
    </div>
    <Footer/>
   </div>
  )
}

export default Chat
