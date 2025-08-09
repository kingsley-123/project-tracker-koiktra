// src/components/layout/Sidebar.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
  const location = useLocation();

  // Helper to check if a path is active
  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <aside className="bg-[#EEF1F6] w-56 min-h-screen py-4">
      {/* Logo - just text */}
      <div className="px-5 mb-3">
        <h1 className="text-xl font-bold text-[#335384]">
          Koiktra
        </h1>
      </div>

      {/* Navigation */}
      <nav className="px-3">
        <ul className="space-y-1">
          <li>
            <Link 
              to="/" 
              className={`flex items-center px-3 py-2 transition-colors rounded ${
                isActive('/') 
                  ? 'bg-[#D0D6E2] text-[#335384] font-medium' 
                  : 'text-gray-600 hover:bg-[#DCE0E9] hover:text-[#335384]'
              }`}
            >
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-5 w-5 mr-3" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
                strokeWidth={1.25}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              Dashboard
            </Link>
          </li>
          
          <li>
            <Link 
              to="/projects" 
              className={`flex items-center px-3 py-2 transition-colors rounded ${
                isActive('/projects') 
                  ? 'bg-[#D0D6E2] text-[#335384] font-medium' 
                  : 'text-gray-600 hover:bg-[#DCE0E9] hover:text-[#335384]'
              }`}
            >
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-5 w-5 mr-3" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
                strokeWidth={1.25}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              Projects
            </Link>
          </li>

          <li>
            <button className="w-full flex items-center px-3 py-2 text-gray-600 hover:bg-[#DCE0E9] hover:text-[#335384] transition-colors rounded">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-5 w-5 mr-3" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
                strokeWidth={1.25}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Logout
            </button>
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;