
import React, { useState, useRef, useEffect } from 'react';
import { NavItem, CourseItem } from '@/types';

const courses: CourseItem[] = [
  { id: 'see', name: 'SEE' },
  { id: 'board-exams', name: 'Board Exams' },
  { id: 'loksewa', name: 'Loksewa' },
  { id: 'iom', name: 'IOM' },
  { id: 'ioe', name: 'IOE' },
  { id: 'cumat', name: 'CUMAT' },
];

const navLinks: NavItem[] = [
  { label: 'Home', href: '#' },
  { label: 'Our Courses', href: '#', hasDropdown: true, dropdownItems: courses },
 
  { label: 'About Us', href: '#' },
];

export default function Header()  {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-600 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center cursor-pointer">
            <div className="flex items-center space-x-2">
               <div className="bg-black text-white p-1 rounded-sm">
                  <i className="fa-solid fa-graduation-cap text-xl"></i>
               </div>
               <div className="flex flex-col leading-none">
                <img src="/logo.png" alt="Logo" width={200} height={200}  />

                 
               </div>
            </div>
          </div>

          {/* Navigation - Desktop */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <div key={link.label} className="relative" ref={link.hasDropdown ? dropdownRef : null}>
                <button
                  onClick={() => link.hasDropdown && setIsDropdownOpen(!isDropdownOpen)}
                  className="flex items-center text-gray-700 hover:text-black font-medium text-sm transition-colors group"
                >
                  {link.label}
                  {link.hasDropdown && (
                    <i className={`fa-solid fa-chevron-down ml-1 text-[10px] transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`}></i>
                  )}
                </button>

                {/* Dropdown Menu */}
                {link.hasDropdown && isDropdownOpen && (
                  <div className="absolute top-full left-0 mt-2 w-56 bg-white border border-gray-300 rounded-lg shadow-xl py-2 animate-in fade-in slide-in-from-top-2 duration-200">
                    {link.dropdownItems?.map((item) => (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#045F5F] hover:text-white transition-colors"
                        onClick={() => setIsDropdownOpen(false)}
                      >
                        {item.name}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Search and Auth - Desktop */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search Courses"
                className="bg-gray-50 border border-gray-200 rounded-full py-2 pl-4 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 w-64 transition-all"
              />
              <i className="fa-solid fa-magnifying-glass absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
            </div>
            <button className="px-6 py-2 border border-gray-300 rounded-md text-sm font-semibold text-gray-800 hover:bg-gray-50 transition-colors">
              Sign Up
            </button>
            <button className="px-6 py-2 bg-[#045F5F] text-white rounded-md text-sm font-semibold hover:bg-[#045F5F] transition-colors">
              Login
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-600 hover:text-black focus:outline-none"
            >
              <i className={`fa-solid ${isMobileMenuOpen ? 'fa-xmark' : 'fa-bars'} text-2xl`}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 py-4 px-4 space-y-4 shadow-lg animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="relative mb-4">
            <input
              type="text"
              placeholder="Search Courses"
              className="w-full bg-gray-50 border border-gray-200 rounded-full py-3 pl-4 pr-10 text-sm focus:outline-none"
            />
            <i className="fa-solid fa-magnifying-glass absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
          </div>
          {navLinks.map((link) => (
            <div key={link.label}>
              <button 
                className="flex justify-between items-center w-full text-left py-2 font-medium text-gray-800 border-b border-gray-50"
                onClick={() => link.hasDropdown && setIsDropdownOpen(!isDropdownOpen)}
              >
                {link.label}
                {link.hasDropdown && <i className={`fa-solid fa-chevron-${isDropdownOpen ? 'up' : 'down'} text-xs`}></i>}
              </button>
              {link.hasDropdown && isDropdownOpen && (
                <div className="pl-4 bg-gray-50 mt-1 rounded-md">
                  {link.dropdownItems?.map((item) => (
                    <a key={item.id} href={`#${item.id}`} className="block py-3 text-sm text-gray-600 border-b border-gray-200 last:border-0">
                      {item.name}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="grid grid-cols-2 gap-4 pt-4">
            <button className="w-full py-3 border border-gray-300 rounded-md font-semibold text-gray-800">Sign Up</button>
            <button className="w-full py-3 bg-[#333] text-white rounded-md font-semibold">Login</button>
          </div>
        </div>
      )}
    </header>
  );
};
