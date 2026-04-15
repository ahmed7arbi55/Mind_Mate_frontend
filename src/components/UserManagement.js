import React, { useState, useEffect, useCallback } from 'react';
import ApiService from '../services/ApiService';

const UserManagement = ({ onUserClick }) => {
    const [activeEndpoint, setActiveEndpoint] = useState('getUsers');
    const [formData, setFormData] = useState({});
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize] = useState(5);
    const [totalPages, setTotalPages] = useState(1);
    const [departmentsList, setDepartmentsList] = useState([]);

    const fetchDepartments = useCallback(async () => {
        try {
            const res = await ApiService.getDepartments();
            const data = Array.isArray(res.data) ? res.data : (res.data.items || res.data.data || []);
            setDepartmentsList(data);
        } catch (err) {
            console.error("Failed to load departments", err);
        }
    }, []);

    const fetchUsers = useCallback(async () => {
        setLoading(true);
        setError(null);
        setResult(null);

        try {
            const url = `/api/User?pageNumber=${currentPage}&pageSize=${pageSize}`;
            const token = localStorage.getItem('token');
            const res = await fetch('https://127.0.0.1:7001' + url, {
                method: 'GET',
                headers: {
                    'Authorization': 'Bearer ' + token,
                    'Content-Type': 'application/json'
                }
            });

            if (!res.ok) {
                let errorMessage = 'Failed to fetch users.';
                try {
                    const errorData = await res.json();
                    errorMessage = errorData.message || errorMessage;
                } catch { }
                throw new Error(errorMessage);
            }

            const data = await res.json();
            setResult(data);

            // Calculate total pages if pagination data exists
            const usersList = Array.isArray(data) ? data : (data.items || data.data || []);
            if (data.totalCount || data.totalItems) {
                const total = data.totalCount || data.totalItems;
                setTotalPages(Math.ceil(total / pageSize));
            } else if (usersList.length === pageSize) {
                setTotalPages(currentPage + 1);
            } else {
                setTotalPages(currentPage);
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, [currentPage, pageSize]);

    // Auto-fetch users on component mount and page change
    useEffect(() => {
        fetchUsers();
    }, [fetchUsers]);

    // Fetch departments for the select dropdown
    useEffect(() => {
        fetchDepartments();
    }, [fetchDepartments]);

    const endpoints = [
        {
            id: 'getUserById',
            title: 'Get User By ID',
            endpoint: '/api/User/{id}',
            method: 'GET',
            inputs: [
                { name: 'id', label: 'User ID', type: 'number', required: true, isRoute: true }
            ]
        },
        {
            id: 'createUser',
            title: 'Create New User',
            endpoint: '/api/User',
            method: 'POST',
            inputs: [
                { name: 'username', label: 'Username', type: 'text', required: true, isBody: true },
                { name: 'email', label: 'Email', type: 'email', required: true, isBody: true },
                { name: 'password', label: 'Password', type: 'password', required: true, isBody: true },
                { name: 'confirmPassword', label: 'Confirm Password', type: 'password', required: true, isBody: false, tempValidation: true },
                { name: 'birthDate', label: 'Birth Date (YYYY-MM-DD)', type: 'date', required: true, isBody: true },
                { name: 'gender', label: 'Gender', type: 'select', required: true, isBody: true, options: [{value: '', label: 'Select Gender'}, {value: 'Male', label: 'Male'}, {value: 'Female', label: 'Female'}] },
                { name: 'departmentIds', label: 'Department', type: 'select', required: true, isBody: true, isArray: true }
            ]
        },
        {
            id: 'updateUser',
            title: 'Update User Details',
            endpoint: '/api/User/{id}',
            method: 'PUT',
            inputs: [
                { name: 'id', label: 'User ID to update', type: 'number', required: true, isRoute: true },
                { name: 'username', label: 'Username', type: 'text', required: false, isBody: true },
                { name: 'email', label: 'Email', type: 'email', required: false, isBody: true },
                { name: 'password', label: 'Password', type: 'password', required: false, isBody: true },
                { name: 'confirmPassword', label: 'Confirm Password', type: 'password', required: false, isBody: false, tempValidation: true },
                { name: 'birthDate', label: 'Birth Date (YYYY-MM-DD)', type: 'date', required: false, isBody: true },
                { name: 'gender', label: 'Gender', type: 'select', required: false, isBody: true, options: [{value: '', label: 'Select Gender'}, {value: 'Male', label: 'Male'}, {value: 'Female', label: 'Female'}] },
                { name: 'departmentIds', label: 'Department', type: 'select', required: false, isBody: true, isArray: true }
            ]
        },
        {
            id: 'deleteUser',
            title: 'Delete User',
            endpoint: '/api/User/{id}',
            method: 'DELETE',
            inputs: [
                { name: 'id', label: 'User ID', type: 'number', required: true, isRoute: true }
            ]
        }
    ];

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const toggleEndpoint = (id) => {
        // Only toggle off if it's already active, but default back to getUsers
        if (activeEndpoint === id) {
            setActiveEndpoint('getUsers');
            fetchUsers();
        } else {
            setActiveEndpoint(id);
        }
        setFormData({});
        setError(null);
        if (id !== 'getUsers') {
            setResult(null);
        }
    };

    const handleUserClick = (userId) => {
        if (onUserClick) {
            onUserClick(userId);
        }
    };

    const handlePageChange = (newPage) => {
        setCurrentPage(newPage);
        // fetchUsers will be called automatically by useEffect
    };

    const handleSubmit = async (config) => {
        setLoading(true);
        setError(null);
        setResult(null);

        // Validation for matching passwords
        if (formData.password || formData.confirmPassword) {
            if (formData.password !== formData.confirmPassword) {
                if (config.id === 'createUser' || (config.id === 'updateUser' && (formData.password || formData.confirmPassword))) {
                    setError('Passwords do not match');
                    setLoading(false);
                    return;
                }
            }
        }

        try {
            let url = config.endpoint;
            let queryParams = new URLSearchParams();
            let bodyData = {};

            // Auto-set pagination for getUsers endpoint
            if (config.id === 'getUsers') {
                queryParams.append('pageNumber', currentPage);
                queryParams.append('pageSize', pageSize);
            }

            config.inputs.forEach(input => {
                if (input.isRoute) {
                    url = url.replace(`{${input.name}}`, formData[input.name]);
                } else if (input.isBody && !input.tempValidation) {
                    if (formData[input.name] !== undefined && formData[input.name] !== '') {
                        if (input.isArray && input.type !== 'multi-select') {
                            // If it's an array field from a single select (like departmentIds),
                            // wrap the single ID in an array and convert to a number
                            bodyData[input.name] = [parseInt(formData[input.name])];
                        } else {
                            bodyData[input.name] = formData[input.name];
                        }
                    }
                } else {
                    if (formData[input.name] !== undefined && formData[input.name] !== '') {
                        queryParams.append(input.name, formData[input.name]);
                    }
                }
            });

            const queryString = queryParams.toString();
            const finalUrl = queryString ? url + "?" + queryString : url;

            const token = localStorage.getItem('token');
            const options = {
                method: config.method,
                headers: {
                    'Authorization': 'Bearer ' + token,
                    'Content-Type': 'application/json'
                }
            };

            if (config.method === 'POST' || config.method === 'PUT') {
                options.body = JSON.stringify(bodyData);
            }

            const res = await fetch('https://127.0.0.1:7001' + finalUrl, options);

            if (res.status === 204) {
                setResult({ message: 'Success (No Content returned)' });
                return;
            }

            if (!res.ok) {
                let errorMessage = 'Request failed.';
                try {
                    const errorData = await res.json();
                    errorMessage = errorData.message || JSON.stringify(errorData) || errorMessage;
                } catch { }
                throw new Error(errorMessage);
            }

            const data = await res.json();
            setResult(data);
            
            // Calculate total pages if pagination data exists
            const resultList = Array.isArray(data) ? data : (data.items || data.data || []);
            if (data.totalCount || data.totalItems) {
                const total = data.totalCount || data.totalItems;
                setTotalPages(Math.ceil(total / pageSize));
            } else if (resultList.length === pageSize) {
                setTotalPages(currentPage + 1);
            } else {
                setTotalPages(currentPage);
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full">
            {/* Hero Section / Header Metrics */}
            <div className="mb-12">
                <div className="flex flex-wrap gap-4 mb-8">
                    {endpoints.map((config) => (
                        <button 
                            key={config.id}
                            onClick={() => toggleEndpoint(config.id)}
                            className={`px-6 py-2.5 rounded-full font-bold shadow-lg transition-all ${activeEndpoint === config.id ? "bg-blue-600 text-white scale-105 shadow-blue-600/20" : "border border-blue-600/20 text-blue-600 hover:bg-blue-50"}`}
                        >
                            {config.title}
                        </button>
                    ))}
                </div>
            </div>

            {/* Content Section (Forms for Create/Update/Delete/GetByID) */}
            {activeEndpoint && activeEndpoint !== 'getUsers' && (
                <section className="bg-white shadow-xl shadow-blue-900/5 border border-gray-100 transition-all duration-700 ease-in-out relative z-10 overflow-hidden rounded-[2.5rem] p-8 mb-8 w-full block">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
                        <h3 className="text-xl font-bold text-[#142175]">
                            {endpoints.find(e => e.id === activeEndpoint)?.title}
                        </h3>
                    </div>

                    <div className="grid gap-6 max-w-2xl">
                        {endpoints.find(e => e.id === activeEndpoint)?.inputs.map(input => (
                            <div key={input.name} className="space-y-2">
                                <label className="text-sm font-bold text-gray-700">{input.label}</label>
                                {input.name === 'departmentIds' ? (
                                    <select
                                        name={input.name}
                                        value={formData[input.name] || ''}
                                        onChange={handleInputChange}
                                        required={input.required}
                                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-blue-600/20 focus:bg-white transition-all outline-none"
                                    >
                                        <option value="">Select Department</option>
                                        {departmentsList.map(dept => (
                                            <option key={dept.id} value={dept.id}>{dept.name || dept.departmentName}</option>
                                        ))}
                                    </select>
                                ) : input.type === 'select' ? (
                                    <select
                                        name={input.name}
                                        value={formData[input.name] || ''}
                                        onChange={handleInputChange}
                                        required={input.required}
                                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-blue-600/20 focus:bg-white transition-all outline-none"
                                    >
                                        {input.options.map(opt => (
                                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                                        ))}
                                    </select>
                                ) : (
                                    <input
                                        type={input.type}
                                        name={input.name}
                                        value={formData[input.name] || ''}
                                        onChange={handleInputChange}
                                        required={input.required}
                                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-blue-600/20 focus:bg-white transition-all outline-none"
                                    />
                                )}
                            </div>
                        ))}
                        
                        <button 
                            onClick={() => handleSubmit(endpoints.find(e => e.id === activeEndpoint))}
                            disabled={loading}
                            className="mt-4 px-8 py-3 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition-colors disabled:opacity-50 w-full shadow-lg shadow-blue-600/20"
                        >
                            {loading ? 'Processing...' : 'Submit Request'}
                        </button>

                        {error && (
                            <div className="p-4 bg-red-50 text-red-600 rounded-xl border border-red-100 text-sm font-bold">
                                {error}
                            </div>
                        )}
                    </div>
                </section>
            )}

            {/* Results Section */}
            {result && (
                <section className="bg-white rounded-[2.5rem] p-8 shadow-xl shadow-blue-900/5 mt-8 border border-gray-100 transition-all duration-700 ease-in-out w-full block">
                    <div className="mb-6 flex justify-between items-center">
                        <h3 className="text-xl font-bold text-[#142175]">Users Directory</h3>
                        {activeEndpoint === 'getUsers' && (
                            <p className="text-sm text-gray-500">Page {currentPage} of {totalPages}</p>
                        )}
                    </div>
                    {/* Data Rendering */}
                    {Array.isArray(result) || (result && result.items && Array.isArray(result.items)) || (result && result.id) ? (
                        <div className="overflow-x-auto mt-4 text-sm bg-white">
                            <table className="w-full min-w-[800px] text-left border-separate border-spacing-y-3">
                                <thead>
                                    <tr className="text-xs font-bold text-gray-600 tracking-wider">
                                        <th className="p-4 uppercase pl-6">ID</th>
                                        <th className="p-4 uppercase">Username</th>
                                        <th className="p-4 uppercase">Role</th>
                                        <th className="p-4 uppercase">Departmentnames</th>
                                        <th className="p-4 uppercase">Email</th>
                                        <th className="p-4 uppercase">BirthDate</th>
                                        <th className="p-4 uppercase">Gender</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {(Array.isArray(result) ? result : (result.items || result.data || (result.id ? [result] : []))).map((user, index) => (
                                        <tr 
                                            key={user.id || index} 
                                            className={`${index % 2 === 0 ? 'bg-[#f8f9fc]' : 'bg-white'} hover:bg-blue-50 cursor-pointer transition-colors`}
                                            onClick={() => handleUserClick(user.id)}
                                        >
                                            <td className="p-4 pl-6 rounded-l-2xl text-gray-800">{user.id}</td>
                                            <td className="p-4 text-[#142175] font-bold">{user.username || user.userName}</td>
                                            <td className="p-4">
                                                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gray-200 text-gray-700 text-xs font-bold">
                                                    {user.role !== undefined ? user.role : 'N/A'}
                                                </span>
                                            </td>
                                            <td className="p-4">
                                                <div className="flex flex-wrap gap-2">
                                                    {Array.isArray(user.departmentNames) && user.departmentNames.map((dept, dIdx) => (
                                                        <span key={dIdx} className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-bold bg-[#e3ecfc] text-[#142175] whitespace-nowrap">
                                                            {dept}
                                                        </span>
                                                    ))}
                                                    {(!user.departmentNames || user.departmentNames.length === 0) && (
                                                        <span className="text-gray-400 text-sm">-</span>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="p-4 text-gray-500 text-sm">{user.email}</td>
                                            <td className="p-4 text-gray-800 text-sm font-medium">{user.birthDate ? user.birthDate.split('T')[0] : 'N/A'}</td>
                                            <td className="p-4 rounded-r-2xl text-gray-800 text-sm font-medium">{user.gender || 'N/A'}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div className="bg-gray-50 rounded-2xl p-6 overflow-x-auto text-sm">
                            <pre className="text-gray-700 font-mono">{JSON.stringify(result, null, 2)}</pre>
                        </div>
                    )}
                    
                    {/* Pagination Controls */}
                    {activeEndpoint === 'getUsers' && (
                        <div className="flex justify-center items-center gap-4 mt-8">
                            <button
                                onClick={() => handlePageChange(currentPage - 1)}
                                disabled={currentPage === 1}
                                className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Previous
                            </button>
                            <div className="flex gap-2">
                                {[...Array(totalPages)].map((_, i) => (
                                    <button
                                        key={i}
                                        onClick={() => handlePageChange(i + 1)}
                                        className={`w-10 h-10 rounded-xl font-bold transition-colors ${
                                            currentPage === i + 1
                                                ? 'bg-blue-600 text-white'
                                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                        }`}
                                    >
                                        {i + 1}
                                    </button>
                                ))}
                            </div>
                            <button
                                onClick={() => handlePageChange(currentPage + 1)}
                                disabled={currentPage >= totalPages}
                                className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Next
                            </button>
                        </div>
                    )}
                </section>
            )}
        </div>
    );
};

export default UserManagement;
