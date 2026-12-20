import Link from "next/link";
import { privacy, repo } from "@/components/links";

export const metadata = {
  title: "Terms and conditions | Keyvault",
  description:
    "Terms for Keyvault’s website, browser extension and wallet page, including storage choices, fees, recovery and privacy.",
};

export default function Terms() {
  return (
    <article className="reading">
      <p className="eyebrow">
        Updated <time dateTime="2026-12-17">December 17, 2026</time>
      </p>
      <h1>Terms and conditions</h1>
      <p className="lead">
        These terms cover the Keyvault website, browser extension and wallet
        page. You control your vault key and are responsible for keeping a
        usable backup. Keyvault has no central account that can restore your
        vault for you.
      </p>
      <nav aria-label="Terms topics">
        <a href="#use">Using Keyvault</a>
        <a href="#storage">Storage and fees</a>
        <a href="#recovery">Recovery</a>
        <a href="#privacy">Privacy and deletion</a>
        <a href="#limits">Warranty and liability</a>
        <a href="#contact">Contact</a>
      </nav>

      <h2 id="use">Using Keyvault</h2>
      <p>
        By using Keyvault, you agree to these terms. If you do not agree, please
        do not use Keyvault. You must be at least 13 years old. If you are under
        18, you also need permission from a parent or guardian.
      </p>
      <p>
        The Keyvault source code is available under the{" "}
        <a href={repo + "/blob/main/LICENSE"}>GNU General Public License v3</a>.
        These terms do not limit the rights that license grants you.
      </p>
      <p>
        Features depend on your installed version. Check the extension details
        in your browser and follow the guide for{" "}
        <Link href="/next-release">version 0.7.0</Link>,{" "}
        <Link href="/docs">0.2.0</Link> or <Link href="/preview">0.5.0</Link>.
        Test a restore before relying on a preview or removing a working
        installation.
      </p>

      <h2 id="storage">Storage and fees</h2>
      <p>
        The extension encrypts vault records in your browser before sending them
        to storage. A change saved in one browser can be lost if you clear that
        profile before syncing or exporting it.
      </p>
      <ul>
        <li>
          <strong>GitHub.</strong> In 0.7.0 and 0.5.0 you can sync signed,
          encrypted history with a private repository you control. You need
          GitHub access and a token. This option works without a wallet. A
          manual GitHub upload from wallet mode is a one-way backup.
        </li>
        <li>
          <strong>S3-compatible storage.</strong> In 0.7.0 you can use a bucket
          as your main vault or as a backup. Your provider may charge for
          requests, storage and retained versions. Check your backup before
          relying on it.
        </li>
        <li>
          <strong>Blockchain.</strong> Version 0.2.0 uses wallet storage.
          Versions 0.7.0 and 0.5.0 also support it. Publishing to Astar or Base
          requires wallet approval. Check the account, network and fee before
          approving. Your address, transaction details and encrypted records are
          public and may remain available indefinitely.
        </li>
        <li>
          <strong>Optional sync server.</strong> In wallet mode you can enable a
          server to exchange encrypted changes. Its operator can see sync
          metadata. You still approve blockchain publication separately.
        </li>
      </ul>
      <p>
        Keyvault charges no subscription or storage fee. You pay any{" "}
        <Link href="/pricing">blockchain network fees</Link>. Services you
        choose, including GitHub, wallet providers and sync servers, have their
        own terms, access rules, limits and possible charges.
      </p>

      <h2 id="recovery">Protecting and recovering your vault</h2>
      <p>
        Version 0.2.0 has no local passphrase prompt. In 0.7.0 and 0.5.0, a
        passphrase protects this browser’s copy. A local recovery code can reset
        that passphrase only while the protected profile data remains. Anyone
        with access to the profile may open the vault during remembered access
        or when you choose <strong>No passphrase</strong>.
      </p>
      <aside>
        <strong>
          Keep your private vault key file separate from encrypted records.
        </strong>{" "}
        Anyone with both can read the vault, including saved authenticator
        secrets and software passkeys. A CSV export can expose passwords in
        plain text.
      </aside>
      <p>
        To <Link href="/next-release#restore">restore on a new browser</Link>,
        keep the original key file and access to a matching copy of the
        encrypted records. A wallet, a GitHub token or a local recovery code
        alone cannot replace the key. Keyvault cannot reconstruct a lost key or
        retrieve missing records for you.
      </p>

      <h2 id="privacy">Privacy and deletion</h2>
      <p>
        Your browser stores local data. Websites can read the credentials you
        fill into their forms. Other apps may access clipboard contents or
        downloaded files. Network services can receive connection information
        such as IP addresses, request times and transfer sizes. See the{" "}
        <a href={privacy}>extension privacy policy</a> for the data shared by
        each feature.
      </p>
      <p>
        In 0.7.0 and 0.5.0, logging out clears this browser profile’s local
        vault, including unsynced edits. Other devices, downloads and remote
        copies remain. Deleting a login can leave earlier revisions in
        repository history, backups and public transactions. Changing providers
        or resetting a wallet vault cannot erase past transactions. Manage
        repository access and tokens on GitHub. Contact your sync server
        operator about any copies it retains.
      </p>

      <h2 id="limits">Warranty and limitation of liability</h2>
      <p>
        To the extent permitted by applicable law, Keyvault is provided as is,
        without warranties. We cannot guarantee uninterrupted access, successful
        recovery, compatibility with every website or protection against every
        security threat. The interactive search times and electricity costs are
        educational estimates based on hypothetical assumptions. They do not
        guarantee a level of security or predict actual hardware performance.
      </p>
      <p>
        To the fullest extent permitted by applicable law, we and our officers,
        directors, employees, agents and affiliates are not liable for indirect,
        incidental, special, consequential or punitive damages arising from your
        use of Keyvault. Nothing here excludes liability or limits rights that
        applicable law protects from exclusion or limitation.
      </p>

      <h2 id="contact">Contact and revisions</h2>
      <p>
        Questions about these terms can go to{" "}
        <a href="mailto:lousydropout@gmail.com">lousydropout@gmail.com</a>.
        Never send passwords, tokens, recovery codes, private keys or vault
        files.
      </p>
      <p>
        First published February 18, 2024. The December 17, 2026 revision
        explains browser protection, GitHub and wallet storage, optional sync,
        fees, recovery and deletion.
      </p>
    </article>
  );
}
