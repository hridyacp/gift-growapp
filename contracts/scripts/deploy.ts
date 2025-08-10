import { ethers } from "hardhat";

async function main() {
  const [deployer] = await ethers.getSigners();

  console.log("Deploying contracts with:", deployer.address);

  // Example keeper address (can be deployer or another address)
  const keeperAddress = deployer.address;

  const VaultFactory = await ethers.getContractFactory("VaultFactory");
  const vaultFactory = await VaultFactory.deploy('0xeD48B8b9b7DA2a964D1F5A4A87374C2dDaA98e70',keeperAddress);

  await vaultFactory.waitForDeployment();
  console.log("VaultFactory deployed to:", vaultFactory.target);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
