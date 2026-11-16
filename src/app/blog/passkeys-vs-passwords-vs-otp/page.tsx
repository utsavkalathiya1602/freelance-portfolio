import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { getBlogPost } from "@/data/blog";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { ArticleToC } from "@/components/blog/ArticleToC";
import { ComparisonTable } from "@/components/blog/ArticleWidgets";
import { ArticleChecklist } from "@/components/blog/ArticleChecklist";

const slug = "passkeys-vs-passwords-vs-otp";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "passkeys vs passwords vs OTP",
    "are passkeys safer than passwords",
    "FIDO2 WebAuthn explained",
    "phishing resistant authentication",
    "why SMS OTP is insecure",
    "passkeys for websites",
    "Adversary in the Middle phishing",
    "modern user authentication",
  ],
});

const toc = [
  { id: "quick-answer", label: "Quick answer" },
  { id: "how-passwords-fail", label: "Why passwords and OTPs are broken" },
  { id: "how-passkeys-work", label: "How passkeys work: cryptographic authentication" },
  { id: "phishing-origin-binding", label: "The secret weapon: origin binding" },
  { id: "three-way-comparison", label: "Head-to-head security comparison" },
  { id: "synced-vs-device-bound", label: "Synced passkeys vs hardware security keys" },
  { id: "website-implementation", label: "How websites should implement passkeys" },
  { id: "deployment-checklist", label: "Authentication deployment checklist" },
  { id: "faqs", label: "Frequently asked questions" },
];

const authComparisonRows = [
  {
    label: "Underlying Credential",
    a: "Shared secret string stored (hashed) on a remote server",
    b: "Temporary shared code relayed via SMS or TOTP authenticator app",
    c: "Asymmetric cryptographic key pair (Private key on device, Public on server)",
  },
  {
    label: "Phishing Resistance",
    a: "None. Users easily enter passwords on lookalike fake websites",
    b: "Vulnerable to real-time AiTM (Adversary-in-the-Middle) phishing proxy kits",
    c: "Absolute / Built-in. Hardware cryptographic origin binding prevents fake-site use",
  },
  {
    label: "Server Database Breach Risk",
    a: "Catastrophic. Leaked database hashes can be brute-forced or credential-stuffed",
    b: "Moderate. If paired with leaked passwords, secondary factor can be bypassed",
    c: "Zero risk. Server stores only public keys, which cannot be used to forge logins",
  },
  {
    label: "Human Error Vulnerability",
    a: "High. Weak passwords, password reuse, written notes, social engineering",
    b: "High. Social engineering scams, MFA push prompt fatigue, SIM swapping",
    c: "Minimal. Requires local physical interaction (fingerprint, Face ID, or PIN)",
  },
  {
    label: "User Experience Friction",
    a: "High. Remembering, typing, and regularly resetting complex passwords",
    b: "Moderate. Switching apps to copy/paste 6-digit codes or waiting for SMS",
    c: "Near zero. Instant biometric tap using phone or laptop sensor",
  },
];

