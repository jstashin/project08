import React from 'react';
import logoimg from '../../../public/logo.png';
import { FaGithub } from "react-icons/fa";
import { Link } from 'react-router';

const Navbar = () => {
  const links = (
    <>
      <li><Link to="/">Home</Link></li>
      <li><Link to="/apps">Apps</Link></li>
      <li><Link to="/installation">Installation</Link></li>
    </>
  );

  return (
    <div className="navbar bg-base-100 shadow-sm">
    <div className="navbar-start">
        
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="h-5 w-5" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth="2" 
                d="M4 6h16M4 12h8m-8 6h16" 
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow"
          >
            {links}
          </ul>
        </div>

       
        <img className="w-10 ml-3 mr-1" src={logoimg} alt="Logo" />
        <span className=" text-xl text-fuchsia-700">HERO.IO</span>
      </div>

     
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-3">
          {links}
        </ul>
      </div>

      
      <div className="navbar-end">
        <a 
          href="https://github.com/jstashin" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="btn text-white bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] flex items-center gap-2"
        >
          <FaGithub /> Contribute
        </a>
      </div>
    </div>
  );
};

export default Navbar;
