import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { createPortal } from 'react-dom';
import { LayoutDashboard, HelpCircle, LogOut, Sparkles } from 'lucide-react';
import { jwtDecode } from 'jwt-decode';
import AnalysisReports from './AnalysisReports';
import UserManagement from './UserManagement';
import DepartmentManagement from './DepartmentManagement';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('users');
  const [adminName, setAdminName] = useState('Admin');
  const navigate = useNavigate();
  const [navbarRight, setNavbarRight] = useState(null);
  const [selectedUserId, setSelectedUserId] = useState(null);

  useEffect(() => {
    setNavbarRight(document.getElementById('navbar-admin-right'));
    
    // Fetch admin name from local storage or decode from token
    const storedName = localStorage.getItem('username');
    if (storedName) {
      setAdminName(storedName);
    } else {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const decoded = jwtDecode(token);
          // Common claim types for name
          const nameFromToken = decoded['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name'] 
                             || decoded.unique_name 
                             || decoded.name 
                             || decoded.Username;
          if (nameFromToken) {
            setAdminName(nameFromToken);
          }
        } catch (error) {
          console.error("Error decoding token for name", error);
        }
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/');
  };

  const handleUserClick = (userId) => {
    setSelectedUserId(userId);
    setActiveTab('reports');
  };

  return (
    <div className="bg-[#fbfbfb] text-on-surface min-h-screen flex font-sans">  
      {/* SideNavBar */}
      <aside className="fixed left-0 top-0 h-full flex flex-col p-6 w-64 rounded-r-3xl bg-[#f0f8ff] shadow-xl shadow-[#1b1b21]/5 z-50">
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center">
            <span className="text-white font-bold text-lg">{adminName.charAt(0).toUpperCase()}</span>
          </div>
          <div>
            <h1 className="text-xl font-black text-[#142175] truncate max-w-[130px]">{adminName}</h1>  
            <p className="text-xs text-gray-500">Admin Panel</p>
          </div>
        </div>
        <nav className="flex-1 space-y-2">
          <button className="w-full flex items-center gap-3 px-4 py-3 bg-[#ffffff] text-[#142175] rounded-xl shadow-sm hover:translate-x-1 transition-transform duration-200 font-medium border border-blue-50">
            <LayoutDashboard className="w-5 h-5" />
            <span>Overview</span>
          </button>
        </nav>
        <div className="mt-auto space-y-2 pt-6 border-t border-gray-200">       
          <button 
            onClick={() => navigate('/admin-guide')}
            className="w-full flex items-center gap-3 px-4 py-2 text-[#454651] hover:text-blue-600 hover:translate-x-1 transition-all duration-200 font-medium group"
          >        
            <HelpCircle className="w-5 h-5 group-hover:text-blue-600 transition-colors" />
            <span>Support & Guide</span>
          </button>
        </div>
      </aside>

      {navbarRight && createPortal(
        <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-2 text-red-500 hover:text-red-600 hover:translate-x-1 transition-transform duration-200 font-medium">
          <LogOut className="w-5 h-5" />
          <span>Sign Out</span>
        </button>,
        navbarRight
      )}

      {/* Main Content Canvas */}
      <main className="flex-1 ml-64 min-h-screen bg-[#fbf8ff]">
        {/* TopAppBar */}
        <header className="flex justify-between items-center px-8 w-full sticky top-0 z-40 bg-white/80 backdrop-blur-md h-16 border-b border-gray-100 shadow-sm">
          <div className="flex items-center gap-8">
            <img src="/Logo_2.png" alt="Mind Mate Logo" className="h-10 w-auto object-cover mix-blend-multiply" />
            <nav className="hidden md:flex gap-6 list-none m-0 p-0">
              <button
                onClick={() => setActiveTab('users')}
                className={`font-bold pb-1 text-sm tracking-tight transition-colors duration-200 border-b-2 border-transparent ${activeTab === 'users' ? 'text-blue-600 border-blue-600' : 'text-gray-500 hover:text-blue-600'}`}>
                Users
              </button>
              <button
                onClick={() => setActiveTab('departments')}
                className={`font-bold pb-1 text-sm tracking-tight transition-colors duration-200 border-b-2 border-transparent ${activeTab === 'departments' ? 'text-blue-600 border-blue-600' : 'text-gray-500 hover:text-blue-600'}`}>       
                Departments
              </button>
              <button
                onClick={() => setActiveTab('reports')}
                className={`font-bold pb-1 text-sm tracking-tight transition-colors duration-200 border-b-2 border-transparent ${activeTab === 'reports' ? 'text-blue-600 border-blue-600' : 'text-gray-500 hover:text-blue-600'}`}>
                Analysis Reports
              </button>
            </nav>
          </div>
          <div id="navbar-admin-right" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}></div>
        </header>

        {/* Page Content */}
        <div className="p-8 max-w-7xl mx-auto">
          {activeTab === 'users' && <UserManagement onUserClick={handleUserClick} />}
          {activeTab === 'departments' && <DepartmentManagement />}
          {activeTab === 'reports' && <AnalysisReports selectedUserId={selectedUserId} />}
        </div>
      </main>

      {/* Floating Action Button */}
      <button className="fixed bottom-8 right-8 w-16 h-16 bg-blue-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-all z-50 pointer-events-none">
        <Sparkles className="w-8 h-8 fill-white" />
      </button>
    </div>
  );
};

export default AdminDashboard;