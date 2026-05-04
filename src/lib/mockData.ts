/**
 * Mock API / seed data for Skillshop demo.
 * Customer self-registers on the site; worker profile is backend-seeded.
 */

export type ServiceCategory = {
  id: string;
  /** Labels mirror design copy (including typos) where noted */
  label: string;
};

/** Order matches Group_342 artwork grid (3×4). */
export const SERVICE_CATEGORIES: ServiceCategory[] = [
  { id: "plumber", label: "PLUMBER" },
  { id: "mason", label: "MASON" },
  { id: "electict", label: "ELECTICT" },
  { id: "copper", label: "COPPER" },
  { id: "electronic", label: "ELECTRONIC" },
  { id: "battery", label: "BATTERY" },
  { id: "other-metals", label: "OTHER METALS" },
  { id: "glass", label: "GLASS" },
  { id: "oil", label: "OIL & LUBRICANTS" },
  { id: "rubber", label: "RUBBER ITEMS" },
  { id: "rubber-dup", label: "RUBBER ITEMS" },
  { id: "more", label: "MORE" },
];

export const SEARCH_SUGGESTIONS = ["Plum", "Plumbe", "Plumber", "Plumber"];

export type SkillWorker = {
  id: string;
  name: string;
  rating: number;
  hourlyRateInr: number;
  avatarUrl: string;
};

const WORKER_NAME_POOL = [
  "Rajesh Kumar",
  "Priya Sharma",
  "Amit Patel",
  "Sunita Devi",
  "Vikram Singh",
  "Anjali Nair",
  "Mohammed Rafiq",
  "Deepa Iyer",
  "Karthik Menon",
  "Lakshmi Reddy",
  "Suresh Yadav",
  "Fatima Khan",
] as const;

/**
 * Deterministic mock workers for any skill grid cell (by index in SERVICE_CATEGORIES).
 */
