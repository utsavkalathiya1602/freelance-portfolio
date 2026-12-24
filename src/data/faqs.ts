export type FAQ = {
  question: string;
  answer: string;
};

export const generalServiceFaqs: FAQ[] = [
  {
    question: "Who can build a professional website in Surat?",
    answer:
      "Utsav Kalathiya is a freelance web developer based in Surat, Gujarat. He builds business websites, landing pages, web applications and Shopify stores, and iOS and Android apps with React Native, for small businesses and service providers, and also offers digital marketing — Google Ads, Meta Ads (Facebook & Instagram) and SEO / Google Business Profile. You can contact him through the website, by email, or via WhatsApp.",
  },
  {
    question: "Do I need all of these services?",
    answer:
      "No. Many businesses only need a website. A Shopify store makes sense when you sell products online. An app makes sense when customers will use it regularly, for example to book, order or manage an account. Digital marketing makes sense when you want more of the right people to find you — and some local businesses start with Google Ads or a Google Business Profile before they have a website.",
  },
  {
    question: "I'm not sure what I need. Can you advise?",
    answer:
      "Yes. Send a short description of your business and what you'd like to improve. I'll suggest what to start with — including when the honest answer is that you don't need a new website or ads yet.",
  },
  {
    question: "Do you work with businesses outside Surat?",
    answer:
      "Yes. I work remotely with clients in other cities and countries, using email, video calls and messaging. Local businesses in Surat can also meet in person.",
  },
  {
    question: "Is ad spend included in your fee?",
    answer:
      "No. Your advertising budget is paid directly to Google or Meta from your own account. My fee for setting up and managing the campaigns is agreed separately and in writing.",
  },
  {
    question: "How is pricing decided?",
    answer:
      "Websites start from ₹12,000, Shopify stores from ₹15,000 and apps from ₹60,000; the exact price is quoted per project once the scope is clear. Digital marketing management starts from ₹5,000 a month, depending on the channels, the setup work and how often campaigns need to be reviewed. You get the price in writing before any work starts.",
  },
  {
    question: "Which technologies do you use?",
    answer:
      "For websites and web apps I mainly use HTML, CSS, JavaScript, React.js and Tailwind CSS on the front end, Node.js, Express.js and REST APIs on the back end, and MongoDB or PostgreSQL for data. I also have working knowledge of TypeScript and basic experience with Next.js. For online stores I also work with Shopify themes. For iOS and Android apps I use React Native with Expo. For marketing I work in Google Ads, Meta Ads Manager, Google Business Profile and Google Search Console. The right stack depends on what your project needs to do.",
  },
];

/** Homepage FAQ: questions a first-time visitor asks before getting in touch. */
export const homeFaqs: FAQ[] = [
  {
    question: "What services do you offer?",
    answer:
      "Four things: website development (business websites, landing pages and custom web applications, built mainly with React.js and Node.js), Shopify development (new stores, theme customisation and custom sections), app development (iOS and Android apps built with React Native and Expo) and digital marketing (Google Ads, Meta Ads on Facebook and Instagram, and SEO including local and technical SEO). You can use one, or combine them.",
  },
  {
    question: "How much does a website cost?",
    answer:
      "Business websites start from ₹12,000. The final price depends on the number of pages, the features and whether your content is ready: a focused landing page costs less than a multi-page site with bookings or logins. After a short discussion I send a written quote, so you know the full price before any work starts.",
  },
  {
    question: "How long does a website project take?",
    answer:
      "A landing page is quicker than a multi-page website, and a web application with logins and data takes longest. Once we agree the scope, you get a realistic timeline in writing and regular progress updates.",
  },
  {
    question: "Who owns the ad accounts?",
    answer:
      "You do. Ad campaigns run in your own Google Ads and Meta accounts with your billing, and your Google Business Profile stays in your name.",
  },
  {
    question: "What happens after my website goes live?",
    answer:
      "I walk you through how the site works and what to do next. Any further changes or ongoing help are discussed and agreed separately, based on what you need.",
  },
  {
    question: "Do you work with clients outside Surat?",
    answer:
      "Yes. I'm based in Surat, Gujarat, and work remotely with businesses in other cities and countries using email, video calls and WhatsApp. Clients in Surat can also meet in person.",
  },
];

