import React, { useContext } from 'react';
import { UserContext } from '../../context/UserContext.jsx';
import Navbar from './Navbar.jsx';
import SideMenu from './SideMenu.jsx';

const DashboardLayout = ({ children, activeMenu }) => {
  const { user } = useContext(UserContext);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Navbar */}
      <Navbar activeMenu={activeMenu} />

      {/* Content */}
      {user && (
        <div className="flex flex-1">
          {/* Sidebar */}
          <aside className="hidden lg:block w-64 bg-white shadow-md">
            <SideMenu activeMenu={activeMenu} />
          </aside>

          {/* Main content */}
          <main className="flex-1 p-6">{children}</main>
        </div>
      )}
    </div>
  );
};

export default DashboardLayout;
