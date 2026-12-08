import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { getBlogPost } from "@/data/blog";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { ArticleToC } from "@/components/blog/ArticleToC";
import { ArticleFAQ } from "@/components/blog/ArticleFAQ";
import { whatsappMessages } from "@/lib/whatsapp";

const slug = "google-ads-no-impressions";
const post = getBlogPost(slug)!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${slug}`,
  article: post,
  keywords: [
    "Google Ads no impressions",
    "Google Ads not showing",
    "Google Ads impressions but no clicks",
    "why are my Google ads not running",
    "Google Ads low search volume",
    "Google Ads eligible limited",
  ],
});

const faqs = [
  {
    question: "How long does it take for a new Google Ads campaign to get impressions?",
    answer:
      "Google says it reviews most ads within one business day. Once ads are approved, a campaign with reasonable keywords, budget and bids usually starts getting impressions the same day. If there are still none after the ads are approved, work through the causes in this guide.",
  },
  {
    question: "Why can’t I see my own ad when I search on Google?",
    answer:
      "Your ad doesn’t show in every auction, and searching for it yourself isn’t a reliable test. Use the Ad Preview and Diagnosis tool in Google Ads instead. It shows whether your ad could appear for a search without adding fake impressions to your account.",
  },
  {
    question: "Does the learning period stop my ads from showing?",
    answer:
      "No. Google says ads keep running normally during the Learning status, which lasts no more than 7 days. Performance can be less stable during that time, but learning by itself doesn’t cause zero impressions.",
  },
  {
    question: "What does ‘Eligible (limited)’ mean?",
    answer:
      "It means the ad is allowed to run, but not in every situation, usually because of a policy restriction such as trademarks or a restricted industry. Add the Policy details column to see the exact reason.",
  },
  {
    question: "Should I increase my budget to get more impressions?",
    answer:
      "Only if the campaign is actually limited by budget. If the cause is a disapproval, low search volume, narrow targeting or blocking negative keywords, more budget changes nothing. Fix the cause first.",
  },
];

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      cta={{
        heading: "Google Ads still not showing?",
        text: "I manage Google Search campaigns and can review your account settings, keywords and targeting to find out why your ads aren’t getting impressions or clicks.",
        whatsappMessage: whatsappMessages.digitalMarketing,
      }}
    >
      <h2>Quick answer</h2>
      <p>
        If your Google Ads campaign gets <strong>no impressions</strong>, the cause is usually one of these: the ads
        or campaign aren’t eligible to run (paused, under review, disapproved or blocked by a billing problem), the
        keywords have too little search volume, or the targeting, budget or bids are too restrictive. Start with
        the <strong>Status</strong> column at campaign, ad group, ad and keyword level. It tells you exactly where
        delivery stops. If you get impressions but <strong>no clicks</strong>, the problem is the ad itself: its
        relevance, its position or the offer.
      </p>

      <ArticleToC
        items={[
          { id: "check-status", label: "Start here: check the status columns" },
          { id: "eligibility", label: "Causes 1–4: the ads aren’t allowed to run" },
          { id: "keywords", label: "Causes 5–7: keyword problems" },
          { id: "targeting", label: "Causes 8–9: targeting is too narrow" },
          { id: "budget-bids", label: "Causes 10–12: budget, bids and bidding" },
          { id: "no-clicks", label: "Impressions but no clicks" },
          { id: "faq", label: "Frequently asked questions" },
        ]}
      />

      <p>
        I manage Google Search ads for a local business, and “why aren’t my ads showing?” is the most common
        question I see from people running their own campaigns. This guide works through the causes in the order
        I check them, with links to Google’s own help pages.
      </p>

      <h2 id="check-status">Start here: check the status columns</h2>
      <p>
        Before changing anything, look at the <strong>Status</strong> column at each level of your account:
        campaign, ad group, ads and keywords. Hover over a status to see Google’s explanation. Most “no
        impressions” problems are visible here within a minute.
      </p>
      <div className="overflow-x-auto rounded-2xl border border-line">
        <table>
          <thead>
            <tr>
              <th scope="col">Status you see</th>
              <th scope="col">What it usually means</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Paused, Removed, Ended, Pending</td>
              <td>The campaign or ad group isn’t running, or its start date hasn’t arrived</td>
            </tr>
            <tr>
              <td>Under review</td>
              <td>The ad is waiting for policy review</td>
            </tr>
            <tr>
              <td>Disapproved</td>
              <td>The ad or its landing page breaks a policy and can’t run</td>
            </tr>
            <tr>
              <td>Eligible (limited)</td>
              <td>The ad can run, but not in all situations</td>
            </tr>
            <tr>
              <td>Low search volume (keyword)</td>
              <td>Too few people search for that keyword, so it’s inactive</td>
            </tr>
            <tr>
              <td>Limited by budget (campaign)</td>
              <td>The daily budget runs out before the day ends</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        <strong>Don’t test by searching for your own ad on Google.</strong> Your ad won’t appear in every auction,
        so not seeing it once proves nothing. Use the{" "}
        <a
          href="https://support.google.com/google-ads/answer/148778"
          rel="noopener noreferrer"
        >
          Ad Preview and Diagnosis tool
        </a>{" "}
        instead.
      </p>

      <h2 id="eligibility">Causes 1–4: the ads aren’t allowed to run</h2>

      <h3>1. Something is paused, ended or incomplete</h3>
      <p>
        An ad can’t serve if its campaign or ad group is paused, removed, pending, ended or incomplete. Check the
        campaign’s start and end dates too. A campaign scheduled to start next week shows as “Pending” and gets no
        impressions until then.
      </p>

      <h3>2. The ads are still under review</h3>
      <p>
        Google’s{" "}
        <a href="https://support.google.com/google-ads/answer/1722120" rel="noopener noreferrer">
          ad review page
        </a>{" "}
        says most ads are reviewed within one business day, though some take longer. Editing an ad while it’s
        under review can restart the review, so avoid making changes during that time.
      </p>

      <h3>3. The ads are disapproved or limited</h3>
      <p>
        A <strong>disapproved</strong> ad gets no impressions at all. An <strong>Eligible (limited)</strong> ad
        runs, but only in some situations, often because of trademark use or rules for restricted industries. Add
        the <strong>Policy details</strong> column to your Ads table to see the exact reason, then fix the ad or
        landing page and request a review. Landing pages count too: a broken, slow or misleading page can get an
        ad disapproved.
      </p>

      <h3>4. A billing problem has stopped the account</h3>
      <p>
        If a payment is declined, your ads can stop running. Unpaid balances can also lead to an account
        suspension. Google lists common reasons for declined payments, including an expired card, insufficient
        funds and banks blocking international transactions. Check the billing summary for warnings, and add a
        backup payment method so this doesn’t happen again. See Google’s guide to{" "}
        <a href="https://support.google.com/google-ads/answer/1723046" rel="noopener noreferrer">
          resolving a declined payment
        </a>
        .
      </p>

      <h2 id="keywords">Causes 5–7: keyword problems</h2>

      <h3>5. The keywords have low search volume</h3>
      <p>
        If very few people search for a keyword, Google marks it{" "}
        <a href="https://support.google.com/google-ads/answer/2616014" rel="noopener noreferrer">
          Low search volume
        </a>{" "}
        and makes it inactive until searches increase. This is common with long, very specific keywords, new
        product names and small local markets. Add broader keywords that real people use, which you can find with
        Keyword Planner.
      </p>

      <h3>6. The match types are too strict</h3>
      <p>
        If every keyword is exact match and your market is small, there may simply be too few matching searches.
        Phrase match or broad match reach more searches. If you use broad match, add negative keywords for
        unrelated searches and watch the search terms report closely.
      </p>

      <h3>7. Negative keywords are blocking your own keywords</h3>
      <p>
        A negative keyword stops your ad showing for any search that contains it. A negative such as “free” or
        “cheap” added at campaign level, or a shared negative list applied to every campaign, can block the
        searches you actually want. Review your negative keywords and shared lists, and remove any that conflict
        with your active keywords.
      </p>

      <h2 id="targeting">Causes 8–9: targeting is too narrow</h2>

      <h3>8. The location settings are too narrow</h3>
      <p>
        A small radius around one address gives you very few potential searches. Check the location option as
        well. Google’s{" "}
        <a href="https://support.google.com/google-ads/answer/1722038" rel="noopener noreferrer">
          advanced location options
        </a>{" "}
        page explains that the default, <strong>Presence or interest</strong>, also reaches people interested in
        your area, and that most campaigns see fewer impressions after switching to <strong>Presence</strong> only.
        Presence is still the right choice for many local businesses. Just expect lower volume.
      </p>
      <p>
        Also check location <strong>exclusions</strong>. An excluded region that overlaps your target area removes
        those searches entirely.
      </p>

      <h3>9. The schedule, devices or audiences are restricting delivery</h3>
      <p>
        An ad schedule that only runs a few hours a day, device bid adjustments of −100%, or audiences set to{" "}
        <strong>Targeting</strong> instead of <strong>Observation</strong> can all cut impressions sharply. For a
        new Search campaign, run all day on all devices with audiences on Observation. Narrow things down only once
        you have data.
      </p>

      <h2 id="budget-bids">Causes 10–12: budget, bids and bidding</h2>

      <h3>10. The budget is too small for your clicks</h3>
      <p>
        If your daily budget is close to, or lower than, the typical cost of one click in your market, the
        campaign can only take part in a handful of auctions. A status of “Limited by budget” confirms it. Either
        raise the budget, or focus it on fewer, more valuable keywords.
      </p>

      <h3>11. Bids or Quality Score are too low</h3>
      <p>
        Ads only show when their Ad Rank is high enough. A keyword can be marked as “Rarely shown due to low
        Quality Score”. Quality Score is based on expected click-through rate, ad relevance and landing page
        experience, so the fix is usually to group closely related keywords together, write ads that match those
        keywords, and send people to a relevant, fast landing page. Raising bids helps too, but it won’t make up
        for a poor match between keyword, ad and page.
      </p>

      <h3>12. Your bid strategy target is too strict</h3>
      <p>
        With Target CPA or Target ROAS, a target that’s far tighter than what you’re actually achieving can limit
        how often Google bids at all. Loosen the target, or start with Maximise clicks or Maximise conversions
        without a target until you have conversion data.
      </p>
      <p>
        The <strong>Learning</strong> status isn’t the cause on its own. Google’s{" "}
        <a href="https://support.google.com/google-ads/answer/13020501" rel="noopener noreferrer">
          Smart Bidding learning page
        </a>{" "}
        says ads keep serving normally during learning, which never lasts more than 7 days. Smart Bidding also
        relies on accurate conversion tracking. If yours is broken, see{" "}
        <Link href="/blog/google-ads-conversion-tracking-not-working">
          how to fix Google Ads conversion tracking
        </Link>
        .
      </p>

      <h2 id="no-clicks">Impressions but no clicks</h2>
      <p>
        If your ads are showing but nobody clicks, the campaign is working technically. The ad just isn’t
        convincing the people who see it. Check these in order:
      </p>
      <ul>
        <li>
          <strong>Search terms.</strong> Open the search terms report. If your ads show for searches that don’t
          match what you sell, people will ignore them. Add negative keywords.
        </li>
        <li>
          <strong>Ad relevance.</strong> Include the main keyword theme in your headlines, so searchers can see the
          ad answers their search.
        </li>
        <li>
          <strong>A clear reason to click.</strong> Say what makes you different: your location, speed, price
          range, guarantee or experience.
        </li>
        <li>
          <strong>Assets.</strong> Add sitelinks, callouts and a call asset. They make your ad bigger and give
          people more ways to act.
        </li>
        <li>
          <strong>Position.</strong> Ads that only appear at the bottom of the page get few clicks. Higher
          relevance or bids can improve this.
        </li>
      </ul>
      <p>
        Once you’re getting clicks, make sure they turn into real enquiries. See{" "}
        <Link href="/blog/google-ads-spam-leads">how to deal with fake or spam leads from Google Ads</Link> and{" "}
        <Link href="/blog/website-traffic-no-leads">why a website gets traffic but no leads</Link>.
      </p>

      <ArticleFAQ faqs={faqs} />

      <p>
        If you’d like help with your account, see my{" "}
        <Link href="/services/digital-marketing">digital marketing service</Link>.
      </p>
    </ArticleLayout>
  );
}
