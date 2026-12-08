import type { WebsiteProject } from "../types/project";

/**
 * Mobile apps I have worked on. They use the same data shape as website projects, with
 * `platform: "app"`, so the Work page, cards and case studies can show them.
 *
 * Everything here comes from the public Google Play listings (description, category, publisher,
 * update date) and their screenshots. Ratings and download counts are deliberately not shown.
 * Screenshots are the store listing graphics, downloaded from Google Play and uploaded with
 * `npm run images:upload -- <slug>`.
 */

const screenshotRoot = "portfolio/projects";

export const appProjects: WebsiteProject[] = [
  {
    kind: "website",
    platform: "app",
    slug: "clinicq-app",
    title: "ClinicQ",
    businessName: "Elpiora Technology",
    industry: "Healthcare · Patient appointment app",
    location: { country: "India" },
    projectType: "Android app · Team project",
    summary:
      "A patient app to find nearby clinics, book appointments, follow a live token and read prescriptions. Live on Google Play; I worked on it as part of the team.",
    services: ["Mobile app development"],
    featured: true,
    nature: "team",
    team: true,
    overview:
      "ClinicQ is the patient-side app for clinic appointments, published on Google Play by Elpiora Technology. Patients search for nearby clinics and hospitals, book an appointment, follow their token in a live queue, and afterwards open the prescription, medicines and doctor's advice in the app. One account can hold the whole family. I worked on ClinicQ as a developer in the team; it is not a solo project.",
    goals: [
      "Let patients find nearby clinics and book an appointment from their phone",
      "Show patients where they are in the queue, so they spend less time in the waiting room",
      "Keep prescriptions and the doctor's advice in one place after the visit",
      "Let one account manage appointments for the whole family",
    ],
    approach: [
      "A home screen with search across clinics, doctors and services, and nearby clinics with hours, phone number and specialities.",
      "A My Tokens screen with the live token number, how many people are ahead and the estimated wait, plus a booked → waiting → called → done progress bar.",
      "A digital prescription screen with the doctor, clinic, notes and each medicine's dose schedule.",
      "A profile screen where family members can be added and managed under one account.",
    ],
    sections: [
      { name: "Home and clinic search", description: "Search clinics, doctors and services, and browse nearby clinics with photos, hours and specialities." },
      { name: "My Tokens", description: "Active and past tokens, with the live queue position, estimated wait and visit progress." },
      { name: "Prescription", description: "The finalised prescription with doctor's notes, medicines, doses per day and instructions." },
      { name: "Profile and family", description: "The account holder's details, family members, and privacy and data settings." },
    ],
    features: [
      "Find nearby clinics and hospitals",
      "Book appointments from the phone",
      "Live token and estimated wait time",
      "Digital prescriptions with dose schedules",
      "Doctor's advice saved after each visit",
      "Family members under one account",
    ],
    stack: [
      { label: "Platform", items: ["Android", "Google Play"] },
      { label: "My work", items: ["Mobile app development"] },
    ],
    outcome: [
      "Live on Google Play, published by Elpiora Technology, in the Medical category",
      "Last updated on Google Play in August 2026",
      "Built by a team. My part was app development as a developer in that team",
    ],
    role: "Developer in the team",
    accent: "#D9EDDF",
    screenshots: [
      {
        publicId: `${screenshotRoot}/clinicq-app/mobile-1`,
        device: "app",
        alt: "ClinicQ home screen with a search bar for clinics, doctors and services and a nearby clinic card showing hours, phone number and specialities",
        caption: "Home and nearby clinics",
      },
      {
        publicId: `${screenshotRoot}/clinicq-app/mobile-3`,
        device: "app",
        alt: "ClinicQ My Tokens screen showing token number 02 in progress, the estimated wait and a booked, waiting, called, done progress bar",
        caption: "Live token and queue",
      },
      {
        publicId: `${screenshotRoot}/clinicq-app/mobile-2`,
        device: "app",
        alt: "ClinicQ digital prescription screen with the doctor's notes and a medicine with morning, afternoon and evening doses",
        caption: "Digital prescription",
      },
      {
        publicId: `${screenshotRoot}/clinicq-app/mobile-4`,
        device: "app",
        alt: "ClinicQ profile screen listing family members under one account, with privacy and data settings",
        caption: "Family profiles",
      },
    ],
    liveUrl: "https://play.google.com/store/apps/details?id=com.app.clinicq",
  },
  {
    kind: "website",
    platform: "app",
    slug: "prompt-trend-app",
    title: "Prompt Trend",
    businessName: "Elpiora Technology",
    industry: "Productivity · AI prompt discovery app",
    location: { country: "India" },
    projectType: "Android app · Team project",
    summary:
      "An Android app for finding trending AI image and video prompts: browse, copy in one tap and save favourites. Live on Google Play; I worked on it in the team.",
    services: ["Mobile app development"],
    featured: true,
    nature: "team",
    team: true,
    overview:
      "Prompt Trend: AI Image Prompts is an Android app, published on Google Play by Elpiora Technology, that helps creators find prompts for AI-generated images and videos. Users browse trending prompts by category, such as portraits, product photography, fashion and fantasy scenes, open one to see the example image and the full prompt, copy it with one tap, and save the ones they like. I worked on Prompt Trend as a developer in the team; it is not a solo project.",
    goals: [
      "Help creators find good AI prompts quickly instead of writing them from scratch",
      "Keep up with prompt styles that are trending right now",
      "Make copying a prompt into another AI tool a single tap",
      "Let users keep their favourite prompts for later",
    ],
    approach: [
      "A home feed of top trending prompts with search across prompts, titles and tags.",
      "Category filters such as Instagram, product modelling and perfume to narrow the feed.",
      "A prompt detail screen with the example image and the prompt text, with a Copy button.",
      "A Saved tab that keeps bookmarked prompts in one place.",
    ],
    sections: [
      { name: "Home", description: "Top trending prompts, search, and category filters." },
      { name: "Trending", description: "A grid of popular prompts with example images." },
      { name: "Prompt detail", description: "The example image, the full prompt and a one-tap Copy button." },
      { name: "Saved", description: "Bookmarked prompts, ready to reuse." },
    ],
    features: [
      "Trending AI image and video prompts",
      "Search by prompt, title or tag",
      "Category filters",
      "One-tap copy of any prompt",
      "Bookmark and save favourite prompts",
    ],
    stack: [
      { label: "Platform", items: ["Android", "Google Play"] },
      { label: "My work", items: ["Mobile app development"] },
    ],
    outcome: [
      "Live on Google Play, published by Elpiora Technology, in the Productivity category",
      "Last updated on Google Play in October 2026",
      "Built by a team. My part was app development as a developer in that team",
    ],
    role: "Developer in the team",
    accent: "#F4EBDD",
    screenshots: [
      {
        publicId: `${screenshotRoot}/prompt-trend-app/mobile-1`,
        device: "app",
        alt: "Prompt Trend home screen with a prompt search bar, category filters and a grid of top trending AI image prompts",
        caption: "Home and trending prompts",
      },
      {
        publicId: `${screenshotRoot}/prompt-trend-app/mobile-3`,
        device: "app",
        alt: "Prompt Trend prompt detail screen with an example AI portrait and the prompt text next to a Copy button",
        caption: "Prompt detail with copy",
      },
      {
        publicId: `${screenshotRoot}/prompt-trend-app/mobile-2`,
        device: "app",
        alt: "Prompt Trend trending screen with category filters and a grid of prompts such as retro fashion editorial and Ghibli transformation",
        caption: "Trending feed",
      },
      {
        publicId: `${screenshotRoot}/prompt-trend-app/mobile-5`,
        device: "app",
        alt: "Prompt Trend saved screen showing bookmarked prompts such as luxury product ads and skincare ads",
        caption: "Saved prompts",
      },
    ],
    liveUrl: "https://play.google.com/store/apps/details?id=com.app.prompttrend",
  },
];
