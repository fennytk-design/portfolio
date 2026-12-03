"use client"

import { type FormEvent, useEffect, useState } from "react"
import Image from "next/image"
import projectArtwork from "@/lib/project-artwork.json"
import projectResults from "@/lib/project-results.json"
import certificates from "@/lib/certificates.json"

type IconName = "arrow" | "briefcase" | "calendar" | "chevron" | "email" | "instagram" | "linkedin" | "menu" | "megaphone" | "palette" | "phone" | "play" | "sparkle" | "x"

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: (
      <>
        <path d="M5 12h14M13 6l6 6-6 6" />
      </>
    ),
    briefcase: (
      <>
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18" />
      </>
    ),
    chevron: <path d="m9 18 6-6-6-6" />,
    email: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    instagram: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r=".7" fill="currentColor" />
      </>
    ),
    linkedin: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M8 10v7M8 7v.01M12 17v-4a3 3 0 0 1 6 0v4M12 10v7" />
      </>
    ),
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    megaphone: (
      <>
        <path d="m3 11 15-6v14L3 13zM7 14l1.5 6h3L10 13" />
        <path d="M21 9v6" />
      </>
    ),
    palette: (
      <>
        <path d="M12 3a9 9 0 0 0 0 18h1.4a1.6 1.6 0 0 0 1.1-2.7 1.6 1.6 0 0 1 1.1-2.7H18A3 3 0 0 0 21 13a10 10 0 0 0-9-10Z" />
        <circle cx="8" cy="10" r=".8" fill="currentColor" />
        <circle cx="11" cy="7" r=".8" fill="currentColor" />
        <circle cx="15" cy="8" r=".8" fill="currentColor" />
      </>
    ),
    phone: (
      <path d="M5 3h4l2 5-3 2a15 15 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2C10 21 3 14 3 5a2 2 0 0 1 2-2Z" />
    ),
    play: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="3" />
        <path d="m10 9 5 3-5 3z" />
      </>
    ),
    sparkle: (
      <path d="m12 2 1.6 6.4L20 10l-6.4 1.6L12 18l-1.6-6.4L4 10l6.4-1.6z" />
    ),
    x: <path d="M6 6l12 12M18 6 6 18" />,
  }
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  )
}

const navItems = [
  "Home",
  "About",
  "Service",
  "Portfolio",
  "Experience",
  "Achievement",
  "Contact",
]

const stats = [
  ["3+", "Years of Experience"],
  ["50+", "Projects Completed"],
  ["50+", "Clients & Partners"],
]

const clientLogos = [
  { name: "Ayam Geprek Raudhah", file: "ayam-geprek-raudhah" },
  { name: "Anugrah Pradata", file: "anugrah-pradata" },
  { name: "JP", file: "jp" },
  { name: "Murah Sentosa", file: "murah-sentosa" },
  { name: "Selling Point", file: "selling-point" },
  { name: "AL Food", file: "al-food" },
  { name: "myarchery", file: "myarchery" },
  { name: "Bandung Donat Yogurt", file: "bandung-donat-yogurt" },
  { name: "Tasty Time", file: "tasty-time" },
  { name: "Dapur Fizzul", file: "dapur-fizzul" },
]

const services: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "palette",
    title: "Social Media Design",
    text: "Feed, story, and campaign visuals precisely aligned with brand strategy and audience psychology.",
  },
  {
    icon: "sparkle",
    title: "Branding & Logo Design",
    text: "Complete logo systems, packaging, and cohesive brand identities that stand out and last.",
  },
  {
    icon: "megaphone",
    title: "Advertising Design",
    text: "Web banners, x-banners, flyers, and catalogs crafted for maximum impact and readability.",
  },
  {
    icon: "play",
    title: "Reels & Video Editing",
    text: "Short-form content optimized for Instagram and TikTok — scroll-stopping and on-brand.",
  },
]

type Project = {
  id: number
  title: string
  category: string
  tag: string
  client: string
  role: string
  description: string
  deliverables: string[]
}

