/**
 * Contract Configuration
 * 
 * Best Practice: Keep contract addresses and ABIs in a central location.
 * In production, you'd fetch the ABI from a deployment registry or IPFS.
 */

// Base Sepolia USDC (example - update with actual address)
export const USDC_ADDRESS = process.env.NEXT_PUBLIC_USDC_ADDRESS || '0x036CbD53842c5426634e7929541eC2318f3dCF7e';

// Vault contract address (update after deployment)
export const VAULT_ADDRESS = process.env.NEXT_PUBLIC_VAULT_ADDRESS || '';

// ABI for MindfulReliefVault contract
export const VAULT_ABI = [
  'function donate(uint256 amount, string memory message) external',
  'function getVaultBalance() external view returns (uint256)',
  'function version() external pure returns (string memory)',
  'event DonationReceived(address indexed donor, uint256 amount, string message, uint256 timestamp)',
] as const;

// ABI for ERC20 (USDC)
export const ERC20_ABI = [
  'function balanceOf(address account) external view returns (uint256)',
  'function allowance(address owner, address spender) external view returns (uint256)',
  'function approve(address spender, uint256 amount) external returns (bool)',
  'function decimals() external view returns (uint8)',
] as const;

