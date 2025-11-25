"use client";
import { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import API from '@/services/api';

interface ChatMessage {
  id: number;
  sender: {
    id: number;
    username: string;
  };
  recipient: {
    id: number;
    username: string;
  };
  content: string;
  messageType: string;
  fileUrl?: string;
  sentAt: string;
}

interface User {
  id: number;
  username: string;
  email: string;
}

export default function ChatPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestId = searchParams.get('requestId');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [otherUser, setOtherUser] = useState<User | null>(null);
  const [customRequest, setCustomRequest] = useState<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [typing, setTyping] = useState(false);
  const [online, setOnline] = useState(true); // Simplified for now

  const fetchCurrentUser = async () => {
    try {
      const response = await API.get('/auth/me');
      setCurrentUser(response.data);
    } catch (error) {
      console.error('Error fetching current user:', error);
      router.push('/auth/login');
    }
  };

  const fetchMessagesForRequest = useCallback(async () => {
    if (!requestId) return;
    try {
      const response = await API.get(`/chats/custom-request/${requestId}`);
      // Only update if messages actually changed to prevent unnecessary re-renders
      setMessages(prevMessages => {
        const newMessages = response.data;
        // Check if messages are actually different
        if (prevMessages.length !== newMessages.length || 
            prevMessages[prevMessages.length - 1]?.id !== newMessages[newMessages.length - 1]?.id) {
          return newMessages;
        }
        return prevMessages;
      });
      setLoading(false);
    } catch (error) {
      console.error('Error fetching messages:', error);
      setLoading(false);
    }
  }, [requestId]);

  const fetchCustomRequest = useCallback(async () => {
    if (!requestId || !currentUser) return;
    try {
      const response = await API.get(`/custom-requests/${requestId}`);
      const request = response.data;
      if (request) {
        setCustomRequest(request);
        // Determine other user
        if (currentUser) {
          if (request.customer.id === currentUser.id) {
            setOtherUser(request.assignedAdmin);
          } else {
            setOtherUser(request.customer);
          }
        }
      }
    } catch (error) {
      console.error('Error fetching custom request:', error);
    }
  }, [requestId, currentUser]);

  useEffect(() => {
    fetchCurrentUser();
  }, []);

  useEffect(() => {
    if (currentUser && requestId) {
      fetchMessagesForRequest();
      fetchCustomRequest();
    }
  }, [currentUser, requestId, fetchMessagesForRequest, fetchCustomRequest]);

  useEffect(() => {
    if (!requestId || !currentUser) return;
    
    // Poll for new messages every 2 seconds (silent update, no reload)
    const interval = setInterval(() => {
      fetchMessagesForRequest();
    }, 2000);

    return () => clearInterval(interval);
  }, [requestId, currentUser, fetchMessagesForRequest]);

  useEffect(() => {
    // Only scroll if it's the initial load or user is near bottom (within 100px) to avoid interrupting reading
    if (messagesEndRef.current && messages.length > 0) {
      const container = messagesEndRef.current.parentElement?.parentElement;
      if (container) {
        const isNearBottom = container.scrollHeight - container.scrollTop - container.clientHeight < 100;
        if (isNearBottom || loading) {
          // Small delay to ensure DOM is updated
          setTimeout(() => {
            messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
          }, 50);
        }
      } else {
        setTimeout(() => {
          messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
        }, 50);
      }
    }
  }, [messages.length, loading]); // Only depend on length, not the entire messages array

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !otherUser || !requestId) return;

    const messageToSend = newMessage.trim();
    setNewMessage(''); // Clear input immediately for better UX

    try {
      await API.post('/chats', {
        recipientId: otherUser.id,
        content: messageToSend,
        customRequestId: parseInt(requestId),
      });
      // Fetch messages after sending (polling will also update, but this ensures immediate update)
      setTimeout(() => fetchMessagesForRequest(), 100);
    } catch (error: any) {
      console.error('Error sending message:', error);
      setNewMessage(messageToSend); // Restore message on error
      alert('Failed to send message: ' + (error.response?.data?.message || error.message));
    }
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
          <p className="mt-4 text-gray-600">Loading chat...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-gray-900">Chat</h1>
              {otherUser && (
                <p className="text-sm text-gray-600">
                  {otherUser.username} 
                  <span className={`ml-2 ${online ? 'text-green-500' : 'text-gray-400'}`}>
                    {online ? '● Online' : '○ Offline'}
                  </span>
                </p>
              )}
            </div>
            {customRequest && (
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">{customRequest.productName}</p>
                <p className="text-xs text-gray-500">Request #{customRequest.id}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto max-w-4xl mx-auto w-full px-4 py-4">
        <div className="space-y-4">
          {messages.map((message) => {
            const isMyMessage = message.sender.id === currentUser?.id;
            return (
              <div
                key={message.id}
                className={`flex ${isMyMessage ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                    isMyMessage
                      ? 'bg-indigo-600 text-white'
                      : 'bg-white text-gray-900 border border-gray-200'
                  }`}
                >
                  {!isMyMessage && (
                    <p className="text-xs font-medium mb-1 opacity-75">
                      {message.sender.username}
                    </p>
                  )}
                  <p className="text-sm">{message.content}</p>
                  {message.fileUrl && (
                    <img
                      src={message.fileUrl}
                      alt="Attachment"
                      className="mt-2 rounded max-w-full"
                    />
                  )}
                  <p className={`text-xs mt-1 ${isMyMessage ? 'text-indigo-200' : 'text-gray-500'}`}>
                    {formatTime(message.sentAt)}
                  </p>
                </div>
              </div>
            );
          })}
          {typing && otherUser && (
            <div className="flex justify-start">
              <div className="bg-white text-gray-900 border border-gray-200 px-4 py-2 rounded-lg">
                <p className="text-xs text-gray-500">{otherUser.username} is typing...</p>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Message Input */}
      <div className="bg-white border-t">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <form onSubmit={handleSendMessage} className="flex gap-2">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 input-clean"
              onFocus={() => setTyping(true)}
              onBlur={() => setTyping(false)}
            />
            <button
              type="submit"
              className="btn-primary px-6"
              disabled={!newMessage.trim()}
            >
              Send
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

