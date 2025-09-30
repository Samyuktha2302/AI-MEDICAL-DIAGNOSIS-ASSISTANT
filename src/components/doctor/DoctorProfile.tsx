import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { 
  Stethoscope, 
  Award, 
  Calendar, 
  Clock, 
  Users, 
  TrendingUp,
  Star,
  MapPin,
  Phone,
  Mail,
  Edit3,
  Save,
  X,
  Plus,
  CheckCircle,
  AlertCircle,
  Activity,
  Heart,
  Brain,
  Shield,
  Zap,
  Target,
  BarChart3,
  FileText,
  MessageCircle,
  Settings,
  Download,
  Upload,
  Eye,
  UserCheck,
  GraduationCap,
  Briefcase,
  Globe,
  CreditCard,
  Bell,
  Camera
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface MedicalCredential {
  id: string;
  type: 'degree' | 'certification' | 'license' | 'award';
  title: string;
  institution: string;
  year: string;
  status: 'verified' | 'pending' | 'expired';
  documentUrl?: string;
}

interface Specialty {
  id: string;
  name: string;
  experience: number; // years
  patientCount: number;
  rating: number;
  isPrimary: boolean;
}

interface Availability {
  day: string;
  startTime: string;
  endTime: string;
  isAvailable: boolean;
  maxPatients: number;
  currentBookings: number;
}

interface PracticeStats {
  totalPatients: number;
  monthlyConsultations: number;
  averageRating: number;
  responseTime: string;
  completionRate: number;
  revenue: number;
}

const DoctorProfile: React.FC = () => {
  const { user, updateMedicalProfile } = useAuth();
  const [activeTab, setActiveTab] = useState<'overview' | 'credentials' | 'specialties' | 'availability' | 'settings'>('overview');
  const [isEditing, setIsEditing] = useState(false);
  const [editingField, setEditingField] = useState<string | null>(null);

  // Mock data - in a real application, this would come from APIs
  const [doctorProfile, setDoctorProfile] = useState({
    name: 'Dr. Sarah Johnson',
    title: 'MD, PhD',
    specialization: 'Cardiologist',
    experience: 12,
    location: 'New York, NY',
    phone: '+1 (555) 123-4567',
    email: 'sarah.johnson@telemedai.com',
    bio: 'Board-certified cardiologist with 12 years of experience in interventional cardiology and preventive medicine. Passionate about using AI to improve patient outcomes.',
    profileImage: 'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=2',
    coverImage: 'https://images.pexels.com/photos/4386464/pexels-photo-4386464.jpeg?auto=compress&cs=tinysrgb&w=1200&h=400&dpr=2',
    hospital: 'Mount Sinai Hospital',
    department: 'Cardiology',
    yearsAtHospital: 8,
    languages: ['English', 'Spanish', 'French'],
    consultationFee: 250,
    followUpFee: 150,
    emergencyFee: 500
  });

  const [credentials] = useState<MedicalCredential[]>([
    {
      id: '1',
      type: 'degree',
      title: 'Doctor of Medicine (MD)',
      institution: 'Harvard Medical School',
      year: '2012',
      status: 'verified',
      documentUrl: '/documents/md_certificate.pdf'
    },
    {
      id: '2',
      type: 'certification',
      title: 'Board Certification in Cardiology',
      institution: 'American Board of Internal Medicine',
      year: '2015',
      status: 'verified',
      documentUrl: '/documents/cardiology_cert.pdf'
    },
    {
      id: '3',
      type: 'license',
      title: 'Medical License',
      institution: 'New York State Medical Board',
      year: '2012',
      status: 'verified',
      documentUrl: '/documents/medical_license.pdf'
    },
    {
      id: '4',
      type: 'award',
      title: 'Excellence in Patient Care',
      institution: 'Mount Sinai Hospital',
      year: '2023',
      status: 'verified'
    }
  ]);

  const [specialties] = useState<Specialty[]>([
    {
      id: '1',
      name: 'Interventional Cardiology',
      experience: 12,
      patientCount: 1250,
      rating: 4.9,
      isPrimary: true
    },
    {
      id: '2',
      name: 'Preventive Cardiology',
      experience: 10,
      patientCount: 890,
      rating: 4.8,
      isPrimary: false
    },
    {
      id: '3',
      name: 'Heart Failure Management',
      experience: 8,
      patientCount: 650,
      rating: 4.7,
      isPrimary: false
    }
  ]);

  const [availability] = useState<Availability[]>([
    { day: 'Monday', startTime: '09:00', endTime: '17:00', isAvailable: true, maxPatients: 20, currentBookings: 18 },
    { day: 'Tuesday', startTime: '09:00', endTime: '17:00', isAvailable: true, maxPatients: 20, currentBookings: 15 },
    { day: 'Wednesday', startTime: '09:00', endTime: '17:00', isAvailable: true, maxPatients: 20, currentBookings: 12 },
    { day: 'Thursday', startTime: '09:00', endTime: '17:00', isAvailable: true, maxPatients: 20, currentBookings: 16 },
    { day: 'Friday', startTime: '09:00', endTime: '15:00', isAvailable: true, maxPatients: 15, currentBookings: 10 },
    { day: 'Saturday', startTime: '10:00', endTime: '14:00', isAvailable: false, maxPatients: 10, currentBookings: 0 },
    { day: 'Sunday', startTime: '10:00', endTime: '14:00', isAvailable: false, maxPatients: 10, currentBookings: 0 }
  ]);

  const [practiceStats] = useState<PracticeStats>({
    totalPatients: 1250,
    monthlyConsultations: 180,
    averageRating: 4.8,
    responseTime: '2.5 hours',
    completionRate: 98.5,
    revenue: 45000
  });

  const getCredentialIcon = (type: string) => {
    switch (type) {
      case 'degree': return GraduationCap;
      case 'certification': return Award;
      case 'license': return Shield;
      case 'award': return Star;
      default: return FileText;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'verified': return 'bg-green-100 text-green-800 border-green-200';
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'expired': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const OverviewTab = () => (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="relative bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="h-48 bg-gradient-to-r from-blue-600 via-purple-600 to-teal-600 relative">
          <img 
            src={doctorProfile.coverImage} 
            alt="Cover" 
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-black bg-opacity-30"></div>
        </div>
        
        <div className="relative -mt-20 px-6 pb-6">
          <div className="flex items-end space-x-6">
            <div className="relative">
              <img 
                src={doctorProfile.profileImage} 
                alt="Profile" 
                className="w-32 h-32 rounded-full border-4 border-white shadow-lg object-cover"
              />
              <button className="absolute bottom-2 right-2 bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700">
                <Camera className="h-4 w-4" />
              </button>
            </div>
            
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">{doctorProfile.name}</h1>
                  <p className="text-xl text-gray-600">{doctorProfile.title}</p>
                  <p className="text-lg text-blue-600 font-semibold">{doctorProfile.specialization}</p>
                  <div className="flex items-center mt-2 space-x-4">
                    <div className="flex items-center text-gray-600">
                      <MapPin className="h-4 w-4 mr-1" />
                      {doctorProfile.location}
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Star className="h-4 w-4 mr-1 text-yellow-500" />
                      {practiceStats.averageRating}/5.0
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Users className="h-4 w-4 mr-1" />
                      {practiceStats.totalPatients} patients
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-2xl font-bold text-green-600">${doctorProfile.consultationFee}</div>
                  <div className="text-sm text-gray-600">Consultation Fee</div>
                </div>
              </div>
            </div>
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
              <p className="text-sm font-medium text-gray-600">Total Patients</p>
              <p className="text-3xl font-bold text-blue-600">{practiceStats.totalPatients.toLocaleString()}</p>
            </div>
            <Users className="h-12 w-12 text-blue-500" />
          </div>
        </motion.div>

        <motion.div 
          className="bg-white rounded-xl p-6 shadow-lg border border-gray-200"
          whileHover={{ scale: 1.02 }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Monthly Consultations</p>
              <p className="text-3xl font-bold text-green-600">{practiceStats.monthlyConsultations}</p>
            </div>
            <Activity className="h-12 w-12 text-green-500" />
          </div>
        </motion.div>

        <motion.div 
          className="bg-white rounded-xl p-6 shadow-lg border border-gray-200"
          whileHover={{ scale: 1.02 }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Average Rating</p>
              <p className="text-3xl font-bold text-yellow-600">{practiceStats.averageRating}/5</p>
            </div>
            <Star className="h-12 w-12 text-yellow-500" />
          </div>
        </motion.div>

        <motion.div 
          className="bg-white rounded-xl p-6 shadow-lg border border-gray-200"
          whileHover={{ scale: 1.02 }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Response Time</p>
              <p className="text-3xl font-bold text-purple-600">{practiceStats.responseTime}</p>
            </div>
            <Clock className="h-12 w-12 text-purple-500" />
          </div>
        </motion.div>
      </div>

      {/* Bio and Contact Info */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <FileText className="h-5 w-5 mr-2 text-blue-500" />
            Professional Bio
          </h3>
          <p className="text-gray-700 leading-relaxed">{doctorProfile.bio}</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Briefcase className="h-5 w-5 mr-2 text-green-500" />
            Practice Information
          </h3>
          <div className="space-y-3">
            <div className="flex items-center">
              <MapPin className="h-4 w-4 mr-3 text-gray-400" />
              <span className="text-gray-700">{doctorProfile.hospital}</span>
            </div>
            <div className="flex items-center">
              <Heart className="h-4 w-4 mr-3 text-gray-400" />
              <span className="text-gray-700">{doctorProfile.department}</span>
            </div>
            <div className="flex items-center">
              <Clock className="h-4 w-4 mr-3 text-gray-400" />
              <span className="text-gray-700">{doctorProfile.yearsAtHospital} years at hospital</span>
            </div>
            <div className="flex items-center">
              <Globe className="h-4 w-4 mr-3 text-gray-400" />
              <span className="text-gray-700">{doctorProfile.languages.join(', ')}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Specialties */}
      <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <Target className="h-5 w-5 mr-2 text-purple-500" />
          Medical Specialties
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {specialties.map((specialty) => (
            <motion.div
              key={specialty.id}
              className={`p-4 rounded-lg border-2 ${
                specialty.isPrimary 
                  ? 'border-blue-200 bg-blue-50' 
                  : 'border-gray-200 bg-gray-50'
              }`}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold text-gray-900">{specialty.name}</h4>
                {specialty.isPrimary && (
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                    Primary
                  </span>
                )}
              </div>
              <div className="space-y-1 text-sm text-gray-600">
                <p>{specialty.experience} years experience</p>
                <p>{specialty.patientCount} patients treated</p>
                <div className="flex items-center">
                  <Star className="h-4 w-4 text-yellow-500 mr-1" />
                  <span>{specialty.rating}/5.0 rating</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );

  const CredentialsTab = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center">
            <Award className="h-5 w-5 mr-2 text-blue-500" />
            Medical Credentials
          </h3>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center">
            <Plus className="h-4 w-4 mr-2" />
            Add Credential
          </button>
        </div>

        <div className="space-y-4">
          {credentials.map((credential) => {
            const IconComponent = getCredentialIcon(credential.type);
            return (
              <motion.div
                key={credential.id}
                className="p-6 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
                whileHover={{ scale: 1.01 }}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-blue-100 rounded-lg">
                      <IconComponent className="h-6 w-6 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-gray-900">{credential.title}</h4>
                      <p className="text-gray-600">{credential.institution}</p>
                      <p className="text-sm text-gray-500">Year: {credential.year}</p>
                      {credential.documentUrl && (
                        <button className="mt-2 text-blue-600 hover:text-blue-800 text-sm flex items-center">
                          <Download className="h-4 w-4 mr-1" />
                          View Document
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(credential.status)}`}>
                      {credential.status}
                    </span>
                    <button className="p-2 text-gray-400 hover:text-gray-600">
                      <Edit3 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );

  const SpecialtiesTab = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center">
            <Target className="h-5 w-5 mr-2 text-purple-500" />
            Medical Specialties & Expertise
          </h3>
          <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 flex items-center">
            <Plus className="h-4 w-4 mr-2" />
            Add Specialty
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {specialties.map((specialty) => (
            <motion.div
              key={specialty.id}
              className="p-6 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-xl font-semibold text-gray-900">{specialty.name}</h4>
                {specialty.isPrimary && (
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                    Primary Specialty
                  </span>
                )}
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Experience</span>
                  <span className="font-semibold">{specialty.experience} years</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Patients Treated</span>
                  <span className="font-semibold">{specialty.patientCount.toLocaleString()}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Rating</span>
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-500 mr-1" />
                    <span className="font-semibold">{specialty.rating}/5.0</span>
                  </div>
                </div>
                
                <div className="pt-4 border-t border-gray-200">
                  <div className="flex space-x-2">
                    <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                      Edit
                    </button>
                    <button className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );

  const AvailabilityTab = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center">
            <Calendar className="h-5 w-5 mr-2 text-green-500" />
            Weekly Availability
          </h3>
          <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center">
            <Edit3 className="h-4 w-4 mr-2" />
            Edit Schedule
          </button>
        </div>

        <div className="space-y-4">
          {availability.map((day) => (
            <motion.div
              key={day.day}
              className={`p-4 rounded-lg border-2 ${
                day.isAvailable 
                  ? 'border-green-200 bg-green-50' 
                  : 'border-gray-200 bg-gray-50'
              }`}
              whileHover={{ scale: 1.01 }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className={`w-4 h-4 rounded-full ${
                    day.isAvailable ? 'bg-green-500' : 'bg-gray-400'
                  }`}></div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{day.day}</h4>
                    <p className="text-sm text-gray-600">
                      {day.isAvailable 
                        ? `${day.startTime} - ${day.endTime}` 
                        : 'Not Available'
                      }
                    </p>
                  </div>
                </div>
                
                {day.isAvailable && (
                  <div className="text-right">
                    <p className="text-sm text-gray-600">
                      {day.currentBookings}/{day.maxPatients} patients
                    </p>
                    <div className="w-24 h-2 bg-gray-200 rounded-full mt-1">
                      <div 
                        className="h-2 bg-green-500 rounded-full"
                        style={{ width: `${(day.currentBookings / day.maxPatients) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Consultation Fees */}
      <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <CreditCard className="h-5 w-5 mr-2 text-purple-500" />
          Consultation Fees
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-blue-50 rounded-lg">
            <h4 className="font-semibold text-gray-900">Initial Consultation</h4>
            <p className="text-2xl font-bold text-blue-600">${doctorProfile.consultationFee}</p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg">
            <h4 className="font-semibold text-gray-900">Follow-up</h4>
            <p className="text-2xl font-bold text-green-600">${doctorProfile.followUpFee}</p>
          </div>
          <div className="p-4 bg-red-50 rounded-lg">
            <h4 className="font-semibold text-gray-900">Emergency</h4>
            <p className="text-2xl font-bold text-red-600">${doctorProfile.emergencyFee}</p>
          </div>
        </div>
      </div>
    </div>
  );

  const SettingsTab = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
          <Settings className="h-5 w-5 mr-2 text-gray-500" />
          Profile Settings
        </h3>
        
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Profile Image</label>
            <div className="flex items-center space-x-4">
              <img 
                src={doctorProfile.profileImage} 
                alt="Profile" 
                className="w-16 h-16 rounded-full object-cover"
              />
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                Change Photo
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Cover Image</label>
            <div className="flex items-center space-x-4">
              <img 
                src={doctorProfile.coverImage} 
                alt="Cover" 
                className="w-32 h-16 rounded-lg object-cover"
              />
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                Change Cover
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
              <input
                type="tel"
                value={doctorProfile.phone}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input
                type="email"
                value={doctorProfile.email}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
            <textarea
              value={doctorProfile.bio}
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex justify-end space-x-4">
            <button className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
              Cancel
            </button>
            <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              Save Changes
            </button>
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
          <h1 className="text-3xl font-bold text-gray-900">Doctor Profile</h1>
          <p className="text-gray-600">Manage your professional profile and practice settings</p>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {[
                { id: 'overview', label: 'Overview', icon: Activity },
                { id: 'credentials', label: 'Credentials', icon: Award },
                { id: 'specialties', label: 'Specialties', icon: Target },
                { id: 'availability', label: 'Availability', icon: Calendar },
                { id: 'settings', label: 'Settings', icon: Settings }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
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
            {activeTab === 'credentials' && <CredentialsTab />}
            {activeTab === 'specialties' && <SpecialtiesTab />}
            {activeTab === 'availability' && <AvailabilityTab />}
            {activeTab === 'settings' && <SettingsTab />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default DoctorProfile;
