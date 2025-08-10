import { createClient, configureChains } from "wagmi";
import { publicProvider } from "wagmi/providers/public";
import { base } from "viem/chains";
import { createPublicClient, http } from "viem";

const rpcUrl = import.meta.env.VITE_BASE_RPC_URL || "https://base-sepolia.public-node.com";

const publicClient = createPublicClient({
  chain: base,
  transport: http(rpcUrl)
});

export const wagmiClient = createClient({
  autoConnect: true,
  publicClient
});

