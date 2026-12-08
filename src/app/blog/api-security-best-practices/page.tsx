import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { getBlogPost } from "@/data/blog";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { ArticleToC } from "@/components/blog/ArticleToC";
import { ComparisonTable } from "@/components/blog/ArticleWidgets";
import { ArticleChecklist } from "@/components/blog/ArticleChecklist";

const slug = "api-security-best-practices";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "API security best practices",
    "REST API security",
    "OWASP API Security Top 10",
    "API authentication best practices",
    "prevent BOLA API",
    "rate limiting API",
    "API security checklist 2026",
    "web application security",
  ],
});

const toc = [
  { id: "quick-answer", label: "Quick answer" },
  { id: "threat-landscape", label: "Why APIs are the primary target for modern attacks" },
  { id: "owasp-context", label: "The OWASP API Security Top 10 context" },
  { id: "twelve-best-practices", label: "12 essential API security best practices" },
  { id: "auth-protocols-compared", label: "API authentication mechanisms compared" },
  { id: "bola-code-example", label: "Code implementation: Mitigating BOLA in Next.js" },
  { id: "security-checklist", label: "12-point API security hardening checklist" },
  { id: "faqs", label: "Frequently asked questions" },
  { id: "conclusion", label: "Conclusion: Zero-Trust API architecture" },
];

const authComparisonRows = [
  {
    label: "API Keys (Header Tokens)",
    a: "Static string identifier; highly vulnerable if exposed in frontend JavaScript bundles",
    b: "Server-to-server developer integrations with strict IP whitelisting and rate limits",
  },
  {
    label: "JSON Web Tokens (JWT)",
    a: "Stateless, cryptographically signed payload; requires short expiration to prevent replay",
    b: "Single Page Applications (SPAs) and mobile client sessions paired with HTTP-only cookies",
  },
  {
    label: "OAuth 2.0 + OIDC",
    a: "Delegated token-based authorization framework; complex setup but industry standard",
    b: "Multi-party platforms, developer integrations, and enterprise single sign-on (SSO)",
  },
  {
    label: "Mutual TLS (mTLS)",
    a: "Bi-directional cryptographic certificate validation between both client and server",
    b: "High-security banking APIs, microservice backbones, and zero-trust internal service meshes",
  },
];

