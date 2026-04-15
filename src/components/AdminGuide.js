import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Users, Building2, BarChart3, Database, ShieldAlert, Sparkles } from 'lucide-react';

const AdminGuide = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#fbf8ff] text-[#142175] font-sans p-8 md:p-12 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-[30rem] h-[30rem] bg-purple-400/10 rounded-full blur-3xl -z-10 animate-pulse delay-1000"></div>

      <button 
        onClick={() => navigate('/admin-dashboard')}
        className="flex items-center gap-2 px-4 py-2 bg-white text-blue-600 rounded-xl shadow-sm hover:shadow-md hover:-translate-x-1 transition-all duration-200 border border-blue-100 mb-8 font-bold"
      >
        <ArrowLeft size={18} />
        Back to Dashboard
      </button>

      <header className="mb-16 text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center justify-center p-3 bg-blue-100/50 rounded-2xl mb-4 text-blue-600">
          <Sparkles size={32} />
        </div>
        <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#142175] to-blue-600">
          Admin Mastery Guide
        </h1>
        <p className="text-gray-500 text-lg">
          Dive into the core engine of Mind Mate. Discover how to control and manage users, structure departments, and analyze emotional intelligence across your organization.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto z-10 relative">
        
        {/* Users Card */}
        <div className="bg-white/60 backdrop-blur-xl border border-white/80 p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all hover:-translate-y-2 group">
          <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
            <Users size={28} />
          </div>
          <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">
            Users Engine <span className="text-xs px-2 py-1 bg-indigo-100 text-indigo-700 rounded-lg">/api/User</span>
          </h2>
          <p className="text-gray-600 mb-6 text-sm">
            Total command over the individuals in your ecosystem. Control lifecycle, data, and access.
          </p>
          <ul className="space-y-3 text-sm text-gray-700">
            <li className="flex items-start gap-2"><div className="mt-1 w-1.5 h-1.5 rounded-full bg-indigo-500"></div> <b>Get All:</b> Fetch paginated lists of every member.</li>
            <li className="flex items-start gap-2"><div className="mt-1 w-1.5 h-1.5 rounded-full bg-indigo-500"></div> <b>Inspect:</b> Peer into user details by strict ID.</li>
            <li className="flex items-start gap-2"><div className="mt-1 w-1.5 h-1.5 rounded-full bg-green-500"></div> <b>Create:</b> Admin-exclusive user generation bypass.</li>
            <li className="flex items-start gap-2"><div className="mt-1 w-1.5 h-1.5 rounded-full bg-yellow-500"></div> <b>Update:</b> Mutate profiles without risking structure.</li>
            <li className="flex items-start gap-2"><div className="mt-1 w-1.5 h-1.5 rounded-full bg-red-500"></div> <b>Delete:</b> Permanently erase traces (Irreversible).</li>
          </ul>
        </div>

        {/* Departments Card */}
        <div className="bg-white/60 backdrop-blur-xl border border-white/80 p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all hover:-translate-y-2 group">
          <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
            <Building2 size={28} />
          </div>
          <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">
            Departments <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-lg">/api/Department</span>
          </h2>
          <p className="text-gray-600 mb-6 text-sm">
            The structural backbone. Map the organization to reality by connecting hubs of employees.
          </p>
          <ul className="space-y-3 text-sm text-gray-700">
            <li className="flex items-start gap-2"><div className="mt-1 w-1.5 h-1.5 rounded-full bg-blue-500"></div> <b>Overview:</b> Scrollable paginated lists of domains.</li>
            <li className="flex items-start gap-2"><div className="mt-1 w-1.5 h-1.5 rounded-full bg-blue-500"></div> <b>Focus:</b> Extract a single department via its ID.</li>
            <li className="flex items-start gap-2"><div className="mt-1 w-1.5 h-1.5 rounded-full bg-green-500"></div> <b>Establish:</b> Expand the company structure.</li>
            <li className="flex items-start gap-2"><div className="mt-1 w-1.5 h-1.5 rounded-full bg-yellow-500"></div> <b>Refine:</b> Rename and adjust operational models.</li>
            <li className="flex items-start gap-2"><div className="mt-1 w-1.5 h-1.5 rounded-full bg-red-500"></div> <b>Dismantle:</b> Wipe obsolete departments clean.</li>
          </ul>
        </div>

        {/* Analytics Card */}
        <div className="bg-white/60 backdrop-blur-xl border border-white/80 p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all hover:-translate-y-2 group">
          <div className="w-14 h-14 bg-gradient-to-br from-pink-500 to-rose-500 rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
            <BarChart3 size={28} />
          </div>
          <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">
            Analytics <span className="text-xs px-2 py-1 bg-pink-100 text-pink-700 rounded-lg">/api/Analysis...</span>
          </h2>
          <p className="text-gray-600 mb-6 text-sm">
            Crystal clear intelligence. Break down emotions mathematically across timeframes.
          </p>
          <ul className="space-y-3 text-sm text-gray-700">
            <li className="flex items-start gap-2"><div className="mt-1 w-1.5 h-1.5 rounded-full bg-pink-500"></div> <b>User Timeline:</b> Access daily, weekly, or monthly spectrums per individual user.</li>
            <li className="flex items-start gap-2"><div className="mt-1 w-1.5 h-1.5 rounded-full bg-rose-500"></div> <b>Dept ID Query:</b> Deep dive into a specific department's performance by numeric identity.</li>
            <li className="flex items-start gap-2"><div className="mt-1 w-1.5 h-1.5 rounded-full bg-rose-500"></div> <b>Dept Name Query:</b> Human-readable fetching of monthly/daily stats by string names.</li>
            <li className="flex items-start gap-2 mt-4 pt-4 border-t border-gray-200 text-xs text-gray-400 font-mono">
              <ShieldAlert size={14} className="inline mr-1 text-red-400" />
              [Authorize(Roles = "Admin")] Strict.
            </li>
          </ul>
        </div>

      </div>

      <div className="mt-16 text-center text-sm text-gray-400">
        <Database size={16} className="inline mr-2 opacity-50" />
        All routes execute under the Mind Mate standard API contract. Handle with care.
      </div>
    </div>
  );
};

export default AdminGuide;