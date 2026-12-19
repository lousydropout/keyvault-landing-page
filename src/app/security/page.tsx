import Link from "next/link";
import { repo, privacy } from "@/components/links";

export const metadata = {
  title: "Can AI or quantum computers break Keyvault? | Keyvault",
  description:
    "What recent cryptography research means for AES-256-GCM vault records, wallet signatures and encrypted messages. Includes qubit estimates, timelines and sources.",
};

const source = repo + "/blob/1d2785ccf97a4e60c57b03b7f10f3f2a5be61094/";
const extension = source + "browser-extension/src/";

export default function Security() {
  return (
    <article className="reading risk">
      <p className="eyebrow">0.2.0 security review · 17 December 2026</p>
      <h1>Can AI or quantum computers break Keyvault?</h1>
      <p className="lead">
        The recent AI disclosures show no practical way to decrypt Keyvault’s
        AES-256-GCM password records. Wallet signatures and encrypted messages
        face a different risk. Both use public-key cryptography that a powerful
        enough quantum computer could break.
      </p>
      <p>
        For 0.5.0, see{" "}
        <Link href="/preview#protection">browser protection options</Link> and
        the <a href={privacy}>privacy policy</a> for details about remembered
        access and GitHub sync. The updated white paper follows{" "}
        <a href="/papers/white-paper#who-can-read-a-saved-password">
          who can read a password
        </a>{" "}
        from the unlocked panel to the website where you fill it.
      </p>
      <aside>
        <strong>What to do today</strong>
        <br />
        Keep your encryption key private and make sure you can restore a test
        login. The research alone gives you no reason to change every password.
        If someone may have copied your key, <a href="#protect">act now</a>.
      </aside>
      <nav aria-label="Security topics">
        <a href="#ai">AI findings</a>
        <a href="#impact">What’s affected</a>
        <a href="#qubits">Qubit estimates</a>
        <a href="#when">Timeline</a>
      </nav>

      <h2 id="ai">What did AI researchers find?</h2>
      <p>
        On December 5, 2026, Anthropic and OpenAI{" "}
        <a href="https://www.anthropic.com/news/joint-statement-cryptography">
          reported mathematical weaknesses
        </a>{" "}
        in some cryptography used online. They did not publish a demonstration
        of routinely factoring RSA-2048 keys or recovering private keys from
        arbitrary elliptic-curve public keys. The public statement leaves the
        exact scope unclear.
      </p>
      <p>
        There was also{" "}
        <a href="https://github.com/anthropics/formal-math/tree/main/lattices">
          separate research on lattices
        </a>
        . A lattice is a mathematical structure used in some post-quantum
        systems. Two examples are{" "}
        <a href="https://csrc.nist.gov/pubs/fips/203/final">ML-KEM</a> for
        establishing a shared secret and{" "}
        <a href="https://csrc.nist.gov/pubs/fips/204/final">ML-DSA</a> for
        signatures. A theoretical result about lattices does not by itself show
        that deployed keys can be recovered.
      </p>
      <p>
        On December 3, 2026, the US National Institute of Standards and
        Technology{" "}
        <a href="https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security">
          reaffirmed confidence in its post-quantum standards
        </a>{" "}
        and urged organizations to speed up migration. Neither disclosure shows
        how to recover a random AES-256 vault key.
      </p>

      <h2 id="impact">Which parts of Keyvault are exposed?</h2>
      <p>
        This assessment covers the{" "}
        <a href={source + "browser-extension/manifests/manifest.chrome.json"}>
          0.2.0 extension source
        </a>
        . It is a review of the design and code. It does not certify the
        installed browser package or the security of a particular device.
      </p>
      <dl className="layers">
        <dt>
          Saved passwords <span>AES-256-GCM</span>
        </dt>
        <dd>
          When you create a new vault, the{" "}
          <a href={extension + "hooks/useCryptoKey.ts"}>
            extension generates its own key
          </a>
          . Your wallet address and signature do not determine that key. The{" "}
          <a href={extension + "utils/encryption.ts"}>encryption code</a> uses a
          256-bit AES key, a random 96-bit nonce for each encryption and a
          128-bit authentication tag. The tag helps detect tampering.{" "}
          <a href="https://csrc.nist.gov/pubs/sp/800/38/d/final">GCM</a>{" "}
          requires a unique nonce for each use of the same key. A valid tag
          alone cannot tell you whether a record is the newest one.
        </dd>
        <dt>
          Wallet transactions <span>Elliptic-curve signatures</span>
        </dt>
        <dd>
          Ordinary Ethereum-style accounts use ECDSA on the secp256k1 curve.
          Someone able to forge wallet signatures could impersonate you, spend
          funds or{" "}
          <a href={source + "contract/contracts/Keyvault.sol"}>
            append or reset vault entries
          </a>
          . They could disrupt recovery without learning your AES key. Forging a
          wallet signature alone would not let them decrypt your existing
          passwords.
        </dd>
        <dt>
          Earlier messaging builds <span>OpenPGP · P-384</span>
        </dt>
        <dd>
          Earlier builds{" "}
          <a href={extension + "utils/openpgp.ts"}>
            generated elliptic-curve keys
          </a>{" "}
          for messaging. The 0.7.0 preview omits messaging. A future break of the recipient’s key could expose
          intercepted messages, even old ones. Never send a vault key or wallet
          recovery phrase through this feature.
        </dd>
      </dl>
      <p>
        <strong>Why the distinction matters.</strong> Shor’s quantum algorithm
        targets the mathematical problems behind RSA and common elliptic-curve
        systems. It does not provide the same shortcut for AES. See{" "}
        <a href="https://pages.nist.gov/nccoe-migration-post-quantum-cryptography/FAQ/">
          NIST’s migration FAQ
        </a>{" "}
        and{" "}
        <a href="https://ethereum.org/roadmap/security/quantum-resistance/">
          Ethereum’s quantum security overview
        </a>
        .
      </p>

      <h2 id="qubits">How many qubits would Grover’s algorithm need?</h2>
      <p>
        There’s no single threshold. Grover’s algorithm can reduce the search
        for a uniformly random 256-bit key from roughly 2<sup>256</sup> possible
        keys to about 2<sup>128</sup> quantum search iterations. Each iteration
        takes many operations. This estimate concerns key search, not every
        possible attack on an application.
      </p>
      <div className="figures">
        <div>
          <strong>6,681</strong>logical qubits in one published AES-256 circuit
        </div>
        <div>
          <strong>
            ~2<sup>128</sup>
          </strong>
          iterations in an idealized search for a random key
        </div>
      </div>
      <p>
        <a href="https://arxiv.org/pdf/1512.04965">
          Grassl and colleagues, Table 5
        </a>
        , estimated 6,681 logical qubits for one design. That number describes
        the workspace for a very long computation. It is neither a minimum nor a
        prediction that a machine of that size could recover a key in a useful
        time.
      </p>
      <p>
        Logical qubits are protected by error correction. A hardware qubit count
        describes physical components. The number of physical qubits needed
        depends on error rates, the design and how long the machine must run.{" "}
        <a href="https://csrc.nist.gov/csrc/media/events/2024/fifth-pqc-standardization-conference/documents/papers/on-practical-cost-of-grover.pdf">
          A UK National Cyber Security Centre study
        </a>{" "}
        models how those costs change under different assumptions.
      </p>
      <aside>
        <strong>For scale</strong>
        <br />
        Even at a hypothetical trillion complete iterations per second, 2
        <sup>128</sup> sequential iterations would take about 10<sup>19</sup>{" "}
        years. This is an illustration, not a hardware forecast. Splitting the
        search across machines reduces Grover’s advantage, as{" "}
        <a href="https://csrc.nist.gov/projects/post-quantum-cryptography/faqs">
          NIST explains
        </a>
        .
      </aside>

      <h2 id="when">When could this matter?</h2>
      <p>
        <strong>
          For AES-256, there is no credible date for practical key recovery
          using Grover’s algorithm.
        </strong>{" "}
        A machine capable of breaking a public-key system would not
        automatically make AES-256 key search practical.
      </p>
      <p>
        For comparison, the{" "}
        <a href="https://globalriskinstitute.org/publication/quantum-threat-timeline-report-2025b/">
          Global Risk Institute’s 2025 survey
        </a>
        , published in March 2026, asked 26 experts about a machine capable of
        breaking RSA-2048 in 24 hours. Their responses implied a 28–49%
        probability by roughly 2035. That is expert opinion about a specific RSA
        benchmark. It gives no deadline for AES or for a particular wallet
        curve.
      </p>
      <p>
        Keyvault needs to plan for changes in wallet signatures and messaging
        keys now. Astar and Base may adopt new wallet options on different
        schedules. Ethereum’s roadmap alone cannot guarantee when either network
        or your wallet will support them.
      </p>

      <h2 id="protect">What matters most for your vault today?</h2>
      <p>
        Someone who gets a copy of your key can skip the mathematical problem
        entirely. Version 0.2.0 keeps an exportable key in{" "}
        <a href={extension + "hooks/useBrowserStore.ts"}>
          browser extension storage
        </a>
        . The extension also saves{" "}
        <a href={extension + "side_panel/addCred.tsx"}>pending logins</a> and{" "}
        <a href={extension + "side_panel/main.tsx"}>decrypted credentials</a>{" "}
        locally without a separate vault passphrase. On-chain encryption does
        not protect these local copies. The downloaded key file is unencrypted.
        An infected device, a stolen browser profile or a fake recovery page can
        put that key at risk.
      </p>
      <ul>
        <li>
          Protect your computer and browser profile. Keep an encrypted backup of
          the key in a separate, trusted location. Never paste it into a
          website.
        </li>
        <li>
          Before relying on a backup,{" "}
          <Link href="/docs#restore">test recovery</Link> with a sample login.
          Keep your wallet recovery material separate.
        </li>
        <li>
          If the vault key may have leaked, change affected passwords at each
          service and revoke sessions. Use a fresh vault key for future records.
          Changing wallets or deleting entries cannot protect copies of old
          ciphertext.
        </li>
      </ul>
      <p>
        Encrypted blockchain records can be copied today and kept indefinitely.
        That is why key custody matters even if the encryption algorithm remains
        strong.
      </p>
    </article>
  );
}
