import React from 'react';
import logoimg from '../../../public/logo.png';

const Navbar = () => {
    const links =<>
    <li>Home</li>
    <li>Apps</li>
    <li>Installation</li>
    </>
    return (
        <div>
            <div className="navbar bg-base-100 shadow-sm">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        {links}
      </ul>
    </div>
    <img className='w-10 ml-3 mr-1'src={logoimg} alt="" />
    <a className="btn btn-ghost text-xl text-fuchsia-700 ">HERO.IO</a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1 gap-3">
      {links}
    </ul>
  </div>
  <div className="navbar-end">
    <a className="btn"></a>
  </div>
</div>
            
        </div>
    );
};

export default Navbar;