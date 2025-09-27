import React, { useState, useRef, useEffect } from 'react';
import { User } from '../types';

interface ProfileModalProps {
  isOpen: boolean;
  user: User;
  onClose: () => void;
  onUpdateProfile: (userId: number, updates: Partial<Pick<User, 'avatarUrl' | 'bio'>>) => void;
  isCurrentUserProfile: boolean;
  onStartChat: (user: User) => void;
}

const ProfileModal: React.FC<ProfileModalProps> = ({ isOpen, user, onClose, onUpdateProfile, isCurrentUserProfile, onStartChat }) => {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [bio, setBio] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setImagePreview(null);
      setBio(user.bio || '');
    }
  }, [isOpen, user]);

  if (!isOpen) return null;

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleSaveChanges = () => {
    const updates: Partial<Pick<User, 'avatarUrl' | 'bio'>> = {};
    if (imagePreview) {
      updates.avatarUrl = imagePreview;
    }
    if (bio !== (user.bio || '')) {
      updates.bio = bio;
    }

    if (Object.keys(updates).length > 0) {
      onUpdateProfile(user.id, updates);
    }
    onClose();
  };

  const hasChanges = imagePreview !== null || bio !== (user.bio || '');

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 sm:p-10 border-t-8 border-blue-400 w-full max-w-md m-4 relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <div className="text-center">
          <div className="relative inline-block">
            <img
              src={imagePreview || user.avatarUrl}
              alt={`${user.name}'s profile`}
              className="w-32 h-32 rounded-full object-cover mx-auto ring-4 ring-offset-2 ring-blue-400"
            />
          </div>
          <h2 className="mt-6 text-3xl font-bold text-gray-800">{user.name}</h2>
          <span className={`mt-2 inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${user.isOnline ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
            {user.isOnline ? 'Online' : 'Offline'}
          </span>
        </div>

        <div className="mt-6 border-t border-gray-200 pt-6">
          <h3 className="text-lg font-semibold text-gray-700">Bio</h3>
          {isCurrentUserProfile ? (
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={4}
              className="mt-2 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="Tell everyone a little about yourself..."
            />
          ) : (
            <p className="mt-2 text-gray-600 italic h-24 overflow-y-auto">
              {user.bio || "This user hasn't written a bio yet."}
            </p>
          )}
        </div>

        <div className="mt-8">
            {isCurrentUserProfile ? (
            <>
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept="image/*"
                    className="hidden"
                />
                <button
                    onClick={handleUploadClick}
                    className="w-full justify-center py-3 px-4 mb-3 border border-gray-300 rounded-lg shadow-sm text-lg font-bold text-gray-700 bg-white hover:bg-gray-50"
                >
                    {imagePreview ? 'Change Picture' : 'Upload New Picture'}
                </button>
                {hasChanges && (
                     <button
                        onClick={handleSaveChanges}
                        className="w-full justify-center py-3 px-4 border border-transparent rounded-lg shadow-lg text-lg font-bold text-white bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700"
                    >
                        Save Changes
                    </button>
                )}
            </>
            ) : (
                <button
                    onClick={() => onStartChat(user)}
                    className="w-full justify-center py-3 px-4 border border-transparent rounded-lg shadow-lg text-lg font-bold text-white bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700"
                >
                    Send Direct Message
                </button>
            )}
        </div>

      </div>
    </div>
  );
};

export default ProfileModal;