import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";

const config: HardhatUserConfig = {
  solidity: "0.8.28",
  networks: {
    'base-sepolia': {
      url: 'https://sepolia.base.org',
     // url: "https://base-mainnet.g.alchemy.com/v2/R96FcJUcL7FTaGEDpdNng",
    //url: 'https://mainnet.base.org', 
      accounts: ["3727e20937e6f8562fccdca4b077c18d6e37fc7209e4d827189558cd53d55d9b"],
      gasPrice: 1000000000,
    }
  }
};

export default config;