const projects: Project[] = [
  {
    id: 1,
    title: "Pro Archery Shop",
    category: "Social Media",
    tag: "Social Media Design",
    client:
      "Pro Archery Shop is a local archery equipment retailer focused on building a strong presence on social media to attract both competitive archers and beginners.",
    role: "Graphic Designer — Social Media",
    description:
      "Designed a cohesive set of Instagram feed and story templates reflecting the brand's athletic identity. Work included promotional posts, product highlights, and engagement content matching their audience's visual expectations.",
    deliverables: [
      "Instagram feed posts",
      "Story templates",
      "Campaign visuals",
      "Brand color application",
    ],
  },
  {
    id: 2,
    title: "Tamba Slera",
    category: "Social Media",
    tag: "Social Media Design",
    client:
      "Tamba Slera is a food and beverage brand focusing on traditional Indonesian flavors, targeting a young, modern audience through social media.",
    role: "Graphic Designer — Social Media & Content",
    description:
      "Created a full suite of social media content — weekly feed templates to promotional story graphics — balancing traditional warmth with a modern, scroll-friendly aesthetic.",
    deliverables: [
      "Instagram feed templates",
      "Promotional story designs",
      "Menu graphic posts",
      "Campaign banner sets",
    ],
  },
  {
    id: 3,
    title: "Hammam Archery Shop",
    category: "Social Media",
    tag: "Social Media Design",
    client:
      "Hammam Archery Shop is an archery equipment store that wanted to grow its digital presence and reach a wider audience of sport enthusiasts.",
    role: "Graphic Designer — Social Media",
    description:
      "Designed visually consistent social media content including product showcases, promotional materials, and seasonal campaigns.",
    deliverables: [
      "Product showcase posts",
      "Promotional graphics",
      "Story highlight covers",
      "Seasonal campaign assets",
    ],
  },
  {
    id: 4,
    title: "Klub HC",
    category: "Social Media",
    tag: "Social Media Design",
    client:
      "Klub HC is a forum for communication, discussion, learning, and information sharing among Human Capital professionals throughout Indonesia.",
    role: "Graphic Designer — Social Media",
    description:
      "Created informative feed designs, discussion banners, and promotional event materials for a professional community.",
    deliverables: [
      "Instagram feed posts",
      "Event banner designs",
      "Story templates",
      "Community visuals",
    ],
  },
  {
    id: 5,
    title: "Renovasia",
    category: "Social Media",
    tag: "Social Media & Advertising",
    client:
      "Renovasia is an interior renovation company requiring both an active social media presence and physical advertising materials.",
    role: "Graphic Designer — Social Media & Advertising",
    description:
      "Handled both digital and print design, producing Instagram content, x-banners, and flyers for property expos.",
    deliverables: [
      "Instagram posts",
      "X-banner designs",
      "Promotional flyers",
      "Expo materials",
    ],
  },
  {
    id: 6,
    title: "Ponca Food",
    category: "Social Media",
    tag: "Social Media Design",
    client:
      "Ponca Food is a local food brand that needed vibrant, appetite-driven social media content to grow their audience.",
    role: "Graphic Designer — Social Media",
    description:
      "Created feed posts, story templates, and promotional content with a fresh, mouth-watering aesthetic.",
    deliverables: [
      "Instagram feed posts",
      "Story templates",
      "Campaign visuals",
      "Product graphics",
    ],
  },
  {
    id: 7,
    title: "O'Sweet Larasati",
    category: "Branding",
    tag: "Branding & Packaging",
    client:
      "O'Sweet Larasati is a homemade dessert brand that needed a complete identity and packaging system.",
    role: "Brand Designer — Identity & Packaging",
    description:
      "Developed the full visual identity from logo and palette through typography and packaging.",
    deliverables: [
      "Logo variations",
      "Brand system",
      "Packaging design",
      "Brand guidelines",
    ],
  },
  {
    id: 8,
    title: "Asa Learning Center",
    category: "Branding",
    tag: "Logo Design",
    client:
      "An educational institution requiring a professional identity to express quality learning and growth.",
    role: "Logo Designer",
    description:
      "Designed a clean, modern mark that works across digital platforms, signage, and stationery.",
    deliverables: [
      "Primary logo",
      "Logo variations",
      "Color versions",
      "Usage guidelines",
    ],
  },
  {
    id: 9,
    title: "Candle Bear",
    category: "Branding",
    tag: "Logo & Branding",
    client:
      "A handmade candle brand with a cozy, character-driven personality.",
    role: "Brand Designer — Logo & Identity",
    description:
      "Created a warm visual identity centered on a memorable character mark and refined typography.",
    deliverables: [
      "Character logo",
      "Brand identity",
      "Color palette",
      "Application mockups",
    ],
  },
  {
    id: 10,
    title: "BXP Archery",
    category: "Advertising",
    tag: "Event & Advertising Design",
    client:
      "A competitive archery club requiring event branding and advertising materials.",
    role: "Graphic Designer — Event & Advertising",
    description:
      "Designed a full event collateral system with a consistent athletic identity.",
    deliverables: [
      "Event banners",
      "Certificates",
      "ID cards",
      "Poster series",
    ],
  },
  {
    id: 11,
    title: "Himpunan DISKOMVIS",
    category: "Advertising",
    tag: "Event Poster Design",
    client:
      "A visual communication design student organization requiring promotional materials.",
    role: "Graphic Designer — Event Poster",
    description:
      "Created a bold poster series with expressive typography and strong visual hierarchy.",
    deliverables: [
      "Event posters",
      "Digital promotion",
      "Social graphics",
      "Print files",
    ],
  },
  {
    id: 12,
    title: "Pro Archery Shop — Reels & Cover",
    category: "Reels",
    tag: "Reels & Video Editing",
    client:
      "Pro Archery Shop needed short-form content and custom Reels cover designs.",
    role: "Video Editor & Designer — Reels",
    description:
      "Edited dynamic video content and designed scroll-stopping thumbnails.",
    deliverables: [
      "Reels editing",
      "Cover designs",
      "Product video",
      "Motion graphics",
    ],
  },
  {
    id: 13,
    title: "Ponca Food — Reels & Cover",
    category: "Reels",
    tag: "Reels & Video Editing",
    client:
      "Ponca Food required short-form video content for Instagram and TikTok.",
    role: "Video Editor & Designer — Reels",
    description:
      "Produced appetite-led edits, animated transitions, and custom cover designs.",
    deliverables: [
      "Reels editing",
      "TikTok videos",
      "Cover designs",
      "Motion transitions",
    ],
  },
]

