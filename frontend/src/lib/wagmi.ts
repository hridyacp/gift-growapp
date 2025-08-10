import { http, createConfig } from 'wagmi'
import { baseSepolia } from 'wagmi/chains' // Import Base Sepolia
import { metaMask, injected } from 'wagmi/connectors' // Import MetaMask connector

export const config = createConfig({
  // 2. Add both chains to your app's configuration
  chains: [baseSepolia],
  transports: {
    [baseSepolia.id]: http(),
  },
  connectors: [
    metaMask({
        dappMetadata: {
            name: 'My Awesome Jumper Clone',
        }
    }),
 
  ],
})
