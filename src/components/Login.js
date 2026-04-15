import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import ApiService from '../services/ApiService';
import { jwtDecode } from 'jwt-decode';
import { Globe, MessageSquare, AtSign, Users } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await ApiService.login({ Email: email, Password: password });
      
      const token = response.data?.token || response.data?.Token;
      const departmentId = response.data?.departmentId || response.data?.DepartmentId;
      const username = response.data?.username || response.data?.Username;

      if (token) {
        localStorage.setItem('token', token);
        if (departmentId) {
           localStorage.setItem('departmentId', departmentId);
        }
        if (username) {
           localStorage.setItem('username', username);
        }
        const decoded = jwtDecode(token);

        const role = decoded['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'] || decoded.role || (decoded.Role ? decoded.Role : 'User');
        if (role) {
           localStorage.setItem('role', role);
        }

        if (role === 'Admin') {
          navigate('/admin-dashboard');
        } else {
          navigate('/dashboard');
        }
      } else {
        setError('Login successful, but no token received. Backend might be returning data differently.');
        console.log("Response data:", response.data);
      }
    } catch (err) {
      console.error("Login Error:", err);
      let errorMsg = "Invalid email or password. Please try again.";
      if (err.message === "Network Error") {
        errorMsg = "Network Error: Could not connect to the server.";
      } else if (err.response?.data) {
        if (typeof err.response.data === 'string') {
          errorMsg = err.response.data;
        } else if (err.response.data.message) {
          errorMsg = err.response.data.message;
        }
      }
      setError(errorMsg);
    }
  };

  return (
    <div 
      className="min-h-screen bg-[#F0F4F8] flex items-center justify-center p-4 font-sans fade-in"
      style={{
        backgroundImage: `url(${require('./natural_2_1.jpg')})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className="w-full max-w-[1100px] bg-surface-container-lowest/90 backdrop-blur-md rounded-[2rem] overflow-hidden flex flex-col md:flex-row shadow-2xl min-h-[700px]">
        
        {/* Left Side: Image Pane */}
        <div className="relative w-full md:w-[48%] h-64 md:h-auto overflow-hidden">
          <div className="absolute inset-0 bg-black/20 z-10" />
          <img
            src={require('./background.jpg')}
            alt="Switzerland Landscape"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute top-8 left-8 flex items-center gap-3 z-20">       
            <img src="/Logo_2.png" alt="Mind Mate Logo" className="w-10 h-auto object-contain" />
            <span className="text-white text-2xl font-bold tracking-tight drop-shadow-md">Mind Mate</span>
          </div>
        </div>

        {/* Right Side: Form Pane */}
        <div className="w-full md:w-[52%] flex flex-col justify-center px-10 py-12 md:px-16 md:py-16 bg-[#F8F9FC]">
          
          <div className="mb-10">
            <h1 className="text-4xl md:text-[2.75rem] font-bold text-primary tracking-tight mb-2">Welcome Back! ✨</h1>
            <p className="text-on-surface-variant text-base">Ready to empower your mind today?</p>
          </div>

          {error && <p className="text-red-500 mb-4 text-sm font-medium">{error}</p>}

          <form onSubmit={handleLogin} className="space-y-6 flex-1">
            
            <div className="space-y-2">
              <label className="block text-sm font-bold text-on-surface">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="Enter your email"
                className="w-full px-5 py-4 bg-[#E8E8ED] border border-transparent rounded-[1rem] focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all outline-none text-on-surface placeholder:text-outline"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="block text-sm font-bold text-on-surface">Password</label>
                <Link to="/forgot-password" className="text-sm font-bold text-[#b7004d] hover:text-secondary-container transition-colors">
                  Forgot password?
                </Link>
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Enter your password"
                className="w-full px-5 py-4 bg-[#E8E8ED] border border-transparent rounded-[1rem] focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all outline-none text-on-surface placeholder:text-outline"
              />
            </div>

            <button 
              type="submit" 
              className="w-full mt-4 py-4 bg-[#233287] hover:bg-[#1A2666] text-white rounded-[1rem] font-bold text-lg transition-all active:scale-[0.98] shadow-lg shadow-primary/20"
            >
              Login
            </button>
          </form>

          <div className="mt-8 text-center pt-4">
            <p className="text-on-surface text-sm">
              Don't have an account? <Link to="/register" className="text-primary font-bold hover:underline">Sign up</Link>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Login;