const categories = [
  [
    "Social Media",
    "Social Media Design",
    "Feed posts, story templates, and campaign visuals crafted to grow brand presence.",
  ],
  [
    "Branding",
    "Branding & Logo Design",
    "Logo systems, packaging, and complete identities built from research.",
  ],
  [
    "Advertising",
    "Advertising & Event Design",
    "Banners, posters, certificates, and print collateral for events and campaigns.",
  ],
  [
    "Reels",
    "Reels Video Editing & Cover",
    "Short-form editing, motion graphics, transitions, and custom covers.",
  ],
]

const experience = [
  {
    role: "Graphic Designer",
    company: "Roushon Fikr",
    logo: "/assets/roushon.jpeg",
    type: "Full-time · Remote",
    location: "Jombang, East Java, Indonesia",
    period: "May 2026 – Present",
    current: true,
    bullets: [
      "Computer Graphics Design and Artworking across various creative projects.",
      "Developed visual assets aligned with brand communication and campaign goals.",
    ],
  },
  {
    role: "Freelance Graphic Designer",
    company: "Self Employed",
    logo: null,
    type: "Self-employed · Remote",
    location: "Indonesia",
    period: "Mar 2022 – Present",
    current: true,
    bullets: [
      "Designed social media feeds, promotional banners, and digital campaign visuals tailored to client objectives.",
      "Produced short-form video content including Reels editing for social media engagement.",
      "Developed logo design and packaging concepts to strengthen brand identity and market presence.",
      "Translated client briefs into strategic visual solutions through research-based design approaches.",
      "Managed multiple projects simultaneously while ensuring quality, deadlines, and effective client communication.",
    ],
  },
  {
    role: "Lead Designer",
    company: "CV ASA DESIGN ARCHITECT",
    logo: "/assets/asa-design.jpg",
    type: "Part-time · Hybrid",
    location: "Jombang, East Java, Indonesia",
    period: "Nov 2025 – Jun 2026",
    current: false,
    bullets: [
      "Directed creative concepts for architectural branding and promotional materials.",
      "Managed design workflow, task distribution, and creative quality control within the team.",
      "Collaborated with architects and project teams to translate spatial concepts into visual communication.",
      "Developed social media and presentation visuals to strengthen brand identity.",
      "Ensured visual consistency across digital and printed materials.",
    ],
  },
  {
    role: "Stage and Event Designer",
    company: "CV PATRIOT CREATIVE MEDIA",
    logo: "/assets/company-2.jpg",
    type: "Part-time · On-site",
    location: "Jombang, East Java, Indonesia",
    period: "Sep 2025 – Oct 2025",
    current: false,
    bullets: [
      "Collaborated with teams to develop stage layouts, visual concepts, and LED screen content tailored to each event's objectives.",
      "Produced visual assets and motion-ready design materials for large-scale LED displays during live events.",
      "Participated in client meetings to translate creative briefs into stage design solutions aligned with brand identity.",
      "Worked closely with production and technical teams to ensure designs were adaptable to real-world stage structures and venue limitations.",
      "Maintained strong communication between creative, technical, and client stakeholders throughout the design process.",
    ],
  },
  {
    role: "Art Design Graphics",
    company: "PT SILABA (Resik Rek)",
    logo: "/assets/company-4.jpg",
    type: "Full-time · On-site",
    location: "Jombang, East Java, Indonesia",
    period: "Mar 2024 – Sep 2024",
    current: false,
    bullets: [
      "Managed and developed social media visuals including feed, story, reels, and campaign content.",
      "Created promotional design concepts and collaborated with the marketing team to execute integrated campaigns.",
      "Developed content briefs, visual directions, and creative guidelines for digital content production.",
      "Handled end-to-end content creation process, from concepting, content shooting, editing, to final asset delivery.",
      "Designed and executed Instagram Ads visuals to support marketing objectives and audience engagement.",
      "Ensured visual consistency and brand identity across all published materials.",
    ],
  },
  {
    role: "Graphic Designer",
    company: "Reka Cipta Digital (RCD)",
    logo: "/assets/company-5.jpg",
    type: "Freelance · Remote",
    location: "Jakarta, Indonesia",
    period: "Aug 2022 – Mar 2024",
    current: false,
    bullets: [
      "Developed social media assets, event banners, and web display visuals based on brand guidelines.",
      "Collaborated with teams to translate briefs into engaging visual communication.",
      "Produced short-form video content for digital campaigns.",
    ],
  },
  {
    role: "Virtual Intern — Graphic Designer",
    company: "Fundex.id × Rakamin Academy",
    logo: "/assets/company-7.jpg",
    type: "Internship · Remote",
    location: "Remote",
    period: "Feb 2023",
    current: false,
    bullets: [
      "Built a strong foundation in graphic design fundamentals and visual communication.",
      "Applied core design principles such as hierarchy, balance, and composition.",
      "Practiced typography, text formatting, and basic design theory.",
      "Explored color theory, layout, and visual tools for social media content.",
      "Created a final Instagram carousel project for Fundex, integrating all learned principles into the feed design.",
    ],
  },
  {
    role: "UI/UX Designer Mentee",
    company: "Digital Talent Scholarship × Skilvul",
    logo: "/assets/company-6.jpg",
    type: "Program · Remote",
    location: "Jakarta, Indonesia",
    period: "Jul 2022 – Oct 2022",
    current: false,
    bullets: [
      "Learned Design Thinking, User Flow, Wireframe, UI Style Guide, UI/UX Design, and Prototyping.",
      "Conducted User Research and produced research documentation for mobile application case studies.",
      "Applied end-to-end UI/UX design process from discovery to high-fidelity prototype.",
    ],
  },
  {
    role: "Graphic Designer (Head of Social Media Division)",
    company: "CV. SIDODADI KOMPUTER",
    logo: "/assets/company-9.jpg",
    type: "Full-time · On-site",
    location: "Jombang, East Java, Indonesia",
    period: "Mar 2021 – Mar 2022",
    current: false,
    bullets: [
      "Led creative direction for social media campaigns and coordinated content production workflow.",
      "Designed advertising visuals, promotional materials, and branded content aligned with marketing objectives.",
      "Managed Instagram Ads campaigns and prepared performance-based reports.",
      "Ensured visual consistency across digital platforms through structured design guidelines.",
    ],
  },
  {
    role: "Graphic Designer",
    company: "CV Kampoeng Bola Sport",
    logo: "/assets/company-10.jpg",
    type: "Full-time · On-site",
    location: "Jombang, East Java, Indonesia",
    period: "Aug 2020 – Feb 2021",
    current: false,
    bullets: [
      "Created various jersey designs for football, basketball, volleyball, and cycling communities.",
      "Made several logos and traced client logos to be included in jersey designs.",
    ],
  },
  {
    role: "Graphic Designer",
    company: "CV ASA DESIGN ARCHITECT",
    type: "Freelance · Remote",
    logo: "/assets/asa-design.jpg",
    location: "Jombang, East Java, Indonesia",
    period: "Apr 2020 – Aug 2020",
    current: false,
    bullets: [
      "Created several logo designs for clients.",
      "Designed catalog designs and several pamphlets and brochures for promotional purposes.",
      "Created business card designs, letterheads, and posters for company purposes.",
    ],
  },
  {
    role: "Graphic Designer",
    company: "TIMES Indonesia",
    logo: "/assets/company-8.jpg",
    type: "Internship · On-site",
    location: "Malang, East Java, Indonesia",
    period: "Feb 2019 – May 2019",
    current: false,
    bullets: [
      "Created design feed content for Instagram.",
      "Designed banner web displays for the Times Indonesia website.",
      "Produced multiple infographic designs and tips for Instagram feeds.",
    ],
  },
]