export function getWorkersForSkill(skillId: string): SkillWorker[] {
  const index = Math.max(
    0,
    SERVICE_CATEGORIES.findIndex((c) => c.id === skillId),
  );
  const count = 4;
  const avatarBg = ["5D94C3", "4292C6", "C24D89", "4A90E2"] as const;
  return Array.from({ length: count }, (_, i) => {
    const seed = index * 17 + i * 31;
    const rating = Math.round((3.6 + (seed % 14) / 10) * 10) / 10;
    const hourlyRateInr = 180 + (seed % 320);
    const name = WORKER_NAME_POOL[(index + i) % WORKER_NAME_POOL.length];
    const initials = name
      .split(/\s+/)
      .map((p) => p[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
    const bg = avatarBg[seed % avatarBg.length];
    return {
      id: `skill-${skillId}-w-${i}`,
      name,
      rating: Math.min(5, rating),
      hourlyRateInr,
      avatarUrl: `https://placehold.co/96x96/${bg}/ffffff?text=${encodeURIComponent(initials)}`,
    };
  });
}

export function getServiceLabel(skillId: string): string {
  return SERVICE_CATEGORIES.find((c) => c.id === skillId)?.label ?? skillId;
}

export function findWorkerForBooking(
  skillId: string,
  workerId: string,
): SkillWorker | null {
  return (
    getWorkersForSkill(skillId).find((w) => w.id === workerId) ?? null
  );
}

export type JobPhase = "active" | "past";

export type JobCardModel = {
  id: string;
  title: string;
  statusLine: string;
  dateTimeLine: string;
  priceInr: number;
  energyPoints: number;
  treePoints: number;
  avatarUrl: string;
  phase: JobPhase;
  clientName: string;
  clientPhone: string;
  addressLine: string;
  city: string;
  pincode: string;
  /** Full string passed to Google Maps search */
  mapQuery: string;
  /** Past jobs: link to MOCK_REVIEWS id for review detail sheet */
  linkedReviewId?: string;
};

const AVATAR_PLACEHOLDER =
  "https://placehold.co/120x120/F9EED9/333333?text=Worker";

export const MOCK_JOBS: JobCardModel[] = [
  {
    id: "1",
    title: "Sell request 4",
    statusLine: "Expected pickup",
    dateTimeLine: "11 July 2pm to 6pm",
    priceInr: 800,
    energyPoints: 40,
    treePoints: 123,
    avatarUrl: AVATAR_PLACEHOLDER,
    phase: "active",
    clientName: "Jane Customer",
    clientPhone: "+91 98639 55539",
    addressLine: "Flat 402, Sunrise Apartments, Near Metro Gate 2",
    city: "Mumbai",
    pincode: "400058",
    mapQuery: "Sunrise Apartments Andheri West Mumbai 400058",
  },
  {
    id: "2",
    title: "Sell request 4",
    statusLine: "Closed",
    dateTimeLine: "11 July 2:11pm",
    priceInr: 800,
    energyPoints: 40,
    treePoints: 123,
    avatarUrl: AVATAR_PLACEHOLDER,
    phase: "past",
    clientName: "Clark Smith",
    clientPhone: "+91 91234 56780",
    addressLine: "12/B, Rose Villa, Carter Road",
    city: "Mumbai",
    pincode: "400052",
    mapQuery: "Carter Road Bandra West Mumbai",
    linkedReviewId: "r1",
  },
  {
    id: "3",
    title: "Sell request 4",
    statusLine: "Closed",
    dateTimeLine: "11 July 4:10pm",
    priceInr: 800,
    energyPoints: 40,
    treePoints: 123,
    avatarUrl: AVATAR_PLACEHOLDER,
    phase: "past",
    clientName: "Priya Nair",
    clientPhone: "+91 99887 76655",
    addressLine: "Tower B, Palm Heights, Powai",
    city: "Mumbai",
    pincode: "400076",
    mapQuery: "Palm Heights Powai Mumbai",
    linkedReviewId: "r2",
  },
  {
    id: "4",
    title: "Sell request 4",
    statusLine: "Closed",
    dateTimeLine: "11 July 4:10pm",
    priceInr: 800,
    energyPoints: 40,
    treePoints: 123,
    avatarUrl: AVATAR_PLACEHOLDER,
    phase: "past",
    clientName: "Rahul Verma",
    clientPhone: "+91 90000 11223",
    addressLine: "Shop 3, Link Square Mall, Malad",
    city: "Mumbai",
    pincode: "400064",
    mapQuery: "Link Square Mall Malad West Mumbai",
    linkedReviewId: "r1",
  },
];

export type ReviewModel = {
  id: string;
  authorName: string;
  authorAvatar: string;
  rating: number;
  sectionTitle?: string;
  sectionBody?: string;
  wrongTitle?: string;
  wrongBody?: string;
  improvedTitle?: string;
  improvedBody?: string;
};

export const MOCK_REVIEWS: ReviewModel[] = [
  {
    id: "r1",
    authorName: "Clark Smith",
    authorAvatar: "https://placehold.co/64x64/cccccc/333333?text=C",
    rating: 4.2,
    wrongTitle: "WHAT IS WRONG:",
    wrongBody:
      "Chris is a good person, but there is one problem...",
    improvedTitle: "WHAT COULD BE IMPROVED",
    improvedBody:
      "His English is not so good as everyone expected.",
  },
  {
    id: "r2",
    authorName: "Clark Smith",
    authorAvatar: "https://placehold.co/64x64/111111/ffffff?text=C",
    rating: 5,
    sectionTitle: "WHAT IS GOOD",
    sectionBody: "Nice and professional person.",
  },
];

export function getReviewById(id: string): ReviewModel | undefined {
  return MOCK_REVIEWS.find((r) => r.id === id);
}

/** Seeded worker (added from backend — not self-registered). */
export const WORKER_PROFILE = {
  id: "worker-1",
  name: "John Doe",
  email: "worker@skillshop.demo",
  phone: "0007354920733452",
  otp: "8155871971097",
  profileImage: "https://placehold.co/160x160/e0e0e0/666666?text=Photo",
  source: "backend_seed" as const,
};

/** Demo customer after registration. */
export const CUSTOMER_PROFILE = {
  id: "customer-1",
  name: "Jane Customer",
  email: "johndoe@gmail.com",
  phone: "+919863955395",
  source: "website_registration" as const,
};
