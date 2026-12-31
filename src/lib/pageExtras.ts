export type PageExtra = {
  endpoint: string;
  /** Part of the saved data to read, e.g. "aboutus" → "chairmanMessage". */
  section?: string;
  /** For lists saved per page: use the entry whose slug is this page's address. */
  bySlug?: boolean;
  images?: string[];
  texts?: { field: string; heading?: string; link?: string }[];
  cards?: { field?: string; heading?: string; title: string; image?: string; lines: string[] };
};

/** Page address → admin fields to show at the end of that page. */
export const PAGE_EXTRAS: Record<string, PageExtra[]> = {
  "/mandatory-disclosure": [
    { endpoint: "mandatorydisclosure", images: ["images"] },
  ],
  "/code-of-conduct-discipline": [
    { endpoint: "codeofconduct", images: ["images"], texts: [{ field: "content" }] },
  ],
  "/certificate-programs": [
    { endpoint: "certificates", images: ["bannerImage", "images"] },
  ],
  "/guest-lectures": [
    { endpoint: "guestlectures", images: ["bannerImage"] },
  ],
  "/industrial-visits": [
    { endpoint: "industrialvisits", images: ["bannerImage"] },
  ],
  "/downloads": [
    { endpoint: "downloads", images: ["images"] },
  ],
  "/past-papers": [
    { endpoint: "pastpapers", images: ["bannerImage", "images"] },
  ],
  "/student-portal": [
    { endpoint: "studentportal", images: ["bannerImage", "images"], texts: [{ field: "link", link: "Open the student portal" }] },
  ],
  "/careers": [
    { endpoint: "careers", images: ["images"] },
  ],
  "/contact": [
    { endpoint: "contact", images: ["images"], texts: [{ field: "workingHours", heading: "Working Hours" }] },
  ],
  "/feedback": [
    { endpoint: "contact", section: "feedbackPage", images: ["bannerImage"] },
  ],
  "/library": [
    { endpoint: "facilities", bySlug: true, images: ["bannerImage"] },
  ],
  "/hostel": [
    { endpoint: "facilities", bySlug: true, images: ["bannerImage"] },
  ],
  "/auditorium-sports": [
    { endpoint: "facilities", bySlug: true, images: ["bannerImage"] },
  ],
  "/herbal-garden": [
    { endpoint: "facilities", bySlug: true, images: ["bannerImage"] },
  ],
  "/human-anatomy": [
    { endpoint: "facilities", bySlug: true, images: ["bannerImage"] },
  ],
  "/infrastructure": [
    { endpoint: "facilities", bySlug: true, images: ["bannerImage"] },
  ],
};