const achievements = [
  [
    "SURAT PENCATATAN CIPTAAN",
    "Kementrian Hukum dan Hak Asasi Manusia Republik Indonesia",
    "Apr 2026",
    "Computer Graphics Design · Project Design",
  ],
  [
    "TOEIC English Test",
    "TOEIC Centre Indonesia — Educational Testing Service",
    "",
    "English Proficiency",
  ],
  [
    "Sertifikat Desain Grafis",
    "P4S Academy | Certified by BNSP",
    "Nov 2023",
    "Communication · Design Principles",
  ],
  [
    "UI/UX Design Mastery (Gold)",
    "Skilvul",
    "Oct 2022",
    "UI Design · User Experience",
  ],
  [
    "Pemateri Workshop Penjualan",
    "Universitas PGRI Jombang",
    "Jan 2025",
    "Soft Selling · Hard Selling",
  ],
  [
    "Project Millenial Job Centre (MJC)",
    "Biro Perekonomian Sekretariat Provinsi Jawa Timur",
    "Jun 2023",
    "Logo Design · Packaging Design",
  ],
]

function Label({
  children,
  dark = false,
}: {
  children: React.ReactNode
  dark?: boolean
}) {
  return (
    <span className={`section-label ${dark ? "label-dark" : ""}`}>
      {children}
    </span>
  )
}

