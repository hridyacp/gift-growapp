import React from 'react';
import ReactDOM from 'react-dom/client';
import { WagmiProvider } from 'wagmi';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { config } from './lib/wagmi.ts';
import App from './App.tsx';
import './index.css';
import { WalletProvider } from './components/contexts/WalletContext.tsx';

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
<WalletProvider>
          <App />   
          </WalletProvider>
      </QueryClientProvider>
    </WagmiProvider>
  </React.StrictMode>,
);
