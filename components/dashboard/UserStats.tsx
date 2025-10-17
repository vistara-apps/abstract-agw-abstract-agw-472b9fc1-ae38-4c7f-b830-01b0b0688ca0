'use client';

import { useAccount } from 'wagmi';
import { TrophyIcon, FireIcon, StarIcon } from '@heroicons/react/24/solid';

export function UserStats() {
  const { address } = useAccount();

  // Mock data - in production, fetch from backend/blockchain
  const stats = {
    level: 12,
    xp: 2450,
    xpToNextLevel: 3000,
    ecoPoints: 15680,
    badges: 8,
  };

  const xpPercentage = (stats.xp / stats.xpToNextLevel) * 100;

  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white">Welcome back, Eco Warrior!</h2>
          <p className="text-sm text-gray-400 mt-1">
            {address?.slice(0, 10)}...{address?.slice(-8)}
          </p>
        </div>
        <div className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-lg">
          <TrophyIcon className="h-6 w-6" />
          <span className="text-xl font-bold">Level {stats.level}</span>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-gray-400">XP Progress</span>
          <span className="text-white font-medium">
            {stats.xp} / {stats.xpToNextLevel}
          </span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-3">
          <div
            className="bg-green-500 h-3 rounded-full transition-all duration-500"
            style={{ width: `${xpPercentage}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-6">
        <div className="bg-gray-900 p-4 rounded-lg border border-gray-700">
          <div className="flex items-center gap-2 mb-2">
            <FireIcon className="h-5 w-5 text-green-500" />
            <span className="text-sm text-gray-400">Eco Points</span>
          </div>
          <p className="text-2xl font-bold text-white">{stats.ecoPoints.toLocaleString()}</p>
        </div>

        <div className="bg-gray-900 p-4 rounded-lg border border-gray-700">
          <div className="flex items-center gap-2 mb-2">
            <StarIcon className="h-5 w-5 text-green-500" />
            <span className="text-sm text-gray-400">Badges Earned</span>
          </div>
          <p className="text-2xl font-bold text-white">{stats.badges}</p>
        </div>
      </div>
    </div>
  );
}
