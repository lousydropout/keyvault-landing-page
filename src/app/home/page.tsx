import Card from "@/components/card";
import Cube from "@/components/icons/cube";
import Key from "@/components/icons/key";
import Shield from "@/components/icons/shield";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <div className="min-h-[80vh] flex flex-col justify-center items-center pt-20 pb-32 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight">
            Your passwords,{" "}
            <span className="text-primary">your key.</span>
          </h1>
          <p className="text-lg sm:text-xl lg:text-2xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Save and fill passwords in the Keyvault browser extension. When you’re ready, use your wallet to back up encrypted updates on Astar or Base.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Link
              rel="noopener noreferrer"
              target="_blank"
              href="https://chromewebstore.google.com/detail/keyvault-password-manager/mgdcnfdccekpbegddnhalbibogjohfoo"
              className="px-8 py-4 text-lg font-semibold bg-primary text-white rounded-lg hover:bg-primary/90 transition-all duration-200 shadow-lg shadow-primary/50 hover:shadow-xl hover:shadow-primary/60 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-dark-blue"
            >
              Install for Chrome or Brave
            </Link>
            <a
              href="https://dapp.blockchainkeyvault.com/"
              className="rounded-lg border border-violet-400 px-8 py-4 text-lg font-semibold text-violet-100 hover:bg-violet-400/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              Open wallet sync
            </a>
          </div>
          <p className="text-sm text-gray-400">
            Already installed? Open Sync in the extension to choose a network and send your updates.
          </p>
        </div>
      </div>
      <div className="flex flex-wrap items-start justify-center gap-6 mt-8 mb-16">
        <Card
          icon={<Cube className="size-20 stroke-primary" />}
          title="Choose a network"
          text="Choose Astar or Base in the extension. Review the network and fees in your wallet before approving a transaction."
          buttonText="Learn more"
          buttonLink="/docs"
        />
        <Card
          icon={<Key className="size-20 stroke-primary" />}
          title="Keep your key safe"
          text="Save your encryption key in a private place. You’ll need it to restore your passwords in another browser."
          buttonText="Read more"
          buttonLink="/docs#encryption"
        />
        <Card
          icon={<Shield className="size-20 stroke-primary" />}
          title="Encrypted in your browser"
          text="Keyvault encrypts your passwords with AES-256-GCM before sending them to the blockchain. The encrypted records are public."
          buttonText="See how it works"
          buttonLink="/docs#encryption"
        />
      </div>
    </>
  );
}
