import type { PhotoName } from "@/data/preview-photos";
import type { BusinessType } from "@/data/website-preview";

/**
 * The one-page website shown for each business type: its first screen and its own sections.
 * All of it is sample text. Reviews, names and contact details stay as clear placeholders.
 */

type Item = { title: string; text?: string; meta?: string; photo?: PhotoName };

type SectionContent =
  /** Picture cards, such as products, rooms or courses. */
  | { kind: "cards"; columns: 2 | 3 | 4; items: Item[] }
  /** Price list in columns. */
  | { kind: "menu"; groups: { title: string; items: [name: string, price: string][] }[] }
  | { kind: "table"; head: string[]; rows: string[][] }
  | { kind: "plans"; items: { title: string; price: string; points: string[]; best?: boolean }[] }
  | { kind: "people"; items: Item[] }
  | { kind: "steps"; items: Item[] }
  /** Gallery with one large picture. */
  | { kind: "mosaic"; items: { title: string; photo: PhotoName }[] }
  /** Picture on one side, points on the other. */
  | { kind: "split"; photo?: PhotoName; /** App screen in place of a photo. */ screen?: "tasks" | "report"; points: string[]; flip?: boolean }
  /** Short facts in a row. */
  | { kind: "perks"; items: Item[] }
  | { kind: "faq"; items: Item[] }
  | { kind: "quote" }
  /** Form with address and timings. Every site ends with this one. */
  | { kind: "contact"; fields: string[]; button: string; info: Item[] };

export type SiteSection = SectionContent & {
  id: string;
  title: string;
  text?: string;
  /** Menu label. Only sections with a label appear in the menu. */
  nav?: string;
  tone?: "page" | "soft" | "dark" | "accent";
};

export type SiteHero = {
  /** cover: photo behind the text. split: photo beside the text. edge: photo fills one half. card: text box on a wide photo. app: product screen. */
  layout: "cover" | "split" | "edge" | "card" | "app";
  /** Where the text sits on a cover photo. */
  align?: "left" | "center" | "bottom";
  /** Not set only for the app layout. */
  photo?: PhotoName;
  /** Booking or search bar on the first screen. */
  bar?: string[];
  /** Short facts under the first screen. */
  facts?: string[];
};

export type PreviewSite = {
  hero: SiteHero;
  /** Section the main button opens. The contact form when not set. */
  start?: string;
  sections: SiteSection[];
};

const hours: Item = { title: "Open", text: "Your days and timings" };
const address: Item = { title: "Visit", text: "Your address and landmark" };
const phone: Item = { title: "Call", text: "Your phone number" };

