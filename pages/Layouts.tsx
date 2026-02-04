import React, { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';
import { Menu, X, Droplet, User, Home, List, FileText, LayoutDashboard, LogOut, Users, Activity, CreditCard, ArrowLeft } from 'lucide-react';

export const PublicLayout = () => {
  const { user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="flex-shrink-0 flex items-center">
                <Droplet className="h-8 w-8 text-red-600" />
                <span className="ml-2 text-2xl font-bold text-gray-800">BloodConnect</span>
              </Link>
              <div className="hidden md:ml-6 md:flex md:space-x-8">
                <Link to="/" className="text-gray-900 inline-flex items-center px-1 pt-1 border-b-2 border-transparent hover:border-red-500 font-medium">Home</Link>
                <Link to="/donation-requests" className="text-gray-500 hover:text-gray-900 inline-flex items-center px-1 pt-1 font-medium">Requests</Link>
                <Link to="/blogs" className="text-gray-500 hover:text-gray-900 inline-flex items-center px-1 pt-1 font-medium">Blog</Link>
              </div>
            </div>
            <div className="hidden md:flex items-center">
              {user ? (
                <div className="ml-3 relative flex items-center gap-4">
                  <Link to="/dashboard" className="text-sm font-medium text-gray-700 hover:text-red-600">Dashboard</Link>
                  <button onClick={logout} className="text-sm font-medium text-gray-500 hover:text-gray-900">Logout</button>
                  <img className="h-8 w-8 rounded-full" src={user.avatar} alt="" />
                </div>
              ) : (
                <div className="flex space-x-4">
                  <Link to="/login" className="text-gray-500 hover:text-gray-900 px-3 py-2 rounded-md font-medium">Login</Link>
                  <Link to="/register" className="bg-red-600 text-white px-4 py-2 rounded-md font-medium hover:bg-red-700">Join as Donor</Link>
                </div>
              )}
            </div>
            <div className="-mr-2 flex items-center md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100">
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="pt-2 pb-3 space-y-1">
              <Link to="/" className="block pl-3 pr-4 py-2 border-l-4 border-red-500 text-base font-medium text-red-700 bg-red-50">Home</Link>
              <Link to="/donation-requests" className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-600 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-800">Requests</Link>
              <Link to="/blogs" className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-600 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-800">Blog</Link>
              {!user && <Link to="/login" className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-600">Login</Link>}
            </div>
          </div>
        )}
      </nav>
      <main className="flex-grow">
        <Outlet />
      </main>
      <footer className="bg-gray-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4 flex items-center"><Droplet className="mr-2"/> BloodConnect</h3>
            <p className="text-gray-400">Connecting donors with those in need. Every drop counts.</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li><Link to="/donation-requests">Donate Blood</Link></li>
              <li><Link to="/blogs">Health Tips</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <p className="text-gray-400">Dhaka, Bangladesh</p>
            <p className="text-gray-400">support@bloodconnect.com</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export const DashboardLayout = () => {
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  if (!user) return null;

  const isActive = (path: string) => location.pathname === path ? "bg-red-700 text-white" : "text-gray-300 hover:bg-red-800 hover:text-white";

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-30 w-64 bg-gray-900 transition-transform transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 md:static md:inset-0`}>
        <div className="flex items-center justify-center h-16 bg-gray-800">
          <span className="text-white text-xl font-bold">Dashboard</span>
        </div>
        <nav className="mt-5 px-2 space-y-1">
          <Link to="/dashboard" className={`${isActive('/dashboard')} group flex items-center px-2 py-2 text-base font-medium rounded-md`}>
            <Home className="mr-4 h-6 w-6" /> Home
          </Link>
          <Link to="/dashboard/profile" className={`${isActive('/dashboard/profile')} group flex items-center px-2 py-2 text-base font-medium rounded-md`}>
            <User className="mr-4 h-6 w-6" /> Profile
          </Link>
          
          {user.role === UserRole.DONOR && (
            <>
              <Link to="/dashboard/my-donation-requests" className={`${isActive('/dashboard/my-donation-requests')} group flex items-center px-2 py-2 text-base font-medium rounded-md`}>
                <List className="mr-4 h-6 w-6" /> My Requests
              </Link>
              <Link to="/dashboard/create-donation-request" className={`${isActive('/dashboard/create-donation-request')} group flex items-center px-2 py-2 text-base font-medium rounded-md`}>
                <Activity className="mr-4 h-6 w-6" /> Create Request
              </Link>
              <Link to="/dashboard/funding" className={`${isActive('/dashboard/funding')} group flex items-center px-2 py-2 text-base font-medium rounded-md`}>
                <CreditCard className="mr-4 h-6 w-6" /> Funding
              </Link>
            </>
          )}

          {(user.role === UserRole.ADMIN || user.role === UserRole.VOLUNTEER) && (
             <>
               <Link to="/dashboard/all-blood-donation-request" className={`${isActive('/dashboard/all-blood-donation-request')} group flex items-center px-2 py-2 text-base font-medium rounded-md`}>
                 <Activity className="mr-4 h-6 w-6" /> All Requests
               </Link>
               <Link to="/dashboard/content-management" className={`${isActive('/dashboard/content-management')} group flex items-center px-2 py-2 text-base font-medium rounded-md`}>
                 <FileText className="mr-4 h-6 w-6" /> Content Management
               </Link>
             </>
          )}

          {user.role === UserRole.ADMIN && (
            <Link to="/dashboard/all-users" className={`${isActive('/dashboard/all-users')} group flex items-center px-2 py-2 text-base font-medium rounded-md`}>
              <Users className="mr-4 h-6 w-6" /> All Users
            </Link>
          )}

          <div className="pt-4 mt-4 border-t border-gray-800">
            <Link to="/" className="text-gray-300 hover:bg-red-800 hover:text-white group flex items-center px-2 py-2 text-base font-medium rounded-md">
              <ArrowLeft className="mr-4 h-6 w-6" /> Return to Homepage
            </Link>
          </div>
        </nav>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow">
          <div className="flex justify-between items-center py-4 px-4 sm:px-6 lg:px-8">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="md:hidden p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100">
              <Menu className="h-6 w-6" />
            </button>
            <div className="flex items-center ml-auto">
              <span className="mr-4 text-gray-700 font-medium">Welcome, {user.name}</span>
              <img className="h-8 w-8 rounded-full mr-4" src={user.avatar} alt="Profile" />
              <button onClick={logout} className="p-2 text-gray-500 hover:text-red-600" title="Logout">
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-auto bg-gray-100 p-4 sm:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};