/** About page FAQ: questions about who you are working with. */
export const aboutFaqs: FAQ[] = [
  {
    question: "Who is Utsav Kalathiya?",
    answer:
      "Utsav Kalathiya is a freelance web developer and digital marketer based in Surat, Gujarat, India. He builds business websites, landing pages and web applications with React.js, Node.js and MongoDB, Shopify stores, iOS and Android apps with React Native, and offers Google Ads, Meta Ads and SEO for small businesses.",
  },
  {
    question: "Will I work with you directly or with a team?",
    answer:
      "Directly with me. I plan, build and support freelance projects myself, so there is no account manager passing messages along. Where a project I show was built as part of a team, it is clearly marked on the Work page.",
  },
  {
    question: "How much experience do you have?",
    answer:
      "A little over a year of hands-on experience across web development and digital advertising. That includes developer roles and an internship, freelance and personal projects, and managing Google Ads and Meta Ads campaigns for real businesses.",
  },
  {
    question: "Do you work remotely?",
    answer:
      "Yes. I work with clients across India and abroad over email, video calls and WhatsApp, and coordinate across time zones for international projects. Businesses in Surat can also meet in person.",
  },
  {
    question: "Where can I find you online?",
    answer:
      "On LinkedIn and GitHub — both are linked in the footer of every page. You can also email me or send a WhatsApp message from the Contact page.",
  },
];

/** Work page FAQ: questions about the projects shown. */
export const workFaqs: FAQ[] = [
  {
    question: "Are these real projects?",
    answer:
      "Yes — every project is real work I did, and each case study explains my exact role. ClinicQueue is a product I work on as part of its development team, the ClinicQ and Prompt Trend Android apps were built by a team I worked in, the inBond app for Android and iOS was built by me and one other developer, Muhaave is a Shopify store I built for a client, Devam Event Studio's website was built for a family business, EasyRentals is my own full-stack project, and the dental clinic and hotel sites are demos built with Lovable. In digital marketing, I currently manage Google Ads for Jio Store Ved Road and previously managed Meta Ads for Devam Event Studio.",
  },
  {
    question: "Why aren't ad results or client numbers shown?",
    answer:
      "Performance figures belong to the client. I don't publish them without the client's permission, but they can be shared on request when the client agrees.",
  },
  {
    question: "Can you build something similar for my business?",
    answer:
      "Most likely. Send a short description of your business and what you want the website or campaign to do, and I'll tell you honestly what it would involve.",
  },
];

/** Contact page FAQ: questions people have before sending an enquiry. */
export const contactFaqs: FAQ[] = [
  {
    question: "What should I include in my first message?",
    answer:
      "Your business and location, what you need (website, Shopify store, mobile app, landing page, ads or SEO), what you want it to achieve, any existing website or accounts, and your timeline. A budget range is optional but helps me suggest the right option.",
  },
  {
    question: "Do you work with international clients?",
    answer:
      "Yes. I work remotely with clients outside India and coordinate across time zones using email, video calls and WhatsApp.",
  },
  {
    question: "How soon will you reply?",
    answer:
      "I read and reply to every enquiry personally. If your message is urgent, WhatsApp is usually the quickest way to reach me.",
  },
];


