import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Shield, MessageCircle, Eye, CheckCircle, Clock, User } from 'lucide-react';
import axios from 'axios';

function AdminAIConversations() {
  const navigate = useNavigate();
  const [conversations, setConversations] = useState([]);
  const [selectedConv, setSelectedConv] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }
    fetchConversations(token);
  }, [navigate]);

  const fetchConversations = async (token) => {
    try {
      const res = await axios.get('/api/ai-chat/admin/conversations', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setConversations(res.data);
    } catch (error) {
      console.error('Erreur chargement conversations');
    } finally {
      setLoading(false);
    }
  };

  const handleViewMessages = async (conversationId) => {
    const token = localStorage.getItem('token');
    try {
      const res = await axios.get(`/api/ai-chat/admin/conversations/${conversationId}/messages`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessages(res.data);
      setSelectedConv(conversationId);
    } catch (error) {
      console.error('Erreur chargement messages');
    }
  };

  const handleMarkAsReviewed = async (conversationId) => {
    const token = localStorage.getItem('token');
    try {
      await axios.put(`/api/ai-chat/admin/conversations/${conversationId}/review`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchConversations(token);
      alert('Conversation marquée comme révisée');
    } catch (error) {
      alert('Erreur lors du marquage');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Shield className="h-8 w-8 text-blue-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">SpeakFree Admin</span>
            </div>
            <Link to="/admin" className="text-blue-600 hover:text-blue-700 font-medium">
              ← Retour au dashboard
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Conversations IA (Haniel)</h1>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Chargement...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Liste des conversations */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="px-6 py-4 border-b bg-gray-50">
                <h2 className="text-xl font-bold text-gray-900">Toutes les conversations ({conversations.length})</h2>
              </div>
              <div className="divide-y max-h-[600px] overflow-y-auto">
                {conversations.length === 0 ? (
                  <div className="p-12 text-center">
                    <MessageCircle className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-600">Aucune conversation trouvée</p>
                  </div>
                ) : (
                  conversations.map((conv) => (
                    <div
                      key={conv.id}
                      onClick={() => handleViewMessages(conv.id)}
                      className={`p-4 cursor-pointer hover:bg-gray-50 transition ${
                        selectedConv === conv.id ? 'bg-blue-50 border-l-4 border-blue-600' : ''
                      } ${conv.is_completed ? 'bg-green-50' : ''}`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <span className="font-mono text-sm font-bold text-blue-600">
                              Session #{conv.id}
                            </span>
                            {conv.is_completed ? (
                              <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                                Terminée
                              </span>
                            ) : (
                              <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full">
                                Active
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-gray-600">
                            <Clock className="inline h-4 w-4 mr-1" />
                            {new Date(conv.created_at).toLocaleString('fr-FR')}
                          </p>
                          <p className="text-sm text-gray-600 mt-1">
                            {conv.message_count || 0} messages
                          </p>
                        </div>
                        <Eye className="h-5 w-5 text-gray-400" />
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Messages de la conversation sélectionnée */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="px-6 py-4 border-b bg-gray-50">
                <h2 className="text-xl font-bold text-gray-900">
                  {selectedConv ? `Messages - Session #${selectedConv}` : 'Sélectionnez une conversation'}
                </h2>
              </div>
              <div className="p-6 space-y-4 max-h-[600px] overflow-y-auto">
                {messages.length === 0 ? (
                  <div className="text-center py-12">
                    <MessageCircle className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-600">Sélectionnez une conversation pour voir les messages</p>
                  </div>
                ) : (
                  <>
                    {messages.map((msg, idx) => (
                      <div
                        key={idx}
                        className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div className={`max-w-[80%] ${msg.role === 'user' ? 'order-2' : 'order-1'}`}>
                          <div className="flex items-center space-x-2 mb-1">
                            {msg.role === 'user' ? (
                              <>
                                <span className="text-xs text-gray-500">Utilisateur</span>
                                <User className="h-4 w-4 text-gray-400" />
                              </>
                            ) : (
                              <>
                                <MessageCircle className="h-4 w-4 text-blue-600" />
                                <span className="text-xs text-gray-500">Haniel IA</span>
                              </>
                            )}
                          </div>
                          <div
                            className={`px-4 py-2 rounded-lg ${
                              msg.role === 'user'
                                ? 'bg-blue-600 text-white'
                                : 'bg-gray-100 text-gray-900'
                            }`}
                          >
                            <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                            <p className="text-xs mt-1 opacity-75">
                              {new Date(msg.created_at).toLocaleTimeString('fr-FR')}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                    
                    <div className="pt-4 border-t">
                      <button
                        onClick={() => handleMarkAsReviewed(selectedConv)}
                        className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 flex items-center justify-center"
                      >
                        <CheckCircle className="h-5 w-5 mr-2" />
                        Marquer comme révisée
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminAIConversations;
