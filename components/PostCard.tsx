import React, { useState, useRef, useEffect } from 'react';
import { Post, PostType, User } from '../types';
import TradeIcon from './icons/TradeIcon';
import GiveawayIcon from './icons/GiveawayIcon';
import RequestIcon from './icons/RequestIcon';

interface PostCardProps {
  post: Post;
  currentUser: User;
  onClaim: () => void;
  onSendMessage: (postId: number, text: string) => void;
}

const POST_TYPE_CONFIG = {
  [PostType.TRADE]: {
    bgColor: 'bg-purple-100',
    textColor: 'text-purple-800',
    borderColor: 'border-purple-300',
    icon: TradeIcon,
    actionText: 'Offer Trade',
    actionBgColor: 'bg-purple-600 hover:bg-purple-700',
  },
  [PostType.GIVE_AWAY]: {
    bgColor: 'bg-emerald-100',
    textColor: 'text-emerald-800',
    borderColor: 'border-emerald-300',
    icon: GiveawayIcon,
    actionText: 'Claim Shift',
    actionBgColor: 'bg-emerald-600 hover:bg-emerald-700',
  },
  [PostType.REQUEST]: {
    bgColor: 'bg-amber-100',
    textColor: 'text-amber-800',
    borderColor: 'border-amber-300',
    icon: RequestIcon,
    actionText: 'Offer Shift',
    actionBgColor: 'bg-amber-600 hover:bg-amber-700',
  },
};

