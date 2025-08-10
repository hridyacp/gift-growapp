import db from "./db";
import cron from "node-cron";
import { ethers } from "ethers";
import * as fs from "fs";
import path from "path";

const factoryAbiPath = path.join(__dirname, "..", "..", "frontend", "src", "lib", "contracts.ts");

// load ABI (we placed the minimal ABI in frontend lib)
let factoryAbi: any[] = [];
try {
  const content = fs.readFileSync(factoryAbiPath, "utf8");
  // the file exports JS; to keep it simple, copy ABI array string into a JSON file in production
  // For demo, leave factoryAbi empty or paste ABI manually.
} catch (e) {
  console.warn("Could not load factory ABI; keeper will need ABI to submit txs.");
}

export async function startKeeper() {
  const rpc = process.env.BASE_SEPOLIA_RPC || "";
  const keeperKey = process.env.KEEPER_PRIVATE_KEY || "";
  const factoryAddress = process.env.FACTORY_ADDRESS || "";

  const provider = new ethers.JsonRpcProvider(rpc);
  const wallet = keeperKey ? new ethers.Wallet(keeperKey, provider) : null;

  console.log("Keeper started. Factory:", factoryAddress);

  // demo schedule: run every minute, list schedules
  cron.schedule("* * * * *", async () => {
    console.log("Keeper tick: checking schedules");
    const rows = db.prepare("SELECT * FROM schedules").all();
    for (const r of rows) {
      console.log("Schedule:", r);
      // TODO: check schedule due time and call factory.keeperExecuteRecurring(vault, token, amount, to)
      // Use wallet to create contract instance with ABI and call
      if (!wallet) continue;
      if (!factoryAddress) continue;
      // Example:
      // const factory = new ethers.Contract(factoryAddress, factoryAbi, wallet);
      // await factory.keeperExecuteRecurring(r.vault, r.token===\"ETH\"?ethers.constants.AddressZero:r.token, ethers.parseUnits(r.amount, 18), r.toAddress)
    }
  });
}