const implementationChecklist = [
  {
    id: "webauthn-api",
    label: "Deploy standard W3C WebAuthn APIs",
    detail: "Use modern authentication libraries (@simplewebauthn, Auth0, Clerk) that support native browser WebAuthn ceremonies.",
  },
  {
    id: "hybrid-onboarding",
    label: "Support progressive passkey enrollment",
    detail: "Do not force passkeys immediately on day one; invite existing users to upgrade their login method during active sessions.",
  },
  {
    id: "multi-device-sync",
    label: "Support synced passkeys (iCloud, Google, 1Password)",
    detail: "Allow cloud-synchronized credentials so non-technical users do not lose access when upgrading to a new phone.",
  },
  {
    id: "backup-recovery",
    label: "Establish robust, non-SMS recovery channels",
    detail: "Provide cryptographically verified email magic links or backup recovery codes for account recovery rather than vulnerable SMS texts.",
  },
  {
    id: "phish-audit",
    label: "Audit admin and internal tool access for FIDO2 compliance",
    detail: "Mandate hardware-bound passkeys (e.g. YubiKeys) for corporate employees with sensitive database or production deployment access.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Upgrading your website's login and user security?",
        text: "I help web applications implement modern, passwordless authentication with FIDO2 passkeys, secure sessions, and clean user onboarding. Let's discuss your setup.",
      }}
    >
      <ArticleToC items={toc} />

      <h2 id="quick-answer">Quick answer</h2>
      <p>
        <strong>Passkeys (powered by FIDO2 / WebAuthn) are definitively the most secure login method
        available today.</strong>
      </p>
      <p>
        Traditional <strong>passwords</strong> rely on shared secrets that can be guessed, stolen in
        server breaches, or phished on fake websites. <strong>One-Time Passwords (OTPs)</strong> &mdash;
        whether delivered via SMS or authenticator apps (TOTP) &mdash; provide an extra layer of
        defence, but are still vulnerable to SIM swapping and modern Adversary-in-the-Middle (AiTM)
        phishing proxies that intercept temporary codes in real time.
      </p>
      <p>
        Passkeys eliminate passwords entirely by using <strong>asymmetric cryptography</strong> bound
        directly to your website&apos;s exact domain. Even if a user is completely fooled by a convincing
        fake website, their device will refuse to release the credential.
      </p>

      <h2 id="how-passwords-fail">Why passwords and OTPs are broken</h2>
      <p>
        For decades, digital authentication was built around shared secrets: you memorize a password,
        the website stores a cryptographic hash of it, and whenever you type the secret correctly, you
        are granted access.
      </p>
      <p>
        This architecture suffers from fatal structural flaws:
      </p>
      <ul>
        <li>
          <strong>Credential stuffing and password reuse:</strong> Users reuse passwords across
          multiple sites. When an obscure blog suffers a breach, automated botnets test those leaked
          email/password combinations across banking, shopping, and SaaS portals within hours.
        </li>
        <li>
          <strong>The vulnerability of SMS OTP:</strong> Sending temporary codes over cellular networks
          is notoriously weak. Attackers can execute SIM swap fraud (tricking a telecom provider into
          transferring your mobile number to an attacker&apos;s SIM card) or intercept unencrypted SMS
          traffic over legacy telecom routing protocols (SS7).
        </li>
        <li>
          <strong>The death blow: Adversary-in-the-Middle (AiTM) phishing:</strong> Many businesses
          believe that authenticator apps (TOTP codes from Google Authenticator or Microsoft Authenticator)
          make them immune to phishing. This is no longer true. Attackers deploy automated proxy kits
          (like Evilginx) that sit invisibly between the user and the real login portal. When the user
          types their TOTP code into the fake portal, the proxy immediately forwards it to the real site,
          steals the authenticated session cookie, and bypasses MFA completely.
        </li>
      </ul>

      <h2 id="how-passkeys-work">How passkeys work: cryptographic authentication</h2>
      <p>
        Created by the FIDO Alliance (in collaboration with Apple, Google, and Microsoft) and
        standardized by the W3C as <strong>WebAuthn</strong>, passkeys replace shared secrets with
        public-key cryptography:
      </p>
      <ol>
        <li>
          <strong>Registration:</strong> When you create an account, your device generates a unique
          cryptographic key pair. The <em>public key</em> is sent to the website&apos;s server. The
          <em>private key</em> never leaves your device and is locked securely inside its hardware
          Secure Enclave.
        </li>
        <li>
          <strong>Login:</strong> When you return to log in, the website sends a cryptographic puzzle
          (a challenge).
        </li>
        <li>
          <strong>Local verification:</strong> You unlock your device locally using Face ID, Touch ID,
          Windows Hello, or your device PIN. Your device signs the challenge with the private key and
          sends only the mathematical signature back to the server.
        </li>
        <li>
          <strong>Verification:</strong> The server uses the stored public key to verify the signature.
          If valid, you are logged in.
        </li>
      </ol>
      <p>
        Because the server holds only public keys, a massive database breach at the website compromises
        nothing &mdash; an attacker cannot use public keys to log into accounts.
      </p>

      <h2 id="phishing-origin-binding">The secret weapon: origin binding</h2>
      <p>
        The definitive security breakthrough of passkeys is <strong>origin binding</strong>.
      </p>
      <p>
        When your browser executes a passkey ceremony, the underlying operating system checks the exact
        cryptographic domain name in the address bar.
      </p>
      <p>
        Imagine an attacker creates an identical replica of your bank&apos;s website at{" "}
        <code>b&aacute;nk.com</code> instead of <code>bank.com</code>.
      </p>
      <ul>
        <li>
          If you use a <strong>password or OTP</strong>, you will type your credentials into the fake
          site, handing them over to the attacker.
        </li>
        <li>
          If you use a <strong>passkey</strong>, your browser recognizes that the domain in the address
          bar does not match the origin stored in the passkey. The device simply <em>refuses to offer
          or sign the credential</em>. There is no password to type, no code to copy, and no prompt to
          accidentally confirm. Phishing is neutralized by mathematics.
        </li>
      </ul>

      <h2 id="three-way-comparison">Head-to-head security comparison</h2>
      <div className="my-8 overflow-hidden rounded-2xl border border-line">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[580px] border-collapse text-sm">
            <thead>
              <tr className="bg-ink">
                <th className="px-5 py-3.5 text-left font-semibold text-white">Security Dimension</th>
                <th className="px-5 py-3.5 text-left font-semibold text-lime">Passwords</th>
                <th className="px-5 py-3.5 text-left font-semibold text-lime">SMS / TOTP OTP</th>
                <th className="px-5 py-3.5 text-left font-semibold text-lime">Passkeys (FIDO2)</th>
              </tr>
            </thead>
            <tbody>
              {authComparisonRows.map((row, i) => (
                <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-stone/50"}>
                  <td className="px-5 py-3 font-medium text-ink">{row.label}</td>
                  <td className="px-5 py-3 text-muted">{row.a}</td>
                  <td className="px-5 py-3 text-muted">{row.b}</td>
                  <td className="px-5 py-3 text-muted">{row.c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <h2 id="synced-vs-device-bound">Synced passkeys vs hardware security keys</h2>
      <p>
        Passkeys exist in two primary implementations:
      </p>

      <h3>1. Synced passkeys (Multi-device passkeys)</h3>
      <p>
        Mainstream consumer passkeys are backed up and synchronized across your personal devices via
        end-to-end encrypted cloud keychains &mdash; such as Apple iCloud Keychain, Google Password
        Manager, or 1Password. If you buy a new iPhone, your passkeys sync automatically. This offers
        the ideal balance of consumer convenience and phishing resistance for 99% of web applications.
      </p>

      <h3>2. Device-bound passkeys (Hardware security keys)</h3>
      <p>
        For enterprise administrators, DevOps engineers, and high-risk environments, device-bound
        passkeys reside on physical hardware tokens like <strong>YubiKeys</strong>. The private key
        is physically locked to the hardware silicon and cannot be exported or synced to the cloud.
        Even if an attacker gains full access to your laptop&apos;s operating system, the key cannot
        be extracted without physical possession of the USB key.
      </p>

      <h2 id="website-implementation">How websites should implement passkeys</h2>
      <p>
        If you run an e-commerce store, SaaS platform, or business website, transitioning to passkeys
        dramatically increases conversion rates by reducing checkout login drop-offs while slashing
        account takeover fraud.
      </p>
      <p>
        Best practices for implementation:
      </p>
      <ul>
        <li>
          <strong>Support autofill UI (Conditional UI):</strong> When a user clicks your email input
          field, modern browsers display their saved passkey directly inside the dropdown. A single
          fingerprint tap logs them in.
        </li>
        <li>
          <strong>Offer passkeys as a progressive upgrade:</strong> Let users log in with their existing
          method, then display a clean prompt: &ldquo;Save time next time &mdash; enable fingerprint or
          face login.&rdquo;
        </li>
        <li>
          <strong>Provide non-SMS recovery fallbacks:</strong> If a user loses all their devices, allow
          account recovery via verified email magic links with cryptographic session timeouts rather
          than relying on vulnerable SMS messages.
        </li>
      </ul>

      <h2 id="deployment-checklist">Authentication deployment checklist</h2>
      <ArticleChecklist
        title="Modern Authentication Hardening Checklist"
        items={implementationChecklist}
      />

      <h2 id="faqs">Frequently asked questions</h2>

      <h3>Does my website store my fingerprint or Face ID data?</h3>
      <p>
        No. Websites never receive, see, or store your biometric data. Your biometric scan (Face ID or
        fingerprint) stays entirely local to your device&apos;s hardware Secure Enclave. It is merely the
        local physical gesture you use to authorize your device to sign the cryptographic challenge.
      </p>

      <h3>What happens if I lose my phone containing my passkeys?</h3>
      <p>
        If you use cloud-synced passkeys (through Apple, Google, or password managers), logging into your
        account on a new device with your master cloud credentials automatically restores all your
        passkeys. For websites using standalone keys, legitimate recovery is handled through verified
        email confirmation or recovery emergency codes issued during onboarding.
      </p>

      <h3>Can passkeys be hacked or stolen?</h3>
      <p>
        Passkeys cannot be intercepted via phishing sites, stolen from website databases, or guessed
        through brute force. The only theoretical compromise vector is if an attacker gains physical
        possession of your unlocked device along with your device passcode, or if your master cloud
        account (e.g. Apple ID or Google Account) is compromised without multi-factor authentication.
      </p>

      <p>
        To learn how passkeys integrate into broader identity frameworks, read our guide on{" "}
        <Link href="/blog/digital-identity-verification-explained">
          digital identity verification, KYC, and biometrics
        </Link>
        {" "}or discover how to protect your codebases in{" "}
        <Link href="/blog/software-supply-chain-security">
          software supply chain security for developers
        </Link>
        .
      </p>
    </ArticleLayout>
  );
}
