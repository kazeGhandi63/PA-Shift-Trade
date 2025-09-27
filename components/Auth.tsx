import React, { useState } from 'react';
import { User } from '../types';

interface AuthProps {
  onLogin: (user: Omit<User, 'id'>) => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      const newUser: Omit<User, 'id' | 'pernr'> = {
        name: name.trim(),
        isOnline: true,
        avatarUrl: `https://picsum.photos/seed/${name.trim()}/48/48`,
      };
      onLogin(newUser);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-100 to-blue-200 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-2xl p-8 sm:p-10 border-t-8 border-yellow-400">
          <div className="text-center">
             <h1 className="text-4xl md:text-5xl font-display tracking-wider text-cyan-600">Pool Attendant</h1>
            <p className="text-xl md:text-2xl font-display text-blue-500">@Disney Shift Swap</p>
            <h2 className="mt-8 text-2xl font-bold text-gray-700">Welcome, Cast Member!</h2>
            <p className="mt-2 text-gray-500">Please sign in to join the community.</p>
          </div>
          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                Your Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                required
                className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                placeholder="e.g., Mickey M."
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div>
              <button
                type="submit"
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-lg text-lg font-bold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                Enter the Magic
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Auth;
