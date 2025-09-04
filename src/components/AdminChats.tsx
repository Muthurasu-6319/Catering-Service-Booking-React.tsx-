import React from 'react';
import { useChatbot } from '../contexts/ChatbotContext';
import { MessageSquare, User, Calendar, Users, Package } from 'lucide-react';

const AdminChats: React.FC = () => {
  const { allSessions } = useChatbot();

  if (allSessions.length === 0) {
    return (
      <div className="text-center py-12">
        <MessageSquare className="h-16 w-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No chat sessions yet</h3>
        <p className="text-gray-600">Customer chat sessions will appear here when they interact with the chatbot.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900 font-serif">Chat History</h2>
        <div className="text-sm text-gray-600">
          Total Sessions: {allSessions.length}
        </div>
      </div>

      <div className="space-y-4">
        {allSessions.map(session => (
          <div key={session.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="bg-red-100 p-2 rounded-full">
                  <User className="h-5 w-5 text-red-700" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {session.userEmail || 'Anonymous User'}
                  </h3>
                  <p className="text-sm text-gray-600">
                    Session started: {new Date(session.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>
              <div className="text-sm text-gray-500">
                {session.messages.length} messages
              </div>
            </div>

            {/* Session Data */}
            {(session.eventDate || session.guests || session.packagePreference) && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 p-4 bg-gray-50 rounded-lg">
                {session.eventDate && (
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-gray-600" />
                    <span className="text-sm text-gray-700">Date: {session.eventDate}</span>
                  </div>
                )}
                {session.guests && (
                  <div className="flex items-center space-x-2">
                    <Users className="h-4 w-4 text-gray-600" />
                    <span className="text-sm text-gray-700">Guests: {session.guests}</span>
                  </div>
                )}
                {session.packagePreference && (
                  <div className="flex items-center space-x-2">
                    <Package className="h-4 w-4 text-gray-600" />
                    <span className="text-sm text-gray-700">Package: {session.packagePreference}</span>
                  </div>
                )}
              </div>
            )}

            {/* Chat Messages */}
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {session.messages.map(message => (
                <div
                  key={message.id}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs px-3 py-2 rounded-lg text-sm ${
                      message.type === 'user'
                        ? 'bg-red-700 text-white'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {message.message}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminChats;