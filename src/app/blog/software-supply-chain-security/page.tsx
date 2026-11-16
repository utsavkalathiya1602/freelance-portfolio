import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { getBlogPost } from "@/data/blog";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { ArticleToC } from "@/components/blog/ArticleToC";
import { ArticleChecklist } from "@/components/blog/ArticleChecklist";

const slug = "software-supply-chain-security";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "software supply chain security",
    "npm malicious packages",
    "SBOM explained",
    "dependency scanning JavaScript",
    "CI/CD pipeline security",
    "lockfile security",
    "Next.js security",
  ],
});

const toc = [
  { id: "quick-answer", label: "Quick answer" },
  { id: "what-is-supply-chain", label: "What software supply chain security means" },
  { id: "how-npm-attacks-work", label: "How npm attacks work" },
  { id: "ai-code-new-vector", label: "AI-generated code: a new supply chain vector" },
  { id: "defense-stack", label: "Your defense stack" },
  { id: "nextjs-checklist", label: "Next.js developer checklist" },
  { id: "faqs", label: "Frequently asked questions" },
];

const checklistItems = [
  {
    id: "lockfile-committed",
    label: "package-lock.json committed and used in CI with npm ci",
    detail: "Never use npm install in CI — use npm ci which requires exact lockfile match",
  },
  {
    id: "dependabot-enabled",
    label: "Dependabot or equivalent dependency scanning enabled",
    detail: "Enable in GitHub repository settings → Security → Dependabot",
  },
  {
    id: "socket-dev",
    label: "Socket.dev or similar behaviour-based scanning installed",
    detail: "Catches malicious packages before CVEs are assigned — goes beyond vulnerability databases",
  },
  {
    id: "sbom-generated",
    label: "SBOM generated as part of build process",
    detail: "Use Syft or Trivy to generate a CycloneDX or SPDX SBOM in your CI pipeline",
  },
  {
    id: "secrets-scan",
    label: "Secrets scanning enabled on repository",
    detail: "GitGuardian or GitHub Secret Scanning — catches accidental credential commits before they reach remote",
  },
  {
    id: "actions-pinned",
    label: "GitHub Actions pinned to commit SHAs, not floating tags",
    detail: "Replace @v3 with @a1b2c3d (the specific commit SHA) to prevent action hijacking",
  },
  {
    id: "ai-packages-verified",
    label: "Any AI-suggested package names verified before installation",
    detail: "Check npm registry, download count, last publish date, and GitHub repo before npm install",
  },
  {
    id: "audit-regularly",
    label: "npm audit run regularly and results reviewed",
    detail: "npm audit reports known vulnerabilities — treat high and critical severities as blockers",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Need a security-focused code review for your Next.js project?",
        text: "I review Next.js codebases for supply chain risks, exposed secrets, and dependency vulnerabilities — and fix what I find. Let\u2019s look at your project.",
      }}
    >
      <ArticleToC items={toc} />

      <h2 id="quick-answer">Quick answer</h2>
      <p>
        Your application is not just the code you write. It is every npm package you install, every transitive
        dependency those packages pull in, every CI/CD tool that touches your build, and every cloud credential
        stored in your environment. A single compromised package &mdash; installed by thousands of developers who
        all trusted it &mdash; can exfiltrate secrets, install malware, or silently modify your build output. The
        2021 <strong>event-stream incident</strong> (a popular npm package was compromised to steal cryptocurrency
        from a specific target), the 2022 <strong>node-ipc protestware</strong>, and ongoing typosquatting attacks
        make this a real, documented threat &mdash; not a theoretical one.
      </p>

      <h2 id="what-is-supply-chain">What software supply chain security means</h2>
      <p>Your software supply chain is everything that goes into building and running your application:</p>
      <ul>
        <li>Your own source code (the part you control directly)</li>
        <li>
          Open-source packages from npm, PyPI, and similar registries (the part you trust but do not fully
          control)
        </li>
        <li>Build tools: compilers, bundlers, test runners, linters</li>
        <li>CI/CD infrastructure: GitHub Actions workflows, deployment scripts</li>
        <li>Cloud credentials and secrets stored in environment variables</li>
        <li>Third-party services connected to your application</li>
      </ul>
      <p>
        The attack surface is large. A sophisticated attacker does not need to compromise your code directly
        &mdash; they can compromise one of the hundreds of packages your project depends on, most of which you
        have never read.
      </p>
      <p>
        <strong>The numbers matter:</strong> A typical Next.js project has approximately 1,000+ dependencies when
        you count transitive dependencies. You wrote or reviewed perhaps 20 of those. The rest are trusted
        implicitly.
      </p>
      <p>
        The analogy: imagine a restaurant where you personally cook the main dishes, but 1,000 different suppliers
        deliver ingredients and you inspect none of them. That is the state of most JavaScript projects.
      </p>

      <h2 id="how-npm-attacks-work">How npm attacks work</h2>

      <h3>Typosquatting</h3>
      <p>
        Attackers publish packages with names nearly identical to popular ones. Examples:{" "}
        <code>lodahs</code> instead of <code>lodash</code>, <code>crossenv</code> instead of{" "}
        <code>cross-env</code>, <code>momnet</code> instead of <code>moment</code>. A developer mistyping a
        package name during <code>npm install</code> installs the malicious version. The malicious package
        typically steals environment variables &mdash; which contain API keys, database credentials, and cloud
        access tokens.
      </p>

      <h3>Dependency confusion</h3>
      <p>
        When a company uses private npm packages with internal names, an attacker can publish a public package
        with the same name but a higher version number. npm may resolve to the public attacker-controlled package
        instead of the private internal one. This technique was famously demonstrated by researcher{" "}
        <strong>Alex Birsan</strong> in 2021, affecting several large tech companies.
      </p>

      <h3>Compromised maintainer accounts</h3>
      <p>
        Many npm packages are maintained by individuals with simple passwords and no MFA. When an attacker
        compromises a maintainer&apos;s account, they can push a malicious update that is automatically installed
        by all projects that do not pin exact versions. The package appears legitimate (same name, same
        maintainer) but the new version contains malicious code.
      </p>

      <h3>Legitimate packages turned malicious</h3>
      <p>
        Sometimes a maintainer sells or transfers their package to a new owner who then adds malicious code, or a
        maintainer themselves becomes hostile (as with the <strong>node-ipc/peacenotwar incident</strong>). Users
        who trusted the package for years suddenly run malicious code.
      </p>

      <h2 id="ai-code-new-vector">AI-generated code: a new supply chain vector</h2>
      <p>
        Thoughtworks&apos; Technology Radar specifically highlighted this in 2025: AI coding agents introduce a
        new supply chain risk. When an AI agent generates code or suggests package installations, it may:
      </p>
      <ul>
        <li>
          Recommend packages that no longer exist &mdash; attackers register those names as real packages
          (hallucinated package attacks, also called <strong>&ldquo;package hallucination&rdquo;</strong> attacks)
        </li>
        <li>Generate code with subtle vulnerabilities baked in</li>
        <li>
          Pull in packages from its training data that may have been compromised since training
        </li>
      </ul>
      <p>
        This is documented behaviour: AI models have been shown to suggest npm package names that do not exist,
        and attackers monitor for these suggestions and register them. If a developer installs a
        &ldquo;hallucinated&rdquo; package, they install attacker-controlled code.
      </p>
      <p>
        <strong>Practical implication:</strong> treat AI-suggested package names with the same scepticism you
        would apply to any unknown package. Verify they exist, have genuine community adoption, and have recent
        activity before installing. For more on how AI agent tool chains can introduce security risks, see{" "}
        <Link href="/blog/mcp-server-security-risks">MCP server security risks</Link>.
      </p>

      <h2 id="defense-stack">Your defense stack</h2>

      <h3>Lockfiles as immutable contracts</h3>
      <p>
        Always commit your <code>package-lock.json</code> or <code>yarn.lock</code>. Use{" "}
        <code>npm ci</code> instead of <code>npm install</code> in CI/CD &mdash; <code>npm ci</code> requires an
        exact lockfile match and fails if anything differs. This prevents silent dependency changes between
        builds.
      </p>

      <h3>Dependency scanning</h3>
      <ul>
        <li>
          <strong>Dependabot</strong> (built into GitHub) &mdash; automatically opens PRs when known
          vulnerabilities are found in your dependencies. Free and easy to enable.
        </li>
        <li>
          <strong>Socket.dev</strong> &mdash; goes beyond CVE matching. Analyses package behaviour: does this
          package make unexpected network requests? Does it access the filesystem in unusual ways? Particularly
          good at catching new malicious packages before CVEs are assigned.
        </li>
        <li>
          <strong>Snyk</strong> &mdash; vulnerability scanning with fix suggestions. Has a free tier for
          open-source projects. Checkmarx offers similar capabilities with strong enterprise support.
        </li>
      </ul>

      <h3>Software Bills of Materials (SBOMs)</h3>
      <p>
        An SBOM is a complete inventory of every component in your software &mdash; your own code, every
        dependency, and every transitive dependency. Think of it as a nutrition label for software. The{" "}
        <strong>Thoughtworks Technology Radar</strong> designated SBOM generation a &ldquo;sensible default&rdquo;
        in 2025 &mdash; meaning every project should generate one as standard practice. OWASP also recommends
        SBOMs as part of its Software Component Verification Standard.
      </p>
      <p>Tools to generate SBOMs:</p>
      <ul>
        <li>
          <strong>Syft</strong> (Anchore) &mdash; generates CycloneDX or SPDX format SBOMs from npm projects,
          containers, and more
        </li>
        <li>
          <strong>Trivy</strong> &mdash; combines vulnerability scanning with SBOM generation
        </li>
      </ul>
      <p>
        Both can be run in CI/CD pipelines as a standard build step. When a critical vulnerability like Log4Shell
        is disclosed, an SBOM lets you immediately determine whether your application is affected &mdash; instead
        of manually auditing hundreds of dependencies.
      </p>

      <h3>Secrets scanning</h3>
      <p>
        Environment variables containing API keys, database credentials, and cloud tokens are the primary target
        of supply chain attacks. Prevent secrets from being committed to code:
      </p>
      <ul>
        <li>
          <strong>GitGuardian</strong> &mdash; scans commits and PRs for accidentally committed secrets. Used by
          thousands of engineering teams and reports that secrets-in-code incidents are alarmingly common.
        </li>
        <li>
          <strong>Gitleaks</strong> &mdash; open-source alternative you can run locally and in CI
        </li>
        <li>
          <strong>GitHub Secret Scanning</strong> &mdash; built into GitHub, free for public repos
        </li>
      </ul>

      <h3>CI/CD pipeline hardening</h3>
      <p>
        Your GitHub Actions workflows are code. They can be compromised too:
      </p>
      <ul>
        <li>
          Pin GitHub Actions to specific commit SHAs, not floating version tags (<code>@v3</code> can be changed
          by the action&apos;s author &mdash; <code>@a1b2c3d</code> cannot)
        </li>
        <li>
          Limit workflow permissions to minimum necessary (most workflows only need{" "}
          <code>contents: read</code>)
        </li>
        <li>Do not store secrets in workflow logs</li>
        <li>Review third-party Actions before using them</li>
      </ul>

      <h2 id="nextjs-checklist">Next.js developer checklist</h2>
      <ArticleChecklist
        title="Next.js Software Supply Chain Security Checklist"
        items={checklistItems}
      />

      <h2 id="faqs">Frequently asked questions</h2>

      <h3>What is a software supply chain attack?</h3>
      <p>
        A software supply chain attack targets the tools, services, and components your application depends on
        rather than your application directly. The attacker compromises something upstream &mdash; an npm package,
        a build tool, a CI/CD provider &mdash; so that malicious code runs inside what appears to be a legitimate
        build. The 2020 SolarWinds attack is the most high-profile example; in the JavaScript ecosystem, the
        event-stream and node-ipc incidents are well-documented cases.
      </p>

      <h3>How do malicious npm packages get installed without my knowledge?</h3>
      <p>
        Several ways: you mistype a package name (typosquatting), a package you already depend on is updated by a
        compromised maintainer account, a transitive dependency several layers deep is replaced, or &mdash;
        increasingly &mdash; an AI coding tool suggests a package name that an attacker has pre-registered. In
        most cases, <code>npm install</code> gives no warning because the package appears structurally normal.
        Behaviour-based tools like Socket.dev catch these cases by analysing what the code actually does, not just
        whether it has a known CVE.
      </p>

      <h3>What is an SBOM and why should developers care?</h3>
      <p>
        A Software Bill of Materials (SBOM) is a machine-readable inventory of every component in your software,
        including all direct and transitive dependencies with their exact versions and licenses. When a new
        vulnerability is disclosed, an SBOM lets you query your inventory instantly instead of manually checking
        every dependency. The US Executive Order on Cybersecurity (EO 14028) mandated SBOMs for software sold to
        the federal government; the Thoughtworks Technology Radar recommends them as a sensible default for all
        projects.
      </p>

      <h3>How do I know if a package is safe to install?</h3>
      <p>
        No single check guarantees safety, but a practical process: verify the package exists on the official npm
        registry with the exact name you intend to install; check its weekly download count (very low numbers on
        a package claiming popularity is a red flag); review the last publish date and whether the GitHub
        repository is active; read the package&apos;s <code>package.json</code>{" "}
        <code>scripts</code> field for suspicious <code>postinstall</code> hooks; and run{" "}
        <code>npm audit</code> after installing. Socket.dev provides a browser extension that shows risk signals
        directly on npm package pages.
      </p>

      <h3>Can AI coding tools introduce supply chain risks?</h3>
      <p>
        Yes. AI models can suggest npm package names that do not exist or no longer exist, and attackers
        proactively register those names. This is called a package hallucination attack and was documented by
        researchers in 2023 and subsequently confirmed in real-world attacks. The Thoughtworks Technology Radar
        flagged this in 2025 as an emerging risk specific to AI-assisted development. Always verify any
        AI-suggested package name against the npm registry before running <code>npm install</code>.
      </p>

      <h3>What is the difference between npm audit and a full supply chain scan?</h3>
      <p>
        <code>npm audit</code> checks your installed packages against the GitHub Advisory Database for known,
        already-disclosed vulnerabilities (CVEs). It is a valuable and free first step. A full supply chain scan
        &mdash; using tools like Socket.dev, Snyk, or Checkmarx &mdash; goes further: it analyses package
        behaviour (network calls, filesystem access, obfuscated code), checks maintainer account security signals,
        flags newly published packages with unusual patterns, and can catch malicious packages before any CVE is
        assigned. The gap between a package being compromised and a CVE being filed can be days or weeks; during
        that window, <code>npm audit</code> alone offers no protection.
      </p>
    </ArticleLayout>
  );
}