export const previewSites: Record<BusinessType, PreviewSite> = {
  salon: {
    hero: { layout: "edge", photo: "salon-hero" },
    sections: [
      {
        id: "prices",
        nav: "Prices",
        kind: "menu",
        title: "Services and prices",
        text: "Clear prices, so there are no surprises.",
        tone: "soft",
        groups: [
          { title: "Hair", items: [["Haircut and blow dry", "from 499"], ["Hair spa", "from 899"], ["Global colour", "from 2,499"]] },
          { title: "Skin", items: [["Clean-up", "from 599"], ["Facial", "from 1,199"], ["Threading", "from 50"]] },
          { title: "Nails", items: [["Manicure", "from 449"], ["Pedicure", "from 549"], ["Gel polish", "from 799"]] },
        ],
      },
      {
        id: "looks",
        nav: "Our work",
        kind: "mosaic",
        title: "Looks we love",
        items: [
          { title: "Colour and styling", photo: "salon-colour" },
          { title: "Makeup", photo: "salon-makeup" },
          { title: "Evening looks", photo: "salon-evening" },
          { title: "Grooming", photo: "salon-grooming" },
          { title: "Bridal hair", photo: "salon-bridal-hair" },
        ],
      },
      {
        id: "bridal",
        nav: "Bridal",
        kind: "split",
        title: "Your bridal day, planned calmly",
        text: "One team for your trial, functions and wedding day.",
        tone: "dark",
        photo: "salon-bridal",
        flip: true,
        points: ["Trial look before the date", "Hair, makeup and draping together", "We come to your home or venue"],
      },
      {
        id: "team",
        kind: "people",
        title: "Meet your stylists",
        items: [
          { title: "Your stylist", text: "Cuts and colour", photo: "salon-cut" },
          { title: "Your stylist", text: "Blow dry and styling", photo: "salon-dry" },
          { title: "Your stylist", text: "Fades and beard", photo: "salon-clipper" },
        ],
      },
      {
        id: "contact",
        nav: "Visit",
        kind: "contact",
        title: "Book your chair",
        tone: "soft",
        fields: ["Your name", "Phone number", "Service", "Day and time"],
        button: "Request booking",
        info: [address, hours, phone],
      },
    ],
  },

  clinic: {
    hero: { layout: "split", photo: "clinic-hero", facts: ["Same-day appointments", "Short waiting time", "Reports on your phone"] },
    sections: [
      {
        id: "treatments",
        nav: "Treatments",
        kind: "cards",
        columns: 4,
        title: "How we can help",
        items: [
          { title: "General check-up", text: "For fever, pain and everyday worries.", photo: "clinic-checkup" },
          { title: "Heart and sugar", text: "Regular tests and clear advice.", photo: "clinic-heart" },
          { title: "Child care", text: "Growth checks and vaccines.", photo: "clinic-vaccine" },
          { title: "Dental care", text: "Cleaning, fillings and check-ups.", photo: "clinic-lab" },
        ],
      },
      {
        id: "doctor",
        nav: "Doctor",
        kind: "split",
        title: "Meet Dr. Your Name",
        text: "Qualification, specialty and registration number go here.",
        tone: "soft",
        photo: "clinic-doctor",
        points: ["Explains every step in simple words", "Speaks your language", "Available on your clinic days"],
      },
      {
        id: "visit",
        kind: "steps",
        title: "Your visit in three steps",
        items: [
          { title: "Choose a time", text: "Pick a day that suits you." },
          { title: "Get a token", text: "We send it to your phone." },
          { title: "Meet the doctor", text: "Arrive a few minutes before your turn." },
        ],
      },
      {
        id: "timings",
        nav: "Timings",
        kind: "table",
        title: "Clinic timings",
        tone: "soft",
        head: ["Day", "Morning", "Evening"],
        rows: [["Monday to Friday", "9:30 to 1:00", "5:00 to 8:30"], ["Saturday", "9:30 to 1:00", "5:00 to 7:00"], ["Sunday", "Closed", "Emergency only"]],
      },
      {
        id: "questions",
        kind: "faq",
        title: "Before you come",
        items: [
          { title: "What should I bring?", text: "Old reports, your medicine list and an ID card." },
          { title: "Can I come without an appointment?", text: "Yes, but people with a booking are seen first." },
          { title: "How do I get my reports?", text: "At the desk, or on your phone if you prefer." },
        ],
      },
      {
        id: "contact",
        kind: "contact",
        title: "Book an appointment",
        tone: "accent",
        fields: ["Patient name", "Phone number", "Preferred day", "Preferred time"],
        button: "Request appointment",
        info: [address, { title: "Emergency", text: "Your emergency number" }, phone],
      },
    ],
  },

  restaurant: {
    hero: { layout: "cover", align: "center", photo: "food-hero" },
    sections: [
      {
        id: "specials",
        kind: "cards",
        columns: 3,
        title: "Today from our kitchen",
        items: [
          { title: "Chef's bowl", text: "Warm, filling and full of colour.", meta: "320", photo: "food-bowl" },
          { title: "Wood-fired pizza", text: "Thin base, fresh cheese and basil.", meta: "380", photo: "food-pizza" },
          { title: "Slow coffee", text: "Roasted in small batches.", meta: "160", photo: "food-coffee" },
        ],
      },
      {
        id: "menu",
        nav: "Menu",
        kind: "menu",
        title: "The menu",
        tone: "soft",
        groups: [
          { title: "Small plates", items: [["Crispy corn", "220"], ["Paneer skewers", "290"], ["Tomato soup", "160"], ["Masala fries", "180"]] },
          { title: "Mains", items: [["House thali", "340"], ["Creamy pasta", "360"], ["Veg biryani", "310"], ["Butter naan", "60"]] },
          { title: "Sweet", items: [["Chocolate cake", "210"], ["Gulab jamun", "120"], ["Mango kulfi", "140"], ["Masala chai", "50"]] },
        ],
      },
      {
        id: "story",
        nav: "Our story",
        kind: "split",
        title: "Recipes from our home to your table",
        text: "Your story goes here: who cooks, where the recipes come from and what makes the place special.",
        tone: "dark",
        photo: "food-chef",
        points: ["Spices ground every morning", "Vegetables from the local market", "Jain options on request"],
      },
      {
        id: "gallery",
        kind: "mosaic",
        title: "A look inside",
        items: [
          { title: "The dining room", photo: "food-room" },
          { title: "Fresh plates", photo: "food-plate" },
          { title: "Coffee bar", photo: "food-pour" },
          { title: "Desserts", photo: "food-dessert" },
          { title: "Pizza nights", photo: "food-wood" },
        ],
      },
      {
        id: "contact",
        nav: "Find us",
        kind: "contact",
        title: "Reserve your table",
        tone: "accent",
        fields: ["Your name", "Phone number", "Date and time", "Number of guests"],
        button: "Reserve a table",
        info: [address, hours, { title: "Food licence", text: "Your FSSAI number" }],
      },
    ],
  },

  store: {
    hero: { layout: "card", photo: "store-hero" },
    start: "best",
    sections: [
      {
        id: "shipping",
        kind: "perks",
        title: "Easy from cart to door",
        items: [
          { title: "Fast delivery", text: "Track it on your phone" },
          { title: "Easy returns", text: "Simple 7-day policy" },
          { title: "Safe payment", text: "UPI, cards and cash" },
          { title: "Real help", text: "Chat with our team" },
        ],
      },
      {
        id: "best",
        nav: "Best sellers",
        kind: "cards",
        columns: 4,
        title: "Best sellers",
        items: [
          { title: "Everyday bag", meta: "1,299", photo: "store-bag" },
          { title: "Table lamp", meta: "1,849", photo: "store-lamp" },
          { title: "Indoor plant", meta: "499", photo: "store-plant" },
          { title: "Coffee mug", meta: "349", photo: "store-mug" },
          { title: "Candle holder", meta: "349", photo: "store-candle" },
          { title: "Classic watch", meta: "2,499", photo: "store-watch" },
          { title: "Gift box", meta: "1,499", photo: "store-gift" },
          { title: "Desk clock", meta: "999", photo: "store-clock" },
        ],
      },
      {
        id: "gifts",
        nav: "Gifts",
        kind: "split",
        title: "Gifts, packed and ready",
        text: "Choose a box, add a note and send it straight to their door.",
        tone: "accent",
        photo: "store-gifts",
        flip: true,
        points: ["Free handwritten note", "Delivery on the day you choose", "Bulk orders for offices"],
      },
      { id: "reviews", nav: "Reviews", kind: "quote", title: "What customers say", tone: "soft" },
      {
        id: "contact",
        nav: "Contact",
        kind: "contact",
        title: "Questions about an order?",
        fields: ["Your name", "Phone number", "Order number", "Your message"],
        button: "Send message",
        info: [address, hours, phone],
      },
    ],
  },

  gym: {
    hero: { layout: "cover", align: "left", photo: "gym-hero", facts: ["Strength", "Cardio", "Yoga", "Boxing"] },
    sections: [
      {
        id: "training",
        kind: "cards",
        columns: 3,
        title: "Choose how you train",
        items: [
          { title: "Strength", text: "Free weights, racks and a plan that grows with you.", photo: "gym-strength" },
          { title: "Cardio", text: "Short, hard sessions that leave you smiling.", photo: "gym-cardio" },
          { title: "Yoga and mobility", text: "Move better and recover faster.", photo: "gym-yoga" },
        ],
      },
      {
        id: "classes",
        nav: "Classes",
        kind: "table",
        title: "This week's classes",
        tone: "soft",
        head: ["Time", "Mon / Wed / Fri", "Tue / Thu / Sat"],
        rows: [["6:00 am", "Strength basics", "Morning yoga"], ["7:30 am", "HIIT", "Spin"], ["6:00 pm", "Boxing", "Strength basics"], ["7:30 pm", "Full body", "Mobility"]],
      },
      {
        id: "plans",
        nav: "Plans",
        kind: "plans",
        title: "Simple plans. No hidden fees.",
        items: [
          { title: "Monthly", price: "1,499", points: ["Full gym access", "All group classes", "Locker"] },
          { title: "Quarterly", price: "3,999", points: ["Everything in Monthly", "Personal plan", "Two trainer sessions"], best: true },
          { title: "Yearly", price: "11,999", points: ["Everything in Quarterly", "Diet guidance", "Pause for 30 days"] },
        ],
      },
      {
        id: "trainers",
        nav: "Trainers",
        kind: "people",
        title: "Coaches who know your name",
        tone: "soft",
        items: [
          { title: "Your trainer", text: "Strength", photo: "gym-trainer" },
          { title: "Your trainer", text: "Full body and HIIT", photo: "gym-pullup" },
          { title: "Your trainer", text: "Yoga", photo: "gym-calm" },
        ],
      },
      {
        id: "contact",
        kind: "contact",
        title: "Your first class is free",
        tone: "accent",
        fields: ["Your name", "Phone number", "Your goal", "Best time to visit"],
        button: "Start my free trial",
        info: [address, hours, phone],
      },
    ],
  },

  hotel: {
    hero: { layout: "cover", align: "center", photo: "hotel-hero", bar: ["Check in", "Check out", "Guests"] },
    sections: [
      {
        id: "rooms",
        nav: "Rooms",
        kind: "cards",
        columns: 3,
        title: "Rooms made for good sleep",
        items: [
          { title: "Garden room", text: "Queen bed, garden view, breakfast.", meta: "3,200 a night", photo: "hotel-room" },
          { title: "Family suite", text: "Two rooms, space for four.", meta: "5,400 a night", photo: "hotel-suite" },
          { title: "Pool villa", text: "Private pool and a quiet terrace.", meta: "8,900 a night", photo: "hotel-pool" },
        ],
      },
      {
        id: "stay",
        kind: "perks",
        title: "Included in every stay",
        tone: "soft",
        items: [
          { title: "Breakfast", text: "Fresh, until 10:30" },
          { title: "Fast Wi-Fi", text: "In every room" },
          { title: "Free parking", text: "Inside the property" },
          { title: "Airport pick-up", text: "On request" },
        ],
      },
      {
        id: "nearby",
        nav: "Nearby",
        kind: "mosaic",
        title: "Step outside",
        items: [
          { title: "The beach, 5 minutes away", photo: "hotel-beach" },
          { title: "Hill walks", photo: "hotel-hills" },
          { title: "Local cafes", photo: "hotel-cafe" },
          { title: "Old town", photo: "hotel-town" },
          { title: "Palm beach", photo: "hotel-palms" },
        ],
      },
      { id: "reviews", kind: "quote", title: "From our guests", tone: "dark" },
      {
        id: "contact",
        nav: "Contact",
        kind: "contact",
        title: "Book direct for our best price",
        tone: "soft",
        fields: ["Your name", "Phone number", "Dates", "Guests and room"],
        button: "Check availability",
        info: [address, { title: "Check-in", text: "From 1:00 pm, check-out 11:00 am" }, phone],
      },
    ],
  },

  events: {
    hero: { layout: "cover", align: "bottom", photo: "event-hero" },
    sections: [
      {
        id: "events",
        nav: "Events",
        kind: "cards",
        columns: 3,
        title: "What are we celebrating?",
        items: [
          { title: "Weddings", text: "Every function, one team.", photo: "event-wedding" },
          { title: "Birthdays", text: "Themes they will talk about.", photo: "event-birthday" },
          { title: "Company events", text: "Stage, sound and guest care.", photo: "event-stage" },
        ],
      },
      {
        id: "gallery",
        nav: "Gallery",
        kind: "mosaic",
        title: "Scenes from our events",
        items: [
          { title: "Evening wedding", photo: "event-evening" },
          { title: "Fresh flowers", photo: "event-flowers" },
          { title: "Cake table", photo: "event-cake" },
          { title: "Live music", photo: "event-music" },
          { title: "Dinner setup", photo: "event-table" },
        ],
      },
      {
        id: "plan",
        nav: "How it works",
        kind: "steps",
        title: "From first call to last dance",
        tone: "soft",
        items: [
          { title: "Tell us the date", text: "And your guest count." },
          { title: "See the design", text: "Theme, colours and layout." },
          { title: "Approve the cost", text: "Written, item by item." },
          { title: "Enjoy the day", text: "We handle everything." },
        ],
      },
      {
        id: "packages",
        kind: "plans",
        title: "Packages to start from",
        items: [
          { title: "Intimate", price: "Up to 50 guests", points: ["Theme decor", "Photo corner", "On-site manager"] },
          { title: "Classic", price: "Up to 250 guests", points: ["Stage and lights", "Sound and music", "Food coordination"], best: true },
          { title: "Grand", price: "500+ guests", points: ["All functions", "Guest travel", "Full team for the day"] },
        ],
      },
      {
        id: "contact",
        nav: "Contact",
        kind: "contact",
        title: "Is your date free?",
        tone: "accent",
        fields: ["Your name", "Phone number", "Event date", "Number of guests"],
        button: "Check my date",
        info: [address, hours, phone],
      },
    ],
  },

  coaching: {
    hero: { layout: "edge", photo: "study-hero", facts: ["Small batches", "Weekly tests", "Doubt time every day"] },
    sections: [
      {
        id: "courses",
        nav: "Courses",
        kind: "cards",
        columns: 3,
        title: "Find the right course",
        items: [
          { title: "School tuition", text: "Maths, science and English.", meta: "Class 8 to 10", photo: "study-pencils" },
          { title: "Science stream", text: "Physics, chemistry and maths.", meta: "Class 11 and 12", photo: "study-science" },
          { title: "Spoken English", text: "Speak with confidence.", meta: "3 months", photo: "study-book" },
        ],
      },
      {
        id: "method",
        kind: "split",
        title: "We teach until it is clear",
        text: "Every chapter follows the same simple plan.",
        tone: "soft",
        photo: "study-notes",
        flip: true,
        points: ["Learn the idea with examples", "Practise in class with help", "Test, review and fix mistakes"],
      },
      {
        id: "batches",
        nav: "Batches",
        kind: "table",
        title: "New batches",
        head: ["Course", "Days", "Time"],
        rows: [["Class 10 maths", "Mon, Wed, Fri", "5:00 to 6:30 pm"], ["Class 12 physics", "Tue, Thu, Sat", "6:30 to 8:00 pm"], ["Spoken English", "Sat, Sun", "10:00 to 11:30 am"]],
      },
      {
        id: "teachers",
        nav: "Teachers",
        kind: "people",
        title: "Teachers you can talk to",
        tone: "soft",
        items: [
          { title: "Your teacher", text: "Mathematics", photo: "study-maths" },
          { title: "Your teacher", text: "Physics", photo: "study-board" },
          { title: "Your teacher", text: "English", photo: "study-read" },
        ],
      },
      {
        id: "questions",
        kind: "faq",
        title: "Parents often ask",
        items: [
          { title: "How many students are in a batch?", text: "Write your batch size here." },
          { title: "Will I know how my child is doing?", text: "Yes, test results are shared every month." },
          { title: "Can we try a class first?", text: "Yes, the demo class is free." },
        ],
      },
      {
        id: "contact",
        kind: "contact",
        title: "Book a free demo class",
        tone: "accent",
        fields: ["Student name", "Parent phone", "Class or course", "Preferred batch"],
        button: "Book my demo",
        info: [address, hours, phone],
      },
    ],
  },

  fashion: {
    hero: { layout: "cover", align: "bottom", photo: "wear-hero" },
    start: "drop",
    sections: [
      {
        id: "drop",
        nav: "New drop",
        kind: "cards",
        columns: 4,
        title: "The new drop",
        items: [
          { title: "White tee", meta: "1,199", photo: "wear-tee" },
          { title: "Denim jacket", meta: "3,499", photo: "wear-jacket" },
          { title: "Canvas sneaker", meta: "4,299", photo: "wear-shoe" },
          { title: "Six-panel cap", meta: "799", photo: "wear-cap" },
        ],
      },
      {
        id: "lookbook",
        nav: "Lookbook",
        kind: "mosaic",
        title: "Lookbook",
        tone: "dark",
        items: [
          { title: "Night shift", photo: "wear-night" },
          { title: "Off duty", photo: "wear-day" },
          { title: "On foot", photo: "wear-foot" },
          { title: "Head up", photo: "wear-beanie" },
          { title: "Carry all", photo: "wear-bag" },
        ],
      },
      {
        id: "fabric",
        nav: "Fabric",
        kind: "split",
        title: "Good cotton. Clean cut.",
        text: "Made in small numbers, so we can check every piece.",
        photo: "wear-shirt",
        points: ["240 GSM combed cotton", "Pre-shrunk and colour-fast", "Relaxed fit for everyone"],
      },
      {
        id: "help",
        kind: "perks",
        title: "Good to know",
        tone: "soft",
        items: [
          { title: "Size guide", text: "Measured on real people" },
          { title: "Free exchange", text: "If the size is wrong" },
          { title: "Ships in 48 hours", text: "With live tracking" },
          { title: "Pay your way", text: "UPI, card or cash" },
        ],
      },
      {
        id: "contact",
        kind: "contact",
        title: "Be first at the next drop",
        tone: "accent",
        fields: ["Your name", "Phone or email"],
        button: "Put me on the list",
        info: [{ title: "Follow", text: "Your Instagram" }, { title: "Store", text: "Your address" }, phone],
      },
    ],
  },

  jewellery: {
    hero: { layout: "edge", photo: "gold-hero" },
    start: "collections",
    sections: [
      {
        id: "collections",
        nav: "Collections",
        kind: "cards",
        columns: 4,
        title: "Collections",
        items: [
          { title: "Rings", text: "For promises and every day.", photo: "gold-ring" },
          { title: "Necklaces", text: "Light chains to bridal sets.", photo: "gold-necklace" },
          { title: "Bridal sets", text: "Statement pieces in gold.", photo: "gold-set" },
          { title: "Bangles", text: "Made to your size.", photo: "gold-bangle" },
        ],
      },
      {
        id: "price",
        nav: "Pricing",
        kind: "table",
        title: "You see what you pay for",
        text: "Every piece comes with a full price breakup.",
        tone: "soft",
        head: ["Example: 22K ring", "Detail", "Shown on bill"],
        rows: [["Gold", "Net weight × today's rate", "Yes"], ["Stones", "Weight and certificate", "Yes"], ["Making", "Charge for each gram", "Yes"], ["Tax", "GST shown separately", "Yes"]],
      },
      {
        id: "trust",
        kind: "perks",
        title: "Trust in every piece",
        items: [
          { title: "Hallmarked gold", text: "With HUID code" },
          { title: "Certified stones", text: "Papers with the piece" },
          { title: "Lifetime exchange", text: "Write your policy here" },
          { title: "Insured delivery", text: "Sealed and tracked" },
        ],
      },
      {
        id: "custom",
        nav: "Custom design",
        kind: "steps",
        title: "Design your own",
        tone: "dark",
        items: [
          { title: "Share your idea", text: "A photo, sketch or old piece." },
          { title: "See a 3D design", text: "With weight and price." },
          { title: "We make it", text: "And show you the progress." },
        ],
      },
      {
        id: "contact",
        nav: "Visit",
        kind: "contact",
        title: "See it on a video call",
        tone: "soft",
        fields: ["Your name", "Phone number", "What are you looking for?", "Day and time"],
        button: "Book a video call",
        info: [{ title: "Store", text: "Your address and landmark" }, hours, phone],
      },
    ],
  },

  photography: {
    hero: { layout: "cover", align: "bottom", photo: "photo-hero" },
    sections: [
      {
        id: "work",
        nav: "Work",
        kind: "mosaic",
        title: "Selected work",
        tone: "dark",
        items: [
          { title: "Two days by the sea", photo: "photo-sea" },
          { title: "Portraits", photo: "photo-portrait" },
          { title: "Travel stories", photo: "photo-travel" },
          { title: "Short films", photo: "photo-film" },
          { title: "Friends", photo: "photo-friends" },
        ],
      },
      {
        id: "packages",
        nav: "Packages",
        kind: "plans",
        title: "Choose your coverage",
        items: [
          { title: "Portrait", price: "2 hours", points: ["One location", "30 edited photos", "Online gallery"] },
          { title: "Wedding", price: "2 days", points: ["Two photographers", "400 edited photos", "Highlight film"], best: true },
          { title: "Film", price: "Full story", points: ["Cinema team", "Drone shots where allowed", "Teaser in 7 days"] },
        ],
      },
      {
        id: "about",
        nav: "About",
        kind: "split",
        title: "Quiet on the day. Honest in the photos.",
        text: "Your story goes here: how you started and how you like to work.",
        tone: "soft",
        photo: "photo-about",
        points: ["No stiff poses", "Natural colours", "Backups of every file"],
      },
      {
        id: "process",
        kind: "steps",
        title: "How it works",
        items: [
          { title: "Say hello", text: "Share your date and place." },
          { title: "Plan together", text: "A call about moments that matter." },
          { title: "Receive your gallery", text: "Private link, ready to share." },
        ],
      },
      {
        id: "contact",
        nav: "Contact",
        kind: "contact",
        title: "Is your date open?",
        tone: "accent",
        fields: ["Your name", "Phone number", "Event date", "Location"],
        button: "Check my date",
        info: [{ title: "Studio", text: "Your address" }, { title: "Follow", text: "Your Instagram" }, phone],
      },
    ],
  },

  property: {
    hero: { layout: "card", photo: "home-hero", bar: ["Location", "Type of home", "Budget"] },
    start: "homes",
    sections: [
      {
        id: "homes",
        nav: "Homes",
        kind: "cards",
        columns: 3,
        title: "Homes ready to visit",
        items: [
          { title: "Lake View Apartments", text: "3 bed, 2 bath, 1,450 sq ft", meta: "78 lakh", photo: "home-tower" },
          { title: "Garden Villa", text: "4 bed, 4 bath, 2,800 sq ft", meta: "1.9 crore", photo: "home-villa" },
          { title: "City Studio", text: "1 bed, 1 bath, 540 sq ft", meta: "26 lakh", photo: "home-studio" },
        ],
      },
      {
        id: "areas",
        nav: "Areas",
        kind: "mosaic",
        title: "Explore by area",
        tone: "soft",
        items: [
          { title: "Riverside", photo: "home-river" },
          { title: "Green belt", photo: "home-green" },
          { title: "Old city", photo: "home-old" },
          { title: "Hill road", photo: "home-hill" },
          { title: "New township", photo: "home-new" },
        ],
      },
      {
        id: "help",
        kind: "split",
        title: "From first visit to your keys",
        text: "One person helps you through the whole purchase.",
        photo: "home-living",
        flip: true,
        points: ["Papers checked before you pay", "Help with your home loan", "Visits on evenings and Sundays"],
      },
      {
        id: "questions",
        nav: "Questions",
        kind: "faq",
        title: "Questions buyers ask",
        items: [
          { title: "Is the project registered?", text: "Show the RERA number beside every project." },
          { title: "What is the total cost?", text: "List price, parking, tax and registration together." },
          { title: "Can I get a loan?", text: "Name the banks you work with here." },
        ],
      },
      {
        id: "contact",
        kind: "contact",
        title: "Book a site visit",
        tone: "dark",
        fields: ["Your name", "Phone number", "Project", "Day and time"],
        button: "Book my visit",
        info: [{ title: "Office", text: "Your address and landmark" }, hours, phone],
      },
    ],
  },

  startup: {
    hero: { layout: "app" },
    sections: [
      {
        id: "tasks",
        nav: "Features",
        kind: "split",
        title: "Every task in one clear list",
        text: "See what is next, who has it and when it is due.",
        screen: "tasks",
        points: ["Sorts your day for you", "Reminders that make sense", "Works without internet"],
      },
      {
        id: "reports",
        kind: "split",
        title: "Numbers you can read in a minute",
        text: "Live reports without a single spreadsheet.",
        tone: "soft",
        screen: "report",
        flip: true,
        points: ["Updates on its own", "Share with one link", "Export when you need it"],
      },
      {
        id: "start",
        kind: "steps",
        title: "Ready in five minutes",
        items: [
          { title: "Create your space", text: "With your work email." },
          { title: "Invite your team", text: "Send one link." },
          { title: "Start working", text: "Use a template or begin fresh." },
        ],
      },
      {
        id: "plans",
        nav: "Pricing",
        kind: "plans",
        title: "Start free. Grow when ready.",
        items: [
          { title: "Free", price: "0", points: ["3 people", "Tasks and chat", "1 GB files"] },
          { title: "Team", price: "499 a month", points: ["20 people", "Live reports", "50 GB files"], best: true },
          { title: "Company", price: "Talk to us", points: ["No people limit", "Single sign-on", "Priority help"] },
        ],
      },
      {
        id: "questions",
        nav: "Questions",
        kind: "faq",
        title: "Good questions",
        items: [
          { title: "Do I need a card to start?", text: "No. The free plan has no time limit." },
          { title: "Is there a mobile app?", text: "Yes, for Android and iPhone." },
          { title: "Can I leave with my data?", text: "Yes, export everything in one click." },
        ],
      },
      {
        id: "contact",
        kind: "contact",
        title: "Try it with your team",
        tone: "accent",
        fields: ["Work email", "Team size"],
        button: "Start free",
        info: [{ title: "Get the app", text: "App Store and Google Play" }, { title: "Support", text: "Your support email" }],
      },
    ],
  },
};
