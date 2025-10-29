'use client';

import * as React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { WagmiProvider } from 'wagmi';
import { RainbowKitProvider, getDefaultConfig } from '@rainbow-me/rainbowkit';
import { base, baseSepolia } from 'wagmi/chains';
import '@rainbow-me/rainbowkit/styles.css';

// Configure your chains
const config = getDefaultConfig({
  appName: 'MindfulRelief Protocol',
  projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || 'YOUR_PROJECT_ID',
  chains: [
    process.env.NEXT_PUBLIC_NETWORK === 'mainnet' ? base : baseSepolia,
  ],
  ssr: true,
});

const queryClient = new QueryClient();

/**
 * Web3 Provider Setup
 * 
 * Architecture Decision: We use RainbowKit for wallet UI and wagmi for state management.
 * This is the industry standard approach because:
 * 1. RainbowKit gives us beautiful wallet connection modals out of the box
 * 2. wagmi handles all the complex Web3 state (balances, transactions, etc.)
 * 3. Together they abstract away the complexity of wallet interactions
 */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider>
          {children}
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}

