import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import ApiService from "../services/ApiService";

const Register = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    userName: "",
    email: "",
    password: "",
    confirmPassword: "",
    dateOfBirth: "",
    gender: "Male",
    departmentName: ""
  });
  const [departments, setDepartments] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        const response = await ApiService.getDepartments();
        // The API returns { value: [...], Count: X } or [...] directly.
        const deps = response.data?.value || response.data?.items || response.data || [];
        if (Array.isArray(deps)) {
          setDepartments(deps);
          if (deps.length > 0) {
            setFormData(prev => ({ ...prev, departmentName: (deps[0].name || deps[0].Name || "").toString() }));
          }
        }
      } catch (err) {
        console.error("Failed to load departments", err);
      }
    };
    fetchDepartments();
  }, []);

  const handleRegister = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      const dataToSubmit = {
        FirstName: formData.firstName,
        LastName: formData.lastName,
        Username: formData.userName,
        Email: formData.email,
        Password: formData.password,
        BirthDate: formData.dateOfBirth,
        Gender: formData.gender,
        DepartmentNames: formData.departmentName ? [formData.departmentName] : []
      };

      await ApiService.register(dataToSubmit);
      navigate("/login");
    } catch (err) {
      console.error("API Error detailed:", err.response || err);
      let errorMsg = "Registration failed. Please check your data.";
      
      if (err.response?.data?.errors) {
        errorMsg = Object.values(err.response.data.errors).flat().join(" | ");  
      } else if (err.response?.data?.message) {
        errorMsg = err.response.data.message;
      } else if (typeof err.response?.data === 'string' && err.response.data !== "") {
        errorMsg = err.response.data;
      } else if (err.message) {
        errorMsg = `Connection Error: ${err.message}`;
      }
      
      setError(errorMsg);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div 
      className="min-h-screen bg-[#F0F4F8] flex items-center justify-center p-4 font-sans fade-in"
      style={{
        backgroundImage: `url(${require('./background_2.jpg')})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className="w-full max-w-[1100px] bg-surface-container-lowest/90 backdrop-blur-md rounded-[2rem] overflow-hidden flex flex-col md:flex-row shadow-2xl min-h-[700px]">
        
        {/* Left Side: Image Pane */}
        <div className="relative hidden md:block w-full md:w-[40%] h-64 md:h-auto overflow-hidden">
          <div className="absolute inset-0 bg-black/20 z-10" />
          <img
            src={require('./front_2.jpg')}
            alt="Mind Mate Background"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute top-8 left-8 flex items-center gap-3 z-20">  
            <img src="/Logo_2.png" alt="Mind Mate Logo" className="w-10 h-auto object-contain" />
            <span className="text-white text-2xl font-bold tracking-tight drop-shadow-md">Mind Mate</span>
          </div>
        </div>

        {/* Right Side: Form Pane */}
        <div className="w-full md:w-[60%] flex flex-col justify-center px-8 py-10 md:px-12 md:py-12 bg-[#F8F9FC]">
          
          <div className="mb-6">
            <h1 className="text-3xl md:text-[2.25rem] font-bold text-primary tracking-tight mb-2">Create Account ✨</h1>
            <p className="text-on-surface-variant text-sm">Join Mind Mate and start your journey.</p>
          </div>

          {error && <p className="text-red-500 mb-4 text-xs font-medium">{error}</p>}

          <form onSubmit={handleRegister} className="space-y-4 flex-1">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="space-y-1.5 flex-1">
                <label className="block text-xs font-bold text-on-surface">First Name</label>
                <input name="firstName" onChange={handleChange} placeholder="John" className="w-full px-4 py-3 bg-[#E8E8ED] border border-transparent rounded-[0.75rem] focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all outline-none text-on-surface text-sm placeholder:text-outline" />
              </div>
              <div className="space-y-1.5 flex-1">
                <label className="block text-xs font-bold text-on-surface">Last Name</label>
                <input name="lastName" onChange={handleChange} placeholder="Doe" className="w-full px-4 py-3 bg-[#E8E8ED] border border-transparent rounded-[0.75rem] focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all outline-none text-on-surface text-sm placeholder:text-outline" />
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-4">
              <div className="space-y-1.5 flex-1">
                <label className="block text-xs font-bold text-on-surface">Username *</label>
                <input name="userName" onChange={handleChange} required placeholder="johndoe" className="w-full px-4 py-3 bg-[#E8E8ED] border border-transparent rounded-[0.75rem] focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all outline-none text-on-surface text-sm placeholder:text-outline" />
              </div>
              <div className="space-y-1.5 flex-1">
                <label className="block text-xs font-bold text-on-surface">Email Address *</label>
                <input type="email" name="email" onChange={handleChange} required placeholder="name@domain.com" className="w-full px-4 py-3 bg-[#E8E8ED] border border-transparent rounded-[0.75rem] focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all outline-none text-on-surface text-sm placeholder:text-outline" />
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-4">
              <div className="space-y-1.5 flex-1">
                <label className="block text-xs font-bold text-on-surface">Gender *</label>
                <select name="gender" value={formData.gender} onChange={handleChange} required className="w-full px-4 py-3 bg-[#E8E8ED] border border-transparent rounded-[0.75rem] focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all outline-none text-on-surface text-sm">
                   <option value="Male">Male</option>
                   <option value="Female">Female</option>
                </select>
              </div>
              <div className="space-y-1.5 flex-1">
                <label className="block text-xs font-bold text-on-surface">Date of Birth *</label>
                <input type="date" name="dateOfBirth" value={formData.dateOfBirth} onChange={handleChange} required className="w-full px-4 py-3 bg-[#E8E8ED] border border-transparent rounded-[0.75rem] focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all outline-none text-on-surface text-sm" />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-on-surface">Department</label>
              <select name="departmentName" value={formData.departmentName} onChange={handleChange} className="w-full px-4 py-3 bg-[#E8E8ED] border border-transparent rounded-[0.75rem] focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all outline-none text-on-surface text-sm">
                {departments.length === 0 ? (
                  <option value="">No departments available</option>
                ) : (
                  departments.map(dep => (
                    <option key={dep.id || dep.Id} value={dep.name || dep.Name}>{dep.name || dep.Name}</option>
                  ))
                )}
              </select>
            </div>

            <div className="flex flex-col md:flex-row gap-4">
              <div className="space-y-1.5 flex-1">
                <label className="block text-xs font-bold text-on-surface">Password *</label>
                <input type="password" name="password" onChange={handleChange} required placeholder="••••••••" className="w-full px-4 py-3 bg-[#E8E8ED] border border-transparent rounded-[0.75rem] focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all outline-none text-on-surface text-sm placeholder:text-outline" />
              </div>
              <div className="space-y-1.5 flex-1">
                <label className="block text-xs font-bold text-on-surface">Confirm Password *</label>
                <input type="password" name="confirmPassword" onChange={handleChange} required placeholder="••••••••" className="w-full px-4 py-3 bg-[#E8E8ED] border border-transparent rounded-[0.75rem] focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all outline-none text-on-surface text-sm placeholder:text-outline" />
              </div>
            </div>
            
            <button 
              type="submit" 
              className="w-full mt-4 py-3.5 bg-[#233287] hover:bg-[#1A2666] text-white rounded-[1rem] font-bold text-base transition-all active:scale-[0.98] shadow-lg shadow-primary/20"
            >
              Join the Platform
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-on-surface text-xs">
              Already have an account? <Link to="/login" className="text-primary font-bold hover:underline">Log in here</Link>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Register;



