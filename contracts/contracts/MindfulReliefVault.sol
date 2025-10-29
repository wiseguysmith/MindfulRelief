// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts-upgradeable/proxy/utils/Initializable.sol";
import "@openzeppelin/contracts-upgradeable/access/AccessControlUpgradeable.sol";
import "@openzeppelin/contracts-upgradeable/security/PausableUpgradeable.sol";
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";

/**
 * @title MindfulReliefVault
 * @notice A transparent, upgradeable donation vault that accepts USDC donations
 *         and releases funds only through multisig approval
 * 
 * @dev Key features:
 *      - Accepts USDC (ERC20) donations
 *      - Configurable dev fee (1-3%) sent to devWallet
 *      - Multisig-controlled fund release
 *      - Pausable for emergencies
 *      - Emits events for transparency
 */
contract MindfulReliefVault is 
    Initializable, 
    AccessControlUpgradeable, 
    PausableUpgradeable 
{
    using SafeERC20 for IERC20;

    // Role definitions
    bytes32 public constant MULTISIG_ROLE = keccak256("MULTISIG_ROLE");
    bytes32 public constant ADMIN_ROLE = keccak256("ADMIN_ROLE");

    // State variables
    IERC20 public usdcToken;
    address public devWallet;
    uint256 public devFeeBps; // Basis points (1-3% = 100-300 bps)
    
    // Constants
    uint256 public constant MAX_DEV_FEE_BPS = 300; // 3% max
    uint256 private constant BPS_DENOMINATOR = 10000;

    // Events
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

    /// @custom:oz-upgrades-unsafe-allow constructor
    constructor() {
        _disableInitializers();
    }

    /**
     * @notice Initialize the contract (replaces constructor for upgradeable contracts)
     * @param _usdcTokenAddress Address of USDC token contract
     * @param _devWallet Address to receive dev fees
     * @param _devFeeBps Dev fee in basis points (e.g., 200 = 2%)
     * @param _multisigWallet Address of the multisig wallet (Gnosis Safe)
     * @param _admin Address with admin privileges
     */
    function initialize(
        address _usdcTokenAddress,
        address _devWallet,
        uint256 _devFeeBps,
        address _multisigWallet,
        address _admin
    ) public initializer {
        require(_usdcTokenAddress != address(0), "Invalid USDC address");
        require(_devWallet != address(0), "Invalid dev wallet");
        require(_multisigWallet != address(0), "Invalid multisig");
        require(_devFeeBps <= MAX_DEV_FEE_BPS, "Dev fee too high");
        
        __AccessControl_init();
        __Pausable_init();
        
        usdcToken = IERC20(_usdcTokenAddress);
        devWallet = _devWallet;
        devFeeBps = _devFeeBps;
        
        // Grant roles
        _grantRole(DEFAULT_ADMIN_ROLE, _admin);
        _grantRole(MULTISIG_ROLE, _multisigWallet);
        _grantRole(ADMIN_ROLE, _admin);
    }

    /**
     * @notice Accept USDC donation with optional message
     * @param amount Amount of USDC to donate (in USDC decimals, usually 6)
     * @param message Optional message from donor
     */
    function donate(uint256 amount, string memory message) 
        external 
        whenNotPaused 
    {
        require(amount > 0, "Amount must be greater than 0");
        
        // Transfer USDC from donor to this contract
        usdcToken.safeTransferFrom(msg.sender, address(this), amount);
        
        // Calculate and transfer dev fee
        uint256 devFee = (amount * devFeeBps) / BPS_DENOMINATOR;
        uint256 remainingAmount = amount - devFee;
        
        if (devFee > 0) {
            usdcToken.safeTransfer(devWallet, devFee);
        }
        
        // Emit event (remainingAmount stays in vault)
        emit DonationReceived(
            msg.sender,
            amount,
            message,
            block.timestamp
        );
    }

    /**
     * @notice Release funds to a recipient (only callable by multisig)
     * @param recipient Address to receive the funds
     * @param amount Amount of USDC to release
     */
    function withdraw(address recipient, uint256 amount) 
        external 
        onlyRole(MULTISIG_ROLE)
        whenNotPaused
    {
        require(recipient != address(0), "Invalid recipient");
        require(amount > 0, "Amount must be greater than 0");
        require(
            usdcToken.balanceOf(address(this)) >= amount,
            "Insufficient balance"
        );
        
        usdcToken.safeTransfer(recipient, amount);
        
        emit FundsReleased(
            recipient,
            amount,
            msg.sender,
            block.timestamp
        );
    }

    /**
     * @notice Emergency withdraw (only admin, when paused)
     * @param to Recipient address
     * @param amount Amount to withdraw
     */
    function emergencyWithdraw(address to, uint256 amount) 
        external 
        onlyRole(ADMIN_ROLE)
        whenPaused
    {
        require(to != address(0), "Invalid address");
        usdcToken.safeTransfer(to, amount);
        
        emit EmergencyWithdraw(to, amount);
    }

    /**
     * @notice Update dev fee (only admin)
     * @param newFeeBps New dev fee in basis points
     */
    function setDevFee(uint256 newFeeBps) 
        external 
        onlyRole(ADMIN_ROLE)
    {
        require(newFeeBps <= MAX_DEV_FEE_BPS, "Dev fee too high");
        uint256 oldFee = devFeeBps;
        devFeeBps = newFeeBps;
        
        emit DevFeeUpdated(oldFee, newFeeBps);
    }

    /**
     * @notice Update dev wallet address (only admin)
     * @param newDevWallet New dev wallet address
     */
    function setDevWallet(address newDevWallet) 
        external 
        onlyRole(ADMIN_ROLE)
    {
        require(newDevWallet != address(0), "Invalid address");
        address oldWallet = devWallet;
        devWallet = newDevWallet;
        
        emit DevWalletUpdated(oldWallet, newDevWallet);
    }

    /**
     * @notice Pause the contract (stop donations/withdrawals)
     */
    function pause() external onlyRole(ADMIN_ROLE) {
        _pause();
    }

    /**
     * @notice Unpause the contract
     */
    function unpause() external onlyRole(ADMIN_ROLE) {
        _unpause();
    }

    /**
     * @notice Get current vault balance
     * @return Balance in USDC
     */
    function getVaultBalance() external view returns (uint256) {
        return usdcToken.balanceOf(address(this));
    }

    /**
     * @notice Get contract version (for upgrade tracking)
     */
    function version() external pure returns (string memory) {
        return "1.0.0";
    }
}

