'use client';

import { useState } from 'react';
import { useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { 
  BoltIcon, 
  BeakerIcon, 
  TruckIcon,
  ShoppingBagIcon,
  CheckCircleIcon 
} from '@heroicons/react/24/outline';

type ActionType = 'energy' | 'water' | 'transport' | 'waste';

interface ActionCategory {
  id: ActionType;
  name: string;
  icon: typeof BoltIcon;
  color: string;
  examples: string[];
}

export function ActionLogger() {
  const [selectedType, setSelectedType] = useState<ActionType>('energy');
  const [description, setDescription] = useState('');
  const [quantity, setQuantity] = useState('');
  const [proof, setProof] = useState('');

  const { writeContract, data: hash, isPending } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const categories: ActionCategory[] = [
    {
      id: 'energy',
      name: 'Energy Saving',
      icon: BoltIcon,
      color: 'text-green-500',
      examples: ['Reduced electricity usage', 'Used solar power', 'Unplugged devices'],
    },
    {
      id: 'water',
      name: 'Water Conservation',
      icon: BeakerIcon,
      color: 'text-blue-500',
      examples: ['Shorter showers', 'Fixed leaks', 'Collected rainwater'],
    },
    {
      id: 'transport',
      name: 'Green Transport',
      icon: TruckIcon,
      color: 'text-green-500',
      examples: ['Biked to work', 'Used public transit', 'Carpooled'],
    },
    {
      id: 'waste',
      name: 'Waste Reduction',
      icon: ShoppingBagIcon,
      color: 'text-green-500',
      examples: ['Recycled items', 'Composted', 'Avoided single-use plastic'],
    },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mock contract interaction - in production, use actual contract ABI
    // This would log the action on-chain for verification
    console.log('Logging action:', {
      type: selectedType,
      description,
      quantity,
      proof,
    });

    // Reset form
    setDescription('');
    setQuantity('');
    setProof('');
  };

  const selectedCategory = categories.find(c => c.id === selectedType);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">Log Eco Action</h2>
        <p className="text-gray-400">
          Record your sustainable actions to earn points and track your impact
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {categories.map((category) => {
          const Icon = category.icon;
          return (
            <button
              key={category.id}
              onClick={() => setSelectedType(category.id)}
              className={`p-4 rounded-lg border-2 transition-all ${
                selectedType === category.id
                  ? 'border-green-500 bg-gray-800'
                  : 'border-gray-700 bg-gray-800 hover:border-gray-600'
              }`}
            >
              <Icon className={`h-8 w-8 ${category.color} mx-auto mb-2`} />
              <div className="text-sm font-medium text-white text-center">
                {category.name}
              </div>
            </button>
          );
        })}
      </div>

      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Action Type
            </label>
            <div className="bg-gray-900 p-4 rounded-lg border border-gray-700">
              <div className="flex items-center gap-3 mb-2">
                {selectedCategory && (
                  <>
                    <selectedCategory.icon className={`h-6 w-6 ${selectedCategory.color}`} />
                    <span className="text-white font-medium">{selectedCategory.name}</span>
                  </>
                )}
              </div>
              <div className="text-sm text-gray-400">
                Examples: {selectedCategory?.examples.join(', ')}
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-300 mb-2">
              Description
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Describe what you did..."
              required
            />
          </div>

          <div>
            <label htmlFor="quantity" className="block text-sm font-medium text-gray-300 mb-2">
              Quantity/Duration
            </label>
            <input
              id="quantity"
              type="text"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="e.g., 5 kWh, 30 minutes, 10 km"
              required
            />
          </div>

          <div>
            <label htmlFor="proof" className="block text-sm font-medium text-gray-300 mb-2">
              Proof (Optional)
            </label>
            <input
              id="proof"
              type="text"
              value={proof}
              onChange={(e) => setProof(e.target.value)}
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Photo URL, receipt, or other verification"
            />
            <p className="text-sm text-gray-400 mt-2">
              Adding proof increases verification confidence and may earn bonus points
            </p>
          </div>

          <div className="bg-gray-900 p-4 rounded-lg border border-gray-700">
            <h4 className="text-sm font-medium text-white mb-3">Estimated Impact</h4>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-xs text-gray-400">CO₂ Saved</div>
                <div className="text-lg font-bold text-green-500">~2.5 kg</div>
              </div>
              <div>
                <div className="text-xs text-gray-400">Eco Points</div>
                <div className="text-lg font-bold text-green-500">+150 pts</div>
              </div>
            </div>
          </div>

          {isSuccess && (
            <div className="bg-green-500 bg-opacity-10 border border-green-500 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <CheckCircleIcon className="h-6 w-6 text-green-500" />
                <div>
                  <div className="text-white font-medium">Action Logged Successfully!</div>
                  <div className="text-sm text-gray-300 mt-1">
                    Your eco-action has been recorded and verified on Abstract Testnet
                  </div>
                  {hash && (
                    <a
                      href={`https://explorer.testnet.abs.xyz/tx/${hash}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-green-500 hover:text-green-400 mt-2 inline-block"
                    >
                      View on Explorer →
                    </a>
                  )}
                </div>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={isPending || isConfirming}
            className="w-full bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors font-medium disabled:bg-gray-700 disabled:text-gray-400 disabled:cursor-not-allowed"
          >
            {isPending || isConfirming ? 'Logging Action...' : 'Log Action & Earn Points'}
          </button>
        </form>
      </div>

      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <h3 className="text-lg font-semibold text-white mb-4">Recent Actions</h3>
        <div className="space-y-3">
          {[
            { type: 'energy', desc: 'Reduced electricity by 5 kWh', points: 150, time: '2 hours ago' },
            { type: 'transport', desc: 'Biked 10km to work', points: 200, time: '1 day ago' },
            { type: 'waste', desc: 'Recycled 5 plastic bottles', points: 100, time: '2 days ago' },
          ].map((action, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-900 rounded-lg">
              <div className="flex-1">
                <div className="text-white font-medium">{action.desc}</div>
                <div className="text-sm text-gray-400">{action.time}</div>
              </div>
              <div className="text-green-500 font-bold">+{action.points} pts</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
