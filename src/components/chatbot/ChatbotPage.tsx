import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { geminiService } from '../../services/geminiService';
import { speechService } from '../../services/speechService';
import { emailService } from '../../services/emailService';
import { 
  Send, 
  Mic, 
  MicOff, 
  Upload, 
  FileText, 
  Volume2,
  VolumeX,
  Bot,
  User,
  Loader2,
  AlertCircle,
  Heart,
  Stethoscope,
  Pill,
  Activity,
  Clock,
  CheckCircle,
  XCircle,
  Star,
  MessageSquare,
  Zap,
  Shield,
  Brain
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChatMessage } from '../../types';

const ChatbotPage: React.FC = () => {
  const { user } = useAuth();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      type: 'ai',
      content: `👋 Hello ${user?.name || 'there'}! I'm AITEL, your intelligent medical assistant. I'm here to help you with health questions, analyze medical documents, and schedule appointments. 

💡 **What I can do for you:**
• Answer medical questions and provide health guidance
• Analyze your medical reports and documents
• Help you find the right doctor for your needs
• Schedule appointments with healthcare providers
• Provide voice interaction for hands-free assistance

How can I assist you today?`,
      timestamp: new Date().toISOString()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [voiceTimeout, setVoiceTimeout] = useState<NodeJS.Timeout | null>(null);
  const [isProcessingVoice, setIsProcessingVoice] = useState(false);
  const [showDoctorSelection, setShowDoctorSelection] = useState(false);
  const [availableDoctors, setAvailableDoctors] = useState<any[]>([]);
  const [selectedDoctor, setSelectedDoctor] = useState<any>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Removed auto-scroll functionality - users should control their own scrolling

  // Cleanup voice timeout on unmount
  useEffect(() => {
    return () => {
      if (voiceTimeout) {
        clearTimeout(voiceTimeout);
      }
    };
  }, [voiceTimeout]);

  const addMessage = (message: Omit<ChatMessage, 'id' | 'timestamp'>) => {
    const newMessage: ChatMessage = {
      ...message,
      id: Date.now().toString(),
      timestamp: new Date().toISOString()
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const handleSendMessage = async (message?: string) => {
    const messageToSend = message || inputMessage.trim();
    if (!messageToSend && !selectedFile) return;

    // Add user message
    addMessage({
      type: 'user',
      content: messageToSend,
      attachments: selectedFile ? [selectedFile.name] : undefined
    });

    setInputMessage('');
    setIsLoading(true);

    try {
      let result: { response: string; doctors?: any[]; appointmentNeeded?: boolean };
      
      if (selectedFile) {
        // Handle file upload and analysis
        const analysis = await geminiService.analyzeDocument(selectedFile);
        result = {
          response: `I've analyzed your document "${selectedFile.name}". Here's what I found:\n\n${analysis}`,
          doctors: null,
          appointmentNeeded: false
        };
        setSelectedFile(null);
      } else {
        // Handle regular chat message
        const chatHistory = messages.slice(-5).map(m => ({
          type: m.type,
          content: m.content
        }));
        
        result = await geminiService.generateResponse(
          messageToSend, 
          user?.medicalProfile,
          chatHistory
        );
      }

      // Add AI response
      addMessage({
        type: 'ai',
        content: result.response
      });

      // Show doctors if available
      if (result.doctors && result.doctors.length > 0) {
        setAvailableDoctors(result.doctors);
        setTimeout(() => {
          setShowDoctorSelection(true);
        }, 1000);
      }

      // Note: Appointment booking is now handled entirely through conversation
      // No modal popup needed - the AI will ask for all details naturally

    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage = error instanceof Error ? error.message : String(error);
      addMessage({
        type: 'ai',
        content: `I apologize, but I encountered an error: ${errorMessage}. Please ensure the Python backend is running on port 8000.`
      });
    } finally {
      setIsLoading(false);
    }
  };


  const handleVoiceInput = async () => {
    if (!speechService.isSupported) {
      alert('Voice input is not supported in your browser.');
      return;
    }

    if (isListening) {
      speechService.stopListening();
      setIsListening(false);
      // Clear any existing timeout
      if (voiceTimeout) {
        clearTimeout(voiceTimeout);
        setVoiceTimeout(null);
      }
      return;
    }

    try {
      setIsListening(true);
      
      // Try enhanced recognition first, fallback to original if needed
      const startListening = () => {
        // Check if enhanced recognition is available
        if (!(window as any).webkitSpeechRecognition && !(window as any).SpeechRecognition) {
          // Fallback to original speechService
          console.log('Using fallback speech service');
          speechService.listen().then((transcript) => {
            setInputMessage(transcript);
            setIsListening(false);
            if (transcript.trim()) {
              handleSendMessage(transcript.trim());
            }
          }).catch((error) => {
            console.error('Fallback speech service error:', error);
            setIsListening(false);
          });
          return;
        }
        const recognition = new (window as any).webkitSpeechRecognition() || new (window as any).SpeechRecognition();
        
        // Enhanced configuration for better accuracy
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';
        recognition.maxAlternatives = 3; // Get multiple recognition alternatives
        recognition.serviceURI = 'wss://www.google.com/speech-api/v2/recognize'; // Use Google's latest API
        
        // Additional accuracy settings
        if (recognition.grammars) {
          recognition.grammars = new (window as any).SpeechGrammarList();
        }

        let finalTranscript = '';
        let interimTranscript = '';

        recognition.onstart = () => {
          console.log('Voice recognition started');
          setIsProcessingVoice(true);
        };

        recognition.onresult = (event: any) => {
          // Clear existing timeout
          if (voiceTimeout) {
            clearTimeout(voiceTimeout);
          }

          // Process interim results with better accuracy
          for (let i = event.resultIndex; i < event.results.length; i++) {
            const result = event.results[i];
            let transcript = '';
            
            // Try to get the best alternative (highest confidence)
            if (result.length > 0) {
              // Sort by confidence if available, otherwise use first result
              const alternatives = Array.from(result).sort((a: any, b: any) => 
                (b.confidence || 0) - (a.confidence || 0)
              );
              
              // Use the best alternative with confidence > 0.3, otherwise use the first one
              const bestAlternative = alternatives.find((alt: any) => (alt.confidence || 0) > 0.3) || alternatives[0];
              transcript = bestAlternative.transcript;
            }
            
            if (result.isFinal) {
              finalTranscript += transcript + ' ';
            } else {
              interimTranscript = transcript;
            }
          }

          // Clean up the transcript
          const currentText = (finalTranscript + interimTranscript)
            .replace(/\s+/g, ' ') // Remove extra spaces
            .trim();
            
          setInputMessage(currentText);

          // Set timeout to auto-send after 5 seconds of silence
          const timeout = setTimeout(() => {
            if (currentText.trim()) {
              handleSendMessage(currentText.trim());
            }
            setIsListening(false);
            recognition.stop();
          }, 5000);

          setVoiceTimeout(timeout);
        };

        recognition.onerror = (event: any) => {
          console.error('Voice recognition error:', event.error);
          
          // Handle specific error types
          switch (event.error) {
            case 'no-speech':
              console.log('No speech detected, continuing to listen...');
              return; // Don't stop listening for no-speech
            case 'audio-capture':
              alert('Microphone not accessible. Please check your microphone permissions.');
              break;
            case 'not-allowed':
              alert('Microphone access denied. Please allow microphone access and try again.');
              break;
            case 'network':
              alert('Network error. Please check your internet connection.');
              break;
            case 'service-not-allowed':
              alert('Speech recognition service not allowed. Please try again.');
              break;
            default:
              console.log('Voice recognition error, retrying...');
              // Try to restart recognition after a short delay
              setTimeout(() => {
                if (isListening) {
                  try {
                    recognition.start();
                  } catch (e) {
                    console.error('Failed to restart recognition:', e);
                    setIsListening(false);
                  }
                }
              }, 1000);
              return;
          }
          
          setIsListening(false);
          if (voiceTimeout) {
            clearTimeout(voiceTimeout);
            setVoiceTimeout(null);
          }
        };

        recognition.onend = () => {
          setIsListening(false);
          setIsProcessingVoice(false);
          if (voiceTimeout) {
            clearTimeout(voiceTimeout);
            setVoiceTimeout(null);
          }
        };

        recognition.start();
      };

      startListening();
    } catch (error) {
      console.error('Voice input error:', error);
      setIsListening(false);
      if (voiceTimeout) {
        clearTimeout(voiceTimeout);
        setVoiceTimeout(null);
      }
    }
  };

  const handleSpeakMessage = async (message: string) => {
    if (!speechService.isSupported) {
      alert('Text-to-speech is not supported in your browser.');
      return;
    }

    if (isSpeaking) {
      speechService.stopSpeaking();
      setIsSpeaking(false);
      return;
    }

    try {
      setIsSpeaking(true);
      await speechService.speak(message);
      setIsSpeaking(false);
    } catch (error) {
      console.error('Text-to-speech error:', error);
      setIsSpeaking(false);
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const allowedTypes = ['text/plain', 'application/pdf', 'image/jpeg', 'image/png'];
      if (allowedTypes.includes(file.type)) {
        setSelectedFile(file);
      } else {
        alert('Please upload a text file, PDF, or image (JPEG/PNG).');
      }
    }
  };

  // Appointment scheduling is now handled entirely through conversation
  // The AI will collect all necessary details and book appointments naturally

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-teal-600 via-blue-600 to-purple-600 text-white p-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-black opacity-10"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="relative">
                    <Bot className="h-10 w-10 mr-4 text-white" />
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full animate-pulse"></div>
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold flex items-center">
                      AITEL
                      <span className="ml-2 text-sm font-normal bg-white bg-opacity-20 px-2 py-1 rounded-full">
                        AI Medical Assistant
                      </span>
                    </h1>
                    <p className="mt-1 text-teal-100 flex items-center">
                      <Brain className="h-4 w-4 mr-2" />
                      Powered by advanced AI technology
                    </p>
                  </div>
                </div>
                <div className="hidden md:flex items-center space-x-4 text-sm">
                  <div className="flex items-center bg-white bg-opacity-20 px-3 py-1 rounded-full">
                    <Shield className="h-4 w-4 mr-1" />
                    HIPAA Compliant
                  </div>
                  <div className="flex items-center bg-white bg-opacity-20 px-3 py-1 rounded-full">
                    <Zap className="h-4 w-4 mr-1" />
                    24/7 Available
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="h-[500px] overflow-y-auto p-6 space-y-4 bg-gradient-to-b from-gray-50 to-white">
            <AnimatePresence>
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-xs lg:max-w-lg px-4 py-3 rounded-2xl shadow-sm ${
                    message.type === 'user'
                      ? 'bg-gradient-to-r from-teal-600 to-blue-600 text-white ml-auto'
                      : 'bg-white text-gray-900 border border-gray-200'
                  }`}>
                    <div className="flex items-start space-x-2">
                      {message.type === 'ai' && (
                        <div className="relative">
                          <Bot className="h-5 w-5 mt-0.5 flex-shrink-0 text-teal-600" />
                          <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                        </div>
                      )}
                      {message.type === 'user' && (
                        <div className="w-5 h-5 mt-0.5 flex-shrink-0 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                          <User className="h-3 w-3 text-white" />
                        </div>
                      )}
                      <div className="flex-1">
                        <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                        {message.attachments && (
                          <div className="mt-2 space-y-1">
                            {message.attachments.map((attachment, index) => (
                              <div key={index} className="flex items-center text-xs opacity-75">
                                <FileText className="h-3 w-3 mr-1" />
                                {attachment}
                              </div>
                            ))}
                          </div>
                        )}
                        {message.type === 'ai' && (
                          <div className="mt-3 flex items-center justify-between">
                            <button
                              onClick={() => handleSpeakMessage(message.content)}
                              className="text-xs text-teal-600 hover:text-teal-800 flex items-center bg-teal-50 hover:bg-teal-100 px-2 py-1 rounded-full transition-colors"
                            >
                              {isSpeaking ? <VolumeX className="h-3 w-3 mr-1" /> : <Volume2 className="h-3 w-3 mr-1" />}
                              {isSpeaking ? 'Stop' : 'Listen'}
                            </button>
                            <div className="flex items-center text-xs text-gray-500">
                              <Clock className="h-3 w-3 mr-1" />
                              {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            
            {isLoading && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-start"
              >
                <div className="max-w-xs lg:max-w-lg px-4 py-3 rounded-2xl bg-white border border-gray-200 shadow-sm">
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <Bot className="h-5 w-5 text-teal-600" />
                      <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Loader2 className="h-4 w-4 animate-spin text-teal-600" />
                      <p className="text-sm text-gray-600">AITEL is thinking...</p>
                    </div>
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-teal-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-teal-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-teal-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* File Upload Preview */}
          {selectedFile && (
            <div className="px-6 py-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-t border-blue-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <FileText className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <span className="text-sm font-medium text-blue-900">{selectedFile.name}</span>
                    <p className="text-xs text-blue-700">Ready for AI analysis</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedFile(null)}
                  className="text-blue-600 hover:text-blue-800 text-sm bg-blue-100 hover:bg-blue-200 px-3 py-1 rounded-full transition-colors"
                >
                  Remove
                </button>
              </div>
            </div>
          )}

          {/* Input Area */}
          <div className="border-t border-gray-200 p-6 bg-gradient-to-r from-gray-50 to-white">
            <div className="flex items-end space-x-3">
              <div className="flex-1">
                <div className="relative">
                  <textarea
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      // If voice is listening, stop it and send the current message
                      if (isListening && voiceTimeout) {
                        clearTimeout(voiceTimeout);
                        setVoiceTimeout(null);
                        setIsListening(false);
                      }
                      handleSendMessage();
                    }
                  }}
                    placeholder="Ask AITEL anything about your health... (e.g., 'I have a headache', 'Analyze my report', 'Book an appointment')"
                    className="w-full p-4 pr-12 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 resize-none shadow-sm transition-all duration-200"
                    rows={2}
                  />
                  <div className="absolute right-3 top-3 flex items-center space-x-1">
                    {isListening && (
                      <div className="flex items-center space-x-1 text-xs text-red-500 animate-pulse">
                        <Mic className="h-3 w-3" />
                        <span>Listening...</span>
                      </div>
                    )}
                    <div className="text-xs text-gray-400">
                      {inputMessage.length}/500
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex space-x-2">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="p-3 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-xl transition-all duration-200 hover:scale-105"
                  title="Upload medical document"
                >
                  <Upload className="h-5 w-5" />
                </button>
                
                <button
                  onClick={handleVoiceInput}
                  className={`p-3 rounded-xl transition-all duration-200 hover:scale-105 ${
                    isListening
                      ? 'text-red-600 bg-red-100 hover:bg-red-200 animate-pulse'
                      : isProcessingVoice
                      ? 'text-blue-600 bg-blue-100 animate-bounce'
                      : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                  }`}
                  title={
                    isListening 
                      ? 'Stop listening (auto-send in 5s)' 
                      : isProcessingVoice
                      ? 'Processing voice input...'
                      : 'Voice input (auto-send after 5s silence)'
                  }
                >
                  {isListening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
                </button>
                
                <button
                  onClick={() => {
                    // If voice is listening, stop it and send the current message
                    if (isListening && voiceTimeout) {
                      clearTimeout(voiceTimeout);
                      setVoiceTimeout(null);
                      setIsListening(false);
                    }
                    handleSendMessage();
                  }}
                  disabled={!inputMessage.trim() && !selectedFile}
                  className={`p-3 rounded-xl transition-all duration-200 hover:scale-105 shadow-lg ${
                    isListening
                      ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white hover:from-orange-600 hover:to-red-600'
                      : 'bg-gradient-to-r from-teal-600 to-blue-600 text-white hover:from-teal-700 hover:to-blue-700'
                  } ${(!inputMessage.trim() && !selectedFile) ? 'opacity-50 cursor-not-allowed' : ''}`}
                  title={isListening ? 'Send now (stop voice input)' : 'Send message'}
                >
                  <Send className="h-5 w-5" />
                </button>
              </div>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              onChange={handleFileUpload}
              accept=".txt,.pdf,.jpg,.jpeg,.png"
              className="hidden"
            />
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleSendMessage("I need help understanding my symptoms")}
            className="p-6 bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 text-left border border-orange-200 hover:border-orange-300"
          >
            <div className="flex items-center mb-3">
              <div className="p-2 bg-orange-100 rounded-lg">
                <AlertCircle className="h-6 w-6 text-orange-600" />
              </div>
              <div className="ml-3">
                <h3 className="font-semibold text-gray-900">Symptom Checker</h3>
                <p className="text-sm text-gray-600">Get AI-powered symptom analysis</p>
              </div>
            </div>
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => fileInputRef.current?.click()}
            className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 text-left border border-blue-200 hover:border-blue-300"
          >
            <div className="flex items-center mb-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-3">
                <h3 className="font-semibold text-gray-900">Upload Report</h3>
                <p className="text-sm text-gray-600">AI document analysis</p>
              </div>
            </div>
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleSendMessage("I would like to schedule an appointment")}
            className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 text-left border border-green-200 hover:border-green-300"
          >
            <div className="flex items-center mb-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <MessageSquare className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-3">
                <h3 className="font-semibold text-gray-900">Book Appointment</h3>
                <p className="text-sm text-gray-600">Chat to schedule</p>
              </div>
            </div>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleSendMessage("What are the best doctors available?")}
            className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 text-left border border-purple-200 hover:border-purple-300"
          >
            <div className="flex items-center mb-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Stethoscope className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-3">
                <h3 className="font-semibold text-gray-900">Find Doctors</h3>
                <p className="text-sm text-gray-600">Browse specialists</p>
              </div>
            </div>
          </motion.button>
        </div>

        {/* Features Showcase */}
        <div className="mt-8 bg-gradient-to-r from-teal-50 to-blue-50 rounded-2xl p-6 border border-teal-200">
          <div className="text-center mb-6">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Why Choose AITEL?</h3>
            <p className="text-gray-600">Advanced AI technology meets compassionate healthcare</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Brain className="h-6 w-6 text-teal-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">AI-Powered</h4>
              <p className="text-sm text-gray-600">Advanced machine learning for accurate medical insights</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Shield className="h-6 w-6 text-blue-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Secure & Private</h4>
              <p className="text-sm text-gray-600">HIPAA-compliant data protection and privacy</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Clock className="h-6 w-6 text-green-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">24/7 Available</h4>
              <p className="text-sm text-gray-600">Round-the-clock medical assistance and support</p>
            </div>
          </div>
        </div>
      </div>

      {/* Appointment booking is now handled entirely through conversation - no modal needed */}
    </div>
  );
};

export default ChatbotPage;