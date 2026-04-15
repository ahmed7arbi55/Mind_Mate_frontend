const fs = require('fs');

const adminDashboard = \import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Brain, LayoutDashboard, HelpCircle, LogOut, Sparkles } from 'lucide-react';
import AnalysisReports from './AnalysisReports';
import UserManagement from './UserManagement';
import DepartmentManagement from './DepartmentManagement';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('users');
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/');
  };

  return (
    <div className="bg-[#fbfbfb] text-on-surface min-h-screen flex font-sans">  
      {/* SideNavBar */}
      <aside className="fixed left-0 top-0 h-full flex flex-col p-6 w-64 rounded-r-3xl bg-[#f0f8ff] shadow-xl shadow-[#1b1b21]/5 z-50">
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center">
            <Brain className="text-white w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-black text-[#142175]">Admin Panel</h1>  
            <p className="text-xs text-gray-500">Mind Mate</p>
          </div>
        </div>
        <nav className="flex-1 space-y-2">
          <button className="w-full flex items-center gap-3 px-4 py-3 bg-[#ffffff] text-[#142175] rounded-xl shadow-sm hover:translate-x-1 transition-transform duration-200 font-medium border border-blue-50">
            <LayoutDashboard className="w-5 h-5" />
            <span>Overview</span>
          </button>
        </nav>
        <div className="mt-auto space-y-2 pt-6 border-t border-gray-200">       
          <button className="w-full flex items-center gap-3 px-4 py-2 text-[#454651] hover:translate-x-1 transition-transform duration-200 font-medium">        
            <HelpCircle className="w-5 h-5" />
            <span>Support</span>
          </button>
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-2 text-red-500 hover:text-red-600 hover:translate-x-1 transition-transform duration-200 font-medium">
            <LogOut className="w-5 h-5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Canvas */}
      <main className="flex-1 ml-64 min-h-screen bg-[#fbf8ff]">
        {/* TopAppBar */}
        <header className="flex justify-between items-center px-8 w-full sticky top-0 z-40 bg-white/80 backdrop-blur-md h-16 border-b border-gray-100 shadow-sm">
          <div className="flex items-center gap-8">
            <span className="text-xl font-bold text-[#142175]">Mind Mate</span> 
            <nav className="hidden md:flex gap-6 list-none m-0 p-0">
              <button
                onClick={() => setActiveTab('users')}
                className={\\\ont-bold pb-1 text-sm tracking-tight transition-colors duration-200 border-b-2 border-transparent \\\\}>
                Users
              </button>
              <button
                onClick={() => setActiveTab('departments')}
                className={\\\ont-bold pb-1 text-sm tracking-tight transition-colors duration-200 border-b-2 border-transparent \\\\}>       
                Departments
              </button>
              <button
                onClick={() => setActiveTab('reports')}
                className={\\\ont-bold pb-1 text-sm tracking-tight transition-colors duration-200 border-b-2 border-transparent \\\\}>
                Analysis Reports
              </button>
            </nav>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-8 max-w-7xl mx-auto">
          {activeTab === 'users' && <UserManagement />}
          {activeTab === 'departments' && <DepartmentManagement />}
          {activeTab === 'reports' && <AnalysisReports />}
        </div>
      </main>

      {/* Floating Action Button */}
      <button className="fixed bottom-8 right-8 w-16 h-16 bg-blue-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-all z-50 pointer-events-none">
        <Sparkles className="w-8 h-8 fill-white" />
      </button>
    </div>
  );
};

export default AdminDashboard;\;

fs.writeFileSync('C:/Mind Mate/mind-mate-frontend/src/components/AdminDashboard.js', adminDashboard, 'utf8');
console.log('Fixed');
