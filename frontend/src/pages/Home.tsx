import React from "react";
import VaultCreateCard from "../components/VaultCreateCard";
import VaultList from "../components/VaultList";
import Hero from "../components/Hero";

const Home=() =>{
  
  return (
    <main className="min-h-screen p-6">
      <Hero />
      <div className="flex justify-center items-center space-x-8 mt-8">
      
        <div>
          <VaultCreateCard />
        </div>
      </div>
    </main>
  );
}

export default Home;
