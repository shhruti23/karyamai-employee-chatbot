import { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Brain,
  Users,
  Calendar,
  FileText,
  BarChart3,
  Zap,
  Mail,
  Bot,
  HeartPulse,
  Briefcase,
  CircuitBoard,
  Layers,
  ArrowRight,
  Check,
  Menu,
  X,
  Play,
  DollarSign,
  Workflow,
  UserCheck,
  MessageSquare,
  LineChart,
  Twitter,
  Linkedin,
  Github,
  ChevronDown,
  Clock,
  PieChart as PieChartIcon
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { Chatbot } from './components/Chatbot';
import { Banner } from './components/Banner';
import { GetStartedModal } from './components/GetStartedModal';
import { DemosPage } from './components/DemosPage';
import './App.css';

// Frontend URL - uses environment variable for local vs production routing
const FRONTEND_URL = import.meta.env.VITE_FRONTEND_URL || '/app';

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6 }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

const efficiencyData = [
  { name: 'Mon', value: 4000 },
  { name: 'Tue', value: 3000 },
  { name: 'Wed', value: 5000 },
  { name: 'Thu', value: 2780 },
  { name: 'Fri', value: 1890 },
  { name: 'Sat', value: 2390 },
  { name: 'Sun', value: 3490 },
];

const revenueData = [
  { name: 'Jan', income: 4000, expense: 2400 },
  { name: 'Feb', income: 3000, expense: 1398 },
  { name: 'Mar', income: 2000, expense: 9800 },
  { name: 'Apr', income: 2780, expense: 3908 },
  { name: 'May', income: 1890, expense: 4800 },
  { name: 'Jun', income: 2390, expense: 3800 },
];

const allocationData = [
  { name: 'HR', value: 400 },
  { name: 'IT', value: 300 },
  { name: 'Finance', value: 300 },
  { name: 'Ops', value: 200 },
];

const COLORS = ['#7c3aed', '#ec4899', '#06b6d4', '#10b981'];

