import React, { useEffect, useState } from "react";
import Guestbook from "./Guestbook";
import { usePublicClient } from "wagmi";

export default function VaultPage({ vaultAddress }: { vaultAddress: string }) {
  const [balance, setBalance] = useState("—");
  const publicClient = usePublicClient();

  useEffect(() => {
    // In a full implementation: read vault details (beneficiary, unlockDate) from the Vault contract
    // and fetch GiftReceived events via publicClient.getLogs(...)
    setBalance("1.23 ETH (demo)");
  }, [vaultAddress, publicClient]);

  return (
    <div className="card p-6 rounded-2xl">
      <h2 className="text-2xl font-bold">Vault: {vaultAddress}</h2>
      <div className="mt-4 grid grid-cols-2 gap-4">
        <div className="p-4 rounded-lg bg-white/3">
          <div className="text-sm text-slate-300">Balance</div>
          <div className="text-xl font-bold">{balance}</div>
        </div>
      </div>

      <div className="mt-6">
        <Guestbook vaultAddress={vaultAddress} />
      </div>
    </div>
  );
}
