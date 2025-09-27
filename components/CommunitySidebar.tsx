import React from 'react';
import { User } from '../types';

interface CommunitySidebarProps {
  members: User[];
  onViewProfile: (user: User) => void;
}

const CommunitySidebar: React.FC<CommunitySidebarProps> = ({ members, onViewProfile }) => {
  const sortedMembers = [...members].sort((a, b) => {
    if (a.isOnline && !b.isOnline) return -1;
    if (!a.isOnline && b.isOnline) return 1;
    return a.name.localeCompare(b.name);
  });
    
  return (
    <div className="bg-white p-6 rounded-2xl shadow-2xl border-t-4 border-yellow-400 sticky top-12">
      <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Community Members</h3>
      <ul className="space-y-2 max-h-96 overflow-y-auto pr-2">
        {sortedMembers.map((member) => (
          <li key={member.id}>
             <button onClick={() => onViewProfile(member)} className="flex items-center space-x-4 w-full text-left p-2 rounded-lg hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400">
                <div className="relative">
                    <img className="h-12 w-12 rounded-full object-cover" src={member.avatarUrl} alt={member.name} />
                    <span
                        className={`absolute bottom-0 right-0 block h-3.5 w-3.5 rounded-full ring-2 ring-white ${
                        member.isOnline ? 'bg-green-400' : 'bg-gray-400'
                        }`}
                        title={member.isOnline ? 'Online' : 'Offline'}
                    ></span>
                </div>
                <p className="text-lg font-semibold text-gray-700">{member.name}</p>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CommunitySidebar;