function ImagePlaceholder({ label = "Add image" }: { label?: string }) {
  return (
    <div className="image-placeholder" data-image-slot>
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <rect x="6" y="8" width="36" height="32" rx="4" />
        <circle cx="17" cy="19" r="4" />
        <path d="m7 34 11-9 8 6 6-5 9 8" />
      </svg>
      <span>{label}</span>
    </div>
  )
}

type ProjectArtwork = {
  img: string
  centerLogo?: string
  centerMark: boolean
  centerLogoBlend: string | null
  centerLogoFilter: string | null
}

function ProjectCover({ title }: { title: string }) {
  const artwork = (projectArtwork as Record<string, ProjectArtwork>)[title]
  if (!artwork) return null

  return (
    <>
      <Image
        src={artwork.img}
        alt={`Cover proyek ${title}`}
        fill
        sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 384px"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      {artwork.centerMark ? (
        <>
          <span className="pointer-events-none absolute inset-0 bg-black/50" />
          {artwork.centerLogo && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="relative h-44 w-44">
                <Image
                  src={artwork.centerLogo}
                  alt={`${title} logo`}
                  fill
                  sizes="176px"
                  className="object-contain"
                  style={{
                    mixBlendMode: (artwork.centerLogoBlend ?? "screen") as React.CSSProperties["mixBlendMode"],
                    filter: artwork.centerLogoFilter ?? undefined,
                  }}
                />
              </div>
            </div>
          )}
        </>
      ) : (
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-black/10" />
      )}
    </>
  )
}

