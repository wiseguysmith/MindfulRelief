import { DonationForm } from '@/components/DonationForm';
import { WalletButton } from '@/components/WalletButton';

export default function Home() {
  return (
    <main className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="flex justify-between items-center mb-12">
          <div className="flex items-center gap-3">
            <span className="text-3xl">❤️</span>
            <h1 className="text-2xl font-bold">MindfulRelief</h1>
          </div>
          <WalletButton />
        </header>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Left: Donation Form */}
          <div>
            <DonationForm />
          </div>

          {/* Right: Info Panel */}
          <div className="space-y-6">
            <div className="card">
              <h2 className="text-2xl font-bold mb-4">🌍 How It Works</h2>
              <ul className="space-y-3 text-slate-600">
                <li className="flex items-start gap-2">
                  <span className="text-palm-green font-bold">✓</span>
                  <span>Connect your wallet (MetaMask, Coinbase)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-palm-green font-bold">✓</span>
                  <span>Choose your donation amount in USDC</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-palm-green font-bold">✓</span>
                  <span>Your donation is recorded on-chain for transparency</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-palm-green font-bold">✓</span>
                  <span>Funds are held securely until released by multisig</span>
                </li>
              </ul>
            </div>

            <div className="card bg-gradient-to-br from-pacific-blue/10 to-coral/10">
              <h3 className="text-xl font-bold mb-3">🛡️ Transparency & Security</h3>
              <p className="text-slate-700 text-sm">
                All donations are recorded on the Base blockchain. Funds are held in a 
                smart contract and can only be released by our multisig wallet (Gnosis Safe), 
                ensuring community oversight of fund allocation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

