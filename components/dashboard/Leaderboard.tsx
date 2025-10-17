'use client';

import { useState } from 'react';
import { TrophyIcon, FireIcon } from '@heroicons/react/24/solid';
import { useAccount } from 'wagmi';

interface LeaderboardEntry {
  rank: number;
  address: string;
  username: string;
  ecoPoints: number;
  level: number;
  badges: number;
}

export function Leaderboard() {
  const { address: currentAddress } = useAccount();
  const [filter, setFilter] = useState<'global' | 'friends'>('global');

  // Mock data - in production, fetch from backend
  const leaderboardData: LeaderboardEntry[] = [
    { rank: 1, address: '0x1234...5678', username: 'EcoChampion', ecoPoints: 45680, level: 28, badges: 24 },
    { rank: 2, address: '0x2345...6789', username: 'GreenWarrior', ecoPoints: 42340, level: 26, badges: 22 },
    { rank: 3, address: '0x3456...7890', username: 'PlanetSaver', ecoPoints: 38920, level: 25, badges: 20 },
    { rank: 4, address: '0x4567...8901', username: 'EcoHero', ecoPoints: 35670, level: 24, badges: 19 },
    { rank: 5, address: '0x5678...9012', username: 'NatureGuard', ecoPoints: 32450, level: 23, badges: 18 },
    { rank: 12, address: currentAddress || '0x6789...0123', username: 'You', ecoPoints: 15680, level: 12, badges: 8 },
  ];

  const getRankColor = (rank: number) => {
    if (rank === 1) return 'text-yellow-500';
    if (rank === 2) return 'text-gray-400';
    if (rank === 3) return 'text-yellow-700';
    return 'text-gray-500';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Leaderboard</h2>
        <div className="flex gap-2">
          <button
            onClick={() => setFilter('global')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === 'global'
                ? 'bg-green-500 text-white'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            Global
          </button>
          <button
            onClick={() => setFilter('friends')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === 'friends'
                ? 'bg-green-500 text-white'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            Friends
          </button>
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-900">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Rank</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">User</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Level</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Eco Points</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Badges</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {leaderboardData.map((entry) => {
                const isCurrentUser = entry.address === currentAddress;
                
                return (
                  <tr
                    key={entry.rank}
                    className={`${
                      isCurrentUser ? 'bg-green-500 bg-opacity-10' : 'hover:bg-gray-700'
                    } transition-colors`}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {entry.rank <= 3 && (
                          <TrophyIcon className={`h-5 w-5 ${getRankColor(entry.rank)}`} />
                        )}
                        <span className={`text-lg font-bold ${getRankColor(entry.rank)}`}>
                          #{entry.rank}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <div className={`font-medium ${isCurrentUser ? 'text-green-500' : 'text-white'}`}>
                          {entry.username}
                        </div>
                        <div className="text-sm text-gray-400">{entry.address}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <FireIcon className="h-5 w-5 text-green-500" />
                        <span className="text-white font-medium">{entry.level}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-white font-bold">
                        {entry.ecoPoints.toLocaleString()}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-gray-300">{entry.badges}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <h3 className="text-lg font-semibold text-white mb-4">Your Ranking</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gray-900 p-4 rounded-lg">
            <div className="text-sm text-gray-400 mb-1">Current Rank</div>
            <div className="text-2xl font-bold text-white">#12</div>
            <div className="text-sm text-green-500 mt-1">↑ 3 positions this week</div>
          </div>
          <div className="bg-gray-900 p-4 rounded-lg">
            <div className="text-sm text-gray-400 mb-1">Points to Next Rank</div>
            <div className="text-2xl font-bold text-white">16,770</div>
            <div className="text-sm text-gray-400 mt-1">Need to reach #11</div>
          </div>
          <div className="bg-gray-900 p-4 rounded-lg">
            <div className="text-sm text-gray-400 mb-1">Top Percentile</div>
            <div className="text-2xl font-bold text-white">Top 5%</div>
            <div className="text-sm text-gray-400 mt-1">Out of 1,247 users</div>
          </div>
        </div>
      </div>
    </div>
  );
}
