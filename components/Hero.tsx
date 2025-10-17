'use client';

import { useConnect } from 'wagmi';
import { SparklesIcon, TrophyIcon, ChartBarIcon } from '@heroicons/react/24/outline';

export function Hero() {
  const { connect, connectors } = useConnect();

  const handleConnect = () => {
    if (connectors[0]) {
      connect({ connector: connectors[0] });
    }
  };

  return (
    <div className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center">
          <h1 className="text-5xl font-bold mb-6">
            Gamify Your Green Journey,
            <br />
            <span className="text-green-500">Impact the Planet!</span>
          </h1>
          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
            Transform sustainable habits into an engaging game. Earn rewards, track your impact, and join a community making real environmental change on Abstract Testnet.
          </p>
          
          <button
            onClick={handleConnect}
            className="bg-green-500 text-white px-8 py-4 rounded-lg hover:bg-green-600 transition-colors text-lg font-semibold shadow-xl inline-flex items-center gap-2"
          >
            <SparklesIcon className="h-6 w-6" />
            Start Your Eco Journey
          </button>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
            <div className="bg-gray-800 p-8 rounded-lg border border-gray-700">
              <SparklesIcon className="h-12 w-12 text-green-500 mb-4 mx-auto" />
              <h3 className="text-xl font-semibold mb-3">AI-Powered Challenges</h3>
              <p className="text-gray-300">
                Get personalized eco-challenges tailored to your lifestyle and location
              </p>
            </div>

            <div className="bg-gray-800 p-8 rounded-lg border border-gray-700">
              <TrophyIcon className="h-12 w-12 text-green-500 mb-4 mx-auto" />
              <h3 className="text-xl font-semibold mb-3">Gamified Rewards</h3>
              <p className="text-gray-300">
                Earn points, unlock badges, and compete on leaderboards
              </p>
            </div>

            <div className="bg-gray-800 p-8 rounded-lg border border-gray-700">
              <ChartBarIcon className="h-12 w-12 text-green-500 mb-4 mx-auto" />
              <h3 className="text-xl font-semibold mb-3">Verified Impact</h3>
              <p className="text-gray-300">
                Track your real environmental savings with transparent blockchain verification
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
