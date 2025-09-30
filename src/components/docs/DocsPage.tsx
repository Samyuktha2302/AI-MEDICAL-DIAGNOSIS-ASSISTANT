import React, { useState } from 'react';
import { 
  Book, 
  MessageCircle, 
  Upload, 
  Calendar, 
  Shield, 
  Mic, 
  FileText,
  Users,
  Search,
  ChevronRight,
  ChevronDown,
  ExternalLink
} from 'lucide-react';
import { motion } from 'framer-motion';

const DocsPage: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('getting-started');
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set(['getting-started']));

  const toggleExpanded = (item: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(item)) {
      newExpanded.delete(item);
    } else {
      newExpanded.add(item);
    }
    setExpandedItems(newExpanded);
  };

  const sections = [
    {
      id: 'getting-started',
      title: 'Getting Started',
      icon: Book,
      subsections: [
        { id: 'overview', title: 'Platform Overview' },
        { id: 'user-roles', title: 'User Roles' },
        { id: 'first-steps', title: 'Your First Steps' }
      ]
    },
    {
      id: 'chatbot',
      title: 'AI Chatbot',
      icon: MessageCircle,
      subsections: [
        { id: 'chat-basics', title: 'Chat Basics' },
        { id: 'voice-interaction', title: 'Voice Features' },
        { id: 'medical-queries', title: 'Medical Questions' }
      ]
    },
    {
      id: 'documents',
      title: 'Document Management',
      icon: Upload,
      subsections: [
        { id: 'upload-files', title: 'Uploading Files' },
        { id: 'ai-analysis', title: 'AI Analysis' },
        { id: 'report-management', title: 'Managing Reports' }
      ]
    },
    {
      id: 'appointments',
      title: 'Appointments',
      icon: Calendar,
      subsections: [
        { id: 'scheduling', title: 'Scheduling' },
        { id: 'confirmations', title: 'Email Confirmations' },
        { id: 'managing-appointments', title: 'Managing Appointments' }
      ]
    },
    {
      id: 'security',
      title: 'Security & Privacy',
      icon: Shield,
      subsections: [
        { id: 'data-protection', title: 'Data Protection' },
        { id: 'hipaa-compliance', title: 'HIPAA Compliance' },
        { id: 'privacy-policy', title: 'Privacy Policy' }
      ]
    }
  ];

  const getContent = (sectionId: string) => {
    switch (sectionId) {
      case 'overview':
        return (
          <div className="prose max-w-none">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Platform Overview</h2>
            <p className="text-lg text-gray-700 mb-6">
              TeleMed AI is a comprehensive telemedicine platform designed to bridge healthcare gaps, 
              particularly in rural and underserved areas. Our AI-powered system provides intelligent 
              medical assistance, document analysis, and seamless appointment scheduling.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-teal-50 p-6 rounded-lg">
                <MessageCircle className="h-8 w-8 text-teal-600 mb-3" />
                <h3 className="text-lg font-semibold mb-2">AI Medical Assistant</h3>
                <p className="text-gray-700">
                  24/7 access to intelligent medical guidance powered by advanced AI technology.
                </p>
              </div>
              
              <div className="bg-blue-50 p-6 rounded-lg">
                <Upload className="h-8 w-8 text-blue-600 mb-3" />
                <h3 className="text-lg font-semibold mb-2">Document Analysis</h3>
                <p className="text-gray-700">
                  Upload and analyze medical reports with AI-powered insights and summaries.
                </p>
              </div>
              
              <div className="bg-green-50 p-6 rounded-lg">
                <Calendar className="h-8 w-8 text-green-600 mb-3" />
                <h3 className="text-lg font-semibold mb-2">Smart Scheduling</h3>
                <p className="text-gray-700">
                  Effortless appointment booking with automated email confirmations.
                </p>
              </div>
              
              <div className="bg-purple-50 p-6 rounded-lg">
                <Mic className="h-8 w-8 text-purple-600 mb-3" />
                <h3 className="text-lg font-semibold mb-2">Voice Interaction</h3>
                <p className="text-gray-700">
                  Natural voice commands and audio responses for hands-free interaction.
                </p>
              </div>
            </div>

            <h3 className="text-xl font-semibold mb-4">Key Benefits</h3>
            <ul className="list-disc list-inside space-y-2 mb-6">
              <li>Access healthcare from anywhere, anytime</li>
              <li>Reduce travel time and waiting room visits</li>
              <li>Get AI-powered health insights and recommendations</li>
              <li>Secure and confidential medical consultations</li>
              <li>Track your health journey over time</li>
            </ul>
          </div>
        );

      case 'user-roles':
        return (
          <div className="prose max-w-none">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">User Roles</h2>
            
            <div className="space-y-8">
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <div className="flex items-center mb-4">
                  <Users className="h-6 w-6 text-blue-600 mr-3" />
                  <h3 className="text-xl font-semibold text-gray-900">Patient Role</h3>
                </div>
                <p className="text-gray-700 mb-4">
                  Patients have access to all core features of the platform for managing their healthcare needs.
                </p>
                <h4 className="font-semibold mb-2">Capabilities:</h4>
                <ul className="list-disc list-inside space-y-1 mb-4">
                  <li>Chat with AI medical assistant</li>
                  <li>Upload and analyze medical documents</li>
                  <li>Schedule appointments</li>
                  <li>View personal health dashboard</li>
                  <li>Access chat history and health summaries</li>
                  <li>Receive appointment confirmations via email</li>
                </ul>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <div className="flex items-center mb-4">
                  <Users className="h-6 w-6 text-teal-600 mr-3" />
                  <h3 className="text-xl font-semibold text-gray-900">Doctor Role</h3>
                </div>
                <p className="text-gray-700 mb-4">
                  Healthcare providers have enhanced access to patient information and management tools.
                </p>
                <h4 className="font-semibold mb-2">Capabilities:</h4>
                <ul className="list-disc list-inside space-y-1 mb-4">
                  <li>Access all patient reports and analysis</li>
                  <li>Annotate and comment on patient documents</li>
                  <li>View comprehensive patient dashboards</li>
                  <li>Manage appointment schedules</li>
                  <li>Review AI-generated health summaries</li>
                  <li>Conduct virtual consultations</li>
                </ul>
              </div>
            </div>
          </div>
        );

      case 'first-steps':
        return (
          <div className="prose max-w-none">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Your First Steps</h2>
            
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold mb-3 text-blue-900">Welcome to TeleMed AI!</h3>
              <p className="text-blue-800">
                Follow these simple steps to get the most out of your telemedicine experience.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-teal-600 text-white rounded-full flex items-center justify-center font-semibold">
                  1
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Create Your Account</h3>
                  <p className="text-gray-700">
                    Sign up with your email and choose whether you're a patient or healthcare provider. 
                    Your role determines which features and dashboards you'll have access to.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-teal-600 text-white rounded-full flex items-center justify-center font-semibold">
                  2
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Explore the AI Chatbot</h3>
                  <p className="text-gray-700">
                    Start a conversation with our AI medical assistant. Ask about symptoms, 
                    health concerns, or general medical questions. Try both text and voice input!
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-teal-600 text-white rounded-full flex items-center justify-center font-semibold">
                  3
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Upload Medical Documents</h3>
                  <p className="text-gray-700">
                    Share your medical reports, test results, or prescription documents. 
                    Our AI will analyze them and provide insights and summaries.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-teal-600 text-white rounded-full flex items-center justify-center font-semibold">
                  4
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Schedule an Appointment</h3>
                  <p className="text-gray-700">
                    When you need professional medical attention, easily schedule appointments 
                    through the chatbot or your dashboard. You'll receive automatic email confirmations.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-teal-600 text-white rounded-full flex items-center justify-center font-semibold">
                  5
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Monitor Your Health</h3>
                  <p className="text-gray-700">
                    Use your dashboard to track appointments, view health summaries, 
                    and access your complete medical conversation history.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-6 mt-8">
              <h3 className="text-lg font-semibold mb-3 text-green-900">Pro Tips</h3>
              <ul className="list-disc list-inside space-y-2 text-green-800">
                <li>Enable microphone access for voice interactions</li>
                <li>Keep your medical documents organized for easy uploading</li>
                <li>Ask specific questions for more accurate AI responses</li>
                <li>Review your dashboard regularly for health insights</li>
              </ul>
            </div>
          </div>
        );

      case 'chat-basics':
        return (
          <div className="prose max-w-none">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Chat Basics</h2>
            
            <p className="text-lg text-gray-700 mb-6">
              Our AI medical assistant is available 24/7 to help with your health questions and concerns. 
              Here's how to make the most of your conversations.
            </p>

            <h3 className="text-xl font-semibold mb-4">Getting Started</h3>
            <div className="bg-gray-50 p-6 rounded-lg mb-6">
              <p className="text-gray-700">
                Simply type your question in the chat input and press Enter or click the send button. 
                The AI will analyze your message and provide helpful, accurate medical information.
              </p>
            </div>

            <h3 className="text-xl font-semibold mb-4">Best Practices</h3>
            <ul className="list-disc list-inside space-y-2 mb-6">
              <li><strong>Be specific:</strong> Include details about symptoms, duration, and severity</li>
              <li><strong>Ask follow-up questions:</strong> The AI can provide more detailed explanations</li>
              <li><strong>Mention relevant history:</strong> Previous conditions or medications help context</li>
              <li><strong>Use clear language:</strong> Avoid abbreviations or unclear terms when possible</li>
            </ul>

            <h3 className="text-xl font-semibold mb-4">Example Conversations</h3>
            <div className="space-y-4 mb-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="font-medium text-blue-900 mb-2">Good Question:</p>
                <p className="text-blue-800">
                  "I've had a headache for 3 days, mainly on the right side, with some sensitivity to light. 
                  Should I be concerned?"
                </p>
              </div>
              
              <div className="bg-red-50 p-4 rounded-lg">
                <p className="font-medium text-red-900 mb-2">Less Helpful:</p>
                <p className="text-red-800">"My head hurts. What's wrong?"</p>
              </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
              <h4 className="font-semibold text-yellow-900 mb-2">Important Disclaimer</h4>
              <p className="text-yellow-800">
                Our AI assistant provides general medical information and guidance but cannot replace 
                professional medical diagnosis or treatment. Always consult with healthcare professionals 
                for serious concerns or emergency situations.
              </p>
            </div>
          </div>
        );

      case 'voice-interaction':
        return (
          <div className="prose max-w-none">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Voice Features</h2>
            
            <p className="text-lg text-gray-700 mb-6">
              Experience hands-free interaction with our voice-enabled AI assistant. 
              Both speech input and audio responses make healthcare more accessible.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-green-50 p-6 rounded-lg">
                <Mic className="h-8 w-8 text-green-600 mb-3" />
                <h3 className="text-lg font-semibold mb-2">Voice Input</h3>
                <p className="text-gray-700">
                  Click the microphone button and speak your question naturally. 
                  The system will convert your speech to text automatically.
                </p>
              </div>
              
              <div className="bg-blue-50 p-6 rounded-lg">
                <FileText className="h-8 w-8 text-blue-600 mb-3" />
                <h3 className="text-lg font-semibold mb-2">Audio Responses</h3>
                <p className="text-gray-700">
                  Click the speaker icon next to any AI response to hear it read aloud 
                  with natural text-to-speech technology.
                </p>
              </div>
            </div>

            <h3 className="text-xl font-semibold mb-4">Setting Up Voice Features</h3>
            <div className="space-y-4 mb-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-6 h-6 bg-teal-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                  1
                </div>
                <div>
                  <p className="text-gray-700">
                    <strong>Grant microphone permission:</strong> When prompted, allow the website 
                    to access your microphone for voice input functionality.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-6 h-6 bg-teal-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                  2
                </div>
                <div>
                  <p className="text-gray-700">
                    <strong>Check your audio settings:</strong> Ensure your speakers or headphones 
                    are working for audio responses.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-6 h-6 bg-teal-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                  3
                </div>
                <div>
                  <p className="text-gray-700">
                    <strong>Use a quiet environment:</strong> Background noise can affect 
                    speech recognition accuracy.
                  </p>
                </div>
              </div>
            </div>

            <h3 className="text-xl font-semibold mb-4">Voice Commands</h3>
            <div className="bg-gray-50 p-6 rounded-lg mb-6">
              <h4 className="font-semibold mb-3">Supported Commands:</h4>
              <ul className="list-disc list-inside space-y-1">
                <li>"Tell me about my symptoms"</li>
                <li>"Schedule an appointment"</li>
                <li>"Analyze my document"</li>
                <li>"What are my health recommendations?"</li>
                <li>"Show my appointment history"</li>
              </ul>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-lg p-6">
              <h4 className="font-semibold text-amber-900 mb-2">Browser Compatibility</h4>
              <p className="text-amber-800">
                Voice features work best in modern browsers like Chrome, Firefox, Safari, and Edge. 
                If you experience issues, try updating your browser or checking your audio settings.
              </p>
            </div>
          </div>
        );

      case 'upload-files':
        return (
          <div className="prose max-w-none">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Uploading Files</h2>
            
            <p className="text-lg text-gray-700 mb-6">
              Upload your medical documents for AI-powered analysis and insights. 
              Our system can process various file types and extract meaningful information.
            </p>

            <h3 className="text-xl font-semibold mb-4">Supported File Types</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">Text Documents</h4>
                <ul className="text-blue-800 text-sm space-y-1">
                  <li>• PDF files (.pdf)</li>
                  <li>• Text files (.txt)</li>
                  <li>• Word documents (.doc, .docx)</li>
                </ul>
              </div>
              
              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-2">Images</h4>
                <ul className="text-green-800 text-sm space-y-1">
                  <li>• JPEG images (.jpg, .jpeg)</li>
                  <li>• PNG images (.png)</li>
                  <li>• Scanned documents</li>
                </ul>
              </div>
            </div>

            <h3 className="text-xl font-semibold mb-4">How to Upload</h3>
            <div className="space-y-4 mb-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-teal-600 text-white rounded-full flex items-center justify-center font-semibold">
                  1
                </div>
                <div>
                  <h4 className="font-semibold mb-1">In the Chatbot</h4>
                  <p className="text-gray-700">
                    Click the upload button (📎) in the chat interface and select your file. 
                    The AI will automatically analyze it once uploaded.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-teal-600 text-white rounded-full flex items-center justify-center font-semibold">
                  2
                </div>
                <div>
                  <h4 className="font-semibold mb-1">From Your Dashboard</h4>
                  <p className="text-gray-700">
                    Use the document management section to upload, organize, and view all your medical files.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-teal-600 text-white rounded-full flex items-center justify-center font-semibold">
                  3
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Quick Actions</h4>
                  <p className="text-gray-700">
                    Use the "Upload Report" quick action button for immediate document analysis.
                  </p>
                </div>
              </div>
            </div>

            <h3 className="text-xl font-semibold mb-4">Best Practices</h3>
            <ul className="list-disc list-inside space-y-2 mb-6">
              <li>Ensure documents are clear and legible</li>
              <li>Use descriptive filenames (e.g., "Blood_Test_2024_01_15.pdf")</li>
              <li>Upload one document at a time for better analysis</li>
              <li>Include context when uploading (e.g., "This is my latest blood work")</li>
            </ul>

            <div className="bg-red-50 border border-red-200 rounded-lg p-6">
              <h4 className="font-semibold text-red-900 mb-2">File Size Limits</h4>
              <p className="text-red-800">
                Maximum file size: 10MB per file. For larger files, consider splitting them 
                or compressing images while maintaining readability.
              </p>
            </div>
          </div>
        );

      case 'ai-analysis':
        return (
          <div className="prose max-w-none">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">AI Analysis</h2>
            
            <p className="text-lg text-gray-700 mb-6">
              Our advanced AI technology analyzes your medical documents to provide insights, 
              summaries, and recommendations based on the content.
            </p>

            <h3 className="text-xl font-semibold mb-4">What AI Analysis Provides</h3>
            <div className="space-y-4 mb-6">
              <div className="bg-blue-50 p-6 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">Document Summary</h4>
                <p className="text-blue-800">
                  A comprehensive overview of your medical document, highlighting key findings and important information.
                </p>
              </div>

              <div className="bg-green-50 p-6 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-2">Value Analysis</h4>
                <p className="text-green-800">
                  Identification of normal vs. concerning values with explanations in simple, understandable terms.
                </p>
              </div>

              <div className="bg-purple-50 p-6 rounded-lg">
                <h4 className="font-semibold text-purple-900 mb-2">Health Insights</h4>
                <p className="text-purple-800">
                  Personalized insights about what the results mean for your health and well-being.
                </p>
              </div>

              <div className="bg-orange-50 p-6 rounded-lg">
                <h4 className="font-semibold text-orange-900 mb-2">Recommended Actions</h4>
                <p className="text-orange-800">
                  Clear next steps and recommendations based on the analysis of your medical data.
                </p>
              </div>
            </div>

            <h3 className="text-xl font-semibold mb-4">Supported Document Types</h3>
            <ul className="list-disc list-inside space-y-2 mb-6">
              <li><strong>Lab Reports:</strong> Blood tests, urine tests, and other laboratory results</li>
              <li><strong>Imaging Reports:</strong> X-rays, MRIs, CT scans, and ultrasound reports</li>
              <li><strong>Prescription Documents:</strong> Medication lists and prescription information</li>
              <li><strong>Medical Records:</strong> Doctor's notes, discharge summaries, and visit records</li>
              <li><strong>Test Results:</strong> EKGs, stress tests, and other diagnostic results</li>
            </ul>

            <div className="bg-teal-50 border border-teal-200 rounded-lg p-6">
              <h4 className="font-semibold text-teal-900 mb-2">Privacy & Security</h4>
              <p className="text-teal-800">
                All document analysis is performed securely with HIPAA-compliant encryption. 
                Your medical information is never shared with third parties without your explicit consent.
              </p>
            </div>
          </div>
        );

      case 'report-management':
        return (
          <div className="prose max-w-none">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Managing Reports</h2>
            
            <p className="text-lg text-gray-700 mb-6">
              Keep track of all your medical documents and analysis results in one organized place. 
              Access your health history anytime, anywhere.
            </p>

            <h3 className="text-xl font-semibold mb-4">Report Organization</h3>
            <div className="space-y-4 mb-6">
              <div className="bg-blue-50 p-6 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">Chronological Order</h4>
                <p className="text-blue-800">
                  All reports are automatically sorted by date, making it easy to track your health journey over time.
                </p>
              </div>

              <div className="bg-green-50 p-6 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-2">Category Filtering</h4>
                <p className="text-green-800">
                  Filter reports by type: lab results, imaging, prescriptions, or general medical records.
                </p>
              </div>

              <div className="bg-purple-50 p-6 rounded-lg">
                <h4 className="font-semibold text-purple-900 mb-2">Search Functionality</h4>
                <p className="text-purple-800">
                  Quickly find specific reports using keywords, dates, or doctor names.
                </p>
              </div>
            </div>

            <h3 className="text-xl font-semibold mb-4">Sharing Reports</h3>
            <ul className="list-disc list-inside space-y-2 mb-6">
              <li><strong>With Healthcare Providers:</strong> Share specific reports with your doctors</li>
              <li><strong>Family Access:</strong> Grant family members access to your health information</li>
              <li><strong>Emergency Access:</strong> Set up emergency contacts for critical information</li>
              <li><strong>Export Options:</strong> Download reports in PDF or other standard formats</li>
            </ul>

            <h3 className="text-xl font-semibold mb-4">Data Backup</h3>
            <div className="bg-gray-50 p-6 rounded-lg mb-6">
              <p className="text-gray-700">
                Your medical reports are automatically backed up to secure cloud storage. 
                You can also export your data for personal backup purposes.
              </p>
            </div>
          </div>
        );

      case 'scheduling':
        return (
          <div className="prose max-w-none">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Scheduling Appointments</h2>
            
            <p className="text-lg text-gray-700 mb-6">
              Book appointments with healthcare providers quickly and easily through our intelligent scheduling system. 
              Get the right care at the right time.
            </p>

            <h3 className="text-xl font-semibold mb-4">How to Schedule</h3>
            <div className="space-y-4 mb-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-teal-600 text-white rounded-full flex items-center justify-center font-semibold">
                  1
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Ask the AI Assistant</h4>
                  <p className="text-gray-700">
                    Simply tell AITEL that you'd like to schedule an appointment. 
                    The AI will guide you through the process.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-teal-600 text-white rounded-full flex items-center justify-center font-semibold">
                  2
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Choose Your Doctor</h4>
                  <p className="text-gray-700">
                    Select from available specialists based on your needs and preferences. 
                    View doctor profiles, specialties, and availability.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-teal-600 text-white rounded-full flex items-center justify-center font-semibold">
                  3
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Select Time & Date</h4>
                  <p className="text-gray-700">
                    Choose from available appointment slots that work with your schedule.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-teal-600 text-white rounded-full flex items-center justify-center font-semibold">
                  4
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Confirm Booking</h4>
                  <p className="text-gray-700">
                    Review your appointment details and confirm. You'll receive email confirmation immediately.
                  </p>
                </div>
              </div>
            </div>

            <h3 className="text-xl font-semibold mb-4">Appointment Types</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">General Consultation</h4>
                <p className="text-blue-800 text-sm">Routine check-ups and general health concerns</p>
              </div>
              
              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-2">Follow-up Visit</h4>
                <p className="text-green-800 text-sm">Post-treatment check-ups and monitoring</p>
              </div>
              
              <div className="bg-orange-50 p-4 rounded-lg">
                <h4 className="font-semibold text-orange-900 mb-2">Urgent Care</h4>
                <p className="text-orange-800 text-sm">Same-day appointments for urgent concerns</p>
              </div>
              
              <div className="bg-purple-50 p-4 rounded-lg">
                <h4 className="font-semibold text-purple-900 mb-2">Specialist Consultation</h4>
                <p className="text-purple-800 text-sm">Appointments with medical specialists</p>
              </div>
            </div>
          </div>
        );

      case 'confirmations':
        return (
          <div className="prose max-w-none">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Email Confirmations</h2>
            
            <p className="text-lg text-gray-700 mb-6">
              Stay informed about your appointments with automatic email confirmations and reminders. 
              Never miss an important medical appointment again.
            </p>

            <h3 className="text-xl font-semibold mb-4">Confirmation Emails</h3>
            <div className="space-y-4 mb-6">
              <div className="bg-green-50 p-6 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-2">Immediate Confirmation</h4>
                <p className="text-green-800">
                  Receive instant email confirmation when you book an appointment, 
                  including all appointment details and doctor information.
                </p>
              </div>

              <div className="bg-blue-50 p-6 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">Reminder Notifications</h4>
                <p className="text-blue-800">
                  Get email reminders 24 hours and 2 hours before your appointment 
                  to help you prepare and avoid missing it.
                </p>
              </div>

              <div className="bg-purple-50 p-6 rounded-lg">
                <h4 className="font-semibold text-purple-900 mb-2">Rescheduling Alerts</h4>
                <p className="text-purple-800">
                  Receive notifications if your appointment needs to be rescheduled 
                  due to doctor availability or other circumstances.
                </p>
              </div>
            </div>

            <h3 className="text-xl font-semibold mb-4">Email Content</h3>
            <ul className="list-disc list-inside space-y-2 mb-6">
              <li><strong>Appointment Details:</strong> Date, time, and location</li>
              <li><strong>Doctor Information:</strong> Name, specialty, and contact details</li>
              <li><strong>Preparation Instructions:</strong> What to bring and how to prepare</li>
              <li><strong>Rescheduling Options:</strong> How to change or cancel if needed</li>
              <li><strong>Contact Information:</strong> Support and emergency contacts</li>
            </ul>

            <h3 className="text-xl font-semibold mb-4">Managing Notifications</h3>
            <div className="bg-gray-50 p-6 rounded-lg mb-6">
              <p className="text-gray-700">
                You can customize your email preferences in your account settings. 
                Choose which types of notifications you want to receive and how often.
              </p>
            </div>
          </div>
        );

      case 'managing-appointments':
        return (
          <div className="prose max-w-none">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Managing Appointments</h2>
            
            <p className="text-lg text-gray-700 mb-6">
              Take control of your healthcare schedule with our comprehensive appointment management system. 
              View, modify, and track all your medical appointments in one place.
            </p>

            <h3 className="text-xl font-semibold mb-4">Viewing Appointments</h3>
            <div className="space-y-4 mb-6">
              <div className="bg-blue-50 p-6 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">Upcoming Appointments</h4>
                <p className="text-blue-800">
                  See all your scheduled appointments in chronological order with clear dates, times, and doctor information.
                </p>
              </div>

              <div className="bg-green-50 p-6 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-2">Appointment History</h4>
                <p className="text-green-800">
                  Access your complete appointment history to track your healthcare journey over time.
                </p>
              </div>

              <div className="bg-purple-50 p-6 rounded-lg">
                <h4 className="font-semibold text-purple-900 mb-2">Calendar View</h4>
                <p className="text-purple-800">
                  View your appointments in a calendar format for better scheduling and planning.
                </p>
              </div>
            </div>

            <h3 className="text-xl font-semibold mb-4">Modifying Appointments</h3>
            <ul className="list-disc list-inside space-y-2 mb-6">
              <li><strong>Reschedule:</strong> Change the date or time of your appointment</li>
              <li><strong>Cancel:</strong> Cancel appointments you no longer need</li>
              <li><strong>Change Doctor:</strong> Switch to a different healthcare provider</li>
              <li><strong>Add Notes:</strong> Add personal notes or questions for your doctor</li>
            </ul>

            <h3 className="text-xl font-semibold mb-4">Appointment Status</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-green-50 p-4 rounded-lg text-center">
                <CheckCircle className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <h4 className="font-semibold text-green-900">Confirmed</h4>
                <p className="text-green-800 text-sm">Appointment is confirmed and ready</p>
              </div>
              
              <div className="bg-yellow-50 p-4 rounded-lg text-center">
                <Clock className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
                <h4 className="font-semibold text-yellow-900">Pending</h4>
                <p className="text-yellow-800 text-sm">Waiting for confirmation</p>
              </div>
              
              <div className="bg-red-50 p-4 rounded-lg text-center">
                <XCircle className="h-8 w-8 text-red-600 mx-auto mb-2" />
                <h4 className="font-semibold text-red-900">Cancelled</h4>
                <p className="text-red-800 text-sm">Appointment has been cancelled</p>
              </div>
            </div>
          </div>
        );

      case 'hipaa-compliance':
        return (
          <div className="prose max-w-none">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">HIPAA Compliance</h2>
            
            <p className="text-lg text-gray-700 mb-6">
              TeleMed AI is fully compliant with the Health Insurance Portability and Accountability Act (HIPAA) 
              to ensure the highest standards of patient privacy and data security.
            </p>

            <h3 className="text-xl font-semibold mb-4">HIPAA Requirements We Meet</h3>
            <div className="space-y-4 mb-6">
              <div className="bg-blue-50 p-6 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">Administrative Safeguards</h4>
                <p className="text-blue-800">
                  Comprehensive policies and procedures for workforce training, access management, 
                  and security incident procedures.
                </p>
              </div>

              <div className="bg-green-50 p-6 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-2">Physical Safeguards</h4>
                <p className="text-green-800">
                  Secure data centers with controlled access, workstation security, 
                  and proper disposal of electronic media.
                </p>
              </div>

              <div className="bg-purple-50 p-6 rounded-lg">
                <h4 className="font-semibold text-purple-900 mb-2">Technical Safeguards</h4>
                <p className="text-purple-800">
                  Advanced encryption, access controls, audit logs, and data integrity measures 
                  to protect electronic health information.
                </p>
              </div>
            </div>

            <h3 className="text-xl font-semibold mb-4">Your Rights Under HIPAA</h3>
            <ul className="list-disc list-inside space-y-2 mb-6">
              <li><strong>Right to Access:</strong> Request copies of your health information</li>
              <li><strong>Right to Amend:</strong> Request corrections to your health records</li>
              <li><strong>Right to Restrict:</strong> Limit how we use or disclose your information</li>
              <li><strong>Right to Confidentiality:</strong> Request confidential communications</li>
              <li><strong>Right to Complain:</strong> File complaints about privacy violations</li>
            </ul>

            <h3 className="text-xl font-semibold mb-4">Business Associate Agreements</h3>
            <div className="bg-gray-50 p-6 rounded-lg mb-6">
              <p className="text-gray-700">
                All third-party vendors and service providers who handle your health information 
                have signed Business Associate Agreements (BAAs) to ensure HIPAA compliance.
              </p>
            </div>

            <div className="bg-teal-50 border border-teal-200 rounded-lg p-6">
              <h4 className="font-semibold text-teal-900 mb-2">Questions About HIPAA?</h4>
              <p className="text-teal-800">
                Contact our HIPAA compliance officer at 
                <a href="mailto:hipaa@telemed.com" className="underline ml-1">hipaa@telemed.com</a> 
                for any questions about our privacy practices.
              </p>
            </div>
          </div>
        );

      case 'privacy-policy':
        return (
          <div className="prose max-w-none">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Privacy Policy</h2>
            
            <p className="text-lg text-gray-700 mb-6">
              Your privacy is fundamental to our mission. This policy explains how we collect, 
              use, and protect your personal and medical information.
            </p>

            <h3 className="text-xl font-semibold mb-4">Information We Collect</h3>
            <div className="space-y-4 mb-6">
              <div className="bg-blue-50 p-6 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">Personal Information</h4>
                <ul className="text-blue-800 text-sm space-y-1">
                  <li>• Name, email address, and contact information</li>
                  <li>• Date of birth and demographic information</li>
                  <li>• Account preferences and settings</li>
                </ul>
              </div>

              <div className="bg-green-50 p-6 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-2">Health Information</h4>
                <ul className="text-green-800 text-sm space-y-1">
                  <li>• Medical history and symptoms</li>
                  <li>• Lab results and test reports</li>
                  <li>• Medication information</li>
                  <li>• Chat conversations with AI assistant</li>
                </ul>
              </div>

              <div className="bg-purple-50 p-6 rounded-lg">
                <h4 className="font-semibold text-purple-900 mb-2">Usage Information</h4>
                <ul className="text-purple-800 text-sm space-y-1">
                  <li>• App usage patterns and features used</li>
                  <li>• Device information and browser type</li>
                  <li>• IP address and location data</li>
                </ul>
              </div>
            </div>

            <h3 className="text-xl font-semibold mb-4">How We Use Your Information</h3>
            <ul className="list-disc list-inside space-y-2 mb-6">
              <li><strong>Provide Services:</strong> Deliver AI-powered medical assistance and analysis</li>
              <li><strong>Schedule Appointments:</strong> Connect you with healthcare providers</li>
              <li><strong>Improve AI:</strong> Enhance our AI models while maintaining privacy</li>
              <li><strong>Communicate:</strong> Send appointment reminders and important updates</li>
              <li><strong>Comply with Law:</strong> Meet legal and regulatory requirements</li>
            </ul>

            <h3 className="text-xl font-semibold mb-4">Information Sharing</h3>
            <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6">
              <h4 className="font-semibold text-red-900 mb-2">We Do NOT Sell Your Data</h4>
              <p className="text-red-800">
                We never sell, rent, or trade your personal or medical information to third parties. 
                Your health data is only shared with your explicit consent or as required by law.
              </p>
            </div>

            <h3 className="text-xl font-semibold mb-4">Data Security</h3>
            <ul className="list-disc list-inside space-y-2 mb-6">
              <li><strong>Encryption:</strong> All data is encrypted in transit and at rest</li>
              <li><strong>Access Controls:</strong> Strict access controls and authentication</li>
              <li><strong>Regular Audits:</strong> Ongoing security assessments and monitoring</li>
              <li><strong>Staff Training:</strong> Regular privacy and security training for all staff</li>
            </ul>

            <h3 className="text-xl font-semibold mb-4">Your Choices</h3>
            <div className="bg-teal-50 border border-teal-200 rounded-lg p-6">
              <p className="text-teal-800">
                You have the right to access, correct, or delete your information at any time. 
                Contact us at <a href="mailto:privacy@telemed.com" className="underline">privacy@telemed.com</a> 
                to exercise your privacy rights.
              </p>
            </div>
          </div>
        );

      case 'data-protection':
        return (
          <div className="prose max-w-none">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Data Protection</h2>
            
            <p className="text-lg text-gray-700 mb-6">
              Your health data security is our top priority. We implement industry-leading 
              security measures to protect your personal and medical information.
            </p>

            <h3 className="text-xl font-semibold mb-4">Security Measures</h3>
            <div className="space-y-4 mb-6">
              <div className="bg-blue-50 p-6 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">End-to-End Encryption</h4>
                <p className="text-blue-800">
                  All data transmission is encrypted using industry-standard TLS 1.3 protocols. 
                  Your information is encrypted both in transit and at rest.
                </p>
              </div>

              <div className="bg-green-50 p-6 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-2">Secure Data Storage</h4>
                <p className="text-green-800">
                  Medical records and personal information are stored in HIPAA-compliant, 
                  SOC 2 certified data centers with multi-layer security protocols.
                </p>
              </div>

              <div className="bg-purple-50 p-6 rounded-lg">
                <h4 className="font-semibold text-purple-900 mb-2">Access Controls</h4>
                <p className="text-purple-800">
                  Strict access controls ensure only authorized personnel can access your data. 
                  All access is logged and monitored for security compliance.
                </p>
              </div>
            </div>

            <h3 className="text-xl font-semibold mb-4">Your Data Rights</h3>
            <ul className="list-disc list-inside space-y-2 mb-6">
              <li><strong>Access:</strong> View all data we have about you</li>
              <li><strong>Correction:</strong> Update or correct inaccurate information</li>
              <li><strong>Deletion:</strong> Request deletion of your personal data</li>
              <li><strong>Portability:</strong> Export your data in a standard format</li>
              <li><strong>Consent:</strong> Control how your data is used</li>
            </ul>

            <h3 className="text-xl font-semibold mb-4">Data Retention</h3>
            <div className="bg-gray-50 p-6 rounded-lg mb-6">
              <p className="text-gray-700">
                We retain your medical data for as long as necessary to provide our services 
                and comply with legal requirements. You can request data deletion at any time, 
                subject to legal and regulatory obligations.
              </p>
            </div>

            <div className="bg-teal-50 border border-teal-200 rounded-lg p-6">
              <h4 className="font-semibold text-teal-900 mb-2">Contact Our Privacy Team</h4>
              <p className="text-teal-800">
                Have questions about data protection? Contact our privacy team at 
                <a href="mailto:privacy@telemaid.com" className="underline ml-1">privacy@telemed.com</a>
              </p>
            </div>
          </div>
        );

      default:
        return (
          <div className="text-center py-12">
            <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Select a Topic</h3>
            <p className="text-gray-600">Choose a section from the sidebar to view detailed information.</p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <Book className="h-6 w-6 mr-2 text-teal-600" />
                Documentation
              </h2>
              
              <nav className="space-y-2">
                {sections.map((section) => {
                  const Icon = section.icon;
                  const isExpanded = expandedItems.has(section.id);
                  
                  return (
                    <div key={section.id}>
                      <button
                        onClick={() => toggleExpanded(section.id)}
                        className="w-full flex items-center justify-between p-3 text-left rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex items-center">
                          <Icon className="h-5 w-5 text-gray-500 mr-3" />
                          <span className="font-medium text-gray-900">{section.title}</span>
                        </div>
                        {isExpanded ? (
                          <ChevronDown className="h-4 w-4 text-gray-500" />
                        ) : (
                          <ChevronRight className="h-4 w-4 text-gray-500" />
                        )}
                      </button>
                      
                      {isExpanded && section.subsections && (
                        <div className="ml-8 mt-2 space-y-1">
                          {section.subsections.map((subsection) => (
                            <button
                              key={subsection.id}
                              onClick={() => setActiveSection(subsection.id)}
                              className={`block w-full text-left p-2 rounded text-sm transition-colors ${
                                activeSection === subsection.id
                                  ? 'text-teal-600 bg-teal-50'
                                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                              }`}
                            >
                              {subsection.title}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:w-3/4">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
              <motion.div
                key={activeSection}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                {getContent(activeSection)}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocsPage;