/* Gallery entries reference assets under /public. Keep liveUrl limited to real public deployments. */

export type GalleryItem = {
  id: string;
  title: string;
  caption: string;
  /** Path under /public, e.g. "gallery/ui-ux-design/dashboard.webp". Omit while it is a placeholder. */
  image?: string;
  alt?: string;
  /** CSS object-position used when the image is cropped into a project-card preview, e.g. "50% 20%". */
  focus?: string;
  /** Real public deployment URL (https only). */
  liveUrl?: string;
  /** Optional autoplaying project demo video, referenced under /public. */
  video?: string;
  /** Optional small project mark shown beside its frontend gallery title. */
  logo?: string;
  /** Multiple images are treated as a group and opened as a manual slider. */
  images?: GallerySlide[];
};

export type GallerySlide = { image: string; caption: string; alt: string };

const visualFiles = [
  "1.png", "1.2.png", "1.3.png", "1.4.png", "2.1.png", "2.2.png", "2.3.png", "2.4.png",
  "3.1.png", "3.2.png", "3.3.png", "4.png", "4.1.png", "4.2.png", "4.3.png", "4.4.png",
  "5.png", "5.1.png", "5.2.png", "5.3.png", "5.4.png", "5.5.png", "5.6.png", "6.png",
  "7.png", "7.1.png", "7.2.png", "7.3.png", "8.png", "8.1.png", "9.png", "9.1.png",
  "9.2.png", "9.3.png", "9.4.png", "9.5.png", "10.png", "10.2.png", "10.3.png", "10.4.png",
  "10.5.png", "10.6.png", "10.7.png", "10.8.png", "10.9.png", "10.10.png", "10.11.png",
  "10.12.png", "10.13.png", "10.14.png", "11.png", "12.png", "12.1.png", "12.2.png",
  "12.3.png", "12.4.png", "13.png", "15.png", "15.2.png", "15.3.png", "15.4.png",
  "15.5.png", "16.png", "17.png", "19.png", "20.png", "54.png", "66.png",
];

const groupTitles: Record<string, string> = {
  "1": "SAGAYAN 2026",
  "2": "Batch Rinayag",
  "3": "SIYASAT 2026",
  "4": "SAGAYAN Intramurals",
  "5": "HALALAN 2026",
  "7": "House Baratheon",
  "8": "KASADYA Match Results",
  "9": "Editorial Board",
  "10": "Clickwise Issue 4",
  "12": "5G in Marawi",
  "15": "Esports Summer Cup",
};

const singleTitles: Record<string, string> = {
  "1.png": "SAGAYAN 2026",
  "4.png": "T-Rex Runner-Up",
  "5.png": "HALALAN 2026",
  "6.png": "Learning Modality Survey",
  "7.png": "House Baratheon",
  "8.png": "KASADYA Match Results",
  "9.png": "Editorial Board & Staff",
  "10.png": "Clickwise Issue 4",
  "11.png": "T-Rex Softball Win",
  "12.png": "5G in Marawi",
  "13.png": "Alumni Congratulations",
  "15.png": "Holy Week 2025",
  "16.png": "Join the Editorial Board",
  "17.png": "Join the Editorial Board",
  "19.png": "Congratulations, Prof. Asakil",
  "20.png": "Eid Al-Adha Mubarak",
  "54.png": "Eid Al-Fitr Mubarak",
  "66.png": "Ramadhan Kareem",
};

const visualItems: GalleryItem[] = (() => {
  const numbered = visualFiles.map((file) => ({
    file,
    match: /^(\d+)(?:\.(\d+))?\.(?:png|jpe?g|webp)$/i.exec(file)!,
  }));
  const groups = new Map<string, typeof numbered>();
  numbered.filter(({ match }) => match[2]).forEach((entry) => {
    const group = groups.get(entry.match[1]) ?? [];
    group.push(entry);
    groups.set(entry.match[1], group);
  });
  const emitted = new Set<string>();
  const items: GalleryItem[] = [];
  for (const entry of numbered) {
    const groupId = entry.match[1];
    const group = groups.get(groupId);
    if (entry.match[2] && group && group.length > 1) {
      if (emitted.has(groupId)) continue;
      emitted.add(groupId);
      const slides = group.sort((a, b) => Number(a.match[2]) - Number(b.match[2]));
      items.push({
        id: `visual-editorial-group-${groupId}`,
        title: groupTitles[groupId] ?? `Editorial Collection ${groupId}`,
        caption: "Visual and editorial design.",
        images: slides.map(({ file }, i) => ({
          image: `gallery/visual-editorial/${file}`,
          caption: `${groupTitles[groupId] ?? `Editorial Collection ${groupId}`} · Image ${i + 1}`,
          alt: `Visual and editorial design, group ${groupId}, image ${i + 1}`,
        })),
      });
    } else if (!entry.match[2]) {
      items.push({
        id: `visual-editorial-${entry.file}`,
        title: singleTitles[entry.file] ?? `Editorial Design ${entry.match[1]}`,
        caption: "Visual and editorial design.",
        image: `gallery/visual-editorial/${entry.file}`,
        alt: `Visual and editorial design ${entry.match[1]}`,
      });
    }
  }
  return items;
})();

export type GalleryPageData = {
  slug: "visual-editorial" | "ui-ux-design" | "frontend-projects";
  eyebrow: string;
  title: string;
  accent: string;
  subtitle: string;
  items: GalleryItem[];
};

export const galleryPages: Record<GalleryPageData["slug"], GalleryPageData> = {
  "visual-editorial": {
    slug: "visual-editorial",
    eyebrow: "Visual Communication",
    title: "Visual and ",
    accent: "Editorial.",
    subtitle: "Publication layouts, pubmats, and editorial designs.",
    items: visualItems,
  },
  "ui-ux-design": {
    slug: "ui-ux-design",
    eyebrow: "Interface Design",
    title: "UI/UX ",
    accent: "Design.",
    subtitle: "Selected interface work for student services and tourism in Lanao.",
    items: [
      {
        id: "uiux-loop",
        title: "Loop",
        logo: "logo/loop.png",
        caption: "A social app concept for connecting, sharing, and discovering posts.",
        images: [
          { image: "gallery/ui-ux-design/Loop/01 Login.png", caption: "Loop · Login", alt: "Login screen for the Loop app." },
          { image: "gallery/ui-ux-design/Loop/02 Home.png", caption: "Loop · Home", alt: "Home feed screen for the Loop app." },
          { image: "gallery/ui-ux-design/Loop/03 Search.png", caption: "Loop · Search", alt: "Search screen for discovering content in Loop." },
          { image: "gallery/ui-ux-design/Loop/06 Profile.png", caption: "Loop · Profile", alt: "User profile screen in the Loop app." },
          { image: "gallery/ui-ux-design/Loop/08 Thread.png", caption: "Loop · Thread", alt: "Discussion thread screen in the Loop app." },
          { image: "gallery/ui-ux-design/Loop/11 Edit Profile.png", caption: "Loop · Edit profile", alt: "Profile editing screen in the Loop app." },
          { image: "gallery/ui-ux-design/Loop/Section 1.png", caption: "Loop · Full screen overview", alt: "Full overview board of the Loop app screens." },
        ],
      },
      {
        id: "uiux-cics-clearance",
        title: "CICS E-Clearance",
        logo: "logo/cics-clearance-logo.png",
        caption: "A digital clearance portal concept for student requests, approvals, notifications, and fee payment.",
        images: [
          { image: "gallery/ui-ux-design/CICS clearance/01 Sign In & Register (All Users).png", caption: "CICS E-Clearance · Sign in and registration", alt: "CICS E-Clearance sign-in and registration screens for all users." },
          { image: "gallery/ui-ux-design/CICS clearance/02 Student.png", caption: "CICS E-Clearance · Student", alt: "Student interface for the CICS E-Clearance portal." },
          { image: "gallery/ui-ux-design/CICS clearance/03 Admin.png", caption: "CICS E-Clearance · Admin", alt: "Administrator interface for the CICS E-Clearance portal." },
          { image: "gallery/ui-ux-design/CICS clearance/04 Officer.png", caption: "CICS E-Clearance · Officer", alt: "Officer interface for reviewing CICS E-Clearance requests." },
        ],
      },
      {
        id: "uiux-lakbay-lanao",
        title: "LAKBAY LANAO",
        logo: "logo/LAKBAY LANAO FIGURES.png",
        caption: "A tourism guide experience for Lanao del Sur, from visitor discovery and maps to content management.",
        liveUrl: "https://lakbay-lanao-system-9e744.web.app/",
        images: [
          { image: "gallery/ui-ux-design/lakbay lanao/Visitor (Public).png", caption: "LAKBAY LANAO · Visitor", alt: "Public visitor interface for exploring Lakbay Lanao." },
          { image: "gallery/ui-ux-design/lakbay lanao/Tourist.jpg", caption: "LAKBAY LANAO · Tourist", alt: "Tourist interface for the Lakbay Lanao guide." },
          { image: "gallery/ui-ux-design/lakbay lanao/Tourism Staff.png", caption: "LAKBAY LANAO · Tourism staff", alt: "Tourism staff interface for managing Lakbay Lanao content." },
          { image: "gallery/ui-ux-design/lakbay lanao/Administrator.png", caption: "LAKBAY LANAO · Administrator", alt: "Administrator interface for Lakbay Lanao." },
        ],
      },
    ],
  },
  "frontend-projects": {
    slug: "frontend-projects",
    eyebrow: "Web Development",
    title: "Frontend ",
    accent: "Projects.",
    subtitle: "React websites and interactive frontend projects.",
    items: [
      {
        id: "frontend-lakbay-lanao",
        title: "LAKBAY LANAO",
        logo: "logo/LAKBAY LANAO FIGURES.png",
        caption: "A tourism guide to destinations across Lanao del Sur.",
        liveUrl: "https://lakbay-lanao-system-9e744.web.app/",
        images: [
          "Screenshot 2026-12-30 154152.png",
          "Screenshot 2026-12-30 155204.png",
          "Screenshot 2026-12-30 155719.png",
          "Screenshot 2026-12-31 223320.png",
          "Screenshot 2026-12-31 223404.png",
          "Screenshot 2026-12-31 223520.png",
          "Screenshot 2026-12-31 223632.png",
          "Screenshot 2026-12-31 223648.png",
          "Screenshot 2026-12-31 223715.png",
        ].map((file, i) => ({
          image: `gallery/frontend-projects/LAKBAY LANAO/${file}`,
          caption: `LAKBAY LANAO · Screen ${i + 1}`,
          alt: `LAKBAY LANAO frontend screenshot ${i + 1}`,
        })),
      },
      {
        id: "frontend-cafe-pos",
        title: "CAFE MINI POS",
        logo: "logo/pos.png",
        caption: "A café point-of-sale system for orders, payments, inventory, and store management.",
        images: [
          "Screenshot 2026-12-31 235142.png",
          "Screenshot 2026-12-31 235202.png",
          "Screenshot 2026-12-31 235233.png",
          "Screenshot 2026-12-31 235245.png",
          "Screenshot 2026-12-31 235327.png",
          "Screenshot 2026-12-31 235347.png",
          "Screenshot 2026-12-31 235421.png",
          "Screenshot 2026-12-31 235432.png",
          "Screenshot 2026-12-31 235506.png",
          "Screenshot 2026-12-31 235548.png",
        ].map((file, i) => ({
          image: `gallery/frontend-projects/POS System fror mini cafe shop/${file}`,
          caption: `Cafe Mini POS · Screen ${i + 1}`,
          alt: `Cafe Mini POS screen ${i + 1}`,
        })),
      },
      {
        id: "frontend-loop",
        title: "LOOP",
        logo: "logo/loop.png",
        caption: "A threads-based social platform for the MSU community.",
        video: "gallery/frontend-projects/LOOP/Screen Recording 2026-12-31 233538.mp4",
      },
      {
        id: "frontend-cics-clearance",
        title: "CICS Clearance",
        logo: "logo/cics-clearance-logo.png",
        caption: "A student clearance system for requests and approvals.",
        images: ["1.png", "2.png", "3.png", "5.png", "6.png", "7.png", "8.png", "9.png", "10.png"].map((file, i) => ({
          image: `gallery/frontend-projects/CICS Clearance/${file}`,
          caption: `CICS Clearance · Screen ${i + 1}`,
          alt: `CICS Clearance frontend screenshot ${i + 1}`,
        })),
      },
      {
        id: "frontend-msu-lms",
        title: "MSU LMS",
        logo: "logo/msu lms.png",
        caption: "A learning management system for courses and activities.",
        images: ["3.png", "3.1.png", "3.2.png", "3.3.png", "3.4.png", "3.5.png", "3.6.png"].map((file, i) => ({
          image: `gallery/frontend-projects/MSU LMS/${file}`,
          caption: `MSU LMS · Screen ${i + 1}`,
          alt: `MSU LMS frontend screenshot ${i + 1}`,
        })),
      },
      {
        id: "frontend-pair-me",
        title: "PAIR ME",
        logo: "logo/pair me.png",
        caption: "A tool for pairing pastel colors and fonts.",
        liveUrl: "https://jc-glitchsys.github.io/pair-me/",
        images: ["2.png", "2.1.png", "2.2.png", "2.3.png", "2.4.png"].map((file, i) => ({
          image: `gallery/frontend-projects/PAIR ME/${file}`,
          caption: `PAIR ME · Screen ${i + 1}`,
          alt: `PAIR ME frontend screenshot ${i + 1}`,
        })),
      },
    ],
  },
};

/** Only real, public https links count as a live view (no localhost, no private hosts). */
export function isPublicLiveUrl(url?: string): url is string {
  if (!url) return false;
  try {
    const u = new URL(url);
    if (u.protocol !== "https:") return false;
    const h = u.hostname.toLowerCase();
    if (h === "localhost" || h.endsWith(".local") || h.startsWith("127.") || h === "0.0.0.0" || h === "[::1]") return false;
    return h.includes(".");
  } catch {
    return false;
  }
}
