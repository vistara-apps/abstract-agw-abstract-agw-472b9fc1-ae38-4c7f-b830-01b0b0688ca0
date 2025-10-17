'use client';

import { useState } from 'react';
import { 
  CloudIcon, 
  BeakerIcon, 
  FireIcon,
  GlobeAltIcon 
} from '@heroicons/react/24/outline';

export function ImpactTracker() {
  const [timeframe, setTimeframe] = useState<'week' | 'month' | 'year' | 'all'>('month');

  // Mock data - in production, fetch from backend/blockchain
  const personalImpact = {
    co2Saved: 145.5, // kg
    waterSaved: 2340, // liters
    energySaved: 89, // kWh
    wasteReduced: 12.3, // kg
  };

  const communityImpact = {
    co2Saved: 45680, // kg
    waterSaved: 892340, // liters
    energySaved: 34590, // kWh
    wasteReduced: 5678, // kg
    totalUsers: 1247,
  };

  const impacts = [
    {
      icon: CloudIcon,
      label: 'CO₂ Reduced',
      personal: `${personalImpact.co2Saved} kg`,
      community: `${communityImpact.co2Saved.toLocaleString()} kg`,
      color: 'text-blue-500',
    },
    {
      icon: BeakerIcon,
      label: 'Water Saved',
      personal: `${personalImpact.waterSaved.toLocaleString()} L`,
      community: `${communityImpact.waterSaved.toLocaleString()} L`,
      color: 'text-blue-500',
    },
    {
      icon: FireIcon,
      label: 'Energy Saved',
      personal: `${personalImpact.energySaved} kWh`,
      community: `${communityImpact.energySaved.toLocaleString()} kWh`,
      color: 'text-green-500',
    },
    {
      icon: GlobeAltIcon,
      label: 'Waste Reduced',
      personal: `${personalImpact.wasteReduced} kg`,
      community: `${communityImpact.wasteReduced.toLocaleString()} kg`,
      color: 'text-green-500',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Environmental Impact</h2>
        <div className="flex gap-2">
          {(['week', 'month', 'year', 'all'] as const).map((period) => (
            <button
              key={period}
              onClick={() => setTimeframe(period)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                timeframe === period
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}
            >
              {period === 'all' ? 'All Time' : period.charAt(0).toUpperCase() + period.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <h3 className="text-xl font-semibold text-white mb-4">Your Personal Impact</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {impacts.map((impact, index) => (
            <div key={index} className="bg-gray-900 p-4 rounded-lg border border-gray-700">
              <impact.icon className={`h-8 w-8 ${impact.color} mb-3`} />
              <div className="text-sm text-gray-400 mb-1">{impact.label}</div>
              <div className="text-2xl font-bold text-white">{impact.personal}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-white">Community Impact</h3>
          <div className="text-sm text-gray-400">
            {communityImpact.totalUsers.toLocaleString()} active users
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {impacts.map((impact, index) => (
            <div key={index} className="bg-gray-900 p-4 rounded-lg border border-gray-700">
              <impact.icon className={`h-8 w-8 ${impact.color} mb-3`} />
              <div className="text-sm text-gray-400 mb-1">{impact.label}</div>
              <div className="text-2xl font-bold text-white">{impact.community}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <h3 className="text-xl font-semibold text-white mb-4">Impact Equivalents</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-4 bg-gray-900 rounded-lg">
            <span className="text-gray-300">Trees planted equivalent</span>
            <span className="text-xl font-bold text-green-500">~7 trees</span>
          </div>
          <div className="flex items-center justify-between p-4 bg-gray-900 rounded-lg">
            <span className="text-gray-300">Miles not driven</span>
            <span className="text-xl font-bold text-blue-500">~360 miles</span>
          </div>
          <div className="flex items-center justify-between p-4 bg-gray-900 rounded-lg">
            <span className="text-gray-300">Plastic bottles saved</span>
            <span className="text-xl font-bold text-green-500">~1,560 bottles</span>
          </div>
        </div>
      </div>
    </div>
  );
}
