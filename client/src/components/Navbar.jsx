import React, { useState } from 'react';
import { assets, menuLinks } from "../assets/assets";
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import toast from 'react-hot-toast';
import {motion} from "motion/react"
const Navbar = () => {

  const { setShowLogin, user, logOut, isOwner, axios, setIsOwner } = useAppContext();

  const location = useLocation();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const changeRole = async () => {
    try {
      const { data } = await axios.post('/api/owner/change-role');
      if (data.success) {
        setIsOwner(true);
        toast.success(data.message);
      } else {
        toast.error(data.message);
      }

    } catch (error) {
      toast.error(
        error.response?.data?.message || "Not authorized"
      );
    }
  }
  return (
    <motion.div
      initial={{ y:-20 , opacity :0}}
      animate={{y:0 , opacity:1}}
      transition={{duration :0.5 , }}
      className={`flex  items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 text-gray-600 border-b border-borderColor relative transition-all
      ${location.pathname === '/' ? "bg-light" : "bg-white"}`}
    >

      {/* Logo */}
      <NavLink to="/">
        <motion.img whileHover={{scale : 1.05}} className="h-8" src={assets.logo} alt="Logo" />
      </NavLink>

      {/* Menu */}
      <div
        className={`max-sm:fixed max-sm:h-screen max-sm:w-full max-sm:top-16 max-sm:border-t border-borderColor right-0
        flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8 max-sm:p-4 transition-all duration-300 z-50
        ${location.pathname === '/' ? "bg-light" : "bg-white"}
        ${open ? "max-sm:translate-x-0" : "max-sm:translate-x-full"}`}
      >

        {/* Links */}
        {menuLinks.map((link, index) => (
          <NavLink
            key={index}
            to={link.path}
            className={({ isActive }) =>
              `relative pb-1 transition-all
              ${isActive ? "text-primary font-medium" : "text-gray-600"}`
            }
            onClick={() => setOpen(false)}
          >
            {({ isActive }) => (
              <>
                {link.name}
                {isActive && (
                  <span className="absolute left-0 -bottom-1 h-[2px] w-full bg-primary"></span>
                )}
              </>
            )}
          </NavLink>
        ))}

        {/* Search */}
        <div className="hidden lg:flex items-center text-sm gap-2 border border-borderColor px-3 rounded-full max-w-56">
          <input
            type="text"
            className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500"
            placeholder="Search products"
          />
          <img src={assets.search_icon} alt="search" />
        </div>

        {/* Actions */}
        <div className="flex max-sm:flex-col items-start sm:items-center gap-6">
          <button
            onClick={() => isOwner ? navigate('/owner') : changeRole()}
            className="cursor-pointer"
          >
            {isOwner ? 'Dashboard' : 'List Cars'}
          </button>

          <button
            onClick={() => { user ? logOut() : setShowLogin(true) }}
            className="cursor-pointer px-8 py-2 bg-primary hover:bg-primary-dull transition-all text-white rounded-3xl"
          >
            {user ? 'Logout' : 'Login'}
          </button>
        </div>
      </div>

      {/* Mobile Menu Button */}
      <button
        className="sm:hidden cursor-pointer"
        aria-label="Menu"
        onClick={() => setOpen(!open)}
      >
        <img src={open ? assets.close_icon : assets.menu_icon} alt="menu" />
      </button>
    </motion.div>
  );
};

export default Navbar;
