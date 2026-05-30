import React from "react";
import { Link } from "react-router-dom";
import { Card } from "flowbite-react";
import {FaHome,FaUsers,FaUserTie,FaProjectDiagram,FaMoneyBillWave,FaClipboardList,FaCog,FaChartLine,FaSignOutAlt,} from "react-icons/fa";
import { IoIosChatbubbles } from "react-icons/io";

function AdminSidebar() {

  return (

    <div>

    <div className="w-60 mt-10 h-[calc(100vh-20px)] bg-transparent text-white p-5 fixed top-5 left-0 ">
        <div className="relative">

       <ul className="space-y-5 font-bold text-white">

            {/* DASHBOARD */}
            <Card className="bg-[#14b8a5]">

              <li>

                <Link
                  to="/admin-dashboard"
                  className="flex items-center gap-3 rounded-lg hover:bg-[#14b8a61a] hover:text-[#14b8a6]"
                >

                  <FaChartLine />

                  Dashboard

                </Link>

              </li>

            </Card>

            {/* USERS */}
            <Card className="bg-[#14b8a5]">

              <li>

                <Link
                  to="/admin-manageusers"
                  className="flex items-center gap-3 rounded-lg hover:bg-[#14b8a61a] hover:text-[#14b8a6]"
                >

                  <FaUsers />

                  Users

                </Link>

              </li>

            </Card>

            {/* EXPERTS */}
            <Card className="bg-[#14b8a5]">

              <li>

                <Link
                  to="/admin-managepost"
                  className="flex items-center gap-3 rounded-lg hover:bg-[#14b8a61a] hover:text-[#14b8a6]"
                >

                  <FaUserTie />

                  Posts

                </Link>

              </li>

            </Card>

            {/* PROJECTS */}
            <Card className="bg-[#14b8a5]">

              <li>

                <Link
                  to="/admin-manageprojects"
                  className="flex items-center gap-3 rounded-lg hover:bg-[#14b8a61a] hover:text-[#14b8a6]"
                >

                  <FaProjectDiagram />

                  Projects

                </Link>

              </li>

            </Card>

            {/* REPORTS */}
            {/* <Card className="bg-[#14b8a5]">

              <li>

                <Link
                  to="/admin-reports"
                  className="flex items-center gap-3 rounded-lg hover:bg-[#14b8a61a] hover:text-[#14b8a6]"
                >

                  <FaClipboardList />

                  Reports

                </Link>

              </li>

            </Card> */}

            {/* CHATS */}
            <Card className="bg-[#14b8a5]">

              <li>

                <Link
                  to="/admin-managechat"
                  className="flex items-center gap-3 rounded-lg hover:bg-[#14b8a61a] hover:text-[#14b8a6]"
                >

                  <IoIosChatbubbles />

                  Chats

                </Link>

              </li>

            </Card>

            {/* REVENUE */}
            <Card className="bg-[#14b8a5]">

              <li>

                <Link
                  to="/admin-revenue"
                  className="flex items-center gap-3 rounded-lg hover:bg-[#14b8a61a] hover:text-[#14b8a6]"
                >

                  <FaMoneyBillWave />

                  Revenue

                </Link>

              </li>

            </Card>

            {/* SETTINGS */}
            <Card className="bg-[#14b8a5]">

              <li>

                <Link
                  to="/admin-profile"
                  className="flex items-center gap-3 rounded-lg hover:bg-[#14b8a61a] hover:text-[#14b8a6]"
                >

                  <FaCog />

                  Settings

                </Link>

              </li>

            </Card>

            {/* LOGOUT */}
            <Card className="bg-red-500">

              <li>

                <Link
                  to="/"
                  className="flex items-center gap-3 rounded-lg hover:bg-red-600"
                >

                  <FaSignOutAlt />

                  Logout

                </Link>

              </li>

            </Card>

          </ul>

        </div>

      </div>

    </div>

  );
}

export default AdminSidebar;