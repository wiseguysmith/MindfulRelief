# 🛠️ Developer Guide

Complete setup and development guide for contributing to MindfulRelief Protocol.

## Prerequisites

- **Node.js**: 18.x or higher
- **npm** or **yarn**: Package manager
- **Git**: Version control
- **MetaMask** or **Coinbase Wallet**: For testing
- **Basic Solidity knowledge**: For contract development

## Quick Start

### 1. Clone Repository

```bash
git clone https://github.com/wiseguysmith/MindfulRelief
cd MindfulRelief
```

### 2. Install Dependencies

```bash
# Install root dependencies
npm install

# Install contract dependencies
cd contracts
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 3. Environment Setup

#### Contracts

Create `contracts/.env`:

```env
PRIVATE_KEY=your_private_key_here
BASE_SEPOLIA_RPC_URL=https://sepolia.base.org
BASE_MAINNET_RPC_URL=https://mainnet.base.org
BASESCAN_API_KEY=your_api_key
USDC_ADDRESS=0x036CbD53842c5426634e7929541eC2318f3dCF7e
DEV_WALLET_ADDRESS=your_dev_wallet
MULTISIG_WALLET_ADDRESS=your_multisig_address
```

#### Frontend

Create `frontend/.env.local`:

```env
NEXT_PUBLIC_NETWORK=sepolia
NEXT_PUBLIC_VAULT_ADDRESS=0x...
NEXT_PUBLIC_USDC_ADDRESS=0x036CbD53842c5426634e7929541eC2318f3dCF7e
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id
```

## Development Workflow

### Smart Contracts

#### Compile Contracts

```bash
cd contracts
npx hardhat compile
```

#### Run Tests

```bash
npx hardhat test
```

#### Run Local Node

```bash
npx hardhat node
```

#### Deploy to Testnet

```bash
npx hardhat run scripts/deploy.ts --network baseSepolia
```

#### Verify on Basescan

```bash
npx hardhat verify --network baseSepolia CONTRACT_ADDRESS ARGS
```

### Frontend

#### Start Dev Server

```bash
cd frontend
npm run dev
```

Visit: `http://localhost:3000`

#### Build for Production

```bash
npm run build
npm start
```

#### Lint Code

```bash
npm run lint
```

## Project Structure

```
mindfulrelief-protocol/
├── contracts/
│   ├── contracts/
│   │   ├── MindfulReliefVault.sol    # Main vault contract
│   │   └── MockERC20.sol             # Test token
│   ├── scripts/
│   │   └── deploy.ts                  # Deployment script
│   ├── test/
│   │   └── MindfulReliefVault.test.ts # Test suite
│   ├── hardhat.config.ts             # Hardhat config
│   └── package.json
├── frontend/
│   ├── app/
│   │   ├── layout.tsx                # Root layout
│   │   ├── page.tsx                  # Home page
│   │   ├── onboarding/
│   │   │   └── page.tsx              # Onboarding page
│   │   └── providers.tsx             # Web3 providers
│   ├── components/
│   │   ├── DonationForm.tsx          # Main donation form
│   │   ├── WalletButton.tsx          # Wallet connection
│   │   └── SalesRepOnboardingForm.tsx
│   ├── lib/
│   │   └── contracts.ts              # Contract config
│   └── package.json
└── docs/
    ├── SmartContractSpec.md
    ├── DesignSystem.md
    └── ...
```

## Key Technologies

### Smart Contracts
- **Solidity**: 0.8.20
- **Hardhat**: Development framework
- **OpenZeppelin**: Security libraries
- **TypeScript**: Scripts and tests

### Frontend
- **Next.js 14**: React framework (App Router)
- **TypeScript**: Type safety
- **Tailwind CSS**: Styling
- **Wagmi**: Web3 React hooks
- **RainbowKit**: Wallet connection UI
- **React Hook Form**: Form management
- **Zod**: Schema validation

## Testing

### Contract Tests

```bash
cd contracts
npx hardhat test
```

Tests cover:
- Initialization
- Donations
- Withdrawals
- Access control
- Pause functionality

### Frontend Tests

```bash
cd frontend
npm test  # If test suite added
```

### Manual Testing

1. Start local Hardhat node
2. Deploy contracts to local node
3. Update frontend `.env.local` with local addresses
4. Connect wallet to localhost:8545
5. Test donation flow

## Deployment

### Contracts

#### Testnet Deployment

```bash
cd contracts
npx hardhat run scripts/deploy.ts --network baseSepolia
```

Save deployed addresses to `.env` and update frontend config.

#### Mainnet Deployment

⚠️ **Always test on testnet first!**

1. Update `.env` with mainnet RPC URLs
2. Verify multisig address is correct
3. Deploy:
   ```bash
   npx hardhat run scripts/deploy.ts --network baseMainnet
   ```
4. Verify contract on Basescan
5. Update frontend with mainnet addresses

### Frontend

#### Vercel Deployment (Recommended)

1. Push to GitHub
2. Import project to Vercel
3. Add environment variables
4. Deploy

#### Other Platforms

- Netlify
- AWS Amplify
- Self-hosted

## Security Best Practices

### Smart Contracts

1. **Always test thoroughly** before deployment
2. **Use OpenZeppelin libraries** for common patterns
3. **Follow access control** patterns strictly
4. **Audit before mainnet** (consider professional audit)
5. **Monitor events** for unusual activity

### Frontend

1. **Validate all inputs** (client + server if applicable)
2. **Never commit private keys** to git
3. **Use environment variables** for sensitive config
4. **Sanitize user inputs** before displaying
5. **HTTPS only** in production

## Common Issues

### Contract Deployment Fails

- Check RPC URL is correct
- Verify private key has enough funds (ETH for gas)
- Ensure contract address isn't already deployed

### Frontend Can't Connect Wallet

- Check network is correct (Base Sepolia/Mainnet)
- Verify contract addresses in `.env.local`
- Clear browser cache and reconnect

### Transaction Reverts

- Check USDC approval is sufficient
- Verify vault contract is not paused
- Ensure donor has enough USDC balance

## Contributing

1. **Fork** the repository
2. **Create branch**: `git checkout -b feature/your-feature`
3. **Make changes**: Follow code style
4. **Test**: Run tests, verify manually
5. **Commit**: Clear commit messages
6. **Push**: `git push origin feature/your-feature`
7. **Pull Request**: Describe changes clearly

## Code Style

### Solidity
- Follow [Solidity Style Guide](https://docs.soliditylang.org/en/latest/style-guide.html)
- Use `natspec` comments for functions
- Maximum line length: 120 characters

### TypeScript/React
- Use TypeScript strict mode
- Functional components with hooks
- ESLint rules enforced
- Prefer named exports

## Resources

- [Hardhat Documentation](https://hardhat.org/docs)
- [Wagmi Documentation](https://wagmi.sh)
- [Next.js Documentation](https://nextjs.org/docs)
- [OpenZeppelin Contracts](https://docs.openzeppelin.com/contracts)

## Getting Help

- **GitHub Issues**: Report bugs or request features
- **Discussions**: Ask questions in GitHub Discussions
- **Email**: `dev@mindfulrelief.org`

Happy coding! 🚀

