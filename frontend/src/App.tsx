import { useState } from 'react'
import { useAccount, useConnect, useDisconnect } from "wagmi";
import './App.css'
import Navbar from './components/layouts/Navbar'
import Home from './pages/Home'
function App() {
  const [count, setCount] = useState(0)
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
    <div className="min-h-screen w-full flex flex-col">
           
    <main className="flex-grow flex flex-col items-center justify-center p-4 mt-10">
    {!isConnected && (
      <div className='flex justify-end w-[100%]'>
  <button className="mt-4 px-4 py-3 rounded-full bg-gradient-to-r from-[#0ea5e9] to-[#8b5cf6] text-white">Connect Wallet</button>
  </div>
             )}
      <Home />
    </main>
  </div>
  )
}

export default App
