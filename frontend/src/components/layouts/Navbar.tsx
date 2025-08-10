import React from "react";
import { useAccount, useConnect, useDisconnect } from "wagmi";

export default function Navbar() {
  const { address, isConnected: wagmiIsConnected, chain } = useAccount();
    const { connect, connectors, isPending: isConnecting } = useConnect();
    const { disconnect } = useDisconnect();
    const isConnected = wagmiIsConnected && !!address;
    const connectWallet = () => {
      if (isConnecting || isConnected) return;
  console.log(connectors,"connector")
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
  return (
    <nav className="bg-white shadow-md fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <a href="/" className="text-xl font-bold text-indigo-600">
              GiftGrow
            </a>
          </div>

          {/* Menu Links */}
          <div className="hidden md:flex space-x-6 items-center">
            <a href="#features" className="text-gray-700 hover:text-indigo-600">
              Features
            </a>
            <a href="#about" className="text-gray-700 hover:text-indigo-600">
              About
            </a>
            <a href="#contact" className="text-gray-700 hover:text-indigo-600">
              Contact
            </a>
          </div>

          {/* Connect Wallet Button */}
          <div className="flex items-center">
          {!isConnected && (
            <button className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition" onClick={connectWallet}>
              Connect Wallet
            </button>
          )}
          </div>
        </div>
      </div>
    </nav>
  );
}
