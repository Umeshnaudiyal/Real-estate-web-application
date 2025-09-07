import React, { useState } from 'react';
import { Home, Menu, X, User } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import logo from '../../assets/logo.png'
import './navbar.css'
import { useAuth } from '../../context/authcontex';
import { doSignOut } from '../../Services/auth';
const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { userLoggedIn } = useAuth();

  console.log(userLoggedIn);
  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'Buy', href: '/buy' },
    { name: 'Rent', href: '/rent' },
    { name: 'Sell', href: '/sell' },
    { name: 'About Us', href: '/about' },
    { name: 'Contact Us', href: '/contact' }
  ];

  const handlesignout = () => {
    doSignOut();
  }
  return (
    <nav className="bg-white ">
      <div className="max-w-[90vw] mx-auto py-2 px-4 sm:px-6 lg:px-8 ">
        <div className="flex justify-between items-center h-16">
          {/* Logo Section */}
          <Link to={'/'} className="flex items-center space-x-2">
            <img className="w-8 h-8 text-blue-600" src={logo} />
            <span className="text-2xl font-bold text-gray-900">PropBot</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center md:gap-1 lg:gap-3  ">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.href}
                className={`nav-link lg:px-3 md:px-2 py-2 text-[18px] font-normal transition-colors duration-200 ${item.isActive
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-[#1E1E1E] hover:text-blue-600 hover:border-b-2 hover:border-blue-300'
                  }`}
              >
                {item.name}
              </NavLink>
            ))}
          </div>

          {/* Login/Register Button */}
          <div className="hidden lg:flex items-center">
            {userLoggedIn ? <button onClick={handlesignout} className="bg-blue-900 hover:bg-blue-700 text-white px-[20px] py-[10px] rounded-full text-sm font-medium transition-colors duration-200 flex items-center space-x-2">
              <span>Signout</span>
              <User className="w-4 h-4" />
            </button> : <Link to={'/signup'} className="bg-blue-900 hover:bg-blue-700 text-white px-[20px] py-[10px] rounded-full text-sm font-medium transition-colors duration-200 flex items-center space-x-2">
              <span >Login / Register</span>
              <User className="w-4 h-4" />
            </Link>}
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-gray-100 transition-colors duration-200"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-200">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className={`block px-3 py-2 text-base font-medium rounded-md transition-colors duration-200 ${item.isActive
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                    }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <div className="mt-4 px-3">
                <Link to={'/signup'} className="w-full bg-blue-900 hover:bg-blue-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 flex items-center justify-center space-x-2">
                  <span >Login / Register</span>
                  <User className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;