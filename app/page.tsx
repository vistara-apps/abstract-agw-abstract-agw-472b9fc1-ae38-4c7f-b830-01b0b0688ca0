'use client';

import { useAccount } from 'wagmi';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Dashboard } from '@/components/Dashboard';
import { Features } from '@/components/Features';

export default function HomePage() {
  const { isConnected } = useAccount();

  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      <main>
        {!isConnected ? (
          <>
            <Hero />
            <Features />
          </>
        ) : (
          <Dashboard />
        )}
      </main>
    </div>
  );
}
