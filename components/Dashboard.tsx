'use client';

import { useState } from 'react';
import { UserStats } from './dashboard/UserStats';
import { ChallengesList } from './dashboard/ChallengesList';
import { ImpactTracker } from './dashboard/ImpactTracker';
import { Leaderboard } from './dashboard/Leaderboard';
import { ActionLogger } from './dashboard/ActionLogger';

type TabType = 'challenges' | 'impact' | 'leaderboard' | 'actions';

export function Dashboard() {
  const [activeTab, setActiveTab] = useState<TabType>('challenges');

  const tabs: { id: TabType; label: string }[] = [
    { id: 'challenges', label: 'Challenges' },
    { id: 'impact', label: 'My Impact' },
    { id: 'leaderboard', label: 'Leaderboard' },
    { id: 'actions', label: 'Log Action' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <UserStats />

      <div className="mt-8">
        <div className="border-b border-gray-700">
          <nav className="flex gap-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-green-500 text-green-500'
                    : 'border-transparent text-gray-400 hover:text-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-8">
          {activeTab === 'challenges' && <ChallengesList />}
          {activeTab === 'impact' && <ImpactTracker />}
          {activeTab === 'leaderboard' && <Leaderboard />}
          {activeTab === 'actions' && <ActionLogger />}
        </div>
      </div>
    </div>
  );
}
