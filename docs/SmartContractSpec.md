# 📜 Smart Contract Specification

## Contract: `MindfulReliefVault`

### Overview

`MindfulReliefVault` is an upgradeable, transparent donation vault built on Ethereum (Base network) that accepts USDC donations and manages fund distribution through a multisig-controlled release mechanism.

### Key Features

- ✅ Accepts USDC (ERC20) donations
- ✅ Configurable dev fee (1-3%)
- ✅ Multisig-controlled fund release
- ✅ Pausable for emergencies
- ✅ Event-based transparency
- ✅ Upgradeable (UUPS proxy pattern)

### Contract Architecture

```
MindfulReliefVault (Proxy)
  └── Implementation Contract (Upgradeable)
      ├── AccessControl (OpenZeppelin)
      ├── Pausable (OpenZeppelin)
      └── SafeERC20 (OpenZeppelin)
```

### Functions

#### Public Functions

##### `donate(uint256 amount, string memory message)`
- **Purpose**: Accept USDC donation from donor
- **Access**: Public (when not paused)
- **Parameters**:
  - `amount`: USDC amount (in token decimals, usually 6)
  - `message`: Optional message from donor
- **Behavior**:
  1. Transfers USDC from donor to contract
  2. Calculates dev fee (based on `devFeeBps`)
  3. Transfers dev fee to `devWallet`
  4. Remaining amount stays in vault
  5. Emits `DonationReceived` event
- **Events**: `DonationReceived(address indexed donor, uint256 amount, string message, uint256 timestamp)`

##### `withdraw(address recipient, uint256 amount)`
- **Purpose**: Release funds to recipient
- **Access**: `MULTISIG_ROLE` only
- **Parameters**:
  - `recipient`: Address to receive funds
  - `amount`: USDC amount to release
- **Behavior**:
  1. Validates recipient and amount
  2. Transfers USDC to recipient
  3. Emits `FundsReleased` event
- **Events**: `FundsReleased(address indexed recipient, uint256 amount, address releasedBy, uint256 timestamp)`

#### Admin Functions

##### `setDevFee(uint256 newFeeBps)`
- **Access**: `ADMIN_ROLE`
- **Limits**: Max 300 bps (3%)
- **Events**: `DevFeeUpdated(uint256 oldFee, uint256 newFee)`

##### `setDevWallet(address newDevWallet)`
- **Access**: `ADMIN_ROLE`
- **Events**: `DevWalletUpdated(address oldWallet, address newWallet)`

##### `pause()` / `unpause()`
- **Access**: `ADMIN_ROLE`
- **Purpose**: Emergency stop mechanism

##### `emergencyWithdraw(address to, uint256 amount)`
- **Access**: `ADMIN_ROLE` + `whenPaused`
- **Purpose**: Emergency fund recovery

#### View Functions

- `getVaultBalance()` → Returns current USDC balance
- `version()` → Returns contract version string

### Access Control

| Role | Permissions |
|------|------------|
| `DEFAULT_ADMIN_ROLE` | Full admin access, role management |
| `ADMIN_ROLE` | Update config, pause/unpause, emergency withdraw |
| `MULTISIG_ROLE` | Release funds via `withdraw()` |

### Events

```solidity
event DonationReceived(
    address indexed donor,
    uint256 amount,
    string message,
    uint256 timestamp
);

event FundsReleased(
    address indexed recipient,
    uint256 amount,
    address releasedBy,
    uint256 timestamp
);

event DevFeeUpdated(uint256 oldFee, uint256 newFee);
event DevWalletUpdated(address oldWallet, address newWallet);
event EmergencyWithdraw(address indexed to, uint256 amount);
```

### State Variables

- `usdcToken`: IERC20 - USDC token contract address
- `devWallet`: address - Recipient of dev fees
- `devFeeBps`: uint256 - Dev fee in basis points (1-300)

### Constants

- `MAX_DEV_FEE_BPS`: 300 (3% maximum)
- `BPS_DENOMINATOR`: 10000 (for basis point calculations)

### Upgrade Pattern

Uses **UUPS (Universal Upgradeable Proxy Standard)** for upgrades. Only implementation contract is upgradeable, proxy address remains constant.

**Upgrade Process:**
1. Deploy new implementation contract
2. Call `upgradeTo(newImplementation)` through proxy
3. Must be called by admin role

### Security Considerations

1. **Reentrancy**: Protected via OpenZeppelin's `SafeERC20`
2. **Access Control**: Role-based via OpenZeppelin's `AccessControl`
3. **Pausability**: Emergency stop via `Pausable`
4. **Upgrade Safety**: UUPS pattern with controlled upgrade path
5. **Input Validation**: All functions validate inputs

### Deployment

**Network**: Base (Sepolia testnet for testing, Mainnet for production)

**Initialization Parameters:**
- USDC token address
- Dev wallet address
- Dev fee (in basis points)
- Multisig wallet address
- Admin address

### Testing

See `contracts/test/MindfulReliefVault.test.ts` for comprehensive test suite covering:
- Initialization
- Donations
- Withdrawals
- Admin functions
- Access control
- Pause functionality

### Example Usage

```solidity
// Donate 100 USDC
vault.donate(100000000, "Supporting Caribbean communities");

// Multisig releases 500 USDC to partner
vault.withdraw(partnerAddress, 500000000);

// Admin updates dev fee to 1.5%
vault.setDevFee(150);
```

