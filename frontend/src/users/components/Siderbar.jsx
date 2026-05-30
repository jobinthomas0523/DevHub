import React from 'react'
import { Link } from "react-router-dom";
import { Card } from "flowbite-react";
import { FaHome } from "react-icons/fa";
import { IoIosChatbubbles } from "react-icons/io";
import { CgProfile } from "react-icons/cg";
import { MdOutlinePostAdd } from "react-icons/md";
import { MdOutlineTravelExplore } from "react-icons/md";



function Siderbar() {
      return (
            <div>
                  <div className="w-60 rounded-2xl h-screen bg-[#14b8a500] text-white p-5 mt-6 fixed top-10 left-0 ">

                        <div className='relative'>
                              <ul className="space-y-5 absolute top-50 left-5 border-red-50  font-bold text-white">

                                    <Card className='bg-[#14b8a5]'><li  ><Link to="/dashboard"><FaHome /> Home</Link></li></Card>

                                    
                                   <Card className='bg-[#14b8a5]'> <li ><Link to="/myposts"><MdOutlinePostAdd /> My Posts</Link></li></Card>
                                   <Card className='bg-[#14b8a5]'> <li ><Link to="/explore"><MdOutlineTravelExplore /> Experts</Link></li></Card>
                                    
                                   <Card className='bg-[#14b8a5]'> <li  ><Link to="/chat"><IoIosChatbubbles /> Chat</Link></li></Card>
                                   <Card className='bg-[#14b8a5]'> <li   ><Link to="/profile/1"><CgProfile /> Profile</Link></li></Card>
                                    {/* <li ><Link to="/dashboard"><RiUserCommunityFill /> Community Feed</Link></li> */}
                                    
                                    
                              </ul>
                        </div>

                  </div>

            </div>
      )
}

export default Siderbar
