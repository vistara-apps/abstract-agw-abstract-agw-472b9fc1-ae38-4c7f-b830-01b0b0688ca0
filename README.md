# EcoQuest - Abstract AGW dApp

Gamify your green journey, impact the planet! Built on Abstract Testnet with Abstract Global Wallet (AGW) integration.

## Features

- **Personalized Eco-Challenges**: AI-driven challenges tailored to your lifestyle
- **Gamified Progression**: Earn points, level up, unlock badges, and compete on leaderboards
- **Verifiable Impact Tracking**: Transparent environmental impact tracking on blockchain
- **Collective Impact**: See the total environmental impact of the entire community
- **Abstract Global Wallet**: Seamless login with social accounts, email, or passkeys
- **Gasless Transactions**: Claim rewards without paying gas fees via account abstraction

## Tech Stack

- **Next.js 15** with App Router
- **React 19**
- **Abstract Global Wallet (AGW)** for authentication and transactions
- **Wagmi v2** for blockchain interactions
- **Viem v2** for Ethereum utilities
- **TanStack Query** for data fetching
- **Tailwind CSS** for styling
- **TypeScript** for type safety

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Abstract Testnet Configuration

- **Chain ID**: 11124
- **RPC Endpoint**: https://api.testnet.abs.xyz
- **Block Explorer**: https://explorer.testnet.abs.xyz

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with providers
│   ├── page.tsx            # Home page
│   ├── providers.tsx       # AGW and React Query providers
│   └── globals.css         # Global styles
├── components/
│   ├── Header.tsx          # Navigation header with wallet connection
│   ├── Hero.tsx            # Landing page hero section
│   ├── Features.tsx        # Features showcase
│   ├── Dashboard.tsx       # Main dashboard component
│   └── dashboard/
│       ├── UserStats.tsx       # User statistics display
│       ├── ChallengesList.tsx  # Eco-challenges list
│       ├── ImpactTracker.tsx   # Environmental impact tracking
│       ├── Leaderboard.tsx     # User rankings
│       └── ActionLogger.tsx    # Log eco-actions
└── package.json
```

## Key Features Implementation

### Abstract Global Wallet Integration

The app uses AGW for seamless user authentication:

- Social login (Google, Apple, etc.)
- Email and passkey support
- No seed phrases required
- Smart contract wallet with account abstraction

### Gasless Transactions

Users can claim rewards and log actions without paying gas fees:

- Account abstraction via AGW
- Relayer handles gas payments
- Seamless user experience

### Environmental Impact Tracking

- Real-time CO₂, water, and energy savings calculation
- Personal and community impact aggregation
- Blockchain-verified action logging

## Building for Production

```bash
npm run build
npm start
```

## Environment Variables

No environment variables required for basic functionality. The app connects to Abstract Testnet by default.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for your own purposes.

## Support

For issues and questions:
- Abstract Documentation: https://docs.abs.xyz
- AGW Documentation: https://docs.abs.xyz/abstract-global-wallet

## Scaling Considerations

This app is designed to scale to 100M+ users with:
- Efficient state management via React Query
- Optimized bundle size with dynamic imports
- Proper error boundaries and loading states
- CDN-ready static assets
- Abstract's native account abstraction for gasless transactions
