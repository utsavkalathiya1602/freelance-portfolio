import type { ArtName } from "@/components/preview/Art";
import type { BusinessType } from "@/data/website-preview";

/**
 * The one-page website shown for each business type: its first screen and its own sections.
 * All of it is sample text. Reviews, names and contact details stay as clear placeholders.
 */

type Item = { title: string; text?: string; meta?: string; art?: ArtName };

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
  | { kind: "mosaic"; items: { title: string; art: ArtName }[] }
  /** Picture on one side, points on the other. */
  | { kind: "split"; art: ArtName; points: string[]; flip?: boolean }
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
  layout: "split" | "center" | "poster" | "panel" | "wall";
  shape?: "soft" | "arch" | "circle";
  /** Booking or search bar under the headline. */
  bar?: string[];
  /** Short facts under the first screen. */
  facts?: string[];
  /** Pictures for the "wall" layout. */
  arts?: [ArtName, ArtName, ArtName];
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
    hero: { layout: "split", shape: "arch" },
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
          { title: "Colour and styling", art: "dryer" },
          { title: "Makeup", art: "lipstick" },
          { title: "Nail art", art: "polish" },
          { title: "Hair care", art: "comb" },
          { title: "Skin care", art: "cream" },
        ],
      },
      {
        id: "bridal",
        nav: "Bridal",
        kind: "split",
        title: "Your bridal day, planned calmly",
        text: "One team for your trial, functions and wedding day.",
        tone: "dark",
        art: "veil",
        flip: true,
        points: ["Trial look before the date", "Hair, makeup and draping together", "We come to your home or venue"],
      },
      {
        id: "team",
        kind: "people",
        title: "Meet your stylists",
        items: [
          { title: "Your stylist", text: "Cuts and colour" },
          { title: "Your stylist", text: "Skin and facials" },
          { title: "Your stylist", text: "Bridal makeup" },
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
    hero: { layout: "split", shape: "soft", facts: ["Same-day appointments", "Short waiting time", "Reports on your phone"] },
    sections: [
      {
        id: "treatments",
        nav: "Treatments",
        kind: "cards",
        columns: 4,
        title: "How we can help",
        items: [
          { title: "General check-up", text: "For fever, pain and everyday worries.", art: "stethoscope" },
          { title: "Heart and sugar", text: "Regular tests and clear advice.", art: "heart" },
          { title: "Child care", text: "Growth checks and vaccines.", art: "drop" },
          { title: "Lab tests", text: "Samples taken at the clinic.", art: "flask" },
        ],
      },
      {
        id: "doctor",
        nav: "Doctor",
        kind: "split",
        title: "Meet Dr. Your Name",
        text: "Qualification, specialty and registration number go here.",
        tone: "soft",
        art: "doctor",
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
    hero: { layout: "split", shape: "circle" },
    sections: [
      {
        id: "specials",
        kind: "cards",
        columns: 3,
        title: "Today from our kitchen",
        items: [
          { title: "Chef's bowl", text: "Warm, filling and full of colour.", meta: "320", art: "bowl" },
          { title: "Wood-fired pizza", text: "Thin base, fresh cheese and basil.", meta: "380", art: "pizza" },
          { title: "Slow coffee", text: "Roasted in small batches.", meta: "160", art: "cup" },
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
        art: "pot",
        points: ["Spices ground every morning", "Vegetables from the local market", "Jain options on request"],
      },
      {
        id: "gallery",
        kind: "mosaic",
        title: "A look inside",
        items: [
          { title: "The dining room", art: "table" },
          { title: "Fresh plates", art: "bowl" },
          { title: "Coffee bar", art: "cup" },
          { title: "Desserts", art: "cake" },
          { title: "Pizza nights", art: "pizza" },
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
    hero: { layout: "panel" },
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
          { title: "Everyday bag", meta: "1,299", art: "bag" },
          { title: "Table lamp", meta: "1,849", art: "lamp" },
          { title: "Indoor plant", meta: "499", art: "plant" },
          { title: "Coffee set", meta: "899", art: "cup" },
          { title: "Scented candle", meta: "349", art: "candle" },
          { title: "Skin cream", meta: "599", art: "cream" },
          { title: "Gift box", meta: "1,499", art: "gift" },
          { title: "Wall clock", meta: "999", art: "clock" },
        ],
      },
      {
        id: "gifts",
        nav: "Gifts",
        kind: "split",
        title: "Gifts, packed and ready",
        text: "Choose a box, add a note and send it straight to their door.",
        tone: "accent",
        art: "gift",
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
    hero: { layout: "poster", facts: ["Strength", "Cardio", "Yoga", "Boxing"] },
    sections: [
      {
        id: "training",
        kind: "cards",
        columns: 3,
        title: "Choose how you train",
        items: [
          { title: "Strength", text: "Free weights, racks and a plan that grows with you.", art: "dumbbell" },
          { title: "Cardio", text: "Short, hard sessions that leave you smiling.", art: "bike" },
          { title: "Yoga and mobility", text: "Move better and recover faster.", art: "yoga" },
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
          { title: "Your trainer", text: "Strength" },
          { title: "Your trainer", text: "Boxing and HIIT" },
          { title: "Your trainer", text: "Yoga" },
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
    hero: { layout: "split", shape: "soft", bar: ["Check in", "Check out", "Guests"] },
    sections: [
      {
        id: "rooms",
        nav: "Rooms",
        kind: "cards",
        columns: 3,
        title: "Rooms made for good sleep",
        items: [
          { title: "Garden room", text: "Queen bed, garden view, breakfast.", meta: "3,200 a night", art: "bed" },
          { title: "Family suite", text: "Two rooms, space for four.", meta: "5,400 a night", art: "sofa" },
          { title: "Pool villa", text: "Private pool and a quiet terrace.", meta: "8,900 a night", art: "pool" },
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
          { title: "The beach, 5 minutes away", art: "beach" },
          { title: "Hill walks", art: "hills" },
          { title: "Local cafes", art: "cup" },
          { title: "Old town", art: "tower" },
          { title: "Garden trails", art: "plant" },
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
    hero: { layout: "wall", arts: ["mandap", "balloon", "stage"] },
    sections: [
      {
        id: "events",
        nav: "Events",
        kind: "cards",
        columns: 3,
        title: "What are we celebrating?",
        items: [
          { title: "Weddings", text: "Every function, one team.", art: "mandap" },
          { title: "Birthdays", text: "Themes they will talk about.", art: "balloon" },
          { title: "Company events", text: "Stage, sound and guest care.", art: "stage" },
        ],
      },
      {
        id: "gallery",
        nav: "Gallery",
        kind: "mosaic",
        title: "Scenes from our events",
        items: [
          { title: "Evening wedding", art: "couple" },
          { title: "Flower stage", art: "mandap" },
          { title: "Cake table", art: "cake" },
          { title: "Live music", art: "stage" },
          { title: "Dinner setup", art: "table" },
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
    hero: { layout: "panel", facts: ["Small batches", "Weekly tests", "Doubt time every day"] },
    sections: [
      {
        id: "courses",
        nav: "Courses",
        kind: "cards",
        columns: 3,
        title: "Find the right course",
        items: [
          { title: "School tuition", text: "Maths, science and English.", meta: "Class 8 to 10", art: "book" },
          { title: "Science stream", text: "Physics, chemistry and maths.", meta: "Class 11 and 12", art: "flask" },
          { title: "Spoken English", text: "Speak with confidence.", meta: "3 months", art: "chat" },
        ],
      },
      {
        id: "method",
        kind: "split",
        title: "We teach until it is clear",
        text: "Every chapter follows the same simple plan.",
        tone: "soft",
        art: "board",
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
          { title: "Your teacher", text: "Mathematics" },
          { title: "Your teacher", text: "Physics" },
          { title: "Your teacher", text: "English" },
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
    hero: { layout: "poster", facts: ["New drop", "Limited pieces", "Free size exchange"] },
    start: "drop",
    sections: [
      {
        id: "drop",
        nav: "New drop",
        kind: "cards",
        columns: 4,
        title: "The new drop",
        items: [
          { title: "Box tee", meta: "1,199", art: "tee" },
          { title: "Street jacket", meta: "3,499", art: "jacket" },
          { title: "Court sneaker", meta: "4,299", art: "shoe" },
          { title: "Six-panel cap", meta: "799", art: "cap" },
        ],
      },
      {
        id: "lookbook",
        nav: "Lookbook",
        kind: "mosaic",
        title: "Lookbook",
        tone: "dark",
        items: [
          { title: "Night shift", art: "jacket" },
          { title: "Off duty", art: "tee" },
          { title: "On foot", art: "shoe" },
          { title: "Head up", art: "cap" },
          { title: "Carry all", art: "bag" },
        ],
      },
      {
        id: "fabric",
        nav: "Fabric",
        kind: "split",
        title: "Heavy cotton. Clean cut.",
        text: "Made in small numbers, so we can check every piece.",
        art: "tee",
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
    hero: { layout: "center" },
    start: "collections",
    sections: [
      {
        id: "collections",
        nav: "Collections",
        kind: "cards",
        columns: 4,
        title: "Collections",
        items: [
          { title: "Rings", text: "For promises and every day.", art: "ring" },
          { title: "Necklaces", text: "Light chains to bridal sets.", art: "necklace" },
          { title: "Earrings", text: "Studs, drops and jhumkas.", art: "earring" },
          { title: "Bangles", text: "Made to your size.", art: "bangle" },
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
    hero: { layout: "wall", arts: ["couple", "hills", "portrait"] },
    sections: [
      {
        id: "work",
        nav: "Work",
        kind: "mosaic",
        title: "Selected work",
        tone: "dark",
        items: [
          { title: "Two days by the sea", art: "couple" },
          { title: "Portraits", art: "portrait" },
          { title: "Travel stories", art: "hills" },
          { title: "Short films", art: "film" },
          { title: "Families", art: "house" },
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
        art: "camera",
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
    hero: { layout: "center", bar: ["Location", "Type of home", "Budget"] },
    start: "homes",
    sections: [
      {
        id: "homes",
        nav: "Homes",
        kind: "cards",
        columns: 3,
        title: "Homes ready to visit",
        items: [
          { title: "Lake View Apartments", text: "3 bed, 2 bath, 1,450 sq ft", meta: "78 lakh", art: "tower" },
          { title: "Garden Villa", text: "4 bed, 4 bath, 2,800 sq ft", meta: "1.9 crore", art: "villa" },
          { title: "City Studio", text: "1 bed, 1 bath, 540 sq ft", meta: "26 lakh", art: "house" },
        ],
      },
      {
        id: "areas",
        nav: "Areas",
        kind: "mosaic",
        title: "Explore by area",
        tone: "soft",
        items: [
          { title: "Riverside", art: "tower" },
          { title: "Green belt", art: "villa" },
          { title: "Old city", art: "house" },
          { title: "Hill road", art: "hills" },
          { title: "New township", art: "tower" },
        ],
      },
      {
        id: "help",
        kind: "split",
        title: "From first visit to your keys",
        text: "One person helps you through the whole purchase.",
        art: "key",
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
    hero: { layout: "center" },
    sections: [
      {
        id: "tasks",
        nav: "Features",
        kind: "split",
        title: "Every task in one clear list",
        text: "See what is next, who has it and when it is due.",
        art: "check",
        points: ["Sorts your day for you", "Reminders that make sense", "Works without internet"],
      },
      {
        id: "reports",
        kind: "split",
        title: "Numbers you can read in a minute",
        text: "Live reports without a single spreadsheet.",
        tone: "soft",
        art: "chart",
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
