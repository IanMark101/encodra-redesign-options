// Routes match the production Encodra app (c:\Encodra\encodra) so this page drops in as-is.
// They 404 in this standalone preview project — that's expected.
export const links = {
  login: "/auth",
  register: "/auth?tab=register",
  about: "/about",
  howItWorks: "/how-it-works",
  earning: "/earning-rewards",
  faq: "/faq",
  support: "/support",
  guidelines: "/guidelines",
  terms: "/terms",
  privacy: "/privacy",
  // Production serves this from /logo-mark.png; remote copy keeps the preview working.
  logoMark: "https://encodradigital.com/wp-content/plugins/encodra-core/assets/img/logo-mark.png",
};

/**
 * Complan figures. In production these are live-computed from app_settings
 * (activation_price, referral_bonus, invite goals, withdrawal schedule/limits) —
 * swap these constants for the settings values when integrating.
 */
export const complan = {
  activationPrice: 190,
  referralBonus: 110,
  members: "3,400+",
  phoneShare: "90%",
  payoutWindow: "6:00 PM – 9:00 PM",
  minWithdrawal: 300,
  inviteTiers: [10, 20, 30, 50],
  batchTargets: [15, 20, 25],
  payoutPartners: ["GCash", "Maya", "GoTyme", "MariBank"],
};

export const peso = (n: number) => `₱${n.toLocaleString("en-PH")}`;

export const wallets = [
  {
    name: "Tasking Wallet",
    source: "Encoding task batch payouts",
    min: 300,
    max: "₱1,000",
    deduction: "10%",
  },
  {
    name: "Direct Referral Wallet",
    source: "₱110 for each friend's first login",
    min: 300,
    max: "No max",
    deduction: "None",
  },
  {
    name: "Incentive Bonus Income",
    source: "Daily invite goal rewards",
    min: 300,
    max: "No max",
    deduction: "None",
  },
];

export const taskTypes = [
  { id: "numbers", name: "Typing Numbers", body: "Read wavy, distorted digits and type the numbers." },
  { id: "color", name: "Color Solving", body: "Find the named shape and type its color, in English or Tagalog." },
  { id: "captcha", name: "Captcha Encoding", body: "Read a case-sensitive captcha and type it exactly." },
] as const;

export const navItems = [
  { label: "Ways to earn", href: "#earn" },
  { label: "Try it", href: "#practice" },
  { label: "How to join", href: "#how-it-works" },
  { label: "Complan", href: "#complan" },
  { label: "FAQ", href: "#faq" },
];

export const faqs = [
  {
    q: "How do I join?",
    a: "Encodra is invite-only. Get a single-use activation code and the username of the member who invited you, then register with your name, username, Philippine mobile number, and password.",
  },
  {
    q: "Where do I get an activation code?",
    a: "From the member who invited you (your upline) or an authorized reseller. Codes aren't sold on this website, and there's no payment inside Encodra.",
  },
  {
    q: "What tasks will I do?",
    a: "Three quick visual tasks: Typing Numbers, Color Solving, and Captcha Encoding. You earn 1 point per correct answer, and each completed batch pays a peso reward into your Tasking Wallet.",
  },
  {
    q: "When and how can I withdraw?",
    a: "Every day from 6:00 PM to 9:00 PM (Philippine time), to GCash, Maya, GoTyme, or MariBank. The minimum withdrawal is ₱300 per wallet.",
  },
  {
    q: "Why was I logged out on my other phone?",
    a: "For security, your account stays signed in on one device at a time. Logging in on a new device signs out the old one.",
  },
  {
    q: "I was a member on the old site. How do I log in?",
    a: "Log in with your username as usual. If your account came from the old system, you'll be asked to confirm your registered mobile number and set a new password once.",
  },
];

/** Version 2 keeps visitors inside its own design for log in / register. */
export const linksV2 = { ...links, login: "/v2/auth", register: "/v2/auth?tab=register" };