export const webFaqs: FAQ[] = [
  {
    question: "How much does a business website cost in Surat?",
    answer:
      "Business websites start from ₹12,000. The final cost depends on what the site needs to do — the number of pages, features, integrations and whether content is ready. A straightforward business landing page costs less than a multi-page site with a booking system or product catalogue. I give a written quote with a clear scope and price after a short discussion, so you know the cost before any work starts.",
  },
  {
    question: "How long does it take to build a business website?",
    answer:
      "A simple landing page is usually faster than a multi-page site or a web application with logins and data. Once the scope is agreed, I'll give you a realistic timeline and keep you updated as the work progresses. Timelines are estimated individually for each project.",
  },
  {
    question: "React.js or WordPress — which is better for a small business website?",
    answer:
      "It depends on your needs. WordPress is easier for clients who want to edit content themselves without technical help. React.js is better for faster, more custom experiences — custom web apps, interactive pages or projects where design and performance matter. I can advise which makes sense for your business after understanding what you need.",
  },
  {
    question: "Can you build a website for my type of business?",
    answer:
      "Most likely, yes. My projects include a Shopify store for a women's ethnic wear brand, a website for a family-run event studio, demo sites for a dental clinic and a hotel, and a full-stack property rental app. The same approach works for photography studios, salons, shops, consultants and other service businesses: clearly present what you offer, show your work, and make it easy for customers to enquire or book. Tell me about your business and I'll suggest what your site needs.",
  },
  {
    question: "Will my website work on mobile phones?",
    answer:
      "Yes. Every site I build uses a responsive layout that adapts to phones, tablets and desktop screens.",
  },
  {
    question: "Do I need to provide the content?",
    answer:
      "Ideally, you provide the business details, photos and key information, because you know your business best. I can help structure and edit the text so it reads clearly on the website.",
  },
  {
    question: "Can you redesign my existing website?",
    answer:
      "Yes. I can review your current site, suggest what to keep and what to change, and rebuild it so it is easier to use and maintain.",
  },
  {
    question: "Should I hire a local web developer in Surat or use a large agency?",
    answer:
      "A local freelance developer gives you a direct line to the person doing the work — no account manager passing messages, and no inflated agency fees. I work with small businesses in Surat in person and with clients across India remotely. You get honest timelines, a clear scope and someone accountable throughout the project.",
  },
  {
    question: "Can you also build a mobile app for my business?",
    answer:
      "Yes. Alongside websites I build iOS and Android apps with React Native and Expo, usually sharing the same Node.js backend as the website. An app is worth it when customers use your service regularly; otherwise a fast, mobile-friendly website is usually enough. See the App Development page for details.",
  },
  {
    question: "Will you guarantee rankings or leads?",
    answer:
      "No. I don't promise search rankings or a number of leads, because those depend on many factors outside the website itself — competition, your market, your offer and how people search in your area. I focus on building a fast, clear and well-structured site that gives your business a solid foundation.",
  },
];




export const marketingFaqs: FAQ[] = [
  {
    question: "Should I use Google Ads, Meta Ads or SEO?",
    answer:
      "It depends on how your customers find you. Google Ads works well when people actively search for your service. Meta Ads on Facebook and Instagram suit visual products, offers and reaching people who aren't searching yet. SEO and a strong Google Business Profile build steady visibility over time. Many local businesses start with one channel and add others later — I'll recommend a sensible starting point.",
  },
  {
    question: "What budget do I need for ads?",
    answer:
      "There's no single right number. It depends on your market, competition and goals. We'll agree a starting budget you're comfortable with. Ad spend is paid directly to Google or Meta from your own account and is separate from my management fee, which starts from ₹5,000 a month.",
  },
  {
    question: "Do I need a website before running ads?",
    answer:
      "Not always. Local businesses can send people to their Google Business Profile, a call, directions or WhatsApp — I currently manage Google Ads for a store in Surat that has no separate website. A focused landing page usually helps more people get in touch, and I can build one if it makes sense.",
  },
  {
    question: "How long does SEO take to show results?",
    answer:
      "SEO and Google Business Profile improvements build up gradually — usually over weeks to months, not days. Ads can bring visibility immediately; SEO is the long-term foundation. I'll be clear about what to expect for your situation.",
  },
  {
    question: "Can you guarantee results?",
    answer:
      "No one can honestly guarantee a number of leads, a fixed cost per click or a top ranking. What I can promise is careful setup, proper tracking and regular, transparent reviews.",
  },
  {
    question: "Who owns the ad accounts and Business Profile?",
    answer:
      "You do. Campaigns run in your own Google Ads and Meta accounts with your billing details, and your Google Business Profile stays in your name. You keep full access at all times.",
  },
  {
    question: "Do you manage digital marketing for local businesses in Surat?",
    answer:
      "Yes. I'm based in Surat, Gujarat, and currently manage Google Ads for a local store in Katargam, Surat. I'm available to discuss Google Ads, Meta Ads and SEO for new clients in Surat and across India.",
  },
];

