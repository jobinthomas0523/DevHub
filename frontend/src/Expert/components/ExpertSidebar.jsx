
import React from 'react'
import { Link } from "react-router-dom";
import { Card } from "flowbite-react";
// import { FaHome } from "react-icons/fa";
import { IoIosChatbubbles } from "react-icons/io";
import { CgProfile } from "react-icons/cg";
import { MdOutlinePostAdd } from "react-icons/md";
import { MdOutlineTravelExplore } from "react-icons/md";
import { FaCodePullRequest } from "react-icons/fa6";
import {
  FaNetworkWired, FaHome,
  FaBriefcase,
  FaProjectDiagram,
  FaComments,
  FaMoneyBill,
  FaUser
} from "react-icons/fa";
import { RiMoneyDollarBoxFill } from "react-icons/ri";
import { FaNewspaper } from "react-icons/fa";


function ExpertSidebar() {
  return (
    <div>
      <div className="w-60 rounded-2xl h-screen bg-[#14b8a500] text-white p-5 mt-3 fixed top-10 left-0 ">

        <div className='relative'>
          <ul className="space-y-5 absolute top-50 left-5 border-red-50  font-bold text-white">

            <Card className='bg-[#14b8a5]'><li  > <Link
              to='/expert/dashboard'
              className='flex items-center gap-3 p- rounded-lg hover:bg-[#14b8a61a] hover:text-[#14b8a6]'
            >
              <FaHome /> Dashboard
            </Link></li></Card>


            <Card className='bg-[#14b8a5]'><li  > <Link
              to='/expert/feed'
              className='flex items-center gap-3 p- rounded-lg hover:bg-[#14b8a61a] hover:text-[#14b8a6]'
            >
              <FaNewspaper /> Feed
            </Link></li></Card>


            <Card className='bg-[#14b8a5]'> <li ><Link
              to='/expert/requests'
              className='flex items-center gap-3  rounded-lg hover:bg-[#14b8a61a] hover:text-[#14b8a6]'
            >
              <FaBriefcase /> Requests
            </Link></li></Card>
            <Card className='bg-[#14b8a5]'> <li ><Link
              to='/expert/projects'
              className='flex items-center gap-3  rounded-lg hover:bg-[#14b8a61a] hover:text-[#14b8a6]'
            >
              <FaProjectDiagram /> Projects
            </Link></li></Card>

            <Card className='bg-[#14b8a5]'> <li  ><Link
              to='/expert/messages'
              className='flex items-center gap-3  rounded-lg hover:bg-[#14b8a61a] hover:text-[#14b8a6]'
            >
              <FaComments /> Messages
            </Link></li></Card>
            <Card className='bg-[#14b8a5]'> <li   ><Link
              to='/expert/earnings'
              className='flex items-center gap-3  rounded-lg hover:bg-[#14b8a61a] hover:text-[#14b8a6]'
            >
              <FaMoneyBill /> Earnings
            </Link></li></Card>

            <Card className='bg-[#14b8a5]'> <li   > <Link
              to='/expert/profile'
              className='flex items-center gap-3  rounded-lg  hover:text-[#14b8a6]'
            >
              <FaUser /> Profile
            </Link></li></Card>
            {/* <li ><Link to="/dashboard"><RiUserCommunityFill /> Community Feed</Link></li> */}


          </ul>
        </div>

      </div>
    </div>
  )
}

export default ExpertSidebar
