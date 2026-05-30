import React, {
  useEffect,
  useState
} from "react"

import Header from "../../components/Header"

import ExpertSidebar from "../components/ExpertSidebar"

import {
  FaPaperPlane,
  FaSearch
} from "react-icons/fa"

import io from "socket.io-client"

import {

  getConversationsAPI,
  getMessagesAPI,
  sendMessageAPI

} from "../../services/allAPIs"



const socket = io(
  "http://localhost:3000"
)



function ExpertChat() {



  const [conversations, setConversations] =
    useState([])

  const [selectedChat, setSelectedChat] =
    useState(null)

  const [messages, setMessages] =
    useState([])

  const [newMessage, setNewMessage] =
    useState("")



  const token =
    sessionStorage.getItem("token")

  const loggedUser =
    JSON.parse(
      sessionStorage.getItem("user")
    )


  const reqHeader = {

    Authorization: `Bearer ${token}`

  }




  // GET CONVERSATIONS

  const getConversations = async () => {

    try {

      const res =
        await getConversationsAPI(
          reqHeader
        )

      if (res.status === 200) {

        setConversations(res.data)

      }

    } catch (err) {

      console.log(err)

    }

  }



  //GET MESSAGES

  const getMessages = async (
    conversationId
  ) => {

    try {

      const res =
        await getMessagesAPI(

          conversationId,

          reqHeader

        )

      if (res.status === 200) {

        setMessages(res.data)

      }

    } catch (err) {

      console.log(err)

    }

  }



  // SELECT CHAT

  const handleSelectChat = (chat) => {

    setSelectedChat(chat)

    getMessages(chat._id)

    // 🔥 JOIN SOCKET ROOM
    socket.emit(

      "joinConversation",

      chat._id

    )

  }


  //  SEND MESSAGE


  const handleSend = async () => {

    if (!newMessage.trim()) return

    try {

      const reqBody = {

        conversationId:
          selectedChat._id,

        text: newMessage

      }

      const res =
        await sendMessageAPI(

          reqBody,

          reqHeader

        )

      if (res.status === 201) {

        socket.emit(

          "sendMessage",

          res.data

        )


        setMessages((prev) => [

          ...prev,

          res.data

        ])

        setNewMessage("")

      }

    } catch (err) {

      console.log(err)

    }

  }




  useEffect(() => {

    socket.on(

      "receiveMessage",

      (data) => {

        setMessages((prev) => [

          ...prev,

          data

        ])

      }

    )

    return () => {

      socket.off("receiveMessage")

    }

  }, [])



  useEffect(() => {

    getConversations()

  }, [])



  return (

    <div className='bg-gray-100 min-h-screen'>

      <Header />

      <div className='flex pt-20'>

        {/* SIDEBAR */}
        <ExpertSidebar />

        {/* MAIN */}
        <div className='ml-64 flex-1 flex h-[calc(100vh-80px)]'>

          {/* CHAT LIST */}

          <div className='w-[350px] bg-white border-r flex flex-col'>

            {/* HEADER */}
            <div className='p-5 border-b'>

              <h1 className='text-2xl font-bold'>
                Messages 💬
              </h1>

              {/* SEARCH */}
              <div className='flex items-center border rounded-lg px-3 py-2 mt-4'>

                <FaSearch className='text-gray-400 mr-2' />

                <input
                  type='text'
                  placeholder='Search chats...'
                  className='outline-none w-full'
                />

              </div>

            </div>

            {/* CHAT USERS */}
            <div className='flex-1 overflow-y-auto'>

              {conversations.map((chat) => {

                const otherUser =
                  chat.members.find(

                    (m) =>
                      m._id !==
                      loggedUser.id

                  )

                return (

                  <div

                    key={chat._id}

                    onClick={() =>
                      handleSelectChat(chat)
                    }

                    className='flex items-center gap-3 p-4 border-b hover:bg-gray-50 cursor-pointer transition'
                  >

                    <img

                      src={
                        otherUser?.profile

                          ? `http://localhost:3000${otherUser.profile}`

                          : "https://www.svgrepo.com/show/416634/user-profile-avatar.svg"
                      }

                      alt='user'

                      className='w-12 h-12 rounded-full object-cover'
                    />

                    <div className='flex-1'>

                      <h3 className='font-semibold'>

                        {otherUser?.name}

                      </h3>

                      <p className='text-sm text-gray-500'>
                        {otherUser?.role}
                      </p>

                    </div>

                  </div>

                )

              })}

            </div>

          </div>

          {/* CHAT AREA */}
      

          <div className='flex-1 flex flex-col'>

            {/* TOP BAR */}
            <div className='bg-white p-4 border-b flex items-center gap-3 shadow-sm'>

              {selectedChat ? (

                (() => {

                  const otherUser =
                    selectedChat.members.find(

                      (m) =>
                        m._id !==
                        loggedUser.id

                    )

                  return (

                    <>

                      <img

                        src={
                          otherUser?.profile

                            ? `http://localhost:3000${otherUser.profile}`

                            : "https://www.svgrepo.com/show/416634/user-profile-avatar.svg"
                        }

                        alt='user'

                        className='w-12 h-12 rounded-full object-cover'
                      />

                      <div>

                        <h2 className='font-semibold text-lg'>
                          {otherUser?.name}
                        </h2>

                        <p className='text-sm text-green-500'>
                          Online
                        </p>

                      </div>

                    </>

                  )

                })()

              ) : (

                <h2 className='text-gray-500'>
                  Select a chat
                </h2>

              )}

            </div>

      
            {/* MESSAGES */}

            <div className='flex-1 overflow-y-auto p-6 space-y-4'>

              {messages.map((msg, index) => (

                <div

                  key={index}

                  className={`flex

                    ${msg.sender._id === loggedUser.id

                      ? "justify-end"
                      : "justify-start"}

                  `}
                >

                  <div

                    className={`max-w-[70%] px-4 py-3 rounded-2xl text-sm shadow

                    ${msg.sender._id === loggedUser.id

                        ? "bg-[#14b8a6] text-white rounded-br-sm"

                        : "bg-white text-gray-700 rounded-bl-sm"}

                    `}
                  >

                    {msg.text}

                  </div>

                </div>

              ))}

            </div>

       
            {/* MESSAGE INPUT */}

            <div className='bg-white p-4 border-t flex items-center gap-3'>

              <input

                type='text'

                value={newMessage}

                onChange={(e) =>
                  setNewMessage(e.target.value)
                }

                placeholder='Type your message...'

                className='flex-1 border rounded-full px-5 py-3 outline-none'
              />

              <button

                onClick={handleSend}

                className='bg-[#14b8a6] hover:bg-[#0d9488] text-white p-4 rounded-full transition'
              >

                <FaPaperPlane />

              </button>

            </div>

          </div>

        </div>

      </div>

    </div>

  )

}

export default ExpertChat