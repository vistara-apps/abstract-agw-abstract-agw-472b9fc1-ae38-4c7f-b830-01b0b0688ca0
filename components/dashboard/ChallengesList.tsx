'use client';

import { useState } from 'react';
import { 
  BoltIcon, 
  FireIcon, 
  SparklesIcon,
  CheckCircleIcon 
} from '@heroicons/react/24/outline';

interface Challenge {
  id: string;
  name: string;
  description: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  rewardPoints: number;
  rewardXP: number;
  duration: string;
  status: 'available' | 'active' | 'completed';
  progress?: number;
}

export function ChallengesList() {
  const [challenges] = useState<Challenge[]>([
    {
      id: '1',
      name: 'Reduce Energy Consumption',
      description: 'Reduce your daily energy consumption by 10% this week',
      category: 'Energy',
      difficulty: 'medium',
      rewardPoints: 500,
      rewardXP: 100,
      duration: '7 days',
      status: 'active',
      progress: 45,
    },
    {
      id: '2',
      name: 'Zero Waste Day',
      description: 'Complete one full day without generating any waste',
      category: 'Waste',
      difficulty: 'hard',
      rewardPoints: 1000,
      rewardXP: 250,
      duration: '1 day',
      status: 'available',
    },
    {
      id: '3',
      name: 'Bike to Work Week',
      description: 'Commute by bicycle for 5 consecutive workdays',
      category: 'Transport',
      difficulty: 'medium',
      rewardPoints: 750,
      rewardXP: 150,
      duration: '5 days',
      status: 'available',
    },
    {
      id: '4',
      name: 'Plant-Based Meals',
      description: 'Eat only plant-based meals for 3 days',
      category: 'Food',
      difficulty: 'easy',
      rewardPoints: 300,
      rewardXP: 75,
      duration: '3 days',
      status: 'completed',
    },
  ]);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return 'text-green-500';
      case 'medium':
        return 'text-blue-500';
      case 'hard':
        return 'text-red-500';
      default:
        return 'text-gray-500';
    }
  };

  const getDifficultyIcon = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return SparklesIcon;
      case 'medium':
        return BoltIcon;
      case 'hard':
        return FireIcon;
      default:
        return SparklesIcon;
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">Your Challenges</h2>
        <button className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors text-sm font-medium">
          Get New Challenge
        </button>
      </div>

      {challenges.map((challenge) => {
        const DifficultyIcon = getDifficultyIcon(challenge.difficulty);
        
        return (
          <div
            key={challenge.id}
            className="bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-green-500 transition-colors"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-xl font-semibold text-white">{challenge.name}</h3>
                  {challenge.status === 'completed' && (
                    <CheckCircleIcon className="h-6 w-6 text-green-500" />
                  )}
                </div>
                <p className="text-gray-300 text-sm mb-3">{challenge.description}</p>
                
                <div className="flex items-center gap-4 text-sm">
                  <span className="bg-gray-900 px-3 py-1 rounded-lg text-gray-300">
                    {challenge.category}
                  </span>
                  <div className={`flex items-center gap-1 ${getDifficultyColor(challenge.difficulty)}`}>
                    <DifficultyIcon className="h-4 w-4" />
                    <span className="capitalize">{challenge.difficulty}</span>
                  </div>
                  <span className="text-gray-400">{challenge.duration}</span>
                </div>
              </div>

              <div className="text-right ml-4">
                <div className="text-sm text-gray-400 mb-1">Rewards</div>
                <div className="text-green-500 font-bold">+{challenge.rewardPoints} pts</div>
                <div className="text-blue-500 text-sm">+{challenge.rewardXP} XP</div>
              </div>
            </div>

            {challenge.status === 'active' && challenge.progress !== undefined && (
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-400">Progress</span>
                  <span className="text-white font-medium">{challenge.progress}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-green-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${challenge.progress}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex gap-3">
              {challenge.status === 'available' && (
                <button className="flex-1 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors font-medium">
                  Accept Challenge
                </button>
              )}
              {challenge.status === 'active' && (
                <>
                  <button className="flex-1 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors font-medium">
                    Update Progress
                  </button>
                  <button className="flex-1 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors font-medium">
                    Complete Challenge
                  </button>
                </>
              )}
              {challenge.status === 'completed' && (
                <button className="flex-1 bg-gray-700 text-gray-400 px-4 py-2 rounded-lg cursor-not-allowed font-medium">
                  Completed
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
