import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Plus, Timeline, LogOut } from 'lucide-react';
import { useAuthStore } from '../stores/authStore';

interface HeaderProps {
  onAddExperience: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onAddExperience }) => {
  const { user, logout } = useAuthStore();

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Timeline className="h-8 w-8 text-blue-600" />
              <h1 className="text-2xl font-bold text-gray-900">Timeline Tracker</h1>
            </div>
            {user?.isPremium && (
              <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                Premium
              </span>
            )}
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={onAddExperience}
              className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="h-4 w-4" />
              <span>Add Experience</span>
            </button>

            <div className="flex items-center space-x-4">
              <ConnectButton />
              
              <div className="flex items-center space-x-2">
                <span className="text-gray-700">Hi, {user?.name}</span>
                <button
                  onClick={logout}
                  className="text-gray-500 hover:text-gray-700 p-2"
                  title="Logout"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};