const DashboardVisual = () => {
  return (
    <div className="dashboard-visual">
      <div className="dashboard-glass-panel main-panel">
        <div className="dashboard-header">
          <div className="window-dots">
            <div className="dot red"></div>
            <div className="dot yellow"></div>
            <div className="dot green"></div>
          </div>
          <div className="address-bar">karyam.ai/dashboard</div>
        </div>

        <div className="dashboard-grid">
          <div className="chart-card efficiency-chart">
            <h4><Zap size={16} /> Automation Efficiency</h4>
            <div style={{ height: '200px', width: '100%' }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={efficiencyData}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0a0a0f', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Area type="monotone" dataKey="value" stroke="#7c3aed" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="chart-card allocation-chart">
            <h4><PieChartIcon size={16} /> Resource Allocation</h4>
            <div style={{ height: '200px', width: '100%' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={allocationData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={70}
                    fill="#8884d8"
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {allocationData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0a0a0f', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="chart-card revenue-chart">
            <h4><BarChart3 size={16} /> Financial Overview</h4>
            <div style={{ height: '150px', width: '100%' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip
                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                    contentStyle={{ backgroundColor: '#0a0a0f', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  />
                  <Bar dataKey="income" fill="#10b981" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="expense" fill="#f43f5e" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <motion.div
        className="floating-card card-1"
        animate={{ y: [-10, 10, -10] }}
        transition={{ repeat: Infinity, duration: 5 }}
      >
        <div className="icon-box"><Check size={16} color="#10b981" /></div>
        <div className="text-box">
          <span className="title">Payroll Processed</span>
          <span className="subtitle">Successfully completed</span>
        </div>
      </motion.div>

      <motion.div
        className="floating-card card-2"
        animate={{ y: [10, -10, 10] }}
        transition={{ repeat: Infinity, duration: 6, delay: 1 }}
      >
        <div className="icon-box"><Users size={16} color="#3b82f6" /></div>
        <div className="text-box">
          <span className="title">New Candidates</span>
          <span className="subtitle">5 interviews scheduled</span>
        </div>
      </motion.div>
    </div>
  );
};

const performanceData = [
  { name: 'Week 1', tasks: 120, time: 20 },
  { name: 'Week 2', tasks: 160, time: 25 },
  { name: 'Week 3', tasks: 220, time: 18 },
  { name: 'Week 4', tasks: 290, time: 15 },
];

const AnalyticsSection = () => {
  const [key, setKey] = useState(0);

  return (
    <section className="analytics-section">
      <motion.div
        className="section-header"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
        onViewportEnter={() => setKey(prev => prev + 1)} // Re-trigger chart animation
      >
        <span className="section-badge">
          <LineChart size={16} /> Real-time Analytics
        </span>
        <h2 className="section-title">
          Data That Drives Decisions
        </h2>
        <p className="section-subtitle">
          Monitor your organization's pulse with real-time dashboards and predictive insights.
        </p>
      </motion.div>

      <div className="analytics-grid">
        <motion.div
          className="analytics-card"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h3>Task Velocity vs Time Saved</h3>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <AreaChart data={performanceData} key={key}>
                <defs>
                  <linearGradient id="colorTasks" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorTime" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ec4899" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#ec4899" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" axisLine={false} tickLine={false} />
                <YAxis stroke="#64748b" axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0a0a0f', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                />
                <Area type="monotone" dataKey="tasks" stroke="#7c3aed" fillOpacity={1} fill="url(#colorTasks)" />
                <Area type="monotone" dataKey="time" stroke="#ec4899" fillOpacity={1} fill="url(#colorTime)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div
          className="analytics-card"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3>Departmental Efficiency</h3>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <BarChart data={allocationData} key={key} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" horizontal={false} />
                <XAxis type="number" stroke="#64748b" hide />
                <YAxis dataKey="name" type="category" stroke="#94a3b8" width={80} tickLine={false} axisLine={false} />
                <Tooltip
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                  contentStyle={{ backgroundColor: '#0a0a0f', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                />
                <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={32}>
                  {allocationData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeIntegration, setActiveIntegration] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const isDemosPage = location.pathname === '/demos';

  // Scroll to top when navigating between pages
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    {
      icon: <Users size={28} />,
      title: "Human Resources",
      description: "Complete HR lifecycle management with employee directory, performance reviews, 360° feedback, recruitment pipelines, and intelligent onboarding workflows.",
      color: "purple",
      tags: ["Onboarding", "Performance 360°", "Talent Management"]
    },
    {
      icon: <Briefcase size={28} />,
      title: "Project & Resource Management",
      description: "Plan and execute projects with milestone tracking, task management, resource allocation, utilization analytics, and skill-based matching. Supports Time & Material, Milestone, and Retainer projects.",
      color: "blue",
      tags: ["Project Planning", "Resource Optimization", "WBS"]
    },
    {
      icon: <Clock size={28} />,
      title: "Time & Expense Tracking",
      description: "Accurate timesheet management with project-level tracking, expense recording, approval workflows, and real-time cost monitoring for precise billing.",
      color: "cyan",
      tags: ["Timesheets", "Expense Management", "Approval Flows"]
    },
    {
      icon: <DollarSign size={28} />,
      title: "Finance & Billing",
      description: "Enterprise-grade financial suite with general ledger, accounts payable/receivable, multi-currency invoicing, revenue forecasting, credit notes, and comprehensive financial reporting.",
      color: "green",
      tags: ["Invoicing", "Multi-Currency", "Revenue Analytics"]
    },
    {
      icon: <BarChart3 size={28} />,
      title: "Analytics & Dashboards",
      description: "Real-time insights with advanced analytics dashboards for project profitability, resource utilization, financial performance, and predictive risk monitoring.",
      color: "amber",
      tags: ["Real-time Reporting", "Profitability", "Forecasting"]
    },
    {
      icon: <Calendar size={28} />,
      title: "Attendance & Payroll",
      description: "Seamless integration with Keka and other systems for attendance tracking, leave management, and direct payroll generation from timesheets with compliance automation.",
      color: "rose",
      tags: ["Keka Integration", "Payroll Automation", "Compliance"]
    },
    {
      icon: <CircuitBoard size={28} />,
      title: "IT Service Management",
      description: "ServiceNow-integrated IT operations with asset tracking, help desk ticketing, infrastructure monitoring, and automated service delivery.",
      color: "indigo",
      tags: ["ServiceNow", "Asset Tracking", "Help Desk"]
    },
    {
      icon: <UserCheck size={28} />,
      title: "AI-Powered Recruitment",
      description: "Intelligent candidate matching, automated interview scheduling based on interviewer skills and availability, CRM for lead nurturing, and proposal creation.",
      color: "violet",
      tags: ["Smart Matching", "Auto-Scheduling", "Lead Management"]
    }
  ];

  const aiFeatures = [
    {
      icon: <Mail size={20} />,
      title: "Intelligent Email Automation",
      description: "Emails drafted and ready, just awaiting your confirmation to send."
    },
    {
      icon: <Calendar size={20} />,
      title: "Smart Calendar Management",
      description: "Meetings scheduled, conflicts resolved, all automatically managed."
    },
    {
      icon: <MessageSquare size={20} />,
      title: "RAG-Powered Knowledge Base",
      description: "Instant answers from your company's entire document ecosystem."
    },
    {
      icon: <Workflow size={20} />,
      title: "Workflow Automation",
      description: "Repetitive tasks automated, freeing your team for strategic work."
    }
  ];

  const integrations = [
    { name: "ServiceNow", category: "it", icon: "🔧" },
    { name: "Keka", category: "hr", icon: "👥" },
    { name: "Slack", category: "communication", icon: "💬" },
    { name: "Gmail", category: "communication", icon: "📧" },
    { name: "Calendar", category: "productivity", icon: "📅" },
    { name: "Jira", category: "productivity", icon: "📋" },
    { name: "SAP", category: "finance", icon: "💰" },
    { name: "Oracle", category: "finance", icon: "🏛️" },
    { name: "Teams", category: "communication", icon: "👋" },
    { name: "Zoom", category: "communication", icon: "📹" },
    { name: "DocuSign", category: "productivity", icon: "✍️" },
    { name: "Workday", category: "hr", icon: "📊" }
  ];

  const filteredIntegrations = activeIntegration === 'all'
    ? integrations
    : integrations.filter(i => i.category === activeIntegration);

  const processSteps = [
    {
      title: "Connect Your Systems",
      description: "Seamlessly integrate with your existing tools, databases, and enterprise applications in minutes."
    },
    {
      title: "AI Learns Your Workflow",
      description: "Our RAG-powered AI analyzes your processes, understands patterns, and learns from your team's interactions."
    },
    {
      title: "Automate Everything",
      description: "Watch as emails get drafted, meetings get scheduled, and tasks get completed—all awaiting your approval."
    },
    {
      title: "Scale with Confidence",
      description: "As your organization grows, Karyam.ai scales effortlessly, continuously learning and optimizing."
    }
  ];

  const testimonials = [
    {
      text: "Karyam.ai transformed how we handle HR operations. The AI-powered interview scheduling alone saves us 20+ hours per week.",
      author: "Priya Sharma",
      role: "HR Director, TechCorp India",
      initials: "PS"
    },
    {
      text: "The integration with our existing ServiceNow and finance systems was seamless. It's like having an intelligent layer over our entire IT infrastructure.",
      author: "Rajesh Kumar",
      role: "CTO, InnovateTech",
      initials: "RK"
    },
    {
      text: "Finally, a platform that understands enterprise complexity. Healthcare compliance, payroll, IT—all connected and intelligent.",
      author: "Anita Desai",
      role: "CEO, HealthFirst Solutions",
      initials: "AD"
    }
  ];

  const pricingPlans = [
    {
      name: "Free Demo",
      price: "Free",
      period: "",
      description: "Try before you buy",
      features: [
        "7-day full access trial",
        "All features unlocked",
        "Sample data included",
        "Interactive tutorials",
        "Email support",
        "No credit card required"
      ],
      ctaText: "Start Free Demo",
      ctaLink: `${FRONTEND_URL}/login`
    },
    {
      name: "Professional",
      price: "₹49",
      period: "/employee/month",
      description: "Everything your team needs",
      featured: true,
      features: [
        "Complete HR Management",
        "Project & Resource Management",
        "Time & Expense Tracking",
        "Billing & Invoicing",
        "Advanced Analytics & Reporting",
        "Finance & Accounting Suite",
        "Attendance & Payroll Integration",
        "IT Service Management",
        "Healthcare Records Management",
        "AI-Powered Automation",
        "RAG Knowledge Base",
        "Smart Interview Scheduling",
        "Multi-currency Support",
        "Custom Workflows",
        "50+ Enterprise Integrations",
        "24/7 Priority Support",
        "Dedicated Account Manager"
      ],
      ctaText: "Get Started",
      ctaLink: `${FRONTEND_URL}/login`
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      description: "Tailored solutions for large organizations",
      features: [
        "Everything in Professional",
        "On-premise deployment option",
        "Custom AI model training",
        "White-label solution",
        "SLA guarantees (99.99% uptime)",
        "Dedicated infrastructure",
        "Advanced security & compliance",
        "Custom integrations",
        "Priority feature development",
        "Dedicated success team"
      ],
      ctaText: "Contact Sales",
      ctaLink: "mailto:sales@karyam.ai"
    }
  ];

  // Render demos page or main landing page
  if (isDemosPage) {
    return <DemosPage onBack={() => navigate('/')} />;
  }

  return (
    <div className="app">
      <Banner onClick={() => setIsModalOpen(true)} />
      <GetStartedModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      {/* Animated Background */}
      <div className="hero-background">
        <div className="gradient-orb orb-1" />
        <div className="gradient-orb orb-2" />
        <div className="gradient-orb orb-3" />
      </div>
      <div className="grid-pattern" />

      {/* Navigation */}
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <a href="#" className="logo">
            <img src="/logo_png.jpg" alt="Karyam.ai" className="logo-image" style={{ height: '56px', width: 'auto' }} />
            <span className="logo-text" style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '2rem',
              fontWeight: 700,
              background: 'linear-gradient(135deg, #60a5fa, #818cf8)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              marginLeft: '0.5rem'
            }}>karyam.ai</span>
          </a>

          <ul className="nav-links">
            <li><a href="#features">Features</a></li>
            <li><a href="#ai">AI Power</a></li>
            <li><a href="#integrations">Integrations</a></li>
            <li><a href="#pricing">Pricing</a></li>
          </ul>

          <div className="nav-buttons">
            <a href={`${FRONTEND_URL}/login`} className="btn btn-ghost">Sign In</a>
            <button onClick={() => setIsModalOpen(true)} className="btn btn-primary">Get Started</button>
          </div>

          <button
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <a href="#features" onClick={() => setIsMobileMenuOpen(false)}>Features</a>
            <a href="#ai" onClick={() => setIsMobileMenuOpen(false)}>AI Power</a>
            <a href="#integrations" onClick={() => setIsMobileMenuOpen(false)}>Integrations</a>
            <a href="#pricing" onClick={() => setIsMobileMenuOpen(false)}>Pricing</a>
            <div className="mobile-menu-buttons">
              <a href={`${FRONTEND_URL}/login`} className="btn btn-ghost">Sign In</a>
              <button onClick={() => setIsModalOpen(true)} className="btn btn-primary">Get Started</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="hero">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="hero-badge">
            <Sparkles size={16} />
            <span>AI-Powered Enterprise Platform</span>
          </motion.div>

          <motion.h1 variants={fadeInUp} className="hero-title">
            Where <span className="gradient-text">Intelligence</span> Meets{' '}
            <span className="gradient-text">Enterprise</span>
          </motion.h1>

          <motion.p variants={fadeInUp} className="hero-subtitle">
            Unify HR, Finance, IT, Healthcare, and Operations with AI that thinks,
            automates, and evolves. Say goodbye to repetitive tasks—just confirm and conquer.
          </motion.p>

          <motion.div variants={fadeInUp} className="hero-buttons">
            <button onClick={() => setIsModalOpen(true)} className="btn btn-primary btn-large">
              Start Free Trial <ArrowRight size={20} />
            </button>
            <button onClick={() => navigate('/demos')} className="btn btn-ghost btn-large">
              <Play size={20} /> Watch Demo
            </button>
          </motion.div>

          <motion.div variants={scaleIn} className="hero-dashboard-container">
            <DashboardVisual />
          </motion.div>

          <motion.div variants={scaleIn} className="hero-stats">
            <div className="stat-item">
              <div className="stat-number">500+</div>
              <div className="stat-label">Enterprise Clients</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">10M+</div>
              <div className="stat-label">Tasks Automated</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">99.9%</div>
              <div className="stat-label">Uptime SLA</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">40%</div>
              <div className="stat-label">Time Saved</div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="scroll-indicator"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown size={24} />
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="features" className="features-section">
        <motion.div
          className="section-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
        >
          <span className="section-badge">
            <Layers size={16} /> Comprehensive Suite
          </span>
          <h2 className="section-title">
            Every Department, One Platform
          </h2>
          <p className="section-subtitle">
            From HR to Healthcare, Finance to IT—Karyam.ai brings all your enterprise
            operations under one intelligent roof.
          </p>
        </motion.div>

        <motion.div
          className="features-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="feature-card"
              variants={fadeInUp}
              whileHover={{ y: -8 }}
            >
              <div className={`feature-icon ${feature.color}`}>
                {feature.icon}
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
              <div className="feature-tags">
                {feature.tags.map((tag, i) => (
                  <span key={i} className="feature-tag">{tag}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <AnalyticsSection />

      {/* AI Section */}
      <section id="ai" className="ai-section">
        <motion.div
          className="section-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
        >
          <span className="section-badge">
            <Brain size={16} /> AI & RAG Powered
          </span>
          <h2 className="section-title">
            Intelligence That Works For You
          </h2>
          <p className="section-subtitle">
            Our advanced AI doesn't just assist—it anticipates, automates, and awaits
            your confirmation. Less clicking, more achieving.
          </p>
        </motion.div>

        <div className="ai-content">
          <motion.div
            className="ai-visual"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={scaleIn}
          >
            <div className="ai-brain">
              <Brain size={80} color="white" />
            </div>
            <motion.div
              className="floating-node"
              animate={{ y: [-10, 10, -10] }}
              transition={{ repeat: Infinity, duration: 3, delay: 0 }}
            >
              <Mail size={24} color="#a855f7" />
            </motion.div>
            <motion.div
              className="floating-node"
              animate={{ y: [10, -10, 10] }}
              transition={{ repeat: Infinity, duration: 3.5, delay: 0.5 }}
            >
              <Calendar size={24} color="#06b6d4" />
            </motion.div>
            <motion.div
              className="floating-node"
              animate={{ y: [-15, 15, -15] }}
              transition={{ repeat: Infinity, duration: 4, delay: 1 }}
            >
              <FileText size={24} color="#10b981" />
            </motion.div>
            <motion.div
              className="floating-node"
              animate={{ y: [15, -15, 15] }}
              transition={{ repeat: Infinity, duration: 3.2, delay: 1.5 }}
            >
              <BarChart3 size={24} color="#f59e0b" />
            </motion.div>
            <motion.div
              className="floating-node"
              animate={{ y: [-12, 12, -12] }}
              transition={{ repeat: Infinity, duration: 3.8, delay: 2 }}
            >
              <Bot size={24} color="#ec4899" />
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.h3
              className="ai-section-title"
              variants={fadeInUp}
            >
              Your AI Assistant Never Sleeps
            </motion.h3>
            <motion.p
              className="ai-section-description"
              variants={fadeInUp}
            >
              Powered by Retrieval-Augmented Generation (RAG), our AI understands
              your company's context, learns from interactions, and completes tasks
              with human-like intelligence.
            </motion.p>

            <ul className="ai-features-list">
              {aiFeatures.map((feature, index) => (
                <motion.li key={index} variants={fadeInUp}>
                  <div className="ai-list-icon">
                    {feature.icon}
                  </div>
                  <div className="ai-list-content">
                    <h4>{feature.title}</h4>
                    <p>{feature.description}</p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Integrations Section */}
      <section id="integrations" className="integrations-section">
        <motion.div
          className="section-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
        >
          <span className="section-badge">
            <CircuitBoard size={16} /> Seamless Integrations
          </span>
          <h2 className="section-title">
            Connect What You Already Use
          </h2>
          <p className="section-subtitle">
            Works with 50+ enterprise tools out of the box. ServiceNow, Keka,
            SAP, Oracle—we speak their language.
          </p>
        </motion.div>

        <div className="integrations-container">
          <div className="integration-categories">
            {['all', 'hr', 'finance', 'it', 'communication', 'productivity'].map((cat) => (
              <button
                key={cat}
                className={`integration-category ${activeIntegration === cat ? 'active' : ''}`}
                onClick={() => setActiveIntegration(cat)}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>

          <motion.div
            className="integrations-grid"
            key={activeIntegration}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {filteredIntegrations.map((integration, index) => (
              <motion.div
                key={index}
                className="integration-card"
                variants={scaleIn}
                whileHover={{ y: -5 }}
              >
                <div className="integration-logo">{integration.icon}</div>
                <div className="integration-name">{integration.name}</div>
                <div className="integration-desc">{integration.category}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Process Section */}
      <section className="process-section">
        <motion.div
          className="section-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
        >
          <span className="section-badge">
            <Zap size={16} /> How It Works
          </span>
          <h2 className="section-title">
            From Setup to Success in Days
          </h2>
          <p className="section-subtitle">
            Our proven implementation process gets you up and running fast,
            with AI learning and improving from day one.
          </p>
        </motion.div>

        <div className="process-timeline">
          {processSteps.map((step, index) => (
            <motion.div
              key={index}
              className="process-step"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeInUp}
            >
              <div className="process-number">{index + 1}</div>
              <div className="process-card">
                <span className="process-step-badge">Step {index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <motion.div
          className="section-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
        >
          <span className="section-badge">
            <Users size={16} /> Customer Stories
          </span>
          <h2 className="section-title">
            Trusted by Industry Leaders
          </h2>
          <p className="section-subtitle">
            See how enterprises across India are transforming their operations
            with Karyam.ai.
          </p>
        </motion.div>

        <motion.div
          className="testimonials-container"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="testimonial-card"
              variants={fadeInUp}
            >
              <div className="testimonial-quote">"</div>
              <p className="testimonial-text">{testimonial.text}</p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">{testimonial.initials}</div>
                <div className="testimonial-info">
                  <h4>{testimonial.author}</h4>
                  <p>{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="pricing-section">
        <motion.div
          className="section-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
        >
          <span className="section-badge">
            <BarChart3 size={16} /> Simple Pricing
          </span>
          <h2 className="section-title">
            Plans That Scale With You
          </h2>
          <p className="section-subtitle">
            Transparent pricing with no hidden fees. Start small, scale endlessly.
          </p>
        </motion.div>

        <motion.div
          className="pricing-container"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={index}
              className={`pricing-card ${plan.featured ? 'featured' : ''}`}
              variants={scaleIn}
            >
              {plan.featured && (
                <div className="pricing-badge">Most Popular</div>
              )}
              <div className="pricing-name">{plan.name}</div>
              <div className="pricing-price">
                {plan.price}
                <span>{plan.period}</span>
              </div>
              <div className="pricing-description">{plan.description}</div>
              <ul className="pricing-features">
                {plan.features.map((feature, i) => (
                  <li key={i}>
                    <Check size={18} className="check" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a href={plan.ctaLink || `${FRONTEND_URL}/login`} className={`btn ${plan.featured ? 'btn-primary' : 'btn-ghost'}`} style={{ width: '100%', justifyContent: 'center' }}>
                {plan.ctaText || 'Get Started'}
              </a>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* CTA Section Removed as per request */}


      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-grid">
            <div className="footer-brand">
              <a href="#" className="logo">
                <img src="/logo_png.jpg" alt="Karyam.ai" style={{ height: '48px', width: 'auto' }} />
              </a>
              <p>
                Transforming enterprise operations with intelligent automation.
                One platform. Infinite possibilities.
              </p>
              <div className="footer-social">
                <a href="#"><Twitter size={18} /></a>
                <a href="#"><Linkedin size={18} /></a>
                <a href="#"><Github size={18} /></a>
              </div>
            </div>

            <div className="footer-column">
              <h4>Product</h4>
              <ul>
                <li><a href="#">Features</a></li>
                <li><a href="#">Integrations</a></li>
                <li><a href="#">Pricing</a></li>
                <li><a href="#">Changelog</a></li>
                <li><a href="#">Roadmap</a></li>
              </ul>
            </div>

            <div className="footer-column">
              <h4>Solutions</h4>
              <ul>
                <li><a href="#">HR Management</a></li>
                <li><a href="#">Finance & Accounting</a></li>
                <li><a href="#">IT Operations</a></li>
                <li><a href="#">Healthcare</a></li>
                <li><a href="#">Enterprise</a></li>
              </ul>
            </div>

            <div className="footer-column">
              <h4>Resources</h4>
              <ul>
                <li><a href="#">Documentation</a></li>
                <li><a href="#">API Reference</a></li>
                <li><a href="#">Blog</a></li>
                <li><a href="#">Case Studies</a></li>
                <li><a href="#">Community</a></li>
              </ul>
            </div>

            <div className="footer-column">
              <h4>Company</h4>
              <ul>
                <li><a href="#">About Us</a></li>
                <li><a href="#">Careers</a></li>
                <li><a href="#">Partners</a></li>
                <li><a href="#">Contact</a></li>
                <li><a href="#">Press Kit</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p>© 2026 Karyam.ai. All rights reserved.</p>
            <div className="footer-legal">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
      <Chatbot />
    </div>
  );
}

export default App;
