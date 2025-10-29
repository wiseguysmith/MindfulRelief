import { expect } from "chai";
import { ethers, upgrades } from "hardhat";
import { Contract } from "ethers";

/**
 * Test suite for MindfulReliefVault
 * 
 * Best Practice: Always write tests before deploying to mainnet.
 * This ensures your contract behaves as expected and prevents costly bugs.
 */
describe("MindfulReliefVault", function () {
  let vault: Contract;
  let usdcToken: Contract;
  let owner: any;
  let donor: any;
  let multisig: any;
  let devWallet: any;
  
  // Mock USDC (ERC20)
  const USDC_DECIMALS = 6;
  const INITIAL_SUPPLY = ethers.parseUnits("1000000", USDC_DECIMALS); // 1M USDC

  beforeEach(async function () {
    [owner, donor, multisig, devWallet] = await ethers.getSigners();

    // Deploy mock USDC token
    const MockERC20 = await ethers.getContractFactory("MockERC20");
    usdcToken = await MockERC20.deploy("USD Coin", "USDC", USDC_DECIMALS);
    await usdcToken.waitForDeployment();

    // Mint USDC to donor
    await usdcToken.mint(donor.address, INITIAL_SUPPLY);

    // Deploy vault
    const MindfulReliefVault = await ethers.getContractFactory("MindfulReliefVault");
    vault = await upgrades.deployProxy(
      MindfulReliefVault,
      [
        await usdcToken.getAddress(),
        devWallet.address,
        200, // 2% dev fee
        multisig.address,
        owner.address,
      ],
      { initializer: "initialize", kind: "uups" }
    );
    await vault.waitForDeployment();
  });

  describe("Initialization", function () {
    it("Should set correct initial values", async function () {
      expect(await vault.usdcToken()).to.equal(await usdcToken.getAddress());
      expect(await vault.devWallet()).to.equal(devWallet.address);
      expect(await vault.devFeeBps()).to.equal(200);
    });

    it("Should grant correct roles", async function () {
      const MULTISIG_ROLE = await vault.MULTISIG_ROLE();
      const ADMIN_ROLE = await vault.ADMIN_ROLE();
      
      expect(await vault.hasRole(MULTISIG_ROLE, multisig.address)).to.be.true;
      expect(await vault.hasRole(ADMIN_ROLE, owner.address)).to.be.true;
    });
  });

  describe("Donations", function () {
    it("Should accept donations and calculate dev fee correctly", async function () {
      const donationAmount = ethers.parseUnits("1000", USDC_DECIMALS);
      const expectedDevFee = (donationAmount * BigInt(200)) / BigInt(10000); // 2%
      const expectedVaultAmount = donationAmount - expectedDevFee;

      // Approve and donate
      await usdcToken.connect(donor).approve(await vault.getAddress(), donationAmount);
      
      await expect(
        vault.connect(donor).donate(donationAmount, "Test donation")
      ).to.emit(vault, "DonationReceived")
        .withArgs(donor.address, donationAmount, "Test donation", anyValue);

      // Check balances
      expect(await usdcToken.balanceOf(devWallet.address)).to.equal(expectedDevFee);
      expect(await usdcToken.balanceOf(await vault.getAddress())).to.equal(expectedVaultAmount);
    });

    it("Should reject zero amount donations", async function () {
      await expect(
        vault.connect(donor).donate(0, "")
      ).to.be.revertedWith("Amount must be greater than 0");
    });

    it("Should revert when paused", async function () {
      await vault.connect(owner).pause();
      
      const donationAmount = ethers.parseUnits("100", USDC_DECIMALS);
      await usdcToken.connect(donor).approve(await vault.getAddress(), donationAmount);
      
      await expect(
        vault.connect(donor).donate(donationAmount, "")
      ).to.be.revertedWithCustomError(vault, "EnforcedPause");
    });
  });

  describe("Withdrawals", function () {
    it("Should allow multisig to withdraw funds", async function () {
      const donationAmount = ethers.parseUnits("1000", USDC_DECIMALS);
      const withdrawalAmount = ethers.parseUnits("500", USDC_DECIMALS);
      const recipient = ethers.Wallet.createRandom();

      // Donate first
      await usdcToken.connect(donor).approve(await vault.getAddress(), donationAmount);
      await vault.connect(donor).donate(donationAmount, "");

      // Withdraw
      await expect(
        vault.connect(multisig).withdraw(recipient.address, withdrawalAmount)
      ).to.emit(vault, "FundsReleased")
        .withArgs(recipient.address, withdrawalAmount, multisig.address, anyValue);

      expect(await usdcToken.balanceOf(recipient.address)).to.equal(withdrawalAmount);
    });

    it("Should reject withdrawals from non-multisig", async function () {
      const donationAmount = ethers.parseUnits("100", USDC_DECIMALS);
      await usdcToken.connect(donor).approve(await vault.getAddress(), donationAmount);
      await vault.connect(donor).donate(donationAmount, "");

      await expect(
        vault.connect(donor).withdraw(donor.address, donationAmount)
      ).to.be.revertedWithCustomError(vault, "AccessControlUnauthorizedAccount");
    });
  });

  describe("Admin Functions", function () {
    it("Should allow admin to update dev fee", async function () {
      await expect(vault.connect(owner).setDevFee(150))
        .to.emit(vault, "DevFeeUpdated")
        .withArgs(200, 150);
      
      expect(await vault.devFeeBps()).to.equal(150);
    });

    it("Should reject dev fee above 3%", async function () {
      await expect(
        vault.connect(owner).setDevFee(400) // 4%
      ).to.be.revertedWith("Dev fee too high");
    });

    it("Should allow admin to pause/unpause", async function () {
      await vault.connect(owner).pause();
      expect(await vault.paused()).to.be.true;
      
      await vault.connect(owner).unpause();
      expect(await vault.paused()).to.be.false;
    });
  });
});

// Helper for any value in events
function anyValue() {
  return true;
}

