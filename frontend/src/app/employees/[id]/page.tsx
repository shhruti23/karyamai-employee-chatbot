'use client';

import React from 'react';
import { MainLayout } from '@/components/MainLayout';
import { Avatar } from '@/components/ui/Avatar';
import { Mail, Phone, MapPin, Calendar, Briefcase, Award, TrendingUp, Clock, CheckCircle, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { Badge } from '@/components/ui/Badge';

// Mock Data Store (Ideally this would be in a separate file or API)
const employeesData: Record<string, any> = {
    '1': {
        name: 'Alex Chen',
        role: 'Senior Developer',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
        email: 'alex.chen@karyam.ai',
        phone: '+1 (555) 123-4567',
        location: 'San Francisco, CA',
        joined: 'Jan 2021',
        status: 'available',
        performanceData: [
            { name: 'Mon', score: 85, tasks: 4 },
            { name: 'Tue', score: 92, tasks: 5 },
            { name: 'Wed', score: 88, tasks: 3 },
            { name: 'Thu', score: 95, tasks: 6 },
            { name: 'Fri', score: 90, tasks: 4 },
            { name: 'Sat', score: 0, tasks: 0 },
            { name: 'Sun', score: 0, tasks: 0 },
        ],
        attendanceData: [
            { name: 'Week 1', present: 5, absent: 0 },
            { name: 'Week 2', present: 4, absent: 1 },
            { name: 'Week 3', present: 5, absent: 0 },
            { name: 'Week 4', present: 5, absent: 0 },
        ],
        currentProject: {
            name: 'Auth System v2',
            progress: 75,
            role: 'Lead',
            deadline: 'Dec 30, 2024'
        },
        skills: ['React', 'Node.js', 'Typescript', 'AWS', 'GraphQL'],
        pastProjects: [
            { name: 'Legacy Migration', outcome: 'Success', date: 'Oct 2023' },
            { name: 'API Gateway', outcome: 'Success', date: 'Aug 2023' },
        ]
    },
    '2': {
        name: 'Maria Garcia',
        role: 'UI/UX Designer',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
        email: 'maria.garcia@karyam.ai',
        phone: '+1 (555) 987-6543',
        location: 'New York, NY',
        joined: 'Mar 2022',
        status: 'busy',
        performanceData: [
            { name: 'Mon', score: 78, tasks: 3 },
            { name: 'Tue', score: 85, tasks: 4 },
            { name: 'Wed', score: 82, tasks: 4 },
            { name: 'Thu', score: 88, tasks: 5 },
            { name: 'Fri', score: 85, tasks: 4 },
        ],
        attendanceData: [
            { name: 'Week 1', present: 5, absent: 0 },
            { name: 'Week 2', present: 5, absent: 0 },
            { name: 'Week 3', present: 5, absent: 0 },
            { name: 'Week 4', present: 4, absent: 1 },
        ],
        currentProject: {
            name: 'Karyam Dashboard Design',
            progress: 40,
            role: 'Designer',
            deadline: 'Jan 15, 2025'
        },
        skills: ['Figma', 'Adobe XD', 'CSS', 'Tailwind', 'Prototyping'],
        pastProjects: [
            { name: 'Mobile App Redesign', outcome: 'Success', date: 'Sep 2023' }
        ]
    },
    '3': { // James
        name: 'James Wilson',
        role: 'QA Engineer',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
        email: 'james.wilson@karyam.ai',
        phone: '+1 (555) 456-7890',
        location: 'Remote',
        joined: 'Jun 2021',
        status: 'available',
        performanceData: [
            { name: 'Mon', score: 88, tasks: 6 },
            { name: 'Tue', score: 90, tasks: 7 },
            { name: 'Wed', score: 85, tasks: 5 },
            { name: 'Thu', score: 87, tasks: 6 },
            { name: 'Fri', score: 89, tasks: 5 },
        ],
        attendanceData: [
            { name: 'Week 1', present: 5, absent: 0 },
            { name: 'Week 2', present: 5, absent: 0 },
            { name: 'Week 3', present: 5, absent: 0 },
            { name: 'Week 4', present: 5, absent: 0 },
        ],
        currentProject: {
            name: 'Automated Testing Suite',
            progress: 60,
            role: 'QA Lead',
            deadline: 'Feb 01, 2025'
        },
        skills: ['Selenium', 'Jest', 'Python', 'Cypress', 'CI/CD'],
        pastProjects: [
            { name: 'Performance Audit', outcome: 'Success', date: 'Nov 2023' }
        ]
    },
    '4': { // Priya
        name: 'Priya Patel',
        role: 'Backend Developer',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop',
        email: 'priya.patel@karyam.ai',
        phone: '+1 (555) 789-0123',
        location: 'London, UK',
        joined: 'Sep 2020',
        status: 'available',
        performanceData: [
            { name: 'Mon', score: 95, tasks: 5 },
            { name: 'Tue', score: 94, tasks: 5 },
            { name: 'Wed', score: 96, tasks: 6 },
            { name: 'Thu', score: 93, tasks: 5 },
            { name: 'Fri', score: 95, tasks: 5 },
        ],
        attendanceData: [
            { name: 'Week 1', present: 5, absent: 0 },
            { name: 'Week 2', present: 5, absent: 0 },
            { name: 'Week 3', present: 5, absent: 0 },
            { name: 'Week 4', present: 5, absent: 0 },
        ],
        currentProject: {
            name: 'Database Migration',
            progress: 90,
            role: 'Architect',
            deadline: 'Dec 25, 2024'
        },
        skills: ['PostgreSQL', 'Redis', 'Node.js', 'Microservices', 'Docker'],
        pastProjects: [
            { name: 'Auth Service', outcome: 'Success', date: 'Jul 2023' },
            { name: 'Payment Integration', outcome: 'Success', date: 'May 2023' }
        ]
    }
};

export default function EmployeeProfile({ params }: { params: Promise<{ id: string }> }) {
    // Unwrap params using React.use() for Next.js 15+ compatibility
    const resolvedParams = React.use(params);
    const [employee, setEmployee] = React.useState<any>(employeesData[resolvedParams.id] || employeesData['1']);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        const fetchEmployee = async () => {
            try {
                const { employeeApi } = await import('@/lib/api');
                const res = await employeeApi.get(resolvedParams.id);
                if (res.data) {
                    // Merge API data with demo chart/project data
                    const demoData = employeesData[resolvedParams.id] || employeesData['1'];
                    setEmployee({
                        ...demoData,
                        name: res.data.name || demoData.name,
                        role: res.data.role || demoData.role,
                        email: res.data.email || demoData.email,
                        phone: res.data.phone || demoData.phone,
                        location: res.data.location || demoData.location,
                        avatar: res.data.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(res.data.name || 'E')}&background=random&size=200`,
                        status: res.data.status || 'available',
                    });
                }
            } catch (error) {
                console.error('Error fetching employee:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchEmployee();
    }, [resolvedParams.id]);

    if (loading) {
        return (
            <MainLayout>
                <div className="flex-1 flex items-center justify-center bg-gray-50 dark:bg-gray-900">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                </div>
            </MainLayout>
        );
    }

    return (
        <MainLayout>
            <div className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

                    {/* Header Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700 shadow-sm mb-6 flex flex-col md:flex-row items-start md:items-center gap-6"
                    >
                        <Avatar
                            src={employee.avatar}
                            alt={employee.name}
                            size="md"
                            status={employee.status}
                            className="w-24 h-24 rounded-full border-4 border-gray-100 dark:border-gray-700"
                        />

                        <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{employee.name}</h1>
                                <Badge variant={employee.status === 'available' ? 'success' : 'warning'} size="sm" className="capitalize">
                                    {employee.status}
                                </Badge>
                            </div>
                            <p className="text-lg text-gray-500 dark:text-gray-400 font-medium mb-4">{employee.role}</p>

                            <div className="flex flex-wrap gap-4 text-sm text-gray-500 dark:text-gray-400">
                                <div className="flex items-center">
                                    <Mail className="w-4 h-4 mr-2" />
                                    {employee.email}
                                </div>
                                <div className="flex items-center">
                                    <Phone className="w-4 h-4 mr-2" />
                                    {employee.phone}
                                </div>
                                <div className="flex items-center">
                                    <MapPin className="w-4 h-4 mr-2" />
                                    {employee.location}
                                </div>
                                <div className="flex items-center">
                                    <Calendar className="w-4 h-4 mr-2" />
                                    Joined {employee.joined}
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors shadow-sm">
                                Message
                            </button>
                            <button className="px-4 py-2 border border-blue-200 dark:border-blue-900 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg font-medium transition-colors">
                                Assign Task
                            </button>
                        </div>
                    </motion.div>

                    {/* Content Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                        {/* Left Column: Projects & Skills */}
                        <div className="space-y-6">
                            {/* Current Project */}
                            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                                    <Briefcase className="w-5 h-5 mr-2 text-blue-500" /> Current Project
                                </h3>
                                <div className="p-4 bg-gray-50 dark:bg-gray-700/30 rounded-xl border border-gray-100 dark:border-gray-700">
                                    <div className="flex justify-between items-start mb-2">
                                        <h4 className="font-semibold text-gray-900 dark:text-white">{employee.currentProject.name}</h4>
                                        <span className="text-xs font-medium bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-2 py-1 rounded">
                                            {employee.currentProject.role}
                                        </span>
                                    </div>
                                    <div className="flex items-center text-xs text-gray-500 mb-4">
                                        <Clock className="w-3 h-3 mr-1" /> Deadline: {employee.currentProject.deadline}
                                    </div>

                                    <div className="space-y-1">
                                        <div className="flex justify-between text-xs font-medium">
                                            <span className="text-gray-600 dark:text-gray-400">Progress</span>
                                            <span className="text-blue-600">{employee.currentProject.progress}%</span>
                                        </div>
                                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                            <div
                                                className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                                                style={{ width: `${employee.currentProject.progress}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Skills */}
                            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                                    <Award className="w-5 h-5 mr-2 text-purple-500" /> Skills
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {employee.skills.map((skill: string) => (
                                        <span key={skill} className="px-3 py-1.5 bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300 rounded-lg text-sm font-medium border border-purple-100 dark:border-purple-900/30">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>

                            {/* Past Projects */}
                            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                                    <CheckCircle className="w-5 h-5 mr-2 text-green-500" /> History
                                </h3>
                                <div className="space-y-3">
                                    {employee.pastProjects.map((project: any, i: number) => (
                                        <div key={i} className="flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-gray-700/30 rounded-lg transition-colors border border-transparent hover:border-gray-100 dark:hover:border-gray-700">
                                            <div>
                                                <p className="text-sm font-semibold text-gray-900 dark:text-white">{project.name}</p>
                                                <p className="text-xs text-gray-500">{project.date}</p>
                                            </div>
                                            <span className="text-xs font-medium text-green-600 bg-green-50 dark:bg-green-900/20 px-2 py-1 rounded">
                                                {project.outcome}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        </div>

                        {/* Center/Right: Charts */}
                        <div className="lg:col-span-2 space-y-6">

                            {/* Performance Chart */}
                            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
                                <div className="flex items-center justify-between mb-6">
                                    <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center">
                                        <TrendingUp className="w-5 h-5 mr-2 text-blue-500" /> Performance Trend
                                    </h3>
                                    <select className="text-xs bg-gray-50 dark:bg-gray-700 border-none rounded-lg px-2 py-1 text-gray-600 dark:text-gray-300 outline-none">
                                        <option>Last 7 Days</option>
                                        <option>Last 30 Days</option>
                                    </select>
                                </div>
                                <div className="h-64 w-full">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <AreaChart data={employee.performanceData}>
                                            <defs>
                                                <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                                </linearGradient>
                                            </defs>
                                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" className="dark:opacity-10" />
                                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} dy={10} />
                                            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                                            <Tooltip
                                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                                cursor={{ stroke: '#3b82f6', strokeWidth: 1 }}
                                            />
                                            <Area type="monotone" dataKey="score" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
                                        </AreaChart>
                                    </ResponsiveContainer>
                                </div>
                            </motion.div>

                            {/* Attendance & Tasks Split */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Attendance Bar Chart */}
                                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
                                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                                        <Calendar className="w-5 h-5 mr-2 text-orange-500" /> Attendance
                                    </h3>
                                    <div className="h-48 w-full">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <BarChart data={employee.attendanceData}>
                                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" className="dark:opacity-10" />
                                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 10 }} dy={10} />
                                                <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '8px', border: 'none' }} />
                                                <Bar dataKey="present" fill="#22c55e" radius={[4, 4, 0, 0]} barSize={20} />
                                                <Bar dataKey="absent" fill="#ef4444" radius={[4, 4, 0, 0]} barSize={20} />
                                            </BarChart>
                                        </ResponsiveContainer>
                                    </div>
                                </motion.div>

                                {/* Stats Card */}
                                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm flex flex-col justify-center">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="p-4 bg-blue-50 dark:bg-blue-900/10 rounded-xl text-center">
                                            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">92%</p>
                                            <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide mt-1">Efficiency</p>
                                        </div>
                                        <div className="p-4 bg-green-50 dark:bg-green-900/10 rounded-xl text-center">
                                            <p className="text-2xl font-bold text-green-600 dark:text-green-400">142h</p>
                                            <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide mt-1">Logged Hours</p>
                                        </div>
                                        <div className="p-4 bg-orange-50 dark:bg-orange-900/10 rounded-xl text-center">
                                            <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">12</p>
                                            <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide mt-1">Pending Tasks</p>
                                        </div>
                                        <div className="p-4 bg-purple-50 dark:bg-purple-900/10 rounded-xl text-center">
                                            <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">4.8</p>
                                            <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide mt-1">Avg Rating</p>
                                        </div>
                                    </div>
                                </motion.div>
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </MainLayout>
    );
}
