import { ethers, upgrades } from "hardhat";
import * as dotenv from "dotenv";

dotenv.config();

/**
 * Deployment script for MindfulReliefVault
 * 
 * Usage:
 *   npx hardhat run scripts/deploy.ts --network baseSepolia
 */
async function main() {
  const [deployer] = await ethers.getSigners();
  
  console.log("Deploying MindfulReliefVault with account:", deployer.address);
  console.log("Account balance:", (await ethers.provider.getBalance(deployer.address)).toString());

  // Configuration (update these for your deployment)
  const USDC_ADDRESS = process.env.USDC_ADDRESS || "0x036CbD53842c5426634e7929541eC2318f3dCF7e"; // Base Sepolia USDC
  const DEV_WALLET = process.env.DEV_WALLET_ADDRESS || deployer.address; // Update with actual dev wallet
  const DEV_FEE_BPS = 200; // 2% (200 basis points)
  const MULTISIG_WALLET = process.env.MULTISIG_WALLET_ADDRESS || deployer.address; // Update with Gnosis Safe
  const ADMIN_ADDRESS = process.env.ADMIN_ADDRESS || deployer.address;

  // Deploy upgradeable proxy
  const MindfulReliefVault = await ethers.getContractFactory("MindfulReliefVault");
  
  console.log("\nDeploying proxy...");
  const vault = await upgrades.deployProxy(
    MindfulReliefVault,
    [
      USDC_ADDRESS,
      DEV_WALLET,
      DEV_FEE_BPS,
      MULTISIG_WALLET,
      ADMIN_ADDRESS,
    ],
    {
      initializer: "initialize",
      kind: "uups", // UUPS proxy pattern
    }
  );

  await vault.waitForDeployment();
  const vaultAddress = await vault.getAddress();

  console.log("\n✅ MindfulReliefVault deployed to:", vaultAddress);
  console.log("Transaction hash:", vault.deploymentTransaction()?.hash);
  
  // Verify implementation address
  const implementationAddress = await upgrades.erc1967.getImplementationAddress(vaultAddress);
  console.log("Implementation address:", implementationAddress);

  console.log("\n📋 Deployment Summary:");
  console.log("- USDC Token:", USDC_ADDRESS);
  console.log("- Dev Wallet:", DEV_WALLET);
  console.log("- Dev Fee:", DEV_FEE_BPS, "bps (", DEV_FEE_BPS / 100, "%)");
  console.log("- Multisig Wallet:", MULTISIG_WALLET);
  console.log("- Admin:", ADMIN_ADDRESS);

  // Save to .env or config file
  console.log("\n💡 Add to your .env file:");
  console.log(`VAULT_CONTRACT_ADDRESS=${vaultAddress}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });

