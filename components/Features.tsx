'use client';

import { 
  UserGroupIcon, 
  ShieldCheckIcon, 
  BoltIcon,
  GlobeAltIcon 
} from '@heroicons/react/24/outline';

export function Features() {
  const features = [
    {
      icon: UserGroupIcon,
      title: 'Social Login',
      description: 'Sign in with Google, Apple, email, or passkeys - no seed phrases needed',
    },
    {
      icon: BoltIcon,
      title: 'Gasless Transactions',
      description: 'Claim rewards and log actions without paying gas fees via Abstract AGW',
    },
    {
      icon: ShieldCheckIcon,
      title: 'Smart Contract Wallet',
      description: 'Your account works across all Abstract applications with native account abstraction',
    },
    {
      icon: GlobeAltIcon,
      title: 'Community Impact',
      description: 'See the collective environmental impact of the entire EcoQuest community',
    },
  ];

  return (
    <div className="bg-gray-800 py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Built on Abstract Testnet
          </h2>
          <p className="text-xl text-gray-300">
            Powered by Abstract Global Wallet for seamless Web3 experience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-gray-900 p-6 rounded-lg border border-gray-700 hover:border-green-500 transition-colors"
            >
              <feature.icon className="h-10 w-10 text-green-500 mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-300 text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
