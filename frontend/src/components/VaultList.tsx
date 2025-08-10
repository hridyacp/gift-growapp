import React from "react";
import { useContractRead } from "wagmi";
import { factoryAbi } from "../lib/contracts";

export default function VaultList() {
  const factoryAddress = (import.meta.env.VITE_FACTORY_ADDRESS || "") as `0x${string}`;

  const { data } = useContractRead({
    address: factoryAddress,
    abi: factoryAbi,
    functionName: "allVaults",
    watch: true,
    enabled: Boolean(factoryAddress)
  });

  const vaults = Array.isArray(data) ? data : [];

  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">Public Vaults</h2>
      <div className="space-y-3">
        {vaults.length === 0 && <div className="text-sm text-slate-400">No vaults yet</div>}
        {vaults.map((v: any) => (
          <div key={String(v)} className="p-4 rounded bg-white/5 flex justify-between items-center">
            <div>{String(v)}</div>
            <a href={`?vault=${v}`} className="px-3 py-1 rounded-full border">
              View
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