const checklistItems = [
  {
    id: "tenant-scoping",
    label: "Every database query enforces tenant/user ownership",
    detail: "Mitigate BOLA by querying records using both the requested object ID and the authenticated user's organizationId.",
  },
  {
    id: "short-lived-jwt",
    label: "JWTs expire within 15 minutes with asymmetric signing",
    detail: "Sign tokens using asymmetric algorithms (RS256 or EdDSA) rather than symmetric shared secrets, and maintain a refresh token rotation store.",
  },
  {
    id: "multi-tier-rate-limit",
    label: "Multi-tiered rate limiting active at edge and application",
    detail: "Throttle requests by IP address, user ID, and API key using Redis token bucket algorithms across public and authenticated routes.",
  },
  {
    id: "runtime-schema-validation",
    label: "Runtime input schema validation (Zod, Joi, JSON Schema)",
    detail: "Strictly validate types, string lengths, and nested depths before passing request parameters to business logic.",
  },
  {
    id: "cors-whitelist",
    label: "Strict CORS origin whitelist configured",
    detail: "Never use wildcard (*) origins on authenticated routes that accept cookies or authorization headers.",
  },
  {
    id: "mass-assignment-guard",
    label: "Mass assignment prevented via explicit DTO mapping",
    detail: "Never pass raw request bodies directly to database updates; explicitly whitelist editable columns.",
  },
  {
    id: "tls-hsts",
    label: "TLS 1.3 enforced with strict HSTS headers",
    detail: "Block all plaintext HTTP requests and mandate HTTP Strict Transport Security to prevent SSL-stripping attacks.",
  },
  {
    id: "response-sanitization",
    label: "Response payloads scrubbed of sensitive internal columns",
    detail: "Filter outgoing models to exclude password hashes, internal database primary keys, and third-party customer tokens.",
  },
  {
    id: "hashed-api-keys",
    label: "API keys stored as SHA-256 hashes in database",
    detail: "Treat API keys like passwords: store only cryptographic hashes so a database leak does not expose valid caller credentials.",
  },
  {
    id: "ssrf-protection",
    label: "Outgoing webhook requests guarded against SSRF",
    detail: "Validate user-provided URLs against internal RFC 1918 private IP ranges and cloud metadata endpoints (169.254.169.254).",
  },
  {
    id: "audit-logging",
    label: "Structured audit logs without sensitive data leaks",
    detail: "Log failed logins, authorization rejections, and abnormal spikes without writing bearer tokens or plaintext passwords to log files.",
  },
  {
    id: "shadow-api-audit",
    label: "Deprecated API versions formally decommissioned",
    detail: "Scan repositories to ensure unmaintained legacy endpoints (e.g. /api/v1) are not left running without security patches.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Need a Node.js backend or REST API built?",
        text: "I build REST APIs with Node.js and Express.js, with JWT or Google OAuth login and input validation. Tell me what your application needs to do.",
      }}
    >
      <ArticleToC items={toc} />

      <h2 id="quick-answer">Quick answer</h2>
      <p>
        Securing modern web APIs requires adopting a <strong>Zero-Trust architecture</strong>: assuming
        that all network traffic is potentially adversarial and that network firewalls alone are
        insufficient.
      </p>
      <p>
        Robust API security demands five core technical controls:
      </p>
      <ol>
        <li>
          <strong>Enforcing object-level authorization on every database query</strong> to eradicate
          Broken Object Level Authorization (BOLA).
        </li>
        <li>
          <strong>Validating identity through short-lived asymmetric tokens (JWTs)</strong> paired with
          revocable refresh mechanisms.
        </li>
        <li>
          <strong>Applying multi-tiered rate limiting</strong> at both the edge (WAF) and application
          layer (Redis token bucket).
        </li>
        <li>
          <strong>Strictly validating incoming payload schemas</strong> using runtime libraries (like Zod)
          to eliminate mass assignment and injection exploits.
        </li>
        <li>
          <strong>Scrubbing outgoing responses</strong> through Data Transfer Objects (DTOs) so internal
          identifiers, database columns, and secrets are never leaked.
        </li>
      </ol>

      <h2 id="threat-landscape">Why APIs are the primary target for modern attacks</h2>
      <p>
        Over the past decade, web software architecture fundamentally shifted from monolithic,
        server-rendered web applications to decoupled architectures: Single Page Applications (SPAs)
        built in React or Vue, native mobile apps, and microservices communicating across REST and
        GraphQL endpoints.
      </p>
      <p>
        While this architecture enables rapid engineering velocity, it exposes the underlying business
        logic and database models directly to the public internet. Attackers no longer need to execute
        complex cross-site scripting (XSS) attacks or reverse-engineer browser UI elements; they simply
        inspect the browser network tab, capture raw JSON endpoints, and issue automated, scripted HTTP
        requests directly against your backend application.
      </p>
      <p>
        Industry telemetry from Cloudflare and Akamai indicates that <strong>over 60% of all global web
        traffic consists of API calls</strong>, and attacks targeting API vulnerabilities have risen by
        over 300% in recent years. Securing these programmatic interfaces is not an optional post-launch
        consideration; it is a fundamental architectural requirement.
      </p>

      <h2 id="owasp-context">The OWASP API Security Top 10 context</h2>
      <p>
        The Open Worldwide Application Security Project (OWASP) maintains a dedicated API Security Top
        10 standard. This framework highlights that modern API vulnerabilities differ significantly from
        traditional web vulnerabilities:
      </p>
      <ul>
        <li>
          Traditional attacks targeted syntax flaws: SQL injection, buffer overflows, and Cross-Site
          Scripting (XSS).
        </li>
        <li>
          Modern API attacks target <strong>flawed business logic and broken authorization</strong>:
          exploiting the fact that an authenticated user can read or modify another user&apos;s private
          records simply by altering an identifier in a URL or JSON payload.
        </li>
      </ul>
      <p>
        Understanding this distinction is critical: standard Web Application Firewalls (WAFs) inspect
        syntax and SQL keywords, but they cannot tell whether User A is authorized to view User B&apos;s
        invoice when the request payload is syntactically valid JSON. That protection must be built into
        your application code.
      </p>

      <h2 id="twelve-best-practices">12 essential API security best practices</h2>

      <h3>1. Implement strict object-level authorization (Preventing BOLA / IDOR)</h3>
      <p>
        Broken Object Level Authorization (BOLA) remains the most critical vulnerability affecting web
        APIs. Consider an endpoint like:
      </p>
      <pre className="my-4 rounded-xl border border-line bg-stone/50 p-4 font-mono text-sm text-ink overflow-x-auto">
        GET /api/v1/invoices/1042
      </pre>
      <p>
        A vulnerable application verifies that the caller is logged in, and then immediately runs{" "}
        <code>SELECT * FROM invoices WHERE id = 1042</code>. An attacker can simply script an automated
        loop incrementing the ID parameter from 1 to 10,000 to download every customer invoice in your
        database.
      </p>
      <p>
        <strong>The fix:</strong> Every database query must scope the lookup by the authenticated
        user&apos;s organization or account identifier:
      </p>
      <pre className="my-4 rounded-xl border border-line bg-stone/50 p-4 font-mono text-sm text-ink overflow-x-auto">
        SELECT * FROM invoices WHERE id = 1042 AND organization_id = :authenticated_user_org_id
      </pre>
      <p>
        If the record exists but belongs to another organization, return an HTTP <code>404 Not Found</code>{" "}
        rather than a <code>403 Forbidden</code>. Returning a 403 confirms to an attacker that the resource
        ID exists, encouraging them to continue probing.
      </p>

      <h3>2. Enforce cryptographic token validation with short-lived JWTs</h3>
      <p>
        Stateless JSON Web Tokens (JWTs) are popular for API authentication, but they introduce serious
        security vulnerabilities when configured improperly:
      </p>
      <ul>
        <li>
          <strong>Never use symmetric secret keys for multi-service environments:</strong> If multiple
          services share a symmetric HMAC secret, any service with verification rights can forge valid
          tokens. Use asymmetric public/private key pairs (such as RS256 or Ed25519). The authentication
          server signs tokens with the private key; APIs verify them using the public key.
        </li>
        <li>
          <strong>Keep expiration lifetimes extremely short:</strong> Set access token lifespans to
          between 10 and 15 minutes. Pair them with secure, HTTP-only refresh tokens stored in a database
          registry so that access can be revoked immediately if a compromised session is detected.
        </li>
      </ul>

      <h3>3. Apply multi-tiered rate limiting and token bucket throttling</h3>
      <p>
        Rate limiting is your primary defense against automated brute-force attacks, credential
        stuffing, and denial-of-service (DoS) attempts.
      </p>
      <p>
        Implement rate limiting across multiple operational layers:
      </p>
      <ul>
        <li>
          <strong>Edge rate limiting:</strong> Use Cloudflare or AWS WAF to drop excessive traffic spikes
          from suspicious IP subnets before requests hit your origin web servers.
        </li>
        <li>
          <strong>Application-layer rate limiting:</strong> Implement a Redis-backed token bucket
          algorithm to throttle requests per authenticated user ID and API key. Apply aggressive limits
          to sensitive endpoints (e.g. 5 requests per minute on <code>/api/auth/login</code>) while allowing
          higher thresholds on read-only public endpoints.
        </li>
      </ul>

      <h3>4. Validate and sanitize all incoming payload schemas rigorously</h3>
      <p>
        Never assume client payloads match your expected data types. Use runtime schema validation
        libraries (such as Zod, Joi, or Yup) to validate incoming request bodies, query strings, and
        route parameters before executing application logic:
      </p>
      <ul>
        <li>Enforce strict string length limits to prevent memory exhaustion attacks.</li>
        <li>Reject unexpected fields by enabling strict schema parsing (e.g. <code>zod.strict()</code>).</li>
        <li>Disallow deeply nested JSON objects that can cause JSON parser denial-of-service.</li>
      </ul>

      <h3>5. Implement robust Cross-Origin Resource Sharing (CORS) policies</h3>
      <p>
        CORS is a browser security mechanism that restricts how web pages running on one domain interact
        with APIs on another domain.
      </p>
      <p>
        Avoid setting <code>Access-Control-Allow-Origin: *</code> on authenticated API routes. Wildcard
        origins should be reserved exclusively for public, unauthenticated read-only APIs. For private or
        commercial APIs, maintain an explicit whitelist of trusted client origins, and reject wildcard
        configurations whenever credentials (cookies or authorization headers) are allowed.
      </p>

      <h3>6. Eliminate mass assignment vulnerabilities with strict DTO mapping</h3>
      <p>
        Mass assignment occurs when client payloads are passed directly into database persistence
        methods:
      </p>
      <pre className="my-4 rounded-xl border border-line bg-stone/50 p-4 font-mono text-sm text-ink overflow-x-auto">
        {"// VULNERABLE PATTERN: await User.update(userId, req.body);"}
      </pre>
      <p>
        If an attacker adds <code>&#123;&quot;role&quot;: &quot;admin&quot;, &quot;isVerified&quot;: true&#125;</code>{" "}
        to their profile update payload, a vulnerable ORM will happily persist those columns to the
        database.
      </p>
      <p>
        <strong>The fix:</strong> Use explicit Data Transfer Objects (DTOs) to map only permitted
        fields:
      </p>
      <pre className="my-4 rounded-xl border border-line bg-stone/50 p-4 font-mono text-sm text-ink overflow-x-auto">
        const &#123; fullName, bio, avatarUrl &#125; = updateProfileSchema.parse(req.body);
        await User.update(userId, &#123; fullName, bio, avatarUrl &#125;);
      </pre>

      <h3>7. Enforce TLS 1.3 in transit and mandate HSTS</h3>
      <p>
        Disallow plaintext HTTP connections entirely. Mandate modern TLS (version 1.2 minimum, TLS 1.3
        strongly recommended) and disable outdated cipher suites. Enforce HTTP Strict Transport Security
        (HSTS) headers:
      </p>
      <pre className="my-4 rounded-xl border border-line bg-stone/50 p-4 font-mono text-sm text-ink overflow-x-auto">
        Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
      </pre>
      <p>
        This instructs browsers to refuse unencrypted HTTP connections to your domain, preventing
        man-in-the-middle SSL-stripping attacks.
      </p>

      <h3>8. Mask and scrub sensitive data from API response payloads</h3>
      <p>
        Data leakage frequently occurs when developers return raw database model objects directly in
        JSON responses. An endpoint returning a user profile might inadvertently serialize internal
        columns: <code>password_hash</code>, <code>stripe_customer_id</code>, or{" "}
        <code>two_factor_secret</code>.
      </p>
      <p>
        Implement strict response serializers or ORM selection filters (e.g. Prisma&apos;s <code>select</code>{" "}
        clause) that explicitly whitelist only the attributes the client requires for that specific view.
        For more on organizational data exposure risks, see our guide on{" "}
        <Link href="/blog/ai-data-leakage-prevention">
          what is AI data leakage and how to protect sensitive information
        </Link>
        .
      </p>

      <h3>9. Secure API keys with fine-grained scoping and automated rotation</h3>
      <p>
        For B2B platforms and developer APIs, never issue all-powerful root keys. Issue scoped keys with
        fine-grained permissions (e.g. <code>read:reports</code>, <code>write:orders</code>) and allow
        customers to define IP address allowlists.
      </p>
      <p>
        Crucially, <strong>never store raw API keys in plaintext in your database</strong>. When a key is
        generated, display the secret token to the user once, and store only a SHA-256 hash in your
        database &mdash; exactly as you would store a user password. If your database is compromised, the
        stored hashes cannot be used to authenticate API requests.
      </p>

      <h3>10. Prevent Server-Side Request Forgery (SSRF) on webhook handlers</h3>
      <p>
        If your API accepts user-defined URLs &mdash; such as webhook subscription endpoints or image
        import URLs &mdash; an attacker can provide internal loopback or metadata addresses:
      </p>
      <ul>
        <li><code>http://127.0.0.1:8080/admin</code> (targeting internal admin tools)</li>
        <li><code>http://169.254.169.254/latest/meta-data/</code> (targeting AWS EC2 instance metadata)</li>
      </ul>
      <p>
        Before dispatching outgoing requests, resolve the target hostname to an IP address and verify
        that it does not fall within private or link-local RFC 1918 subnets (e.g. <code>10.0.0.0/8</code>,{" "}
        <code>172.16.0.0/12</code>, <code>192.168.0.0/16</code>, <code>127.0.0.0/8</code>). For details on
        securing outgoing event notifications, explore our deep dive on{" "}
        <Link href="/blog/webhooks-vs-apis">
          webhooks vs APIs: architecture and security
        </Link>
        .
      </p>

      <h3>11. Implement structured security audit logging and anomaly detection</h3>
      <p>
        Maintain structured, tamper-evident security logs for all critical events: failed logins,
        permission denials, administrative role changes, API key creations, and rate-limit triggers.
      </p>
      <p>
        Follow data hygiene principles: scrub sensitive credentials, passwords, and bearer tokens from
        log messages to prevent log-poisoning leaks. Forward logs to an isolated security monitoring
        cluster with automated alerts for unusual traffic anomalies (such as an account generating 500
        authorization failures in 60 seconds).
      </p>

      <h3>12. Deprecate legacy endpoints and maintain real-time OpenAPI contracts</h3>
      <p>
        &ldquo;Shadow APIs&rdquo; &mdash; forgotten <code>/api/v1</code> endpoints left running during the
        rollout of <code>/api/v2</code> &mdash; are prime targets for threat actors because they frequently
        lack modern authentication controls, rate limits, or recent vulnerability patches.
      </p>
      <p>
        Maintain machine-readable OpenAPI specifications, enforce continuous security contract testing
        in CI/CD pipelines, and systematically decommission deprecated endpoints using standard HTTP
        headers:
      </p>
      <pre className="my-4 rounded-xl border border-line bg-stone/50 p-4 font-mono text-sm text-ink overflow-x-auto">
        Deprecation: @1735689600{"\n"}Sunset: Wed, 31 Dec 2026 23:59:59 GMT
      </pre>

      <h2 id="auth-protocols-compared">API authentication mechanisms compared</h2>
      <p>
        Selecting the appropriate authentication pattern depends on the client environment and trust
        boundary:
      </p>
      <ComparisonTable
        colA="Authentication Protocol"
        colB="Security Profile &amp; Ideal Use Case"
        rows={authComparisonRows}
        note="For web browsers, combine secure HTTP-only cookies with CSRF defense or short-lived asymmetric JWTs; reserve raw API keys exclusively for server-to-server developer integrations."
      />

      <h2 id="bola-code-example">Code implementation: Mitigating BOLA in Next.js</h2>
      <p>
        The following TypeScript example demonstrates how to implement strict tenant-scoped authorization
        using Next.js App Router and Prisma:
      </p>
      <pre className="my-4 rounded-xl border border-line bg-stone/50 p-4 font-mono text-sm text-ink overflow-x-auto">
{`// src/app/api/invoices/[invoiceId]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyAuthToken } from "@/lib/auth";

export async function GET(
  req: NextRequest,
  { params }: { params: { invoiceId: string } }
) {
  // 1. Authenticate the caller
  const session = await verifyAuthToken(req);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // 2. VULNERABLE PATTERN (DO NOT USE):
  // const invoice = await prisma.invoice.findUnique({ where: { id: params.invoiceId } });

  // 3. SECURE PATTERN: Enforce tenant ownership in the query predicate
  const invoice = await prisma.invoice.findFirst({
    where: {
      id: params.invoiceId,
      organizationId: session.organizationId, // Strict tenant scoping
    },
    select: {
      id: true,
      amount: true,
      currency: true,
      status: true,
      createdAt: true,
      dueDate: true,
      // Internal fields (e.g. raw payment gateway secrets) excluded
    },
  });

  // 4. Return 404 to avoid confirming resource existence to unauthorized callers
  if (!invoice) {
    return NextResponse.json(
      { error: "Invoice not found or access denied" },
      { status: 404 }
    );
  }

  return NextResponse.json({ invoice }, { status: 200 });
}`}
      </pre>

      <h2 id="security-checklist">12-point API security hardening checklist</h2>
      <ArticleChecklist
        title="Comprehensive API Security Hardening Checklist"
        items={checklistItems}
      />

      <h2 id="faqs">Frequently asked questions</h2>

      <h3>What is the difference between API authentication and API authorization?</h3>
      <p>
        Authentication answers <strong>&ldquo;Who are you?&rdquo;</strong> &mdash; verifying that a
        caller possesses valid credentials (e.g. confirming a JWT signature or validating an API key).
        Authorization answers <strong>&ldquo;What are you permitted to do?&rdquo;</strong> &mdash;
        verifying that the authenticated caller has explicit permissions to read, edit, or delete the
        specific resource requested in the API call.
      </p>

      <h3>Why is BOLA considered the most dangerous API vulnerability?</h3>
      <p>
        Broken Object Level Authorization (BOLA) is dangerous because it bypasses conventional firewalls.
        The incoming HTTP request is authenticated, uses valid tokens, and contains syntactically correct
        JSON. Because standard WAFs cannot know your internal database ownership records, BOLA must be
        prevented by explicit business logic checks in your application code.
      </p>

      <h3>Can I store API keys in frontend code if I use environment variables?</h3>
      <p>
        No. Environment variables prefixed for frontend exposure (like <code>NEXT_PUBLIC_</code> in Next.js)
        are inlined into the client-side JavaScript bundle during the build step. Any visitor can open
        browser DevTools and extract the key. Public frontends must authenticate via backend proxies or
        secure, HTTP-only session cookies.
      </p>

      <h3>How does GraphQL security differ from REST API security?</h3>
      <p>
        REST endpoints have fixed URL paths and predictable resource shapes. GraphQL exposes a single
        endpoint that accepts arbitrary query structures. GraphQL requires specialized defenses against
        deeply nested recursive queries, batch resource exhaustion attacks, and field-level permission
        checks, in addition to standard REST security practices.
      </p>

      <h2 id="conclusion">Conclusion: Zero-Trust API architecture</h2>
      <p>
        API security cannot be achieved by installing a single plugin or checking off a one-time audit
        list. It requires embedding a <strong>Zero-Trust posture</strong> across every stage of your
        engineering lifecycle: validating every parameter, verifying authorization on every query,
        throttling every caller, and logging security events continuously.
      </p>
      <p>
        For further reading on application security and identity management, explore our technical guides on{" "}
        <Link href="/blog/software-supply-chain-security">
          software supply chain security
        </Link>
        {" "}and{" "}
        <Link href="/blog/passkeys-vs-passwords-vs-otp">
          passkeys vs passwords vs OTP: modern authentication compared
        </Link>
        . If you need a web application built with these protections from the start, see my{" "}
        <Link href="/services/web-development">web development service</Link>.
      </p>
    </ArticleLayout>
  );
}
