import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { 
  Stethoscope, 
  Users, 
  Calendar, 
  FileText, 
  Activity, 
  TrendingUp,
  Clock,
  AlertTriangle,
  CheckCircle,
  Eye,
  MessageCircle,
  Brain,
  BarChart3,
  Heart,
  Pill,
  Microscope,
  Zap,
  Target,
  Shield,
  Bell,
  Search,
  Filter,
  Download,
  Upload,
  Settings,
  UserPlus,
  ClipboardList,
  Activity as ActivityIcon,
  Thermometer,
  Droplets,
  Heart as HeartIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  lastVisit: string;
  nextAppointment?: string;
  status: 'urgent' | 'scheduled' | 'follow-up' | 'routine';
  chiefComplaint: string;
  vitalSigns: {
    bloodPressure: string;
    heartRate: number;
    temperature: number;
    oxygenSaturation: number;
  };
  riskScore: number;
  aiInsights: string[];
  medicalHistory: string[];
  currentMedications: string[];
}

interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  time: string;
  type: 'consultation' | 'follow-up' | 'emergency' | 'procedure';
  status: 'upcoming' | 'in-progress' | 'completed' | 'cancelled';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  notes: string;
  aiRecommendations: string[];
}

interface MedicalAlert {
  id: string;
  patientId: string;
  patientName: string;
  type: 'critical' | 'warning' | 'info';
  message: string;
  timestamp: string;
  acknowledged: boolean;
}

