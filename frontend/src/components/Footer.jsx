import React from 'react'
import { FaGithub, FaTwitter, FaLinkedin } from "react-icons/fa";



function Footer() {
  return (
    <div>
 <footer className="bg-[#0d1117a4] text-gray-400 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-4 gap-8">
        
        {/* Logo + About */}
        <div>
          <h1 className="text-xl font-bold text-white mb-3">
            DevHub<span className="text-blue-500">+</span>
          </h1>
          <p className="text-sm">
            A community for developers to connect, share ideas, and grow together.
          </p>
        </div>

        {/* Links */}
        <div>
          <h2 className="text-white font-semibold mb-3">Quick Links</h2>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-blue-400 transition">Home</a></li>
            <li><a href="#" className="hover:text-blue-400 transition">Explore</a></li>
            <li><a href="#" className="hover:text-blue-400 transition">Projects</a></li>
            <li><a href="#" className="hover:text-blue-400 transition">Contact</a></li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h2 className="text-white font-semibold mb-3">Resources</h2>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-blue-400 transition">Docs</a></li>
            <li><a href="#" className="hover:text-blue-400 transition">Tutorials</a></li>
            <li><a href="#" className="hover:text-blue-400 transition">Blog</a></li>
            <li><a href="#" className="hover:text-blue-400 transition">Support</a></li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h2 className="text-white font-semibold mb-3">Follow Us</h2>
          <div className="flex space-x-4 text-lg">
            <a href="#" className="hover:text-blue-400 transition">
              <FaGithub />
            </a>
            <a href="#" className="hover:text-blue-400 transition">
              <FaTwitter />
            </a>
            <a href="#" className="hover:text-blue-400 transition">
              <FaLinkedin />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-800 text-center py-4 text-sm">
        © {new Date().getFullYear()} DevHub+. All rights reserved.
      </div>
    </footer>
    </div>
  )
}

export default Footer
