import React, { useState } from "react";
import { usePrepareContractWrite, useContractWrite } from "wagmi";
import { factoryAbi } from "../lib/contracts";
import { toast } from "react-toastify";

export default function VaultCreateCard() {
  const factoryAddress = (import.meta.env.VITE_FACTORY_ADDRESS || "") as `0x${string}`;
  const [name, setName] = useState("");
  const [beneficiary, setBeneficiary] = useState("");
  const [date, setDate] = useState("");

  const unlockTimestamp = date ? Math.floor(new Date(date).getTime() / 1000) : 0;

  const { config } = usePrepareContractWrite({
    address: factoryAddress,
    abi: factoryAbi,
    functionName: "createVault",
    args: [beneficiary, unlockTimestamp, name, "0x0000000000000000000000000000000000000000"],
    enabled: Boolean(factoryAddress && beneficiary && name && unlockTimestamp)
  });

  const { write, isLoading } = useContractWrite(config);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!write) {
      toast.error("Connect wallet and fill fields");
      return;
    }
    try {
      write();
      toast.info("Transaction submitted — confirm in wallet");
    } catch (err: any) {
      toast.error(err?.message || "Create failed");
    }
  }

  return (
    <form onSubmit={handleCreate} className="p-6 rounded-2xl bg-white/5">
      <h3 className="text-xl font-semibold">Create Vault</h3>
      <input className="mt-3 p-3 w-full rounded bg-transparent border border-white/6" placeholder="Vault name" value={name} onChange={(e) => setName(e.target.value)} />
      <input className="mt-3 p-3 w-full rounded bg-transparent border border-white/6" placeholder="Beneficiary address" value={beneficiary} onChange={(e) => setBeneficiary(e.target.value)} />
      <input type="date" className="mt-3 p-3 w-full rounded bg-transparent border border-white/6" value={date} onChange={(e) => setDate(e.target.value)} />
      <button type="submit" disabled={isLoading} className="mt-4 px-4 py-3 rounded-full bg-gradient-to-r from-[#0ea5e9] to-[#8b5cf6] text-white">
        Create Vault
      </button>
    </form>
  );
}
