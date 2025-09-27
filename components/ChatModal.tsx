import React, { useState, useEffect, useRef } from 'react';
import { User, Message } from '../types';

interface ChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: User;
  chattingWith: User;
  messages: Message[];
  onSendMessage: (text: string) => void;
}

const ChatModal: React.FC<ChatModalProps> = ({ isOpen, onClose, currentUser, chattingWith, messages, onSendMessage }) => {
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if(isOpen) {
        setTimeout(scrollToBottom, 100);
    }
  }, [isOpen, messages]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim()) {
      onSendMessage(newMessage.trim());
      setNewMessage('');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg h-[70vh] flex flex-col m-4">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
           <div className="flex items-center gap-3">
                <img src={chattingWith.avatarUrl} alt={chattingWith.name} className="h-10 w-10 rounded-full object-cover" />
                <h2 className="text-xl font-bold text-gray-800">Chat with {chattingWith.name}</h2>
           </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        {/* Messages */}
        <div className="flex-1 p-4 overflow-y-auto bg-gray-50 space-y-4">
            {messages.length === 0 ? (
                <div className="text-center text-gray-500 pt-10">
                    No messages yet. Start the conversation!
                </div>
            ) : (
                messages.map((msg, index) => (
                    <div key={index} className={`flex items-start gap-3 ${msg.sender.id === currentUser.id ? 'justify-end' : ''}`}>
                         {msg.sender.id !== currentUser.id && <img src={msg.sender.avatarUrl} alt={msg.sender.name} className="h-8 w-8 rounded-full"/>}
                        <div className={`max-w-xs md:max-w-md p-3 rounded-xl ${msg.sender.id === currentUser.id ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-800'}`}>
                            <p className="text-sm">{msg.text}</p>
                            <p className={`text-xs mt-1 ${msg.sender.id === currentUser.id ? 'text-blue-100' : 'text-gray-500'} text-right`}>{msg.timestamp}</p>
                        </div>
                        {msg.sender.id === currentUser.id && <img src={msg.sender.avatarUrl} alt={msg.sender.name} className="h-8 w-8 rounded-full"/>}
                    </div>
                ))
            )}
           <div ref={messagesEndRef} />
        </div>
        
        {/* Input */}
        <div className="p-4 border-t border-gray-200 bg-white">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input 
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type your message..."
                className="flex-grow px-4 py-2 bg-gray-100 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                autoFocus
            />
            <button type="submit" className="bg-blue-500 text-white font-bold px-6 py-2 rounded-full hover:bg-blue-600 transition-colors">
                Send
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ChatModal;