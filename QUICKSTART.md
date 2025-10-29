# 🚀 Quick Start Guide

Get MindfulRelief Protocol running locally in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- npm or yarn
- MetaMask or Coinbase Wallet browser extension

## Step 1: Install Dependencies

```bash
# Root level
npm install

# Contracts
cd contracts
npm install

# Frontend
cd ../frontend
npm install
cd ..
```

## Step 2: Configure Environment

### Contracts

Create `contracts/.env`:

```env
PRIVATE_KEY=your_test_private_key_here
BASE_SEPOLIA_RPC_URL=https://sepolia.base.org
```

**⚠️ Security Note**: Never commit `.env` files to git. Use testnet private keys only.

### Frontend

Create `frontend/.env.local`:

```env
NEXT_PUBLIC_NETWORK=sepolia
NEXT_PUBLIC_USDC_ADDRESS=0x036CbD53842c5426634e7929541eC2318f3dCF7e
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id
```

Get WalletConnect Project ID: https://cloud.walletconnect.com

## Step 3: Deploy Contracts (Testnet)

```bash
cd contracts

# Compile contracts
npx hardhat compile

# Run tests (optional but recommended)
npx hardhat test

# Deploy to Base Sepolia
npx hardhat run scripts/deploy.ts --network baseSepolia
```

**Copy the deployed contract address** and add to `frontend/.env.local`:

```env
NEXT_PUBLIC_VAULT_ADDRESS=0x...
```

## Step 4: Start Frontend

```bash
cd frontend
npm run dev
```

Visit: http://localhost:3000

## Step 5: Test Donation Flow

1. **Connect Wallet**: Click "Connect Wallet" → Select MetaMask/Coinbase
2. **Switch Network**: Ensure you're on Base Sepolia testnet
3. **Get Test USDC**: 
   - Visit Base Sepolia faucet: https://www.coinbase.com/faucets/base-ethereum-goerli-faucet
   - Request test USDC
4. **Make Donation**: 
   - Enter amount (e.g., 10 USDC)
   - Approve USDC spending (first time only)
   - Submit donation
5. **Verify**: Check transaction on [Basescan](https://sepolia.basescan.org)

## Troubleshooting

### "Cannot find module @openzeppelin/contracts"
**Solution**: Run `npm install` in the `contracts` directory

### "Network error" when connecting wallet
**Solution**: 
- Ensure you're on Base Sepolia network
- Check RPC URL in MetaMask settings
- Add Base Sepolia network: [Base Network Guide](https://docs.base.org/tools/network-faucets)

### Transaction reverts
**Solution**:
- Check USDC balance is sufficient
- Ensure approval was completed first
- Verify contract is not paused

### Frontend won't compile
**Solution**:
- Check all environment variables are set
- Run `npm install` again
- Clear `.next` folder: `rm -rf .next`

## Next Steps

- Read [Developer Guide](./docs/DeveloperGuide.md) for detailed instructions
- Review [Smart Contract Spec](./docs/SmartContractSpec.md)
- Check [Design System](./docs/DesignSystem.md) for UI guidelines

## Need Help?

- Open a GitHub Issue
- Check documentation in `/docs` folder
- Contact: `dev@mindfulrelief.org`

Happy coding! 🎉

