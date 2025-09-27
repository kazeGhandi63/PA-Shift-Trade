import React, { useState } from 'react';
import { Post, PostType, User } from '../types';
import { DISNEY_LOCATIONS, SHIFT_TIMES } from '../constants';
import { generateMagicalMessage } from '../services/geminiService';

interface CreatePostFormProps {
  onAddPost: (post: Post) => void;
  currentUser: User;
  onRequirePernr: (callback: (userWithPernr: User) => void) => void;
}

const CreatePostForm: React.FC<CreatePostFormProps> = ({ onAddPost, currentUser, onRequirePernr }) => {
  const [postType, setPostType] = useState<PostType>(PostType.TRADE);
  const [date, setDate] = useState('');
  const [time, setTime] = useState(SHIFT_TIMES[0]);
  const [location, setLocation] = useState(DISNEY_LOCATIONS[0]);
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleMagicClick = async () => {
    if (!message) return;
    setIsGenerating(true);
    try {
      const magicalMessage = await generateMagicalMessage(message);
      setMessage(magicalMessage);
    } catch (error) {
      console.error("Failed to generate magical message", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date || !time || !location || !message) {
      alert("Please fill out all fields!");
      return;
    }
    
    onRequirePernr((userWithPernr) => {
      setIsSubmitting(true);
      
      const newPost: Post = {
        id: Date.now(),
        author: userWithPernr,
        type: postType,
        shift: { date, time, location },
        message,
        createdAt: 'Just now',
        status: 'open',
      };
      
      setTimeout(() => {
          onAddPost(newPost);
          // Reset form
          setDate('');
          setTime(SHIFT_TIMES[0]);
          setLocation(DISNEY_LOCATIONS[0]);
          setMessage('');
          setIsSubmitting(false);
      }, 500); // Simulate network delay
    });
  };

  return (
    <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-2xl mb-12 border-t-4 border-blue-400">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Create a New Shift Post</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-lg font-semibold text-gray-700 mb-2">What kind of post is this?</label>
          <div className="flex flex-wrap gap-3">
            {Object.values(PostType).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setPostType(type)}
                className={`px-4 py-2 rounded-full font-semibold transition-all duration-200 ${
                  postType === type
                    ? 'bg-blue-500 text-white scale-105 shadow-lg'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label htmlFor="date" className="block text-sm font-medium text-gray-700">Date</label>
            <input
              type="date"
              id="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>
           <div>
            <label htmlFor="time" className="block text-sm font-medium text-gray-700">Time</label>
            <select
              id="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              required
            >
              {SHIFT_TIMES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="location" className="block text-sm font-medium text-gray-700">Location</label>
            <select
              id="location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              required
            >
              {DISNEY_LOCATIONS.map((loc) => (
                <option key={loc} value={loc}>{loc}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
          <div className="relative">
            <textarea
              id="message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="Tell your fellow attendants what you're looking for..."
              required
            ></textarea>
            <button 
              type="button"
              onClick={handleMagicClick}
              disabled={isGenerating || !message}
              className="absolute bottom-3 right-3 bg-gradient-to-r from-pink-400 to-purple-500 text-white px-3 py-1 text-sm font-bold rounded-full shadow-md hover:scale-110 transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isGenerating ? 'Brewing...' : 'Add Magic ✨'}
            </button>
          </div>
        </div>

        <div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-lg text-lg font-bold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
          >
            {isSubmitting ? 'Posting...' : 'Post Shift'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreatePostForm;
