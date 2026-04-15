import React, { useState, useEffect, useCallback } from 'react';
import ReportCharts from './ReportCharts';
import ApiService from '../services/ApiService';

const AnalysisReports = ({ selectedUserId }) => {
    const [activeReport, setActiveReport] = useState(null);
    const [formData, setFormData] = useState({});
    const [reportResult, setReportResult] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    
    // Users list state
    const [users, setUsers] = useState([]);
    const [usersLoading, setUsersLoading] = useState(false);
    const [usersError, setUsersError] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize] = useState(5);
    const [totalPages, setTotalPages] = useState(1);
    const [selectedUser, setSelectedUser] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    // Departments list state
    const [departments, setDepartments] = useState([]);
    const [deptsLoading, setDeptsLoading] = useState(false);
    const [deptsError, setDeptsError] = useState(null);
    const [deptCurrentPage, setDeptCurrentPage] = useState(1);
    const [deptTotalPages, setDeptTotalPages] = useState(1);
    const [selectedDepartment, setSelectedDepartment] = useState(null);
    const [deptSearchTerm, setDeptSearchTerm] = useState('');

    const fetchUsers = useCallback(async () => {
        setUsersLoading(true);
        setUsersError(null);

        try {
            const res = await ApiService.getAllUsers(currentPage, pageSize);
            const data = res.data;
            const usersList = Array.isArray(data) ? data : (data.items || data.data || []);
            setUsers(usersList);

            // Calculate total pages
            if (data.totalCount || data.totalItems) {
                const total = data.totalCount || data.totalItems;
                setTotalPages(Math.ceil(total / pageSize));
            } else if (usersList.length === pageSize) {
                setTotalPages(currentPage + 1);
            } else {
                setTotalPages(currentPage);
            }
        } catch (err) {
            let errorMessage = 'Failed to fetch users.';
            if (err.response && err.response.data && err.response.data.message) {
                errorMessage = err.response.data.message;
            }
            setUsersError(errorMessage);
        } finally {
            setUsersLoading(false);
        }
    }, [currentPage, pageSize]);

    const fetchDepartments = useCallback(async () => {
        setDeptsLoading(true);
        setDeptsError(null);

        try {
            const res = await ApiService.getAllDepartments(deptCurrentPage, pageSize);
            const data = res.data;
            const deptsList = Array.isArray(data) ? data : (data.items || data.data || []);
            setDepartments(deptsList);

            // Calculate total pages
            if (data.totalCount || data.totalItems) {
                const total = data.totalCount || data.totalItems;
                setDeptTotalPages(Math.ceil(total / pageSize));
            } else if (deptsList.length === pageSize) {
                setDeptTotalPages(deptCurrentPage + 1);
            } else {
                setDeptTotalPages(deptCurrentPage);
            }
        } catch (err) {
            let errorMessage = 'Failed to fetch departments.';
            if (err.response && err.response.data && err.response.data.message) {
                errorMessage = err.response.data.message;
            }
            setDeptsError(errorMessage);
        } finally {
            setDeptsLoading(false);
        }
    }, [deptCurrentPage, pageSize]);

    // Fetch users on component mount and page change
    useEffect(() => {
        fetchUsers();
    }, [fetchUsers]);

    // Fetch departments on component mount and page change
    useEffect(() => {
        fetchDepartments();
    }, [fetchDepartments]);

    // Auto-fetch user daily report when selectedUserId is provided
    useEffect(() => {
        if (selectedUserId) {
            const today = new Date().toISOString().split('T')[0];
            setActiveReport('userDaily');
            setFormData({ userId: selectedUserId, date: today });
            
            // Try to find selected user in current page, else fallback
            setSelectedUser(prev => {
                const user = users.find(u => u.id === selectedUserId);
                return user || prev || { id: selectedUserId, username: `User ${selectedUserId}`, userName: `User ${selectedUserId}` };
            });

            // Auto-submit to fetch the report
            fetchUserReport(selectedUserId, today);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectedUserId]);

    const fetchUserReport = async (userId, date) => {
        setLoading(true);
        setError(null);
        setReportResult(null);

        try {
            const url = `/AnalysisReport/user/daily?userId=${userId}&date=${date}`;
            const res = await ApiService.getAnalysisReport(url);
            const data = res.data;
            console.log('Report Data:', data); // Debug: log the data
            setReportResult(data);
        } catch (err) {
            let errorMessage = 'Failed to fetch report.';
            if (err.response && err.response.data && err.response.data.message) {
                errorMessage = err.response.data.message;
            }
            setError(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    const handleUserClick = (user) => {
        setSelectedUser(user);
        const today = new Date().toISOString().split('T')[0];
        
        // Fill form based on current active report
        const report = reports.find(r => r.id === activeReport);
        if (report) {
            if (report.id === 'userDaily') {
                setFormData({ userId: user.id, date: today });
                fetchUserReport(user.id, today);
            } else if (report.id === 'userWeekly') {
                setFormData({ userId: user.id, startDate: today });
            } else if (report.id === 'userMonthly') {
                const currentYear = new Date().getFullYear();
                const currentMonth = new Date().getMonth() + 1;
                setFormData({ userId: user.id, year: currentYear, month: currentMonth });
            }
        } else {
            // Default to userDaily if no report selected
            setActiveReport('userDaily');
            setFormData({ userId: user.id, date: today });
            fetchUserReport(user.id, today);
        }
    };

    const handleBackToUsers = () => {
        setReportResult(null);
        setError(null);
        setSelectedUser(null);
    };

    const handlePageChange = (newPage) => {
        setCurrentPage(newPage);
    };

    const filteredUsers = users.filter(user => 
        (user.username || user.userName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (user.email || '').toLowerCase().includes(searchTerm.toLowerCase())
    );

    const filteredDepartments = departments.filter(dept => 
        (dept.name || '').toLowerCase().includes(deptSearchTerm.toLowerCase()) ||
        (dept.id?.toString() || '').includes(deptSearchTerm)
    );

    // Helper to check if current active report is a user report
    const isUserReport = (reportId) => {
        if (!reportId) return false;
        return reportId.toLowerCase().includes('user');
    };

    // Helper to check if current active report is a department report
    const isDeptReport = (reportId) => {
        if (!reportId) return false;
        return reportId.toLowerCase().includes('dept');
    };

    const handleDepartmentClick = (dept) => {
        setSelectedDepartment(dept);
        const today = new Date().toISOString().split('T')[0];
        
        // Determine which input field to fill based on report type
        const report = reports.find(r => r.id === activeReport);
        if (report) {
            const hasNameField = report.inputs.some(input => input.name === 'name');
            if (hasNameField) {
                setFormData({ name: dept.name, date: today });
            } else {
                setFormData({ id: dept.id, date: today });
            }
        }
    };

    const handleDeptPageChange = (newPage) => {
        setDeptCurrentPage(newPage);
    };

    const reports = [
        {
            id: 'userDaily',
            title: 'User Daily Report',
            endpoint: '/api/AnalysisReport/user/daily',
            method: 'GET',
            inputs: [
                { name: 'userId', label: 'User ID', type: 'number', required: true },
                { name: 'date', label: 'Date (YYYY-MM-DD)', type: 'date', required: true }
            ]
        },
        {
            id: 'userWeekly',
            title: 'User Weekly Report',
            endpoint: '/api/AnalysisReport/user/weekly',
            method: 'GET',
            inputs: [
                { name: 'userId', label: 'User ID', type: 'number', required: true },
                { name: 'startDate', label: 'Start Date (YYYY-MM-DD)', type: 'date', required: true }
            ]
        },
        {
            id: 'userMonthly',
            title: 'User Monthly Report',
            endpoint: '/api/AnalysisReport/user/monthly',
            method: 'GET',
            inputs: [
                { name: 'userId', label: 'User ID', type: 'number', required: true },
                { name: 'year', label: 'Year', type: 'number', required: true },
                { name: 'month', label: 'Month (1-12)', type: 'number', required: true }
            ]
        },
        {
            id: 'deptDailyId',
            title: 'Department Daily Report by ID',
            endpoint: '/api/AnalysisReport/dept/daily/{id}',
            method: 'GET',
            inputs: [
                { name: 'id', label: 'Department ID', type: 'number', required: true, isRoute: true },
                { name: 'date', label: 'Date (YYYY-MM-DD)', type: 'date', required: true }
            ]
        },
        {
            id: 'deptMonthlyId',
            title: 'Department Monthly Report by ID',
            endpoint: '/api/AnalysisReport/dept/monthly/{id}',
            method: 'GET',
            inputs: [
                { name: 'id', label: 'Department ID', type: 'number', required: true, isRoute: true },
                { name: 'year', label: 'Year', type: 'number', required: true },
                { name: 'month', label: 'Month (1-12)', type: 'number', required: true }
            ]
        },
        {
            id: 'deptDailyName',
            title: 'Department Daily Report by Name',
            endpoint: '/api/AnalysisReport/dept/name/daily',
            method: 'GET',
            inputs: [
                { name: 'name', label: 'Department Name', type: 'text', required: true },
                { name: 'date', label: 'Date (YYYY-MM-DD)', type: 'date', required: true }
            ]
        },
        {
            id: 'deptMonthlyName',
            title: 'Department Monthly Report by Name',
            endpoint: '/api/AnalysisReport/dept/name/monthly',
            method: 'GET',
            inputs: [
                { name: 'name', label: 'Department Name', type: 'text', required: true },
                { name: 'year', label: 'Year', type: 'number', required: true },
                { name: 'month', label: 'Month (1-12)', type: 'number', required: true }
            ]
        }
    ];

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (report) => {
        setLoading(true);
        setError(null);
        setReportResult(null);

        try {
            let url = report.endpoint;
            let queryParams = {};

            report.inputs.forEach(input => {
                if (input.isRoute) {
                    url = url.replace(`{${input.name}}`, formData[input.name]); 
                } else {
                    queryParams[input.name] = formData[input.name];
                }
            });

            // Strip the /api prefix because ApiService already has it in its baseURL
            if (url.startsWith('/api')) {
                url = url.substring(4);
            }

            const res = await ApiService.getAnalysisReport(url, queryParams);
            setReportResult(res.data);
        } catch (err) {
            let errorMessage = 'Failed to fetch report.';
            if (err.response && err.response.data && err.response.data.message) {
                errorMessage = err.response.data.message;
            }
            setError(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full">
            <style>
            {`
            @keyframes animateSlideDown {
                0% { opacity: 0; transform: translateY(-40px); }
                100% { opacity: 1; transform: translateY(0); }
            }
            .slide-in-down-anim {
                animation: animateSlideDown 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards;
            }
            .layout-smooth-shift {
                transition: all 0.7s cubic-bezier(0.16, 1, 0.3, 1);
            }
            `}
            </style>

            {/* Header Section */}
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-[#142175] mb-4">Analysis Reports</h2>
                {selectedUser && (
                    <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-4 flex justify-between items-center">
                        <p className="text-sm text-blue-800">
                            <span className="font-semibold">Selected User:</span> {selectedUser.username || selectedUser.userName} (ID: {selectedUser.id})
                        </p>
                        <button 
                            onClick={handleBackToUsers}
                            className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 transition-colors"
                        >
                            Clear Selection
                        </button>
                    </div>
                )}
            </div>

            {/* Reports Section - Always visible */}
            <div className="mb-6">
                <div className="flex flex-wrap gap-3">
                    {reports.map((report) => (
                        <button
                            key={report.id}
                            onClick={() => {
                                setActiveReport(report.id);
                                setFormData({});
                                setReportResult(null);
                                setError(null);
                                setSelectedUser(null);
                                setSelectedDepartment(null);
                            }}
                            className={`px-4 py-2 rounded-lg transition-colors text-sm font-medium ${
                                activeReport === report.id 
                                    ? 'bg-blue-600 text-white' 
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                        >
                            {report.title}
                        </button>
                    ))}
                </div>
            </div>

            {/* Search Input - Always show users or departments search based on active report */}
            <div className="mb-6">
                {(!activeReport || isUserReport(activeReport)) ? (
                    <input
                        type="text"
                        placeholder="Search users by name or email..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-blue-600/20 focus:bg-white focus:border-blue-300 transition-all outline-none"
                    />
                ) : (
                    <input
                        type="text"
                        placeholder="Search departments by name or ID..."
                        value={deptSearchTerm}
                        onChange={(e) => setDeptSearchTerm(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-blue-600/20 focus:bg-white focus:border-blue-300 transition-all outline-none"
                    />
                )}
            </div>

            {/* Users Table - Show when no report selected or user report selected */}
            {(!activeReport || isUserReport(activeReport)) && (
            <div className="bg-white rounded-[2.5rem] p-8 shadow-xl shadow-blue-900/5 border border-gray-100 mb-8">
                <div className="mb-6 flex justify-between items-center">
                    <h3 className="text-xl font-bold text-[#142175]">Users Directory</h3>
                    <p className="text-sm text-gray-500">Page {currentPage} of {totalPages}</p>
                </div>

                {usersLoading ? (
                    <div className="flex justify-center items-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                    </div>
                ) : usersError ? (
                    <div className="bg-red-50 text-red-600 rounded-xl p-4 text-center">
                        {usersError}
                    </div>
                ) : filteredUsers.length === 0 ? (
                    <div className="text-center py-12 text-gray-500">
                        No users found
                    </div>
                ) : (
                    <>
                        <div className="overflow-x-auto text-sm bg-white">
                            <table className="w-full min-w-[800px] text-left border-separate border-spacing-y-3">
                                <thead>
                                    <tr className="text-xs font-bold text-gray-600 tracking-wider">
                                        <th className="p-4 uppercase pl-6">ID</th>
                                        <th className="p-4 uppercase">Username</th>
                                        <th className="p-4 uppercase">Role</th>
                                        <th className="p-4 uppercase">Departments</th>
                                        <th className="p-4 uppercase">Email</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredUsers.map((user, index) => (
                                        <tr 
                                            key={user.id || index} 
                                            className={`${index % 2 === 0 ? 'bg-[#f8f9fc]' : 'bg-white'} ${selectedUser?.id === user.id ? 'bg-blue-100' : ''} hover:bg-blue-50 cursor-pointer transition-colors`}
                                            onClick={() => handleUserClick(user)}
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
                                            <td className="p-4 rounded-r-2xl text-gray-500 text-sm">{user.email}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination Controls */}
                        {filteredUsers.length > 0 && (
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
                                    disabled={currentPage === totalPages}
                                    className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Next
                                </button>
                            </div>
                        )}
                    </>
                )}
            </div>
            )}

            {/* Departments Table - Show when department report selected */}
            {activeReport && isDeptReport(activeReport) && (
            <div className="bg-white rounded-[2.5rem] p-8 shadow-xl shadow-blue-900/5 border border-gray-100 mb-8">
                <div className="mb-6 flex justify-between items-center">
                    <h3 className="text-xl font-bold text-[#142175]">Departments Directory</h3>
                    <p className="text-sm text-gray-500">Page {deptCurrentPage} of {deptTotalPages}</p>
                </div>

                {deptsLoading ? (
                    <div className="flex justify-center items-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                    </div>
                ) : deptsError ? (
                    <div className="bg-red-50 text-red-600 rounded-xl p-4 text-center">
                        {deptsError}
                    </div>
                ) : filteredDepartments.length === 0 ? (
                    <div className="text-center py-12 text-gray-500">
                        No departments found
                    </div>
                ) : (
                    <>
                        <div className="overflow-x-auto text-sm bg-white">
                            <table className="w-full min-w-[600px] text-left border-separate border-spacing-y-3">
                                <thead>
                                    <tr className="text-xs font-bold text-gray-600 tracking-wider">
                                        <th className="p-4 uppercase pl-6">ID</th>
                                        <th className="p-4 uppercase">Department Name</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredDepartments.map((dept, index) => (
                                        <tr 
                                            key={dept.id || index} 
                                            className={`${index % 2 === 0 ? 'bg-[#f8f9fc]' : 'bg-white'} ${selectedDepartment?.id === dept.id ? 'bg-blue-100' : ''} hover:bg-blue-50 cursor-pointer transition-colors`}
                                            onClick={() => handleDepartmentClick(dept)}
                                        >
                                            <td className="p-4 pl-6 rounded-l-2xl text-gray-800">{dept.id}</td>
                                            <td className="p-4 rounded-r-2xl text-[#142175] font-bold">{dept.name}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination Controls */}
                        {filteredDepartments.length > 0 && (
                            <div className="flex justify-center items-center gap-4 mt-8">
                                <button
                                    onClick={() => handleDeptPageChange(deptCurrentPage - 1)}
                                    disabled={deptCurrentPage === 1}
                                    className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Previous
                                </button>
                                <div className="flex gap-2">
                                    {[...Array(deptTotalPages)].map((_, i) => (
                                        <button
                                            key={i}
                                            onClick={() => handleDeptPageChange(i + 1)}
                                            className={`w-10 h-10 rounded-xl font-bold transition-colors ${
                                                deptCurrentPage === i + 1
                                                    ? 'bg-blue-600 text-white'
                                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                            }`}
                                        >
                                            {i + 1}
                                        </button>
                                    ))}
                                </div>
                                <button
                                    onClick={() => handleDeptPageChange(deptCurrentPage + 1)}
                                    disabled={deptCurrentPage === deptTotalPages}
                                    className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Next
                                </button>
                            </div>
                        )}
                    </>
                )}
            </div>
            )}

            {/* Report Display Section */}
            <>
            {loading && (
                <div className="bg-white rounded-[2.5rem] p-8 shadow-xl shadow-blue-900/5 border border-gray-100 mb-8">
                    <div className="flex justify-center items-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                    </div>
                </div>
            )}

            {reportResult && (
                <div id="report-results-section" className="bg-white rounded-[2.5rem] p-8 shadow-xl shadow-blue-900/5 border border-gray-100 slide-in-down-anim w-full min-w-[600px] mb-8">
                    <div className="mb-6 flex justify-between items-center">
                        <h3 className="text-xl font-bold text-[#142175]">
                            {reports.find(r => r.id === activeReport)?.title || 'Report'}
                        </h3>
                        <button onClick={() => setReportResult(null)} className="text-sm text-gray-400 hover:text-gray-600">Clear</button>
                    </div>
                    
                    {error && (
                        <div className="p-4 bg-red-50 text-red-600 rounded-xl border border-red-100 text-sm font-bold mb-4">
                            {error}
                        </div>
                    )}

                    {/* Report Data Rendering */}
                    {Array.isArray(reportResult) || (reportResult && reportResult.items && Array.isArray(reportResult.items)) || (reportResult && typeof reportResult === 'object') ? (
                        <div className="space-y-6">
                            {(Array.isArray(reportResult) ? reportResult : (reportResult.items || reportResult.data || (typeof reportResult === 'object' ? [reportResult] : []))).map((item, idx) => (
                                <div key={`chart-${idx}`} className="mb-8">
                                    {/* Report Metadata details */}
                                    <div className="flex flex-wrap items-center gap-4 mb-6 text-sm text-gray-600 bg-gray-50/50 p-4 rounded-xl border border-gray-100">
                                        {item.startDate && <div><span className="font-semibold text-gray-800">From:</span> {new Date(item.startDate).toLocaleDateString()}</div>}
                                        {item.endDate && <div><span className="font-semibold text-gray-800">To:</span> {new Date(item.endDate).toLocaleDateString()}</div>}
                                        {(item.userId || item.departmentId) && (
                                            <div><span className="font-semibold text-gray-800">ID:</span> {item.userId || item.departmentId}</div>
                                        )}
                                    </div>
                                    
                                    {/* Charts */}
                                    {(item.averageStatus !== undefined && item.timeSeriesData !== undefined) ? (
                                        <div className="min-h-[400px] w-full" key={`chart-${idx}-${item.userId || item.departmentId || idx}`}>
                                            <ReportCharts data={item} />
                                        </div>
                                    ) : (
                                        <div className="text-center p-8 bg-gray-50 rounded-xl text-gray-500 font-medium">No graphical data available for this report.</div>
                                    )}
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="bg-gray-50 rounded-2xl p-6 overflow-x-auto text-sm">
                            <pre className="text-gray-700 font-mono">{JSON.stringify(reportResult, null, 2)}</pre>
                        </div>
                    )}
                </div>
            )}
            </>
            )}

            {/* Active Report Form - Always show below tables when a report is selected */}
            {activeReport && (
                <div id="report-form-section" className="mt-6 bg-white rounded-[2.5rem] p-8 shadow-xl shadow-blue-900/5 border border-gray-100">
                    <div className="flex flex-col justify-between items-start gap-2 mb-6">
                        <h3 className="text-xl font-bold text-[#142175]">
                            {reports.find(r => r.id === activeReport)?.title}
                        </h3>
                        <p className="text-sm text-gray-500">
                            {activeReport === 'userDaily' 
                                ? (selectedUser ? `Selected User: ${selectedUser.username || selectedUser.userName} (ID: ${selectedUser.id})` : 'Select a user from the table above')
                                : isUserReport(activeReport) 
                                    ? (selectedUser ? `Selected User: ${selectedUser.username || selectedUser.userName} (ID: ${selectedUser.id})` : 'Select a user from the table above to auto-fill')
                                    : (selectedDepartment ? `Selected Department: ${selectedDepartment.name} (ID: ${selectedDepartment.id})` : 'Select a department from the table above to auto-fill')
                            }
                        </p>
                    </div>

                    <form onSubmit={(e) => { e.preventDefault(); handleSubmit(reports.find(r => r.id === activeReport)); }} className="grid gap-5 max-w-2xl">
                        {reports.find(r => r.id === activeReport)?.inputs.map(input => {
                            const isAutoFilledId = (input.name === 'userId' && selectedUser) || (input.name === 'id' && selectedDepartment) || (input.name === 'name' && selectedDepartment);
                            return (
                                <div key={input.name} className="space-y-1.5">
                                    <label className="text-sm font-bold text-gray-700">{input.label}</label>
                                    <input
                                        type={input.type}
                                        name={input.name}
                                        value={formData[input.name] || ''}
                                        onChange={handleInputChange}
                                        required={input.required}
                                        disabled={isAutoFilledId}
                                        readOnly={isAutoFilledId}
                                        className="w-full px-3 py-2.5 rounded-xl bg-gray-50 border border-gray-100 focus:ring-2 focus:ring-blue-600/20 focus:bg-white focus:border-blue-300 transition-all outline-none text-sm disabled:bg-gray-100 disabled:text-gray-500 disabled:border-gray-200 disabled:cursor-not-allowed"
                                        placeholder={isAutoFilledId ? "Auto-filled from selection" : ""}
                                    />
                                </div>
                            );
                        })}
                        
                        <button 
                            type="submit"
                            disabled={loading}
                            className="mt-4 px-8 py-3 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition-colors disabled:opacity-50 w-full shadow-lg shadow-blue-600/20"
                        >
                            {loading ? 'Processing...' : 'Get Report'}
                        </button>

                        {error && (
                            <div className="p-4 bg-red-50 text-red-600 rounded-xl border border-red-100 text-sm font-bold">
                                {error}
                            </div>
                        )}
                    </form>
                </div>
            )}
        </div>
    );
};

export default AnalysisReports;
