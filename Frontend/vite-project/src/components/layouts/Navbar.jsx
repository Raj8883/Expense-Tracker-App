import React, { useState } from 'react'
import {HiOutlineMenu,HiOutlineX} from 'react-icons/hi';
import SideMenu from './SideMenu';

const Navbar = ({activeMenu}) => {
    const [openSideMenu,setOpenSideMenu]=useState(false);
  return (
    <>
    <div className='flex items-center gap-4 bg-white/95 border-b border-gray-200 backdrop-blur-lg py-4 px-4 md:px-7 sticky top-0 z-30 shadow-sm'>
        <button 
        className='block lg:hidden text-purple-600 hover:bg-purple-50 p-2 rounded-lg transition-all duration-300 hover:scale-110 active:scale-95'
        onClick={()=>{
            setOpenSideMenu(!openSideMenu);
        }}
        >
            {openSideMenu ? (
                <HiOutlineX className='text-2xl'/>
            ):(
                <HiOutlineMenu className='text-2xl'/>
            )}
        </button>

        <h2 className='text-lg md:text-xl font-bold bg-gradient-to-r from-purple-600 to-violet-600 bg-clip-text text-transparent'>Expense Tracker</h2>
    </div>
    {openSideMenu && (
            <div className='fixed top-[61px] left-0 bg-white shadow-2xl z-40 lg:hidden'>
                <SideMenu activeMenu={activeMenu} />
            </div>
        )}
        {openSideMenu && (
            <div 
                className='fixed inset-0 bg-black/50 z-30 lg:hidden' 
                onClick={() => setOpenSideMenu(false)}
            />
        )}
    </>
  )
}

export default Navbar