const DoctorDashboard: React.FC = () => {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'overview' | 'patients' | 'appointments' | 'ai-insights' | 'analytics'>('overview');

  // Set active tab based on URL
  useEffect(() => {
    const path = location.pathname;
    if (path === '/patients') {
      setActiveTab('patients');
    } else if (path === '/appointments') {
      setActiveTab('appointments');
    } else if (path === '/ai-insights') {
      setActiveTab('ai-insights');
    } else if (path === '/analytics') {
      setActiveTab('analytics');
    } else {
      setActiveTab('overview');
    }
  }, [location.pathname]);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  // Mock data - in a real application, this would come from APIs
  const [patients] = useState<Patient[]>([
    {
      id: '1',
      name: 'Sarah Johnson',
      age: 34,
      gender: 'female',
      lastVisit: '2024-01-15',
      nextAppointment: '2024-02-01',
      status: 'urgent',
      chiefComplaint: 'Chest pain and shortness of breath',
      vitalSigns: {
        bloodPressure: '140/90',
        heartRate: 95,
        temperature: 98.6,
        oxygenSaturation: 92
      },
      riskScore: 8.5,
      aiInsights: ['High blood pressure detected', 'Possible cardiac symptoms', 'Recommend ECG and blood work'],
      medicalHistory: ['Hypertension', 'Family history of heart disease'],
      currentMedications: ['Lisinopril 10mg', 'Metformin 500mg']
    },
    {
      id: '2',
      name: 'Michael Chen',
      age: 28,
      gender: 'male',
      lastVisit: '2024-01-20',
      nextAppointment: '2024-02-15',
      status: 'scheduled',
      chiefComplaint: 'Routine diabetes check-up',
      vitalSigns: {
        bloodPressure: '120/80',
        heartRate: 72,
        temperature: 98.2,
        oxygenSaturation: 98
      },
      riskScore: 3.2,
      aiInsights: ['Blood sugar levels stable', 'Good medication compliance', 'Continue current treatment'],
      medicalHistory: ['Type 2 Diabetes', 'Obesity'],
      currentMedications: ['Metformin 1000mg', 'Glipizide 5mg']
    },
    {
      id: '3',
      name: 'Emily Rodriguez',
      age: 45,
      gender: 'female',
      lastVisit: '2024-01-18',
      nextAppointment: '2024-02-05',
      status: 'follow-up',
      chiefComplaint: 'Post-surgical recovery',
      vitalSigns: {
        bloodPressure: '110/70',
        heartRate: 68,
        temperature: 98.4,
        oxygenSaturation: 99
      },
      riskScore: 2.1,
      aiInsights: ['Healing well', 'No signs of infection', 'Pain management adequate'],
      medicalHistory: ['Appendectomy (recent)', 'No allergies'],
      currentMedications: ['Ibuprofen 400mg', 'Acetaminophen 500mg']
    }
  ]);

  const [appointments] = useState<Appointment[]>([
    {
      id: '1',
      patientId: '1',
      patientName: 'Sarah Johnson',
      time: '09:00 AM',
      type: 'emergency',
      status: 'upcoming',
      priority: 'urgent',
      notes: 'Chest pain evaluation',
      aiRecommendations: ['Order ECG immediately', 'Check troponin levels', 'Consider cardiac consultation']
    },
    {
      id: '2',
      patientId: '2',
      patientName: 'Michael Chen',
      time: '10:30 AM',
      type: 'consultation',
      status: 'upcoming',
      priority: 'medium',
      notes: 'Diabetes management review',
      aiRecommendations: ['Review HbA1c results', 'Adjust medication if needed', 'Dietary counseling']
    },
    {
      id: '3',
      patientId: '3',
      patientName: 'Emily Rodriguez',
      time: '02:00 PM',
      type: 'follow-up',
      status: 'upcoming',
      priority: 'low',
      notes: 'Post-surgical check-up',
      aiRecommendations: ['Check incision site', 'Assess pain levels', 'Remove stitches if ready']
    }
  ]);

  const [alerts] = useState<MedicalAlert[]>([
    {
      id: '1',
      patientId: '1',
      patientName: 'Sarah Johnson',
      type: 'critical',
      message: 'High blood pressure reading - immediate attention required',
      timestamp: '2024-01-25 08:30',
      acknowledged: false
    },
    {
      id: '2',
      patientId: '2',
      patientName: 'Michael Chen',
      type: 'warning',
      message: 'Missed medication doses detected',
      timestamp: '2024-01-25 09:15',
      acknowledged: false
    }
  ]);

  const filteredPatients = patients.filter(patient => {
    const matchesSearch = patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         patient.chiefComplaint.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === 'all' || patient.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'urgent': return 'bg-red-100 text-red-800 border-red-200';
      case 'scheduled': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'follow-up': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'routine': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getAlertColor = (type: string) => {
    switch (type) {
      case 'critical': return 'bg-red-50 border-red-200 text-red-800';
      case 'warning': return 'bg-yellow-50 border-yellow-200 text-yellow-800';
      case 'info': return 'bg-blue-50 border-blue-200 text-blue-800';
      default: return 'bg-gray-50 border-gray-200 text-gray-800';
    }
  };

  const OverviewTab = () => (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-teal-600 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Welcome back, Dr. {user?.name}</h1>
            <p className="text-blue-100">Here's your medical practice overview for today</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold">{new Date().toLocaleDateString()}</div>
            <div className="text-blue-100">{new Date().toLocaleTimeString()}</div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div 
          className="bg-white rounded-xl p-6 shadow-lg border border-gray-200"
          whileHover={{ scale: 1.02 }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Today's Appointments</p>
              <p className="text-3xl font-bold text-blue-600">{appointments.length}</p>
            </div>
            <Calendar className="h-12 w-12 text-blue-500" />
          </div>
        </motion.div>

        <motion.div 
          className="bg-white rounded-xl p-6 shadow-lg border border-gray-200"
          whileHover={{ scale: 1.02 }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Patients</p>
              <p className="text-3xl font-bold text-green-600">{patients.length}</p>
            </div>
            <Users className="h-12 w-12 text-green-500" />
          </div>
        </motion.div>

        <motion.div 
          className="bg-white rounded-xl p-6 shadow-lg border border-gray-200"
          whileHover={{ scale: 1.02 }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Critical Alerts</p>
              <p className="text-3xl font-bold text-red-600">{alerts.filter(a => a.type === 'critical').length}</p>
            </div>
            <AlertTriangle className="h-12 w-12 text-red-500" />
          </div>
        </motion.div>

        <motion.div 
          className="bg-white rounded-xl p-6 shadow-lg border border-gray-200"
          whileHover={{ scale: 1.02 }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">AI Insights</p>
              <p className="text-3xl font-bold text-purple-600">12</p>
            </div>
            <Brain className="h-12 w-12 text-purple-500" />
          </div>
        </motion.div>
      </div>

      {/* Medical Alerts */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center">
            <Bell className="h-5 w-5 mr-2 text-red-500" />
            Medical Alerts
          </h3>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {alerts.map((alert) => (
              <motion.div
                key={alert.id}
                className={`p-4 rounded-lg border ${getAlertColor(alert.type)}`}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{alert.patientName}</p>
                    <p className="text-sm">{alert.message}</p>
                    <p className="text-xs text-gray-500 mt-1">{alert.timestamp}</p>
                  </div>
                  <button className="px-3 py-1 bg-white rounded-md text-sm font-medium hover:bg-gray-50">
                    Acknowledge
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Today's Schedule */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center">
            <Clock className="h-5 w-5 mr-2 text-blue-500" />
            Today's Schedule
          </h3>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {appointments.map((appointment) => (
              <motion.div
                key={appointment.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center space-x-4">
                  <div className={`w-3 h-3 rounded-full ${getPriorityColor(appointment.priority)}`}></div>
                  <div>
                    <p className="font-medium">{appointment.patientName}</p>
                    <p className="text-sm text-gray-600">{appointment.time} - {appointment.type}</p>
                  </div>
                </div>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  Start Consultation
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const PatientsTab = () => (
    <div className="space-y-6">
      {/* Search and Filter */}
      <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search patients..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Status</option>
              <option value="urgent">Urgent</option>
              <option value="scheduled">Scheduled</option>
              <option value="follow-up">Follow-up</option>
              <option value="routine">Routine</option>
            </select>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </button>
          </div>
        </div>
      </div>

      {/* Patient List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredPatients.map((patient) => (
          <motion.div
            key={patient.id}
            className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden"
            whileHover={{ scale: 1.02 }}
            onClick={() => setSelectedPatient(patient)}
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{patient.name}</h3>
                  <p className="text-sm text-gray-600">{patient.age} years old • {patient.gender}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(patient.status)}`}>
                  {patient.status}
                </span>
              </div>

              <div className="space-y-3">
                <div>
                  <p className="text-sm font-medium text-gray-700">Chief Complaint</p>
                  <p className="text-sm text-gray-600">{patient.chiefComplaint}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs font-medium text-gray-500">Blood Pressure</p>
                    <p className="text-sm font-semibold">{patient.vitalSigns.bloodPressure}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-500">Heart Rate</p>
                    <p className="text-sm font-semibold">{patient.vitalSigns.heartRate} bpm</p>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-gray-500">Risk Score</p>
                    <div className="flex items-center">
                      <div className="w-16 h-2 bg-gray-200 rounded-full mr-2">
                        <div 
                          className={`h-2 rounded-full ${patient.riskScore > 7 ? 'bg-red-500' : patient.riskScore > 4 ? 'bg-yellow-500' : 'bg-green-500'}`}
                          style={{ width: `${(patient.riskScore / 10) * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-semibold">{patient.riskScore}/10</span>
                    </div>
                  </div>
                  <button className="px-3 py-1 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const AppointmentsTab = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Today's Appointments</h3>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {appointments.map((appointment) => (
              <motion.div
                key={appointment.id}
                className="flex items-center justify-between p-6 bg-gray-50 rounded-lg"
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center space-x-4">
                  <div className={`w-4 h-4 rounded-full ${getPriorityColor(appointment.priority)}`}></div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{appointment.patientName}</h4>
                    <p className="text-sm text-gray-600">{appointment.time} • {appointment.type}</p>
                    <p className="text-sm text-gray-500">{appointment.notes}</p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                    Start
                  </button>
                  <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300">
                    Reschedule
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const AIInsightsTab = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl p-6 text-white">
        <h2 className="text-2xl font-bold mb-2">AI Medical Assistant</h2>
        <p className="text-purple-100">Get intelligent insights and recommendations for your patients</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Brain className="h-5 w-5 mr-2 text-purple-500" />
            Patient Risk Analysis
          </h3>
          <div className="space-y-4">
            {patients.map((patient) => (
              <div key={patient.id} className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">{patient.name}</span>
                  <span className={`px-2 py-1 rounded text-xs ${
                    patient.riskScore > 7 ? 'bg-red-100 text-red-800' : 
                    patient.riskScore > 4 ? 'bg-yellow-100 text-yellow-800' : 
                    'bg-green-100 text-green-800'
                  }`}>
                    Risk: {patient.riskScore}/10
                  </span>
                </div>
                <div className="text-sm text-gray-600">
                  {patient.aiInsights.map((insight, index) => (
                    <p key={index} className="mb-1">• {insight}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Zap className="h-5 w-5 mr-2 text-yellow-500" />
            Treatment Recommendations
          </h3>
          <div className="space-y-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <h4 className="font-medium text-blue-900">Sarah Johnson</h4>
              <p className="text-sm text-blue-700">Immediate ECG and cardiac consultation recommended</p>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <h4 className="font-medium text-green-900">Michael Chen</h4>
              <p className="text-sm text-green-700">Continue current diabetes management protocol</p>
            </div>
            <div className="p-4 bg-yellow-50 rounded-lg">
              <h4 className="font-medium text-yellow-900">Emily Rodriguez</h4>
              <p className="text-sm text-yellow-700">Monitor healing progress, consider pain management adjustment</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const AnalyticsTab = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Practice Analytics</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">95%</div>
            <p className="text-sm text-gray-600">Patient Satisfaction</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">12</div>
            <p className="text-sm text-gray-600">Patients Seen Today</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">8.5</div>
            <p className="text-sm text-gray-600">Avg. Consultation Time (min)</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Doctor Dashboard</h1>
          <p className="text-gray-600">Manage your practice with AI-powered insights</p>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {[
                { id: 'overview', label: 'Overview', icon: ActivityIcon, href: '/' },
                { id: 'patients', label: 'Patients', icon: Users, href: '/patients' },
                { id: 'appointments', label: 'Appointments', icon: Calendar, href: '/appointments' },
                { id: 'ai-insights', label: 'AI Insights', icon: Brain, href: '/ai-insights' },
                { id: 'analytics', label: 'Analytics', icon: BarChart3, href: '/analytics' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id as any);
                    navigate(tab.href);
                  }}
                  className={`flex items-center py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <tab.icon className="h-5 w-5 mr-2" />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'overview' && <OverviewTab />}
            {activeTab === 'patients' && <PatientsTab />}
            {activeTab === 'appointments' && <AppointmentsTab />}
            {activeTab === 'ai-insights' && <AIInsightsTab />}
            {activeTab === 'analytics' && <AnalyticsTab />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default DoctorDashboard;
