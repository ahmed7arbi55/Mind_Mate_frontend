import React, { useState, useEffect, useCallback } from 'react';

const DepartmentManagement = () => {
    const [activeEndpoint, setActiveEndpoint] = useState('getDepartments');
    const [formData, setFormData] = useState({});
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize] = useState(5);
    const [totalPages, setTotalPages] = useState(1);

    const fetchDepartments = useCallback(async () => {
        setLoading(true);
        setError(null);
        setResult(null);

        try {
            const url = `/api/Department?pageNumber=${currentPage}&pageSize=${pageSize}`;
            const token = localStorage.getItem('token');
            const res = await fetch('https://127.0.0.1:7001' + url, {
                method: 'GET',
                headers: {
                    'Authorization': 'Bearer ' + token,
                    'Content-Type': 'application/json'
                }
            });

            if (!res.ok) {
                let errorMessage = 'Failed to fetch departments.';
                try {
                    const errorData = await res.json();
                    errorMessage = errorData.message || errorMessage;
                } catch { }
                throw new Error(errorMessage);
            }

            const data = await res.json();
            setResult(data);

            // Calculate total pages if pagination data exists
            const deptsList = Array.isArray(data) ? data : (data.items || data.data || []);
            if (data.totalCount || data.totalItems) {
                const total = data.totalCount || data.totalItems;
                setTotalPages(Math.ceil(total / pageSize));
            } else if (deptsList.length === pageSize) {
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

    // Auto-fetch departments on component mount and page change
    useEffect(() => {
        fetchDepartments();
    }, [fetchDepartments]);

    const endpoints = [
        {
            id: 'getDepartmentById',
            title: 'Get Department By ID',
            endpoint: '/api/Department/{id}',
            method: 'GET',
            inputs: [
                { name: 'id', label: 'Department ID', type: 'number', required: true, isRoute: true }
            ]
        },
        {
            id: 'createDepartment',
            title: 'Create New Department',
            endpoint: '/api/Department',
            method: 'POST',
            inputs: [
                { name: 'name', label: 'Department Name', type: 'text', required: true, isBody: true }
            ]
        },
        {
            id: 'updateDepartment',
            title: 'Update Department',
            endpoint: '/api/Department/{id}',
            method: 'PUT',
            inputs: [
                { name: 'id', label: 'Department ID', type: 'number', required: true, isRoute: true },
                { name: 'name', label: 'Department Name', type: 'text', required: true, isBody: true }
            ]
        },
        {
            id: 'deleteDepartment',
            title: 'Delete Department',
            endpoint: '/api/Department/{id}',
            method: 'DELETE',
            inputs: [
                { name: 'id', label: 'Department ID', type: 'number', required: true, isRoute: true }
            ]
        }
    ];

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const toggleEndpoint = (id) => {
        if (activeEndpoint === id) {
            setActiveEndpoint('getDepartments');
            fetchDepartments();
        } else {
            setActiveEndpoint(id);
        }
        setFormData({});
        setError(null);
        if (id !== 'getDepartments') {
            setResult(null);
        }
    };

    const handlePageChange = (newPage) => {
        setCurrentPage(newPage);
        // fetchDepartments will be called automatically by useEffect
    };

    const handleSubmit = async (config) => {
        setLoading(true);
        setError(null);
        setResult(null);

        try {
            let url = config.endpoint;
            let queryParams = new URLSearchParams();
            let bodyData = {};

            // Auto-set pagination for getDepartments endpoint
            if (config.id === 'getDepartments') {
                queryParams.append('pageNumber', currentPage);
                queryParams.append('pageSize', pageSize);
            }

            config.inputs.forEach(input => {
                if (input.isRoute) {
                    url = url.replace(`{${input.name}}`, formData[input.name]);
                } else if (input.isBody) {
                    if (formData[input.name] !== undefined) {
                        bodyData[input.name] = formData[input.name];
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

            {/* Content Section */}
            {activeEndpoint && activeEndpoint !== 'getDepartments' && (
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
                                <input
                                    type={input.type}
                                    name={input.name}
                                    value={formData[input.name] || ''}
                                    onChange={handleInputChange}
                                    required={input.required}
                                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-blue-600/20 focus:bg-white transition-all outline-none"
                                />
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
                <section className="bg-white rounded-[2.5rem] p-8 shadow-xl shadow-blue-900/5 border border-gray-100 transition-all duration-700 ease-in-out transform w-full block">
                    <div className="mb-6 flex justify-between items-center">
                        <h3 className="text-xl font-bold text-[#142175]">Departments Directory</h3>
                        {activeEndpoint === 'getDepartments' && (
                            <p className="text-sm text-gray-500">Page {currentPage} of {totalPages}</p>
                        )}
                    </div>
                    {/* Data Rendering */}
                    {Array.isArray(result) || (result && result.items && Array.isArray(result.items)) || (result && result.id) ? (
                        <div className="overflow-x-auto mt-4 text-sm bg-white">
                            <table className="w-full min-w-[500px] text-left border-separate border-spacing-y-3">
                                <thead>
                                    <tr className="text-xs font-bold text-gray-600 tracking-wider">
                                        <th className="p-4 uppercase pl-6">ID</th>
                                        <th className="p-4 uppercase">Department Name</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {(Array.isArray(result) ? result : (result.items || result.data || (result.id ? [result] : []))).map((dept, index) => (
                                        <tr key={dept.id || index} className={`${index % 2 === 0 ? 'bg-[#f8f9fc]' : 'bg-white'} hover:bg-gray-50 transition-colors`}>
                                            <td className="p-4 pl-6 rounded-l-2xl text-gray-800 font-medium">{dept.id}</td>
                                            <td className="p-4 rounded-r-2xl text-[#142175] font-bold">
                                                <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-bold bg-[#e3ecfc] text-[#142175] whitespace-nowrap">
                                                    {dept.name || dept.departmentName || 'N/A'}
                                                </span>
                                            </td>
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
                    {activeEndpoint === 'getDepartments' && (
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

export default DepartmentManagement;
