// Brand config — hydrated at scaffold time by build_site.py from
// plan-input.json and the client record. All {{TOKENS}} are replaced
// by the scaffold step; this file should not be hand-edited after that.

export const brand = {
  slug: "all-pro-plumbing",
  displayName: "All Pro Plumbing Heating and Air",
  // THE BUSINESS NAME every name block prints (Santino 2026-12-06,
  // scripts/site_name_match.py): Google's public name for the main profile,
  // or the full new name once the rename switched the site. Read through
  // src/lib/siteName.ts googleNameOr(). Empty = each block's older field.
  googleName: "All Pro Plumbing Heating & Air",
  shortName: "All Pro",
  legalName: "All Pro Plumbing Heating and Air",
  domain: "allproplumbingheatingandair.com",
  canonicalUrl: "https://allproplumbingheatingandair.com",
  phone: "(661) 863-9242",
  phoneRaw: "+16618639242",
  // Sitewide call-tracking display number (DNI — see BaseLayout).
  // Schema/NAP keep the canonical number above.
  trackingPhone: "(661) 744-2306",
  trackingPhoneRaw: "+16617442306",
  email: "info@allproplumbingheatingandair.com",
  hours: "24/7",
  // AVAILABILITY 24/7 (Santino 2026-11-21, scripts/availability.py): calls are
  // answered 24/7 (the AI receptionist), every trade, default true; false only
  // when the client said not to. Separate from the emergency-SERVICE rule
  // (emergency_policy.py, the `hours` gate above). openingHoursSpec = the
  // schema hours (scripts/schema_hours.py): 24/7 when available, else the
  // real Google hours, else none.
  available247: true,
  openingHoursSpec: [{"days": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], "opens": "00:00", "closes": "23:59"}] as { days: string[]; opens: string; closes: string }[],
  foundedYear: "",
  primaryCity: "Bakersfield",
  primaryState: "CA",
  streetAddress: "",
  postalCode: "",
  lat: "",
  lng: "",
  placeId: "",
  googleCid: "",
  imagesBase: "https://images.allproplumbingheatingandair.com",
  googleMapsApiKey: "AIzaSyDrYnSuDu-hFvKHEcQCjwb-zsMebInPneU",
  // Analytics — set post-scaffold (scripts/analytics_set.py / create_ga4.py); no-op if empty
  ga4MeasurementId: "G-S1L0GF0J60",
  clarityProjectId: "zkt0wu74k5",
  logoUrl: "/images/logo.webp", // preview: switch to images.allproplumbingheatingandair.com/brand/... at production cutover
  licenseNumbers: [] as string[],
  licenseAuthority: "",
  licenseType: "",
  // Operator-confirmed "licensed & insured" attestation from plan-input.json —
  // lets the TrustStrip show the badge before a license number is on file.
  licensedInsuredAttested: false as boolean,
  certifications: [] as string[],
  trustBadges: [] as string[],
  jobPhotos: ["https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783380243102/site-gallery/1756f55702cc4133c7b8.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783380243102/site-gallery/e0e5423da90ea53058b3.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783380243102/site-gallery/7600b27f8aa03c5b67c8.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783380243102/site-gallery/40ed168a5b98f0032c51.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783380243102/site-gallery/ca8be894c1762cde1159.jpg"] as string[],
  sameAsUrls: [] as string[], // 2026-09-13: purged 8 wrong-entity URLs (Oceanside/Ontario/St George same-name companies); nap_audit rows marked wrong_entity; nightly sync rebuilds from verified-ours only
  credentials: [{"name": "Contractor License", "kind": "license", "number": "960566", "state": "CA", "holder": "company"}] as { name: string; kind: string; number?: string; authority?: string; url?: string; since?: string; state?: string; holder?: string; course?: string }[],
  credentialsLine: [{"text": "Licensed in CA (#960566)"}] as { text: string; url?: string }[],
  // GBP rating fields — synced from the live Google Business Profile by
  // scripts/sync_brand_reviews.py; never hand-edited (real ratings only).
  gbpRatingValue: "5.0",
  gbpReviewCount: "8",
  gbpReviews: [
    { author: "Haily", rating: 5, text: "I called them at the last minute, especially with the holidays approaching, and they were able to come out immediately. Brett did an excellent job! He took the time to answer all my questions and address some additional plumbing concerns I had. I’m so glad I called because they were able to resolve…", when: "December 2026" },
    { author: "Jimonte", rating: 5, text: "This company was very welcoming and nice. They were really informational when I talk to them.!", when: "November 2026" },
    { author: "Karen", rating: 5, text: "We needed restoration repair for our bathroom. I called and spoke with Jack, the owner, and he was prompt, professional, and provided a very reasonable estimate. The crew was on time, explained everything to us and did a great job. You can’t even tell our bathroom had any water damage. Thank you!", when: "October 2026" },
    { author: "Brittany", rating: 5, text: "All Pro Plumbing was amazing the tech was super nice and got my toilet working again!! They should have more companies out there like this one he gave great customer service!", when: "October 2026" },
    { author: "Neri", rating: 5, text: "Great service, and competitive plumbing prices.", when: "October 2026" },
    { author: "Shana", rating: 5, text: "I called All Pro Plumbing for a slow shower draining drain. Great service fair prices and very knowledgeable plumbers. Highly recommended!", when: "October 2026" },
  ] as { author: string; rating: number; text: string; when: string }[],
  tagline: "24/7 plumbing, heating and air service in Bakersfield, CA.",
  ctaLabel: "24/7 Emergency Line",
} as const;

export const entityId = `${brand.canonicalUrl}/#identity`;
