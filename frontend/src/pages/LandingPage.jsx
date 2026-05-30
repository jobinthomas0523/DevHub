import { Avatar, Button, Dropdown, DropdownDivider, DropdownHeader, DropdownItem, Navbar, NavbarBrand, NavbarCollapse, NavbarLink, NavbarToggle } from 'flowbite-react'
import React from 'react'
import IMG5 from '../assets/img5.webp'
import { motion } from "framer-motion";
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';






function LandingPage() {
  return (
    <div>
   
      <Navbar fluid rounded className="bg-[#14B8A4] text-white
  text-2xl fixed w-full ">
        <NavbarBrand href="https://flowbite-react.com">
          {/* <img src="/favicon.svg" className="mr-3 h-6 sm:h-9" alt="Flowbite React Logo" /> */}
          <span className="self-center whitespace-nowrap text-2xl font-bold dark:text-white">DevHub+</span>
        </NavbarBrand>
        <div className="flex gap-5 md:order-2">
          <Link to={'/login'}>
          <Button className='text-[#2973d4] hover:text-white bg-gray-200'>Sign In</Button>
          </Link>
          <Link to={'/register'}>
          <Button className='text-[#2973d4] hover:text-white bg-gray-200'>Get Started</Button>
          </Link>




        </div>
        <NavbarCollapse className='text-white'>
          {/* <NavbarLink className='text-white' href="#" active>
          Home
        </NavbarLink> */}
          <NavbarLink className='text-white hover:text-black' href="#">Home</NavbarLink>
          <NavbarLink className='text-white' href="#">About</NavbarLink>
          <NavbarLink className='text-white' href="#">Services</NavbarLink>
          <NavbarLink className='text-white' href="#">Pricing</NavbarLink>
          <NavbarLink className='text-white' href="#">Contact</NavbarLink>
        </NavbarCollapse>
      </Navbar>
      <div className="h-screen flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `url('https://img.freepik.com/premium-photo/two-software-developers-holding-laptop-with-coding-interface-walking-towards-desk-sitting-down-talking-about-group-project-programmers-team-discussing-algorithms-pointing-computer-screen_482257-43987.jpg')` }}>

        <div className='text-center ' style={{ color: '#D1FAF5', width: '500px', height: '250px', position: 'absolute', top: '170px', left: '530px', paddingTop: '30px' }}>
          <h2 className='text-5xl text-bold'>DevHub+</h2>
          <p className='text-3xl text-bold'>“Build in public. Learn faster. Grow together.”</p>

        </div>
       







      </div>


      <div className='bg-[#f6f6f6] my-5 space-x-20 flex justify-between gap-20'>
        <motion.div
          key="register"
          initial={{ x: -200, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
         viewport={{ once: false }} 
          transition={{ duration: 0.7 }}
        >
          <div>
            <img src={IMG5} alt="" height="550px" width="1000px" />
          </div>
        </motion.div>

<motion.div
  key="login"
  initial={{ x: 200, opacity: 0 }}
  whileInView={{ x: 0, opacity: 1 }}
  viewport={{ once: false }} // animation runs only once
  transition={{ duration: 0.7 }}
>

          <div className='w-500'>
            <h1 className='text-5xl mb-5 text-bold'>About DevHub+</h1>
            <p className='text-lg'>DevHub+ is a collaborative platform built for developers to share their daily progress, showcase projects, and grow together as a community. It enables developers to post updates, receive feedback, and track their development journey in a structured way.<p />

              <p>What makes DevHub+ unique is its problem-solving ecosystem. When developers encounter bugs or challenges, they can connect with experienced experts and get help through a flexible, hourly-based system.</p>

              <p>The platform encourages learning in public, collaboration, and real-time knowledge sharing — helping developers improve faster while building meaningful connections.</p>

              Whether you're building your first project or solving complex problems, DevHub+ provides a space to learn, contribute, and evolve.</p>
          </div>
        </motion.div>
      </div>


      <div>
        <div className="py-16 bg-gray-100 text-center">

          <h2 className="text-3xl font-bold mb-10">Our Services</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-10">
                <motion.div
          key="register"
          initial={{ x: -200, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
         viewport={{ once: false }} 
          transition={{ duration: 0.5 }}
        >

            <div className="bg-white p-6 rounded-lg shadow 
hover:bg-blue-100 hover:text-blue-700 
hover:shadow-xl hover:-translate-y-1 
transition-all duration-300">
              <h3 className="font-semibold text-lg mb-2">🚀 Project Sharing</h3>
              <p className="text-gray-500">
                Share your daily development updates and track your progress.
              </p>
            </div>
            </motion.div>
            
                          <motion.div
          key="register1"
          initial={{ x: -200, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
         viewport={{ once: false }} 
          transition={{ duration: 0.7 }}
        >

            <div className="bg-white p-6 rounded-lg shadow 
hover:bg-blue-100 hover:text-blue-700 
hover:shadow-xl hover:-translate-y-1 
transition-all duration-300">
              <h3 className="font-semibold text-lg mb-2">🤝 Collaboration</h3>
              <p className="text-gray-500">
                Get feedback and improve your projects with community support.
              </p>
            </div>
            </motion.div>
                                <motion.div
          key="register2"
          initial={{ x: -200, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
         viewport={{ once: false }} 
          transition={{ duration: 0.9 }}
        >

            <div className="bg-white p-6 rounded-lg shadow 
hover:bg-blue-100 hover:text-blue-700 
hover:shadow-xl hover:-translate-y-1 
transition-all duration-300">
              <h3 className="font-semibold text-lg mb-2">🛠️ Expert Help</h3>
              <p className="text-gray-500">
                Hire experienced developers to solve bugs quickly.
              </p>
            </div>
            </motion.div>
                                <motion.div
          key="register3"
          initial={{ x: 200, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
         viewport={{ once: false }} 
          transition={{ duration: 0.9 }}
        >

            <div className="bg-white p-6 rounded-lg shadow 
hover:bg-blue-100 hover:text-blue-700 
hover:shadow-xl hover:-translate-y-1 
transition-all duration-300">
              <h3 className="font-semibold text-lg mb-2">📊 Progress Tracking</h3>
              <p className="text-gray-500">
                Monitor your development journey effectively.
              </p>
            </div>
            </motion.div>

                                            <motion.div
          key="register4"
          initial={{ x: 200, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
         viewport={{ once: false }} 
          transition={{ duration: 0.7 }}
        >


            <div className="bg-white p-6 rounded-lg shadow 
hover:bg-blue-100 hover:text-blue-700 
hover:shadow-xl hover:-translate-y-1 
transition-all duration-300">
              <h3 className="font-semibold text-lg mb-2">🔍 Explore</h3>
              <p className="text-gray-500">
                Discover projects and talented developers.
              </p>
            </div>
            </motion.div>

                                <motion.div
          key="register5"
          initial={{ x: 200, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
         viewport={{ once: false }} 
          transition={{ duration: 0.5 }}
        >

            <div className="bg-white p-6 rounded-lg shadow 
hover:bg-blue-100 hover:text-blue-700 
hover:shadow-xl hover:-translate-y-1 
transition-all duration-300">
              <h3 className="font-semibold text-lg mb-2">💬 Interaction</h3>
              <p className="text-gray-500">
                Communicate through comments and chats.
              </p>
            </div>
</motion.div>
          </div>

        </div>

      </div>
      
<Footer/>
    </div>
  )
}

export default LandingPage