export const shopifyFaqs: FAQ[] = [
  {
    question: "Have you built a live Shopify store?",
    answer:
      "Yes. I built muhaave.com, a women's ethnic wear store on Shopify with custom theme sections and over 1,400 products. The case study on this site shows what I worked on.",
  },
  {
    question: "How much does a Shopify store cost?",
    answer:
      "Shopify stores start from ₹15,000 (US$300 for clients outside India). The final price depends on the theme, the number of custom sections and how much product setup you need, and you get it in writing before work starts. Shopify's own monthly plan, and any paid themes or apps, are separate and paid directly to Shopify.",
  },
  {
    question: "Who owns the store?",
    answer:
      "You do. The store is set up in your own Shopify account, with your billing and your domain. I work as a collaborator or staff user, and you can remove my access at any time.",
  },
  {
    question: "Can I manage the store myself after launch?",
    answer:
      "Yes. You can add products, change prices, process orders and edit most sections without code. I walk you through the admin when the store goes live.",
  },
  {
    question: "Can you improve my existing Shopify store?",
    answer:
      "Usually, yes. Send me the store link and tell me what isn't working. I'll look at the theme and tell you what I would change first.",
  },
  {
    question: "Can customers in India pay with UPI and cash on delivery?",
    answer:
      "Yes, both are possible. UPI and cards work through a payment provider that supports Shopify in India, and cash on delivery can be switched on as a manual payment method. You open the payment account in your own name.",
  },
  {
    question: "Should I choose Shopify or a custom online store?",
    answer:
      "Shopify suits most shops that sell standard products and want to start soon. A custom store makes sense when you need unusual pricing, products or checkout rules. I build both, so I'll recommend the one that fits.",
  },
  {
    question: "Do you work with Shopify stores outside India?",
    answer:
      "Yes. I work remotely by email, video call and WhatsApp, and Shopify lets you give a developer access to your store from anywhere.",
  },
];

export const appFaqs: FAQ[] = [
  {
    question: "Can you build an app for both iPhone and Android?",
    answer:
      "Yes. I build apps with React Native and Expo, which lets one codebase run as a native app on both iOS and Android. That usually costs less and is quicker to maintain than building two separate apps.",
  },
  {
    question: "Have you published apps on Google Play and the App Store?",
    answer:
      "Yes. I've taken apps through both Google Play and App Store submission. Three apps I've worked on are live: inBond on both Google Play and the App Store, and Prompt Trend and ClinicQ on Google Play. The links are on this page.",
  },
  {
    question: "How much does a mobile app cost?",
    answer:
      "Simple apps start from ₹60,000. The final price depends on the number of screens, the features, whether you need a backend with user accounts, and any integrations such as payments or maps. After a short discussion I send a written quote with a clear scope and price, so you know the cost before work starts.",
  },
  {
    question: "Do I need a website as well as an app?",
    answer:
      "Usually, yes. People search for businesses on Google before they download anything, so a website helps them find you and trust you. An app makes most sense for customers who will use it regularly, for example to book, order or manage an account.",
  },
  {
    question: "Who owns the app and the store accounts?",
    answer:
      "You do. The app should be published under your own Google Play and Apple developer accounts, and the code is handed over to you once the project is paid for.",
  },
  {
    question: "Are store fees included in your price?",
    answer:
      "No. Apple and Google charge their own developer account fees, which you pay directly to them. I can help you set up the accounts.",
  },
  {
    question: "React Native or fully native (Swift and Kotlin) — which is better?",
    answer:
      "For most business apps, React Native is the practical choice: one codebase runs on both iPhone and Android, so it is quicker to build and cheaper to maintain. Fully native apps make more sense for heavy graphics, games or features that depend closely on the phone's hardware. I'll tell you honestly if your app needs native development.",
  },
  {
    question: "How long does it take to build a mobile app?",
    answer:
      "It depends on the number of screens, the backend and the integrations, plus the time Apple and Google take to review the app. I agree the timeline in writing during planning, before development starts, and share test builds along the way so you can try the app on your own phone.",
  },
  {
    question: "Do you build apps for clients outside India?",
    answer:
      "Yes. I work remotely with clients in other countries over email, video calls and WhatsApp, and publish apps to Google Play and the App Store in the regions you choose.",
  },
  {
    question: "Can you update or fix an existing React Native app?",
    answer:
      "Often, yes. Send me what the app does and what needs to change. I'll look at the code and tell you honestly whether I can help and what it would involve.",
  },
];
