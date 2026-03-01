import React, { useContext } from 'react'
import { SIDE_MENU_DATA } from '../../utils/data'
import { UserContext } from '../../context/UserContext'
import { useNavigate } from 'react-router-dom'
import CharAvatar from '../Cards/CharAvatar'

const SideMenu = ({ activeMenu }) => {
  const { user, clearUser } = useContext(UserContext);

  const navigate = useNavigate();

  const handleClick = (route) => {
    if (route === '/logout') {
      handleLogout();
      return;
    }
    navigate(route);
  };

  const handleLogout = () => {
    localStorage.clear();
    clearUser();
    navigate("/Login");
  };
  return (
    <div className='w-64 h-[calc(100vh-61px)] bg-gradient-to-b from-white to-gray-50 border-r border-gray-200 p-5 sticky top-[61px] z-20 overflow-y-auto scrollbar-thin'>
      <div className='flex flex-col items-center justify-center gap-3 mt-3 mb-8 p-4 bg-white rounded-2xl shadow-md'>
        {user?.profileImageUrl ? (
          <img
            src={user?.profileImageUrl || ""}
            alt="Profile Image"
            className='w-20 h-20 bg-slate-400 rounded-full object-cover border-4 border-purple-100 shadow-lg hover:scale-110 transition-transform duration-300'
          />) : (
            <CharAvatar 
            fullName={user?.fullName || ""}
            width='w-20'
            height='h-20'
            style='text-xl'
            />
          )}

        <h5 className='text-gray-900 font-bold text-lg leading-6 text-center'>
          {user?.fullName || ""}
        </h5>
        <p className='text-xs text-gray-500'>{user?.email || ""}</p>
      </div>
      <div className='space-y-2'>
        {SIDE_MENU_DATA.map((item, index) => (
          <button
            key={`menu_${index}`}
            className={`w-full flex items-center gap-4 text-sm md:text-[15px] font-semibold ${
              activeMenu === item.label 
                ? "text-white bg-gradient-to-r from-purple-600 to-violet-600 shadow-lg shadow-purple-500/30 scale-105" 
                : "text-gray-700 hover:bg-purple-50 hover:text-purple-600 hover:scale-105"
            } py-3 px-5 rounded-xl transition-all duration-300 hover:shadow-md active:scale-95`}
            onClick={() => handleClick(item.path)}
          >
            <item.icon className="text-xl" />
            {item.label}
          </button>
        ))}
      </div>
    </div>
  )
};

export default SideMenu