function ProjectDetail({
  project,
  onBack,
  onSelect,
}: {
  project: Project
  onBack: () => void
  onSelect: (project: Project) => void
}) {
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [])
  const projectIndex = projects.findIndex((item) => item.id === project.id)
  const previousProject =
    projects[(projectIndex - 1 + projects.length) % projects.length]
  const nextProject = projects[(projectIndex + 1) % projects.length]
  const resultImage = project.category === "Social Media"
    ? (projectResults as Record<string, { src: string; width: number; height: number }>)[project.title]
    : undefined

  const changeProject = (next: Project) => {
    onSelect(next)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <main className="project-detail">
      <header className="project-nav">
        <button onClick={onBack} className="back-button">
          <span>←</span> Back to Portfolio
        </button>
        <span className="case-category">{project.tag}</span>
      </header>

      <div className="case-study">
        <h1>{project.title}</h1>

        <div className="case-meta">
          <div>
            <small>Category</small>
            <strong>{project.category}</strong>
          </div>
          <div>
            <small>My Role</small>
            <strong>{project.role}</strong>
          </div>
        </div>

        <div className="case-summary">
          <article>
            <span className="summary-icon">
              <Icon name="briefcase" size={16} />
            </span>
            <h2>About the Client</h2>
            <p>{project.client}</p>
          </article>
          <article className="role-card">
            <span className="summary-icon">
              <Icon name="sparkle" size={16} />
            </span>
            <h2>My Role & Contribution</h2>
            <p>{project.description}</p>
          </article>
        </div>

        <section className="case-deliverables">
          <h3>Deliverables</h3>
          <div>
            {project.deliverables.map((item) => (
              <span key={item}>
                <i />
                {item}
              </span>
            ))}
          </div>
        </section>

        <div className="results-heading">
          <span />
          <h3>Design Results</h3>
          <span />
        </div>

        <div className={`case-result${resultImage ? " has-artwork" : ""}`}>
          {resultImage ? (
            <Image
              src={resultImage.src}
              alt={`Hasil desain feed media sosial ${project.title}`}
              width={resultImage.width}
              height={resultImage.height}
              sizes="(max-width: 1100px) 100vw, 1050px"
              className="block h-auto w-full object-contain"
            />
          ) : (
            <ImagePlaceholder label="Attach final project results" />
          )}
        </div>

        <nav className="project-pagination" aria-label="Project navigation">
          <button onClick={() => changeProject(previousProject)}>
            <span>Previous</span>
            <strong>← {previousProject.title}</strong>
          </button>
          <button onClick={() => changeProject(nextProject)}>
            <span>Next</span>
            <strong>{nextProject.title} →</strong>
          </button>
        </nav>
      </div>
    </main>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState("home")
  const [selected, setSelected] = useState<Project | null>(null)
  const [sending, setSending] = useState(false)
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(null)

  useEffect(() => {
    if (selected) return
    const observers = navItems.map((item) => {
      const element = document.getElementById(item.toLowerCase())
      if (!element) return null
      const observer = new IntersectionObserver(
        ([entry]) => entry.isIntersecting && setActive(item.toLowerCase()),
        { threshold: 0.3 },
      )
      observer.observe(element)
      return observer
    })
    return () => observers.forEach((observer) => observer?.disconnect())
  }, [selected])

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    setMenuOpen(false)
  }

      const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (sending) return
    const form = event.currentTarget
    const data = new FormData(form)

    if (data.get("website")) return

    const name = String(data.get("name") || "").trim()
    const email = String(data.get("email") || "").trim()
    const message = String(data.get("message") || "").trim()

    setSending(true)
    setFeedback(null)
    try {
      const response = await fetch("https://formspree.io/f/myejgyjr", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          message,
        }),
      })
      const result = await response.json()
      if (!response.ok) {
        throw new Error(result.errors?.[0]?.message || "Unable to send your message. Please try again.")
      }
      setFeedback({ ok: true, message: "Your message has been sent to Fenny. Thank you for getting in touch!" })
      form.reset()
    } catch (error) {
      setFeedback({
        ok: false,
        message: error instanceof Error ? error.message : "Connection problem. Please try again or email fennytirta4@gmail.com directly.",
      })
    } finally {
      setSending(false)
    }
  }

  const openProject = (project: Project) => {
    setSelected(project)
    window.scrollTo({ top: 0 })
  }

  const closeProject = () => {
    setSelected(null)
    setTimeout(
      () =>
        document
          .getElementById("portfolio")
          ?.scrollIntoView({ behavior: "smooth" }),
      0,
    )
  }

  if (selected)
    return (
      <ProjectDetail
        project={selected}
        onBack={closeProject}
        onSelect={openProject}
      />
    )

  return (
    <div className="site-shell">
      <header className="floating-header">
        <nav>
          <button className="brand" onClick={() => go("home")}>
            <b>FTK</b> Fenny Tirto Kusumo
          </button>
          <ul>
            {navItems.map((item) => (
              <li key={item}>
                <button
                  className={active === item.toLowerCase() ? "active" : ""}
                  onClick={() => go(item.toLowerCase())}
                >
                  {item}
                </button>
              </li>
            ))}
          </ul>
          <button className="hire-nav" onClick={() => go("contact")}>
            Hire Me
          </button>
          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <Icon name={menuOpen ? "x" : "menu"} />
          </button>
        </nav>
        {menuOpen && (
          <div className="mobile-menu">
            {navItems.map((item) => (
              <button key={item} onClick={() => go(item.toLowerCase())}>
                {item}
              </button>
            ))}
          </div>
        )}
      </header>

      <main>
        <section id="home" className="hero">
          <div className="glow glow-one" />
          <div className="glow glow-two" />
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="hello">
                <i /> Hello!
              </span>
              <h1>
                I'm <mark>Fenny</mark>,<br />
                Graphic Designer
              </h1>
              <p>
                Strategic Graphic Designer, Certified by BNSP, with 3+ years of
                experience in branding, social media design, and visual
                communication across agency and corporate environments.
              </p>
              <div className="stats">
                {stats.map(([number, label]) => (
                  <div key={label}>
                    <strong>{number}</strong>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
              <div className="hero-actions">
                <button className="primary" onClick={() => go("portfolio")}>
                  View Portfolio
                </button>
                <button className="secondary" onClick={() => go("contact")}>
                  Hire Me
                </button>
              </div>
            </div>
            <div className="portrait-stage">
              <div className="blob blob-one" />
              <div className="blob blob-two" />
              <Icon name="sparkle" size={31} />
              <div className="portrait">
                <Image
                  src="/assets/fenny.jpg"
                  alt="Fenny Tirto Kusumo — Graphic Designer"
                  fill
                  sizes="(max-width: 600px) 270px, 310px"
                  className="object-cover object-center"
                  preload
                />
              </div>
              <div className="available">
                <span>Available for work</span>
                <strong>Let's collaborate!</strong>
              </div>
            </div>
          </div>
        </section>

        <section
          id="clients"
          aria-labelledby="clients-heading"
          className="border-y border-black/5 bg-[var(--pale)] py-14 sm:py-20"
        >
          <div className="container">
            <div className="mx-auto mb-9 max-w-xl text-center">
              <Label>Clients & Partners</Label>
              <h2
                id="clients-heading"
                className="mb-3 text-2xl font-extrabold tracking-tight sm:text-3xl"
              >
                Great brands. Meaningful collaborations.
              </h2>
              <p className="text-sm leading-relaxed text-[var(--muted)]">
                Working with 50+ clients and creative partners across freelance
                projects and collaborative engagements to bring visual stories to life.
              </p>
            </div>
            <ul
              aria-label="Clients and creative partners"
              className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-5"
            >
              {clientLogos.map((client) => (
                <li
                  key={client.file}
                  className="flex h-32 min-w-0 items-center justify-center rounded-2xl border border-black/10 bg-white p-5 transition-shadow hover:shadow-md sm:h-36 sm:p-6"
                  title={client.name}
                >
                  <div className="relative h-full w-full">
                    <Image
                      src={`/assets/clients/${client.file}.webp`}
                      alt={`${client.name} logo`}
                      fill
                      sizes="(max-width: 767px) 45vw, 200px"
                      className="object-contain"
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="about" className="about section-white">
          <div className="container about-grid">
            <div>
              <Label>About Me</Label>
              <h2>
                Hi, I am
                <br />
                Fenny Tirto
              </h2>
              <p>
                I'm a graphic designer, Certified by BNSP. Over the past 3+ years,
                I've worked with a wide range of clients
                — from small businesses and startups to architecture firms and
                social organizations. I focus on designs that help users and
                brands achieve their goals, always starting from research so the
                results genuinely match audience needs and support business
                growth.
              </p>
              <h4>Expertise</h4>
              <div className="chips">
                {[
                  "Social Media Design (feed & story)",
                  "Advertising Design",
                  "Presentation Design",
                  "Stationery Design",
                  "Branding Design",
                  "Video Editing for Reels/TikTok",
                ].map((x) => (
                  <span key={x}>{x}</span>
                ))}
              </div>
            </div>
            <div className="tools">
              <h4>Software Tools</h4>
              <div>
                {[
                  ["Illustrator", "illustrator"],
                  ["Photoshop", "photoshop"],
                  ["CorelDraw", "coreldraw"],
                  ["Figma", "figma"],
                  ["Canva", "canva"],
                  ["Lightroom", "lightroom"],
                  ["Premiere Pro", "premiere-pro"],
                  ["CapCut", "capcut"],
                ].map(([name, slug]) => (
                  <span key={slug}>
                    <i aria-hidden="true">
                      <span className={`tool-logo tool-${slug}`} />
                    </i>
                    <b>{name}</b>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="service" className="services">
          <div className="container">
            <Label dark>Service</Label>
            <h2>My Services</h2>
            <div className="service-grid">
              {services.map((service) => (
                <article key={service.title}>
                  <div className="service-icon">
                    <Icon name={service.icon} size={23} />
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <span className="mini-arrow">
                    <Icon name="arrow" size={15} />
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="portfolio" className="portfolio">
          <div className="container">
            <Label>Portfolio</Label>
            <h2>Selected Projects</h2>
            <p className="section-intro">
              A curated selection of work across social media, branding, and
              advertising — click any project to see the full case study and
              design results.
            </p>
            <div className="portfolio-groups">
              {categories.map(([key, title, description], index) => {
                const items = projects.filter(
                  (project) => project.category === key,
                )
                return (
                  <div className="portfolio-group" key={key}>
                    <div className="group-head">
                      <span className="group-icon">
                        <Icon
                          name={
                            ([
                              "instagram",
                              "sparkle",
                              "megaphone",
                              "play",
                            ] as IconName[])[index]
                          }
                        />
                      </span>
                      <div>
                        <h3>{title}</h3>
                        <p>{description}</p>
                      </div>
                      <b>{items.length} projects</b>
                    </div>
                    <div className="project-grid">
                      {items.map((project) => (
                        <button
                          className="project-card group"
                          key={project.id}
                          onClick={() => openProject(project)}
                        >
                          <div className="project-image">
                            <ProjectCover title={project.title} />
                            <span className="view-project">
                              View Project <Icon name="arrow" size={14} />
                            </span>
                          </div>
                          <div className="project-meta">
                            <div>
                              <span>{project.tag}</span>
                              <h4>{project.title}</h4>
                            </div>
                            <i>
                              <Icon name="arrow" size={15} />
                            </i>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        <section id="experience" className="experience section-white">
          <div className="container">
            <Label>Experience</Label>
            <div className="section-title-row">
              <h2>Work Experience</h2>
              <a href="mailto:fennytirta4@gmail.com?subject=CV%20request" className="cv-button">
                Request CV
              </a>
            </div>
            <div className="timeline">
              {experience.map((job) => (
                <article key={`${job.company}-${job.period}`}>
                  <div
                    className={`timeline-dot ${job.current ? "current" : ""}`}
                  >
                    <Icon name="briefcase" size={13} />
                  </div>
                  <div className="job-card">
                    <div className="job-main">
                      <div className="company-logo">
                        {job.logo ? (
                          <Image
                            src={job.logo}
                            alt={`${job.company} logo`}
                            width={48}
                            height={48}
                            className="h-full w-full object-contain"
                          />
                        ) : (
                          <Icon name="sparkle" size={24} />
                        )}
                      </div>
                      <div>
                        <h3>{job.role}</h3>
                        <strong>{job.company}</strong>
                        <p>
                          {job.type} · {job.location}
                        </p>
                      </div>
                      <div className="job-date">
                        <span>{job.period}</span>
                        {job.current && <b>Current</b>}
                      </div>
                    </div>
                    <ul>
                      {job.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="achievement" className="achievements">
          <div className="container">
            <Label>Achievement</Label>
            <h2>Licenses & Certifications</h2>
            <p className="section-intro">
              Recognition, credentials, and professional development milestones.
            </p>
            <div className="achievement-grid">
              {achievements.map(([title, issuer, date, skills]) => {
                const certificate =
                  certificates[title as keyof typeof certificates]
                return (
                  <article key={title}>
                    {certificate ? (
                      <a
                        href={certificate.document}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${title} certificate (new tab)`}
                        className="group relative flex h-56 items-center justify-center border-b border-black/5 bg-[#fafafa] p-3 focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#7b4ae2]"
                      >
                        <Image
                          src={certificate.src}
                          alt={`${title} — Fenny Tirto Kusumo`}
                          width={certificate.width}
                          height={certificate.height}
                          sizes="(max-width: 767px) 100vw, (max-width: 1024px) 50vw, 370px"
                          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                        <span className="absolute right-3 bottom-3 flex items-center gap-1 rounded-full bg-white/95 px-3 py-1.5 text-[10px] text-[#34254c] shadow-sm">
                          View certificate <Icon name="arrow" size={13} />
                        </span>
                      </a>
                    ) : (
                      <div className="certificate-placeholder">
                        <svg viewBox="0 0 48 48">
                          <rect x="6" y="10" width="36" height="28" rx="4" />
                          <circle cx="17" cy="22" r="4" />
                          <path d="m6 32 10-8 8 6 6-5 12 9" />
                        </svg>
                        <span>Certificate image coming soon</span>
                      </div>
                    )}
                    <div className="certificate-copy">
                      <h3>{title}</h3>
                      <p>{issuer}</p>
                      {date && (
                        <span className="issued">
                          <Icon name="calendar" size={14} /> Issued {date}
                        </span>
                      )}
                      <b>{skills}</b>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="container contact-grid">
            <div>
              <Label dark>Contact</Label>
              <h2>Let's Work Together</h2>
              <p>
                Have a project in mind? Let's create something great together.
                Reach out and I'll get back to you as soon as possible.
              </p>
              <div className="contact-list">
                {[
                  [
                    "email",
                    "Email",
                    "fennytirta4@gmail.com",
                    "mailto:fennytirta4@gmail.com",
                  ],
                  [
                    "phone",
                    "WhatsApp",
                    "0811-2941-555",
                    "https://wa.me/628112941555",
                  ],
                  [
                    "instagram",
                    "Instagram",
                    "@fennytk_",
                    "https://instagram.com/fennytk_",
                  ],
                  [
                    "linkedin",
                    "LinkedIn",
                    "Fenny Tirto Kusumo",
                    "https://linkedin.com/in/fenny-tirto-kusumo-38205a3b3",
                  ],
                               ].map(([icon, label, value, href]) => {
                  const isMail = href.startsWith("mailto:")
                  return (
                    <a
                      href={href}
                      key={label}
                      target={isMail ? undefined : "_blank"}
                      rel={isMail ? undefined : "noreferrer"}
                    >
                      <i>
                        <Icon name={icon as IconName} size={18} />
                      </i>
                      <span>
                        <small>{label}</small>
                        <b>{value}</b>
                      </span>
                    </a>
                  )
                })}
              </div>
            </div>
            <form onSubmit={submit}>
              <label>
                Name
                <input name="name" required minLength={2} maxLength={100} autoComplete="name" placeholder="Your full name" />
              </label>
              <label>
                Email
                <input name="email" required type="email" maxLength={254} autoComplete="email" placeholder="your@email.com" />
              </label>
              <label>
                Message
                <textarea
                  name="message"
                  required
                  minLength={10}
                  maxLength={5000}
                  rows={5}
                  placeholder="Tell me about your project..."
                />
              </label>
              <div className="contact-honeypot" aria-hidden="true">
                <label>Leave this blank<input name="website" tabIndex={-1} autoComplete="off" /></label>
              </div>
              <button type="submit" disabled={sending}>
                {sending ? "Sending your message…" : "Send Message"}
              </button>
              {feedback && (
                <p className={`contact-feedback ${feedback.ok ? "success" : "error"}`} role={feedback.ok ? "status" : "alert"}>
                  {feedback.message}
                </p>
              )}
            </form>
          </div>
        </section>
      </main>
      <footer>
        <div className="container">
          <div>
            <div className="brand">
              <b>FTK</b> Fenny Tirto Kusumo
            </div>
            <p>Strategic Graphic Designer — Branding & Visual Communication</p>
          </div>
          <nav>
            {navItems.map((item) => (
              <button key={item} onClick={() => go(item.toLowerCase())}>
                {item}
              </button>
            ))}
          </nav>
          <small>© 2025 Fenny Tirto Kusumo. All rights reserved.</small>
        </div>
      </footer>
    </div>
  )
}
