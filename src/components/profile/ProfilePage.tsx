import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { 
  User, 
  Calendar, 
  FileText, 
  MessageCircle, 
  TrendingUp,
  Clock,
  Download,
  Eye,
  Plus,
  Bell,
  Settings,
  Heart,
  Activity,
  Edit3,
  Save,
  X
} from 'lucide-react';
import { motion } from 'framer-motion';
import { MedicalReport, Appointment, HealthSummary } from '../../types';

const ProfilePage: React.FC = () => {
  const { user, updateMedicalProfile } = useAuth();
  const [activeTab, setActiveTab] = useState<'overview' | 'reports' | 'appointments' | 'chat-history'>('overview');
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editedProfile, setEditedProfile] = useState(user?.medicalProfile || {
    age: 0,
    sex: 'male' as const,
    weight: 0,
    height: 0,
    allergies: [],
    medications: [],
    medicalConditions: []
  });

  // Mock data - in a real application, this would come from an API
  const mockReports: MedicalReport[] = [
    {
      id: '1',
      title: 'Blood Test Results',
      uploadDate: '2024-01-15',
      fileType: 'PDF',
      summary: 'All values within normal range',
      aiAnalysis: 'Your blood work shows healthy levels across all tested parameters.'
    },
    {
      id: '2',
      title: 'X-Ray Chest',
      uploadDate: '2024-01-10',
      fileType: 'JPEG',
      summary: 'Clear chest X-ray',
      aiAnalysis: 'No abnormalities detected in chest imaging.'
    }
  ];

  const mockAppointments: Appointment[] = [
    {
      id: '1',
      patientId: user?.id || '',
      doctorId: 'doc1',
      date: '2024-02-01',
      time: '10:00 AM',
      type: 'consultation',
      status: 'scheduled',
      notes: 'Follow-up consultation'
    },
    {
      id: '2',
      patientId: user?.id || '',
      doctorId: 'doc2',
      date: '2024-01-20',
      time: '2:00 PM',
      type: 'follow-up',
      status: 'completed',
      notes: 'Blood pressure check'
    }
  ];

  const mockHealthSummary: HealthSummary = {
    id: '1',
    patientId: user?.id || '',
    date: '2024-01-15',
    metrics: {
      bloodPressure: '120/80',
      heartRate: 72,
      temperature: 98.6,
      weight: 150
    },
    aiInsights: [
      'Blood pressure is within healthy range',
      'Heart rate indicates good cardiovascular health',
      'Weight is stable from last measurement'
    ],
    recommendations: [
      'Continue regular exercise routine',
      'Maintain current diet',
      'Schedule annual physical exam'
    ]
  };

  const stats = [
    {
      name: 'Total Reports',
      value: mockReports.length,
      icon: FileText,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      name: 'Appointments',
      value: mockAppointments.length,
      icon: Calendar,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      name: 'Chat Sessions',
      value: 12,
      icon: MessageCircle,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      name: 'Health Score',
      value: '85%',
      icon: TrendingUp,
      color: 'text-teal-600',
      bgColor: 'bg-teal-100'
    }
  ];

  const handleSaveProfile = () => {
    updateMedicalProfile(editedProfile);
    setIsEditingProfile(false);
  };

  const handleCancelEdit = () => {
    setEditedProfile(user?.medicalProfile || editedProfile);
    setIsEditingProfile(false);
  };

  const calculateBMI = () => {
    if (!user?.medicalProfile?.weight || !user?.medicalProfile?.height) return null;
    const heightInMeters = (user.medicalProfile.height * 2.54) / 100;
    const weightInKg = user.medicalProfile.weight * 0.453592;
    return (weightInKg / (heightInMeters * heightInMeters)).toFixed(1);
  };

  const getBMICategory = (bmi: number) => {
    if (bmi < 18.5) return { category: 'Underweight', color: 'text-blue-600' };
    if (bmi < 25) return { category: 'Normal', color: 'text-green-600' };
    if (bmi < 30) return { category: 'Overweight', color: 'text-yellow-600' };
    return { category: 'Obese', color: 'text-red-600' };
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-lg border border-gray-200 p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-full ${stat.bgColor}`}>
                  <Icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Medical Profile Section - Only for Patients */}
      {user?.role === 'patient' && (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center">
              <User className="h-5 w-5 text-teal-500 mr-2" />
              Medical Profile
            </h3>
            {!isEditingProfile ? (
              <button
                onClick={() => setIsEditingProfile(true)}
                className="flex items-center px-3 py-2 text-sm text-teal-600 hover:text-teal-800 hover:bg-teal-50 rounded-lg transition-colors"
              >
                <Edit3 className="h-4 w-4 mr-1" />
                Edit
              </button>
            ) : (
              <div className="flex space-x-2">
                <button
                  onClick={handleSaveProfile}
                  className="flex items-center px-3 py-2 text-sm text-white bg-teal-600 hover:bg-teal-700 rounded-lg transition-colors"
                >
                  <Save className="h-4 w-4 mr-1" />
                  Save
                </button>
                <button
                  onClick={handleCancelEdit}
                  className="flex items-center px-3 py-2 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <X className="h-4 w-4 mr-1" />
                  Cancel
                </button>
              </div>
            )}
          </div>

          {!isEditingProfile ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="space-y-4">
                <h4 className="font-medium text-gray-700">Basic Information</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Age:</span>
                    <span className="font-medium">{user?.medicalProfile?.age || 'Not set'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Sex:</span>
                    <span className="font-medium capitalize">{user?.medicalProfile?.sex || 'Not set'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Weight:</span>
                    <span className="font-medium">{user?.medicalProfile?.weight ? `${user.medicalProfile.weight} lbs` : 'Not set'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Height:</span>
                    <span className="font-medium">{user?.medicalProfile?.height ? `${Math.floor((user.medicalProfile.height || 0) / 12)}'${(user.medicalProfile.height || 0) % 12}"` : 'Not set'}</span>
                  </div>
                  {calculateBMI() && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">BMI:</span>
                      <span className={`font-medium ${getBMICategory(parseFloat(calculateBMI()!)).color}`}>
                        {calculateBMI()} ({getBMICategory(parseFloat(calculateBMI()!)).category})
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium text-gray-700">Allergies</h4>
                <div className="space-y-1">
                  {user?.medicalProfile?.allergies && user.medicalProfile.allergies.length > 0 ? (
                    user.medicalProfile.allergies.map((allergy, index) => (
                      <span key={index} className="inline-block bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full mr-1 mb-1">
                        {allergy}
                      </span>
                    ))
                  ) : (
                    <span className="text-gray-500 text-sm">No known allergies</span>
                  )}
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium text-gray-700">Current Medications</h4>
                <div className="space-y-1">
                  {user?.medicalProfile?.medications && user.medicalProfile.medications.length > 0 ? (
                    user.medicalProfile.medications.map((medication, index) => (
                      <span key={index} className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full mr-1 mb-1">
                        {medication}
                      </span>
                    ))
                  ) : (
                    <span className="text-gray-500 text-sm">No current medications</span>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Age</label>
                    <input
                      type="number"
                      min="1"
                      max="120"
                      value={editedProfile.age || ''}
                      onChange={(e) => setEditedProfile(prev => ({ ...prev, age: parseInt(e.target.value) }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Sex</label>
                    <select
                      value={editedProfile.sex}
                      onChange={(e) => setEditedProfile(prev => ({ ...prev, sex: e.target.value as 'male' | 'female' | 'other' }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    >
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Weight (lbs)</label>
                    <input
                      type="number"
                      min="50"
                      max="500"
                      value={editedProfile.weight || ''}
                      onChange={(e) => setEditedProfile(prev => ({ ...prev, weight: parseInt(e.target.value) }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Height (inches)</label>
                    <input
                      type="number"
                      min="36"
                      max="96"
                      value={editedProfile.height || ''}
                      onChange={(e) => setEditedProfile(prev => ({ ...prev, height: parseInt(e.target.value) }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Allergies</label>
                  <textarea
                    rows={3}
                    placeholder="Separate with commas"
                    value={editedProfile.allergies?.join(', ') || ''}
                    onChange={(e) => setEditedProfile(prev => ({ 
                      ...prev, 
                      allergies: e.target.value.split(',').map(s => s.trim()).filter(s => s) 
                    }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Medications</label>
                  <textarea
                    rows={3}
                    placeholder="Separate with commas"
                    value={editedProfile.medications?.join(', ') || ''}
                    onChange={(e) => setEditedProfile(prev => ({ 
                      ...prev, 
                      medications: e.target.value.split(',').map(s => s.trim()).filter(s => s) 
                    }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Health Summary */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <Heart className="h-5 w-5 text-red-500 mr-2" />
          Latest Health Summary
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-gray-700 mb-3">Vital Metrics</h4>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Blood Pressure:</span>
                <span className="font-medium">{mockHealthSummary.metrics.bloodPressure}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Heart Rate:</span>
                <span className="font-medium">{mockHealthSummary.metrics.heartRate} bpm</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Temperature:</span>
                <span className="font-medium">{mockHealthSummary.metrics.temperature}°F</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Weight:</span>
                <span className="font-medium">{mockHealthSummary.metrics.weight} lbs</span>
              </div>
            </div>
          </div>
          <div>
            <h4 className="font-medium text-gray-700 mb-3">AI Insights</h4>
            <ul className="space-y-1">
              {mockHealthSummary.aiInsights.map((insight, index) => (
                <li key={index} className="text-sm text-gray-600 flex items-start">
                  <span className="w-1.5 h-1.5 bg-teal-600 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                  {insight}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Calendar className="h-5 w-5 text-blue-500 mr-2" />
            Upcoming Appointments
          </h3>
          <div className="space-y-3">
            {mockAppointments.filter(apt => apt.status === 'scheduled').map((appointment) => (
              <div key={appointment.id} className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{appointment.type}</p>
                  <p className="text-sm text-gray-600">{appointment.date} at {appointment.time}</p>
                </div>
                <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                  {appointment.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <FileText className="h-5 w-5 text-green-500 mr-2" />
            Recent Reports
          </h3>
          <div className="space-y-3">
            {mockReports.slice(0, 3).map((report) => (
              <div key={report.id} className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{report.title}</p>
                  <p className="text-sm text-gray-600">{report.uploadDate}</p>
                </div>
                <div className="flex space-x-2">
                  <button className="p-1 text-gray-400 hover:text-gray-600">
                    <Eye className="h-4 w-4" />
                  </button>
                  <button className="p-1 text-gray-400 hover:text-gray-600">
                    <Download className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderReports = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-900">Medical Reports</h3>
        <button className="flex items-center px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors">
          <Plus className="h-4 w-4 mr-2" />
          Upload New Report
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockReports.map((report) => (
          <motion.div
            key={report.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg border border-gray-200 p-6"
          >
            <div className="flex items-start justify-between mb-4">
              <FileText className="h-8 w-8 text-blue-600" />
              <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                {report.fileType}
              </span>
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">{report.title}</h4>
            <p className="text-sm text-gray-600 mb-3">{report.uploadDate}</p>
            <p className="text-sm text-gray-700 mb-4">{report.summary}</p>
            <div className="flex space-x-2">
              <button className="flex-1 flex items-center justify-center px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm">
                <Eye className="h-4 w-4 mr-1" />
                View
              </button>
              <button className="flex-1 flex items-center justify-center px-3 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 text-sm">
                <Download className="h-4 w-4 mr-1" />
                Download
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const renderAppointments = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-900">Appointments</h3>
        <button className="flex items-center px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors">
          <Plus className="h-4 w-4 mr-2" />
          Schedule New
        </button>
      </div>
      
      <div className="space-y-4">
        {mockAppointments.map((appointment) => (
          <motion.div
            key={appointment.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-lg border border-gray-200 p-6"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className={`p-3 rounded-full ${
                  appointment.status === 'scheduled' ? 'bg-blue-100' : 
                  appointment.status === 'completed' ? 'bg-green-100' : 'bg-red-100'
                }`}>
                  <Calendar className={`h-6 w-6 ${
                    appointment.status === 'scheduled' ? 'text-blue-600' : 
                    appointment.status === 'completed' ? 'text-green-600' : 'text-red-600'
                  }`} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 capitalize">{appointment.type}</h4>
                  <p className="text-gray-600">{appointment.date} at {appointment.time}</p>
                  {appointment.notes && (
                    <p className="text-sm text-gray-500 mt-1">{appointment.notes}</p>
                  )}
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  appointment.status === 'scheduled' ? 'bg-blue-100 text-blue-800' : 
                  appointment.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {appointment.status}
                </span>
                {appointment.status === 'scheduled' && (
                  <button className="text-teal-600 hover:text-teal-800 text-sm font-medium">
                    Reschedule
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const renderChatHistory = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-900">Chat History</h3>
      
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <MessageCircle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h4 className="text-lg font-medium text-gray-900 mb-2">Chat History Coming Soon</h4>
            <p className="text-gray-600">
              Your conversation history with the AI assistant will be displayed here.
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <img
                src={user?.avatar || `https://images.pexels.com/photos/6823568/pexels-photo-6823568.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&dpr=2`}
                alt={user?.name}
                className="h-16 w-16 rounded-full object-cover"
              />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{user?.name}</h1>
                <p className="text-gray-600">{user?.email}</p>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-teal-100 text-teal-800 capitalize mt-1">
                  {user?.role}
                </span>
              </div>
            </div>
            <div className="flex space-x-3">
              <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                <Bell className="h-5 w-5" />
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                <Settings className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {[
                { id: 'overview', name: 'Overview', icon: User },
                { id: 'reports', name: 'Reports', icon: FileText },
                { id: 'appointments', name: 'Appointments', icon: Calendar },
                { id: 'chat-history', name: 'Chat History', icon: MessageCircle }
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 transition-colors ${
                      activeTab === tab.id
                        ? 'border-teal-500 text-teal-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{tab.name}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'overview' && renderOverview()}
          {activeTab === 'reports' && renderReports()}
          {activeTab === 'appointments' && renderAppointments()}
          {activeTab === 'chat-history' && renderChatHistory()}
        </motion.div>
      </div>
    </div>
  );
};

export default ProfilePage;