const PostCard: React.FC<PostCardProps> = ({ post, currentUser, onClaim, onSendMessage }) => {
  const config = POST_TYPE_CONFIG[post.type];
  const Icon = config.icon;
  const isAuthor = post.author.id === currentUser.id;
  const [reply, setReply] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (post.status === 'claimed') {
        // Use a small timeout to allow the DOM to update before scrolling
        setTimeout(scrollToBottom, 100);
    }
  }, [post.conversation, post.status]);

  const handleReplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (reply.trim()) {
      onSendMessage(post.id, reply.trim());
      setReply('');
    }
  };
  
  if (post.status === 'claimed' && post.author.id !== currentUser.id && post.claimedBy?.id !== currentUser.id) {
    // Public view for a claimed post (for uninvolved users)
    return (
      <div className="bg-gray-50 rounded-xl shadow-md overflow-hidden border-l-8 border-gray-300">
        <div className="p-6">
          <div className="flex items-center space-x-4 opacity-60">
            <img className="h-12 w-12 rounded-full object-cover grayscale" src={post.author.avatarUrl} alt={post.author.name} />
            <div>
              <p className="text-lg font-bold text-gray-500">{post.author.name}'s Post</p>
              <p className="text-sm text-gray-400">{`Shift on ${post.shift.date}`}</p>
            </div>
          </div>
          <div className="mt-4 text-center bg-gray-200 p-4 rounded-lg">
            <p className="text-gray-700 text-lg font-bold flex items-center justify-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <span>This shift has been claimed!</span>
            </p>
            <p className="text-sm text-gray-500 mt-1">Further details are now private.</p>
          </div>
        </div>
      </div>
    );
  }

  if (post.status === 'claimed') {
    // Private view for involved parties (author and claimant)
    return (
         <div className={`bg-white rounded-xl shadow-lg overflow-hidden border-l-8 ${config.borderColor}`}>
          <div className="p-6">
            <div className={`text-center mb-4 p-3 rounded-lg ${config.bgColor} ${config.textColor} font-bold text-lg`}>
              Shift Claimed! Please coordinate the official swap.
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-center">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-bold text-gray-800">Original Poster</h4>
                <img className="h-12 w-12 rounded-full object-cover mx-auto mt-2" src={post.author.avatarUrl} alt={post.author.name} />
                <p className="text-md font-semibold text-gray-700 mt-1">{post.author.name}</p>
                <p className="text-sm text-gray-500">PERNR: {post.author.pernr}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-bold text-gray-800">Claimed By</h4>
                {post.claimedBy && (
                  <>
                    <img className="h-12 w-12 rounded-full object-cover mx-auto mt-2" src={post.claimedBy.avatarUrl} alt={post.claimedBy.name} />
                    <p className="text-md font-semibold text-gray-700 mt-1">{post.claimedBy.name}</p>
                    <p className="text-sm text-gray-500">PERNR: {post.claimedBy.pernr}</p>
                  </>
                )}
              </div>
            </div>

            <div className="mt-6 border-t-2 border-gray-200 pt-4">
                <h4 className="font-bold text-gray-800 mb-4 text-lg">Private Message</h4>
                <div className="space-y-4 max-h-60 overflow-y-auto pr-2 bg-gray-50 p-4 rounded-lg">
                    {post.conversation?.map((msg, index) => (
                        <div key={index} className={`flex items-start gap-3 ${msg.sender.id === currentUser.id ? 'justify-end' : ''}`}>
                             {msg.sender.id !== currentUser.id && <img src={msg.sender.avatarUrl} alt={msg.sender.name} className="h-8 w-8 rounded-full"/>}
                            <div className={`max-w-xs md:max-w-md p-3 rounded-2xl ${msg.sender.id === currentUser.id ? 'bg-blue-500 text-white rounded-br-lg' : 'bg-gray-200 text-gray-800 rounded-bl-lg'}`}>
                                <p className="text-sm">{msg.text}</p>
                                <p className={`text-xs mt-1 ${msg.sender.id === currentUser.id ? 'text-blue-100' : 'text-gray-500'} text-right`}>{msg.timestamp}</p>
                            </div>
                            {msg.sender.id === currentUser.id && <img src={msg.sender.avatarUrl} alt={msg.sender.name} className="h-8 w-8 rounded-full"/>}
                        </div>
                    ))}
                    {!post.conversation && <p className="text-center text-gray-500">No messages yet.</p>}
                    <div ref={messagesEndRef} />
                </div>
                <form onSubmit={handleReplySubmit} className="mt-4 flex gap-2">
                    <input 
                        type="text"
                        value={reply}
                        onChange={(e) => setReply(e.target.value)}
                        placeholder="Type your message..."
                        className="flex-grow px-4 py-2 bg-white border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button type="submit" className="bg-blue-500 text-white font-bold px-6 py-2 rounded-full hover:bg-blue-600 transition-colors">
                        Send
                    </button>
                </form>
            </div>

            <div className={`mt-6 ${config.bgColor} p-4 rounded-xl`}>
                <h3 className={`text-md font-bold ${config.textColor} mb-3 text-center`}>Original Shift Details</h3>
                <div className={`grid grid-cols-1 sm:grid-cols-3 gap-4 text-center ${config.textColor}`}>
                    <div>
                        <p className="text-sm font-semibold opacity-80">Date</p>
                        <p className="font-bold text-lg flex items-center justify-center gap-2">
                            <span>🗓️</span>
                            <span>{post.shift.date}</span>
                        </p>
                    </div>
                    <div>
                        <p className="text-sm font-semibold opacity-80">Time</p>
                        <p className="font-bold text-lg flex items-center justify-center gap-2">
                            <span>⏰</span>
                            <span>{post.shift.time}</span>
                        </p>
                    </div>
                    <div>
                        <p className="text-sm font-semibold opacity-80">Location</p>
                        <p className="font-bold text-lg flex items-center justify-center gap-2">
                            <span>📍</span>
                            <span>{post.shift.location}</span>
                        </p>
                    </div>
                </div>
            </div>
          </div>
        </div>
    );
  }

  // Default view for an open post
  return (
    <div className={`bg-white rounded-xl shadow-lg overflow-hidden border-l-8 ${config.borderColor} transition-transform duration-300 hover:scale-105`}>
      <div className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-4">
            <img className="h-12 w-12 rounded-full object-cover" src={post.author.avatarUrl} alt={post.author.name} />
            <div>
              <p className="text-lg font-bold text-gray-800">{post.author.name}</p>
              <p className="text-sm text-gray-500">{post.createdAt}</p>
            </div>
          </div>
          <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${config.bgColor} ${config.textColor}`}>
            <Icon className="w-4 h-4 mr-2" />
            {post.type}
          </div>
        </div>

        <p className="mt-4 text-gray-700 text-lg leading-relaxed">
          {post.message}
        </p>

        <div className={`mt-6 ${config.bgColor} p-4 rounded-xl`}>
          <div className={`grid grid-cols-1 sm:grid-cols-3 gap-4 text-center ${config.textColor}`}>
            <div>
              <p className="text-sm font-semibold opacity-80">Date</p>
              <p className="font-bold text-lg flex items-center justify-center gap-2">
                <span>🗓️</span>
                <span>{post.shift.date}</span>
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold opacity-80">Time</p>
              <p className="font-bold text-lg flex items-center justify-center gap-2">
                <span>⏰</span>
                <span>{post.shift.time}</span>
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold opacity-80">Location</p>
              <p className="font-bold text-lg flex items-center justify-center gap-2">
                <span>📍</span>
                <span>{post.shift.location}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-gray-50 px-6 py-4">
        <button 
            onClick={onClaim}
            disabled={isAuthor}
            className={`w-full text-white font-bold py-3 px-4 rounded-lg transition-colors duration-300 ${config.actionBgColor} disabled:bg-gray-400 disabled:cursor-not-allowed`}
        >
          {isAuthor ? "This is your post" : config.actionText}
        </button>
      </div>
    </div>
  );
};

export default PostCard;