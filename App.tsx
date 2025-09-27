import React, { useState, useCallback } from 'react';
import PostCard from './components/PostCard';
import CreatePostForm from './components/CreatePostForm';
import Auth from './components/Auth';
import CommunitySidebar from './components/CommunitySidebar';
import PernrModal from './components/PernrModal';
import ProfileModal from './components/ProfileModal';
import ChatModal from './components/ChatModal';
import { Post, User, Message } from './types';
import { COMMUNITY_MEMBERS } from './constants';

const App: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [community, setCommunity] = useState<User[]>(COMMUNITY_MEMBERS);
  
  const [isPernrModalOpen, setIsPernrModalOpen] = useState(false);
  const [onPernrSuccessCallback, setOnPernrSuccessCallback] = useState<((userWithPernr: User) => void) | null>(null);

  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [viewingUser, setViewingUser] = useState<User | null>(null);

  // New states for direct messaging
  const [userConversations, setUserConversations] = useState<Record<string, Message[]>>({});
  const [activeChatUser, setActiveChatUser] = useState<User | null>(null);

  const handleAddPost = useCallback((newPost: Post) => {
    setPosts(prevPosts => [newPost, ...prevPosts]);
  }, []);

  const handleClaimPost = useCallback((postId: number, claimingUser: User) => {
    setPosts(prevPosts =>
      prevPosts.map(p => {
        if (p.id === postId) {
           const firstMessage: Message = {
            sender: claimingUser,
            text: `Hi ${p.author.name}! I'm interested in your "${p.type}" post for the shift at ${p.shift.location} on ${p.shift.date}.`,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          };
          return { ...p, status: 'claimed', claimedBy: claimingUser, conversation: [firstMessage] };
        }
        return p;
      })
    );
  }, []);

  const handleSendMessage = useCallback((postId: number, text: string) => {
      setPosts(prevPosts =>
        prevPosts.map(p => {
          if (p.id === postId) {
            const newMessage: Message = {
                sender: currentUser!,
                text: text,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };
            const updatedConversation = p.conversation ? [...p.conversation, newMessage] : [newMessage];
            return { ...p, conversation: updatedConversation };
          }
          return p;
        })
      )
  }, [currentUser]);

  const handleLogin = useCallback((user: Omit<User, 'id'>) => {
    const existingUser = community.find(u => u.name.toLowerCase() === user.name.toLowerCase());
    
    let userToLogin: User;

    if (existingUser) {
        userToLogin = { ...existingUser, isOnline: true };
        setCommunity(prev => prev.map(u => u.id === existingUser.id ? userToLogin : u));
    } else {
        userToLogin = { ...user, id: Date.now(), bio: '' };
        setCommunity(prev => [...prev, userToLogin]);
    }
    
    setCurrentUser(userToLogin);
  }, [community]);

  const handleLogout = useCallback(() => {
    // If there's a current user, update their online status in the community list.
    if (currentUser) {
      setCommunity(prevCommunity =>
        prevCommunity.map(u =>
          u.id === currentUser.id ? { ...u, isOnline: false } : u
        )
      );
    }
    
    // Clear the current user to log them out, which will show the Auth screen.
    setCurrentUser(null);
    
    // Reset all session-specific states to their initial values.
    setPosts([]);
    setUserConversations({});
    setActiveChatUser(null);
    setViewingUser(null);
    setIsProfileModalOpen(false);
    setIsPernrModalOpen(false);
    setOnPernrSuccessCallback(null);
  }, [currentUser]);

  const handleRequirePernr = useCallback((callback: (userWithPernr: User) => void) => {
    if (currentUser?.pernr) {
      callback(currentUser);
    } else {
      setOnPernrSuccessCallback(() => callback);
      setIsPernrModalOpen(true);
    }
  }, [currentUser]);

  const handlePernrSubmit = (pernr: string) => {
    if (!currentUser || !onPernrSuccessCallback) return;

    const updatedUser = { ...currentUser, pernr };
    const userIdToUpdate = currentUser.id;
    
    setCurrentUser(updatedUser);
    setCommunity(prev => prev.map(u => (u.id === userIdToUpdate ? updatedUser : u)));
    
    onPernrSuccessCallback(updatedUser);

    setIsPernrModalOpen(false);
    setOnPernrSuccessCallback(null);
  };

  const handleViewProfile = (user: User) => {
    setViewingUser(user);
    setIsProfileModalOpen(true);
  };

  const handleUpdateProfile = useCallback((userId: number, updates: Partial<Pick<User, 'avatarUrl' | 'bio'>>) => {
    const updateUserState = (prevUsers: User[]) =>
      prevUsers.map(u => (u.id === userId ? { ...u, ...updates } : u));

    setCommunity(updateUserState);

    if (currentUser?.id === userId) {
      setCurrentUser(prev => (prev ? { ...prev, ...updates } : null));
    }
    if (viewingUser?.id === userId) {
      setViewingUser(prev => (prev ? { ...prev, ...updates } : null));
    }
  }, [currentUser?.id, viewingUser?.id]);

  const getConversationKey = (user1Id: number, user2Id: number): string => {
      return [user1Id, user2Id].sort().join('-');
  }

  const handleStartChat = (user: User) => {
      setActiveChatUser(user);
      setIsProfileModalOpen(false);
  };

  const handleCloseChat = () => {
      setActiveChatUser(null);
  }

  const handleSendDirectMessage = (text: string) => {
      if (!currentUser || !activeChatUser) return;

      const key = getConversationKey(currentUser.id, activeChatUser.id);
      const newMessage: Message = {
          sender: currentUser,
          text,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      setUserConversations(prev => ({
          ...prev,
          [key]: [...(prev[key] || []), newMessage]
      }));
  }


  if (!currentUser) {
    return <Auth onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-100 to-blue-200 font-sans">
      <header className="py-6 px-4 sm:px-8 text-white bg-gradient-to-r from-cyan-500 to-blue-600 shadow-lg relative overflow-hidden">
        <div className="absolute inset-0 bg-repeat bg-center opacity-10" style={{backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")"}}></div>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div>
                <h1 className="text-3xl md:text-5xl font-display tracking-wider relative">Pool Attendant</h1>
                <p className="text-xl md:text-2xl font-display text-yellow-300 relative">@Disney Shift Swap</p>
            </div>
            <div className="text-right">
                <p className="text-lg font-semibold">Welcome, {currentUser.name}!</p>
                <button 
                    onClick={handleLogout}
                    className="mt-2 inline-flex items-center justify-end gap-2 text-yellow-300 hover:text-white transition-colors font-bold text-sm group"
                    aria-label="Log out"
                >
                    <span className="group-hover:underline">Log Out</span>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                </button>
            </div>
        </div>
      </header>
      
      <main className="max-w-7xl mx-auto px-4 py-8 sm:py-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
            <CreatePostForm onAddPost={handleAddPost} currentUser={currentUser} onRequirePernr={handleRequirePernr} />
            
            <div className="space-y-8 mt-12">
            {posts.length > 0 ? (
                posts.map((post) => (
                <PostCard 
                  key={post.id} 
                  post={post} 
                  currentUser={currentUser} 
                  onClaim={() => handleRequirePernr((user) => handleClaimPost(post.id, user))}
                  onSendMessage={handleSendMessage}
                />
                ))
            ) : (
                <div className="text-center py-16 px-6 bg-white/50 rounded-xl shadow-lg">
                <h3 className="text-2xl font-bold text-gray-700">No Shifts Posted Yet!</h3>
                <p className="mt-2 text-gray-500">Be the first to post a trade, giveaway, or request.</p>
                </div>
            )}
            </div>
        </div>
        <div className="lg:col-span-1">
            <CommunitySidebar members={community} onViewProfile={handleViewProfile}/>
        </div>
      </main>

      <PernrModal 
        isOpen={isPernrModalOpen}
        onClose={() => setIsPernrModalOpen(false)}
        onSubmit={handlePernrSubmit}
      />

      {viewingUser && (
        <ProfileModal
            isOpen={isProfileModalOpen}
            user={viewingUser}
            onClose={() => setIsProfileModalOpen(false)}
            onUpdateProfile={handleUpdateProfile}
            isCurrentUserProfile={currentUser.id === viewingUser.id}
            onStartChat={handleStartChat}
        />
      )}
      
      {activeChatUser && currentUser && (
        <ChatModal
            isOpen={!!activeChatUser}
            onClose={handleCloseChat}
            currentUser={currentUser}
            chattingWith={activeChatUser}
            messages={userConversations[getConversationKey(currentUser.id, activeChatUser.id)] || []}
            onSendMessage={handleSendDirectMessage}
        />
      )}
      
      <footer className="text-center py-6 text-blue-800 opacity-80">
        <p>Have a magical day!</p>
      </footer>
    </div>
  );
};

export default App;
