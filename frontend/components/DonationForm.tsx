'use client';

import { useState } from 'react';
import { useAccount, useWaitForTransactionReceipt, useWriteContract, useReadContract } from 'wagmi';
import { parseUnits, formatUnits } from 'viem';
import { VAULT_ADDRESS, VAULT_ABI, USDC_ADDRESS, ERC20_ABI } from '@/lib/contracts';
import { WalletButton } from './WalletButton';

/**
 * Donation Form Component
 * 
 * UX Best Practices:
 * 1. Show clear validation errors immediately
 * 2. Display transaction status (pending, success, error)
 * 3. Handle both named and anonymous donations
 * 4. Show estimated gas costs when possible
 */
export function DonationForm() {
  const { address, isConnected } = useAccount();
  const [amount, setAmount] = useState('');
  const [message, setMessage] = useState('');
  const [donorName, setDonorName] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);

  // Read USDC balance
  const { data: usdcBalance, refetch: refetchBalance } = useReadContract({
    address: USDC_ADDRESS as `0x${string}`,
    abi: ERC20_ABI,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
    query: {
      enabled: !!address,
    },
  });

  // Read USDC decimals
  const { data: usdcDecimals } = useReadContract({
    address: USDC_ADDRESS as `0x${string}`,
    abi: ERC20_ABI,
    functionName: 'decimals',
  });

  // Read current allowance
  const { data: allowance } = useReadContract({
    address: USDC_ADDRESS as `0x${string}`,
    abi: ERC20_ABI,
    functionName: 'allowance',
    args: address && VAULT_ADDRESS ? [address, VAULT_ADDRESS as `0x${string}`] : undefined,
    query: {
      enabled: !!address && !!VAULT_ADDRESS,
    },
  });

  // Write contract functions
  const { writeContract: approveUSDC, isPending: isApproving } = useWriteContract();
  const { writeContract: donate, data: hash, isPending: isDonating } = useWriteContract();

  // Wait for transaction confirmation
  const { isLoading: isConfirming, isSuccess, isError, error } = useWaitForTransactionReceipt({
    hash,
  });

  const handleApprove = async () => {
    if (!amount || !usdcDecimals) return;

    const amountWei = parseUnits(amount, Number(usdcDecimals));
    
    approveUSDC({
      address: USDC_ADDRESS as `0x${string}`,
      abi: ERC20_ABI,
      functionName: 'approve',
      args: [VAULT_ADDRESS as `0x${string}`, amountWei],
    });
  };

  const handleDonate = async () => {
    if (!amount || !usdcDecimals) return;

    const amountWei = parseUnits(amount, Number(usdcDecimals));
    const donationMessage = isAnonymous 
      ? '' 
      : `${donorName ? `${donorName}: ` : ''}${message || 'No message provided'}`;

    donate({
      address: VAULT_ADDRESS as `0x${string}`,
      abi: VAULT_ABI,
      functionName: 'donate',
      args: [amountWei, donationMessage],
    });
  };

  const displayBalance = usdcBalance && usdcDecimals
    ? formatUnits(usdcBalance, Number(usdcDecimals))
    : '0';

  const needsApproval = allowance && usdcDecimals && amount
    ? parseUnits(amount, Number(usdcDecimals)) > allowance
    : true;

  const isProcessing = isApproving || isDonating || isConfirming;

  return (
    <div className="card max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-2">
          ❤️ MindfulRelief Protocol
        </h1>
        <p className="text-slate-600">
          Make a transparent, on-chain donation to support Caribbean communities
        </p>
      </div>

      {!isConnected ? (
        <div className="text-center py-8">
          <p className="text-slate-600 mb-4">Connect your wallet to donate</p>
          <WalletButton />
        </div>
      ) : (
        <>
          <div className="mb-6 p-4 bg-palm-green/10 rounded-lg">
            <p className="text-sm text-slate-600">
              Your USDC Balance: <span className="font-semibold">{displayBalance} USDC</span>
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label htmlFor="amount" className="block text-sm font-medium mb-2">
                Donation Amount (USDC)
              </label>
              <input
                id="amount"
                type="number"
                step="0.01"
                min="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="10.00"
                className="input-field"
                disabled={isProcessing}
              />
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="anonymous"
                checked={isAnonymous}
                onChange={(e) => setIsAnonymous(e.target.checked)}
                className="w-4 h-4 text-palm-green"
                disabled={isProcessing}
              />
              <label htmlFor="anonymous" className="text-sm text-slate-600">
                Make this donation anonymous
              </label>
            </div>

            {!isAnonymous && (
              <>
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Your Name (Optional)
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    placeholder="John Doe"
                    className="input-field"
                    disabled={isProcessing}
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Message (Optional)
                  </label>
                  <textarea
                    id="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Leave a message of support..."
                    rows={4}
                    className="input-field"
                    disabled={isProcessing}
                  />
                </div>
              </>
            )}

            {isSuccess && (
              <div className="p-4 bg-palm-green/10 border border-palm-green rounded-lg">
                <p className="text-palm-green-dark font-semibold">
                  ✅ Donation successful! Thank you for your contribution.
                </p>
                {hash && (
                  <p className="text-sm text-slate-600 mt-2">
                    Transaction: <a 
                      href={`https://sepolia.basescan.org/tx/${hash}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-pacific-blue hover:underline"
                    >
                      View on Basescan
                    </a>
                  </p>
                )}
              </div>
            )}

            {isError && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-600 font-semibold">
                  ❌ Transaction failed
                </p>
                <p className="text-sm text-red-500 mt-1">
                  {error?.message || 'Unknown error occurred'}
                </p>
              </div>
            )}

            <div className="flex gap-3 pt-4">
              {needsApproval && !isSuccess ? (
                <button
                  onClick={handleApprove}
                  disabled={!amount || isProcessing || Number(amount) <= 0}
                  className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isApproving ? 'Approving...' : 'Approve USDC'}
                </button>
              ) : (
                <button
                  onClick={handleDonate}
                  disabled={!amount || isProcessing || Number(amount) <= 0 || needsApproval}
                  className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isDonating ? 'Submitting...' : isConfirming ? 'Confirming...' : 'Donate Now'}
                </button>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

