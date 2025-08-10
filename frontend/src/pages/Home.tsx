import React from "react";
import VaultCreateCard from "../components/VaultCreateCard";
import VaultList from "../components/VaultList";
import Hero from "../components/Hero";

export default function Home() {
  return (
    <main className="min-h-screen p-6">
      <Hero />
      <div className="grid md:grid-cols-3 gap-6 mt-8">
        <div className="md:col-span-2">
          <VaultList />
        </div>
        <div>
          <VaultCreateCard />
        </div>
      </div>
    </main>
  );
}
