import React, { createContext, useContext, useEffect, useState } from 'react';
import { useAccount, useConnect, useDisconnect, useSwitchChain, useConnectorClient } from 'wagmi';
import type { ReactNode } from 'react';
import type { Signer } from 'ethers';
import { ethers } from 'ethers';

interface WalletContextState {
  address?: `0x${string}`;
  isConnected: boolean;
  isConnecting: boolean;
  connectWallet: () => void;
  disconnect: () => void;
  switchChain: (chainId: number) => void;
  isSwitching: boolean;
  chainId?: number;
  evmSigner: Signer | null;
}

const WalletContext = createContext<WalletContextState | undefined>(undefined);

// export function clientToSigner(client: any): ethers.JsonRpcSigner {
//   const { account, chain, transport } = client;
//   const network = {
//       chainId: chain.id,
//       name: chain.name,
//       ensAddress: chain.contracts?.ensRegistry?.address,
//   };
//   // The provider is created from the client's transport and chain info
//   const provider = new ethers.BrowserProvider(transport, network);
//   // The signer is then created from the provider and the connected account's address
//   const signer = new ethers.JsonRpcSigner(provider, account.address);
//   return signer;
// }


export const WalletProvider = ({ children }: { children: ReactNode }) => {
  const { address, isConnected: wagmiIsConnected, chain, connector } = useAccount();
  const { connect, connectors, isPending: isConnecting } = useConnect();
  const { disconnect } = useDisconnect();
  const { switchChain, isPending: isSwitching } = useSwitchChain();
  const { data: client } = useConnectorClient();
  const [evmSigner, setEvmSigner] = useState<Signer | null>(null);

  const isConnected = wagmiIsConnected && !!address;

  useEffect(() => {
    const getSigner = async () => {
      if (connector) {
        try {
          const ethersProvider = new ethers.BrowserProvider(window.ethereum);
          const signer = await ethersProvider.getSigner();
          setEvmSigner(signer);
        } catch (error) {
            console.error("Failed to create ethers signer:", error);
            setEvmSigner(null);
        }
      } else {
        setEvmSigner(null);
      }
    };

    getSigner();
  }, [connector]);
  
  // --- THIS IS THE REFINED connectWallet FUNCTION ---
  const connectWallet = () => {
    if (isConnecting || isConnected) return;

    // 1. Specifically find the connector with the ID 'metaMask'.
    //    Because of our config, this connector will now exist and be prioritized.
    const metaMaskConnector = connectors.find((c) => c.id === 'metaMaskSDK');

    if (metaMaskConnector) {
      // 2. Call connect with the specific MetaMask connector.
      connect({ connector: metaMaskConnector });
    } else {
      // 3. This error message is now more accurate.
      alert("MetaMask is not available. Please install the MetaMask extension.");
      console.error("The dedicated MetaMask connector was not found.");
    }
  };

  const handleSwitchChain = (chainId: number) => {
    if (switchChain) {
        switchChain({ chainId });
    }
  };

  // The rest of the provider remains exactly the same
  const value = {
    address,
    isConnected,
    isConnecting,
    connectWallet,
    disconnect,
    switchChain: handleSwitchChain,
    isSwitching,
    chainId: chain?.id,
    evmSigner, 
  };

  return <WalletContext.Provider value={value}>{children}</WalletContext.Provider>;
};

export const useWallet = () => {
  const context = useContext(WalletContext);
  if (!context) throw new Error('useWallet must be used within a WalletProvider');
  return context;
};
