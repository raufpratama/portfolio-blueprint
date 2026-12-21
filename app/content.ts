// All site content. Edit here to update the portfolio.

export type Lang = "id" | "en";

export const links = {
  github: "https://github.com/raufpratama",
  linkedin: "https://www.linkedin.com/in/raufpratama",
  email: "pratamarauf8@gmail.com",
  // Put your CV at public/resume.pdf
  resume: "/resume.pdf",
};

export const i18n = {
  id: {
    "nav.projects": "Proyek",
    "nav.architecture": "Arsitektur",
    "nav.experience": "Pengalaman",
    "nav.notes": "Catatan",
    "nav.menu": "MENU",
    "nav.close": "TUTUP",
    "hero.status": "SYS.STATUS: TECHNICAL LEAD @ BROOM.ID // JAKARTA",
    "cta.downloadResume": "Unduh Resume (PDF)",
    "cta.contact": "Hubungi Saya →",
    "hero.summary":
      "Software engineer dengan 7+ tahun pengalaman membangun aplikasi web & mobile dengan React, React Native, dan TypeScript. Saat ini Technical Lead di broom.id.",
    "btn.copy": "Salin",
    "btn.copied": "Tersalin ✓",
    "btn.copySnippet": "Salin kode",
    "sandbox.prompt": "Pilih prompt cepat untuk menginspeksi profil sistem:",
    "sandbox.btn.arch": "Arsitektur Web & Mobile",
    "sandbox.btn.stack": "Tech Stack Utama",
    "sandbox.btn.exp": "Pengalaman Kerja",
    "metrics.uptime": "Pengalaman Web & Mobile",
    "metrics.apps": "Aplikasi Produksi & Tim Dipimpin",
    "metrics.oss": "Spesialisasi Inti TypeScript",
    "expertise.eyebrow": "[◇] MATRIKS KAPABILITAS",
    "expertise.title": "Keahlian Inti",
    "expertise.subtitle":
      "6 domain rekayasa inti untuk aplikasi web & mobile skala produksi.",
    "expertise.1.title": "Arsitektur Frontend",
    "expertise.1.desc":
      "Merancang struktur kode frontend skalabel, arsitektur monorepo, dan sistem komponen React + TypeScript.",
    "expertise.2.title": "Mobile Lintas Platform",
    "expertise.2.desc":
      "Membangun aplikasi produksi Android & iOS dengan React Native, Redux, OAuth 2.0, dan payment gateway.",
    "expertise.3.title": "Kepemimpinan Teknis",
    "expertise.3.desc":
      "Memimpin tim frontend, memecah spesifikasi produk menjadi task Jira, mentoring engineer, dan code review.",
    "expertise.4.title": "Sistem UI & Styling",
    "expertise.4.desc":
      "Membangun antarmuka konsisten menggunakan Material UI, Ant Design, PrimeReact, Emotion, dan SCSS.",
    "expertise.5.title": "Pengujian & Otomatisasi CI/CD",
    "expertise.5.desc":
      "Menulis unit test & UI test untuk mendeteksi malfungsi, serta mengotomasi deployment di GitLab & GitHub.",
    "expertise.6.title": "API, Auth & Pembayaran",
    "expertise.6.desc":
      "Integrasi RESTful API, GraphQL, Node.js, autentikasi OAuth 2.0, dan gateway pembayaran seperti Xendit dan Doku.",
    "projects.eyebrow": "[◆] STUDI KASUS PRODUKSI",
    "projects.title": "Proyek Unggulan & SDK",
    "projects.subtitle":
      "Studi kasus produksi web & mobile serta contoh arsitektur kode.",
    "projects.1.tag": "PROYEK 01 // DEALER MOBIL & FINTECH",
    "projects.1.desc":
      "Aplikasi mobile broom.id untuk dealer mobil bekas: kelola stok mobil, verifikasi showroom & unit, jual ke sesama showroom, hingga akses modal tambahan lewat Broom Buyback.",
    "projects.2.tag": "PROYEK 02 // FINTECH & MONOREPO",
    "projects.2.desc":
      "Menginisiasi dan membangun frontend aplikasi keuangan internal Petty Cash di SiCepat Ekspres menggunakan React, TypeScript monorepo, Material UI, Ant Design, dan Emotion.",
    "projects.3.tag": "PROYEK 03 // MOBILE COMMERCE",
    "projects.3.desc":
      "Mengembangkan aplikasi mobile Qalboo untuk Android & iOS dengan React Native, dilengkapi unit/UI test dan otomasi CI/CD lewat GitLab.",
    "projects.4.tag": "PROYEK 04 // INTERNAL TOOL",
    "projects.4.desc":
      "Aplikasi web internal berbasis Next.js untuk menjalankan proses back-office dan menyusun laporan operasional dalam satu dashboard, dengan integrasi payment gateway Xendit dan Doku, lapisan BFF (Backend for Frontend), serta deployment otomatis lewat CI/CD. Dikembangkan dengan workflow AI menggunakan Claude & Codex.",
    "projects.private": "[■] TOOL INTERNAL — PRIVAT",
    "terminal.title": "Output Terminal",
    "arch.eyebrow": "[▲] DATASHEET REKAYASA",
    "arch.title": "Spesifikasi Teknis & Arsitektur",
    "arch.subtitle":
      "Matriks teknologi terverifikasi & topologi pengiriman aplikasi.",
    "arch.th.param": "Parameter",
    "arch.th.measured": "Keahlian Utama",
    "arch.th.baseline": "Cakupan / Target",
    "arch.note1.desc": "Struktur kode terpadu untuk tim web & mobile.",
    "arch.note2.desc": "Unit & UI tests terotomasi sebelum rilis produksi.",
    "arch.ascii.title": "ARSITEKTUR ASCII // WEB, MOBILE & CI/CD",
    "exp.eyebrow": "[■] LOG KARIER & RILIS",
    "exp.title": "Riwayat Pengalaman",
    "exp.subtitle":
      "7+ tahun perjalanan karier di web, mobile, dan kepemimpinan teknis.",
    "exp.1.period": "JUL 2023 — DES 2026",
    "exp.1.desc":
      "Memimpin pengembangan frontend, menyempurnakan kebutuhan produk, mentoring engineer senior & junior, memecah task Jira, menyusun laporan performa bulanan, serta meriset teknologi baru (sebelumnya Senior Frontend Developer Jul–Des 2023).",
    "exp.2.desc":
      "Senior Frontend Developer di KlikDokter (Okt 2022–Mar 2023) dan Mobile Engineer di Qalboo (Mei–Nov 2022) menangani aplikasi Android & iOS React Native, unit/UI test, serta otomasi CI/CD GitLab.",
    "exp.3.desc":
      "Menginisiasi dan membangun frontend aplikasi keuangan Petty Cash menggunakan React, TypeScript, monorepo, Material UI, PrimeReact, Ant Design, Emotion, SCSS, serta mewawancarai kandidat frontend.",
    "exp.4.desc":
      "Membangun aplikasi self pick-up Wizy di App Store & Google Play (React Native 0.60, Redux, OAuth 2.0, Xendit, Doku), sistem back-office Irvins di Delos, sistem antrean Eatsy, dan platform commerce GOAPP.",
    "notes.eyebrow": "[▲] TULISAN TEKNIS & CATATAN",
    "notes.title": "Catatan Rekayasa",
    "notes.subtitle":
      "Catatan praktis seputar arsitektur frontend, React Native, dan kepemimpinan tim.",
    "notes.1.meta": "DES 2026 // 8 MENIT BACA",
    "notes.1.title": "Menskalakan Tim Frontend dengan Monorepo & Standar Kode",
    "notes.1.desc":
      "Menata struktur kode, memecah spesifikasi produk menjadi task Jira, dan menjaga kualitas lewat code review.",
    "notes.2.meta": "OKT 2026 // 6 MENIT BACA",
    "notes.2.title":
      "Merilis Aplikasi React Native dengan OAuth 2.0, Xendit & Doku",
    "notes.2.desc":
      "Pelajaran merilis aplikasi self pick-up ke App Store & Google Play dengan Redux, RESTful API, dan payment gateway.",
    "notes.3.meta": "AGU 2026 // 10 MENIT BACA",
    "notes.3.title": "Otomasi Unit & UI Test di Pipeline CI/CD Mobile",
    "notes.3.desc":
      "Mencegah regresi di Android dan iOS menggunakan otomasi pengujian dan pipeline GitLab CI.",
    "notes.readMore": "Baca Catatan →",
    "contact.eyebrow": "[●] KONTAK CEPAT",
    "contact.title": "Mulai diskusi teknis.",
    "contact.desc":
      "Tersedia untuk diskusi arsitektur frontend & mobile, kepemimpinan teknis, atau kolaborasi produk.",
    "contact.curlTitle": "ENDPOINT KONTAK CURL",
    "footer.tagline":
      "Portofolio Neo-Brutalisme & Datasheet Rekayasa — Rauf Pratama (Jakarta, Indonesia).",
    "footer.nav": "Navigasi",
    "footer.connect": "Koneksi",
    "footer.copy": "© 2026 RAUF PRATAMA — SEMUA SISTEM BEROPERASI NORMAL",
  },
  en: {
    "nav.projects": "Projects",
    "nav.architecture": "Architecture",
    "nav.experience": "Experience",
    "nav.notes": "Notes",
    "nav.menu": "MENU",
    "nav.close": "CLOSE",
    "hero.status": "SYS.STATUS: TECHNICAL LEAD @ BROOM.ID // JAKARTA",
    "cta.downloadResume": "Download Resume (PDF)",
    "cta.contact": "Contact Me →",
    "hero.summary":
      "Software engineer with 7+ years of experience building web and mobile apps with React, React Native, and TypeScript. Currently Technical Lead at broom.id, leading frontend development and mentoring engineers.",
    "btn.copy": "Copy",
    "btn.copied": "Copied ✓",
    "btn.copySnippet": "Copy snippet",
    "sandbox.prompt":
      "Select a quick prompt to inspect the engineering profile:",
    "sandbox.btn.arch": "Web & Mobile Architecture",
    "sandbox.btn.stack": "Core Tech Stack",
    "sandbox.btn.exp": "Work Experience",
    "metrics.uptime": "Web & Mobile Engineering",
    "metrics.apps": "Production Apps & Teams Led",
    "metrics.oss": "TypeScript Core Specialization",
    "expertise.eyebrow": "[◇] CAPABILITY MATRIX",
    "expertise.title": "Core Expertise",
    "expertise.subtitle":
      "6 core engineering domains for production web & mobile systems.",
    "expertise.1.title": "Frontend Architecture",
    "expertise.1.desc":
      "Defining scalable frontend code structures, monorepo setups, and React + TypeScript component systems.",
    "expertise.2.title": "Cross-Platform Mobile",
    "expertise.2.desc":
      "Building production Android & iOS apps with React Native, Redux, OAuth 2.0, and payment gateways.",
    "expertise.3.title": "Engineering Leadership",
    "expertise.3.desc":
      "Leading frontend squads, breaking down product specs into Jira tasks, mentoring engineers, and reviewing code.",
    "expertise.4.title": "UI Systems & Styling",
    "expertise.4.desc":
      "Crafting consistent interfaces using Material UI, Ant Design, PrimeReact, Emotion, and SCSS.",
    "expertise.5.title": "Testing & CI/CD Automation",
    "expertise.5.desc":
      "Writing unit & UI tests to catch malfunctions early and automating deployments via GitLab & GitHub.",
    "expertise.6.title": "API, Auth & Payments",
    "expertise.6.desc":
      "Integrating RESTful APIs, GraphQL, Node.js, OAuth 2.0 authentication, and payment gateways like Xendit and Doku.",
    "projects.eyebrow": "[◆] PRODUCTION CASE STUDIES",
    "projects.title": "Featured Projects & SDK",
    "projects.subtitle":
      "Production web & mobile case studies with interactive code previews.",
    "projects.1.tag": "PROJECT 01 // CAR DEALER & FINTECH",
    "projects.1.desc":
      "broom.id's mobile app for used-car dealers: manage car inventory, verify showrooms and units, sell to other showrooms, and unlock extra capital through Broom Buyback.",
    "projects.2.tag": "PROJECT 02 // FINTECH & MONOREPO",
    "projects.2.desc":
      "Initiated and built the internal Petty Cash finance frontend at SiCepat Ekspres using React, TypeScript monorepo, Material UI, Ant Design, and Emotion.",
    "projects.3.tag": "PROJECT 03 // MOBILE COMMERCE",
    "projects.3.desc":
      "Built the Qalboo mobile app for Android & iOS with React Native, backed by automated unit/UI tests and GitLab CI/CD pipelines.",
    "projects.4.tag": "PROJECT 04 // INTERNAL TOOL",
    "projects.4.desc":
      "Internal Next.js web app that runs back-office processes and generates operational reports from a single dashboard, with Xendit and Doku payment gateway integrations, a BFF (Backend for Frontend) layer, and automated CI/CD deployments. Built with an AI-assisted workflow using Claude & Codex.",
    "projects.private": "[■] INTERNAL TOOL — PRIVATE",
    "terminal.title": "Terminal Output",
    "arch.eyebrow": "[▲] ENGINEERING DATASHEET",
    "arch.title": "Technical Specs & Architecture",
    "arch.subtitle":
      "Verified technology matrix & application delivery topology.",
    "arch.th.param": "Parameter",
    "arch.th.measured": "Core Stack",
    "arch.th.baseline": "Scope / Target",
    "arch.note1.desc":
      "Unified code structure for web & mobile engineering squads.",
    "arch.note2.desc": "Automated unit & UI tests before production releases.",
    "arch.ascii.title": "ASCII ARCHITECTURE // WEB, MOBILE & CI/CD",
    "exp.eyebrow": "[■] CAREER & RELEASE LOG",
    "exp.title": "Experience Changelog",
    "exp.subtitle":
      "7+ years across web, mobile engineering, and technical leadership.",
    "exp.1.period": "JUL 2023 — DEC 2026",
    "exp.1.desc":
      "Leading frontend development, refining product requirements, mentoring senior & junior engineers, breaking down Jira tasks, compiling monthly performance reports, and researching new tech (previously Senior Frontend Developer Jul–Dec 2023).",
    "exp.2.desc":
      "Senior Frontend Developer at KlikDokter (Oct 2022–Mar 2023) and Mobile Engineer at Qalboo (May–Nov 2022) handling Android & iOS React Native apps, unit/UI testing, and GitLab CI/CD automation.",
    "exp.3.desc":
      "Initiated and built the Petty Cash finance app frontend using React, TypeScript, monorepo, Material UI, PrimeReact, Ant Design, Emotion, SCSS, and interviewed frontend candidates.",
    "exp.4.desc":
      "Built Wizy self pick-up app on App Store & Google Play (React Native 0.60, Redux, OAuth 2.0, Xendit, Doku), Delos Irvins back-office, Eatsy queue system, and GOAPP commerce platform.",
    "notes.eyebrow": "[▲] TECHNICAL WRITING & NOTES",
    "notes.title": "Engineering Notes",
    "notes.subtitle":
      "Practical notes on frontend architecture, React Native, and team leadership.",
    "notes.1.meta": "DEC 2026 // 8 MIN READ",
    "notes.1.title": "Scaling Frontend Teams with Monorepo & Code Standards",
    "notes.1.desc":
      "Structuring shared codebases, breaking down product specs into Jira tasks, and maintaining quality via code reviews.",
    "notes.2.meta": "OCT 2026 // 6 MIN READ",
    "notes.2.title": "Shipping React Native Apps with OAuth 2.0, Xendit & Doku",
    "notes.2.desc":
      "Lessons from launching self pick-up apps to App Store & Google Play with Redux, RESTful APIs, and payment gateways.",
    "notes.3.meta": "AUG 2026 // 10 MIN READ",
    "notes.3.title": "Automating Unit & UI Tests in Mobile CI/CD",
    "notes.3.desc":
      "Preventing regressions across Android and iOS using automated test suites and GitLab CI pipelines.",
    "notes.readMore": "Read Note →",
    "contact.eyebrow": "[●] QUICK START CONTACT",
    "contact.title": "Start a technical conversation.",
    "contact.desc":
      "Available for frontend & mobile architecture discussions, technical leadership, or product collaboration.",
    "contact.curlTitle": "CURL CONTACT ENDPOINT",
    "footer.tagline":
      "Neo-Brutalism & Engineering Datasheet Portfolio — Rauf Pratama (Jakarta, Indonesia).",
    "footer.nav": "Navigation",
    "footer.connect": "Connect",
    "footer.copy": "© 2026 RAUF PRATAMA — ALL SYSTEMS OPERATIONAL",
  },
} as const;

export type I18nKey = keyof (typeof i18n)["id"];

export type QueryKey = "arch" | "stack" | "exp";

export const queryButtons: { key: QueryKey; icon: string }[] = [
  { key: "arch", icon: "◇" },
  { key: "stack", icon: "◆" },
  { key: "exp", icon: "●" },
];

export const sandboxResponses: Record<Lang, Record<QueryKey, string>> = {
  id: {
    arch:
      "> query --target=frontend-architecture\n[✓] Web: React, TypeScript, Monorepo & Sistem Desain\n[✓] Mobile: React Native (iOS/Android), Redux, OAuth 2.0\n[✓] Kualitas: Unit & UI Testing, CI/CD (GitLab/GitHub)",
    stack:
      "> query --target=tech-stack\n[✓] Bahasa: TypeScript, JavaScript (ES6+), Node.js\n[✓] Framework: React, React Native, GraphQL, REST APIs\n[✓] UI & Perkakas: Material UI, Ant Design, Emotion, SCSS, Jira",
    exp:
      "> query --target=career-summary\n[✓] Jul 2023–Des 2026: Technical Lead @ broom.id\n[✓] 2020–2023: Senior Frontend / Mobile @ KlikDokter, Qalboo, SiCepat\n[✓] 2019–2020: Mobile & Frontend Dev @ Wizy, Eatsy, Delos, GOAPP",
  },
  en: {
    arch:
      "> query --target=frontend-architecture\n[✓] Web: React, TypeScript, Monorepo & Design Systems\n[✓] Mobile: React Native (iOS/Android), Redux, OAuth 2.0\n[✓] Quality: Unit & UI Testing, CI/CD (GitLab/GitHub)",
    stack:
      "> query --target=tech-stack\n[✓] Languages: TypeScript, JavaScript (ES6+), Node.js\n[✓] Frameworks: React, React Native, GraphQL, REST APIs\n[✓] UI & Tooling: Material UI, Ant Design, Emotion, SCSS, Jira",
    exp:
      "> query --target=career-summary\n[✓] Jul 2023–Dec 2026: Technical Lead @ broom.id\n[✓] 2020–2023: Senior Frontend / Mobile @ KlikDokter, Qalboo, SiCepat\n[✓] 2019–2020: Mobile & Frontend Dev @ Wizy, Eatsy, Delos, GOAPP",
  },
};

export const metrics: { value: string; label: I18nKey }[] = [
  { value: "7+ YRS", label: "metrics.uptime" },
  { value: "10+", label: "metrics.apps" },
  { value: "REACT / RN", label: "metrics.oss" },
];

export const expertise = ["◇", "◆", "●", "◐", "◊", "▣"];

export type ProjectLink = { label: string; href: string };

export const projects: {
  n: 1 | 2 | 3 | 4;
  meta: string;
  title: string;
  tags: string[];
  links?: ProjectLink[];
}[] = [
  {
    n: 1,
    meta: "MOBILE // RN",
    title: "Broom Dealer App",
    tags: ["React / TS", "iOS", "Android"],
    links: [
      { label: "broom.id", href: "https://www.broom.id/" },
      { label: "App Store", href: "https://apps.apple.com/id/app/broom-id/id1642251400" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.broomdealerapp&hl=en" },
    ],
  },
  {
    n: 2,
    meta: "MONOREPO // REACT",
    title: "SiCepat Petty Cash Platform",
    tags: ["React / TS", "Monorepo", "MUI / AntD"],
  },
  {
    n: 3,
    meta: "iOS & ANDROID // RN",
    title: "Qalboo Mobile App",
    tags: ["React Native", "Unit / UI Test", "GitLab CI/CD"],
    links: [{ label: "qalboo.app", href: "https://www.qalboo.app/" }],
  },
  {
    n: 4,
    meta: "WEB // NEXT.JS",
    title: "Gearbox",
    tags: ["Next.js", "AntD", "Tailwind", "BFF", "Xendit / Doku", "CI/CD", "Claude / Codex"],
  },
];

export type CodeTab = "ts" | "rn" | "node";

export const codeTabs: {
  key: CodeTab;
  label: string;
  code: string;
  terminal: string;
  badge: string;
}[] = [
  {
    key: "ts",
    label: "TypeScript",
    code: `// broom.id — Frontend Architecture & Squad Metrics
import { createMonorepoStore, trackSprintVelocity } from "@rauf-sys/core-ui";

const squad = createMonorepoStore({ team: "frontend-core", lead: "rauf" });
const report = await trackSprintVelocity(squad, {
  period: "monthly",
  checks: ["code-review", "unit-tests", "lighthouse"]
});`,
    terminal: `$ npx tsx verify-frontend-squad.ts
Syncing monorepo packages (react, typescript, mui)... ✓ 12 packages linked
Running unit & UI test suites... ✓ 148 passed (0 failed)
Compiling monthly squad performance report... ✓ Ready
{
  squad: "broom-frontend",
  lead: "Rauf Pratama",
  platforms: ["Web", "iOS", "Android"]
}`,
    badge: "typescript 5.x / react",
  },
  {
    key: "rn",
    label: "React Native",
    code: `// Qalboo — React Native (iOS & Android)
import { render, fireEvent } from "@testing-library/react-native";
import { HomeScreen } from "@qalboo/mobile/screens";

const screen = render(<HomeScreen />);
fireEvent.press(screen.getByText("Mulai"));`,
    terminal: `$ npx react-native run-ios --scheme QalbooProd
Running unit & UI test suite... ✓ 64/64 assertions passed
Triggering GitLab CI/CD pipeline... ✓ Android & iOS builds ready`,
    badge: "react native 0.60+",
  },
  {
    key: "node",
    label: "Node.js",
    code: `// Node.js REST & GraphQL Integration
import { createApiGateway } from "@rauf-sys/api-bridge";

const gateway = createApiGateway({ auth: "oauth2", protocol: ["REST", "GraphQL"] });
const tx = await gateway.reconcilePettyCash({ department: "finance", status: "settled" });`,
    terminal: `$ node dist/api-bridge.js --protocol=graphql,rest
Connecting to RESTful & GraphQL endpoints... ✓ Healthy
Reconciling SiCepat Petty Cash ledger... ✓ Synced (18ms)`,
    badge: "node.js / graphql",
  },
];

export const specs = [
  ["Core Stack", "React / RN / TS", "7+ Years Prod"],
  ["Target Platforms", "Web, iOS, Android", "App Store & Play"],
  ["UI & Design Systems", "MUI / AntD / Emotion", "PrimeReact / SCSS"],
  ["Auth & Payments", "OAuth 2.0 + Xendit / Doku", "REST & GraphQL"],
  ["Leadership & CI/CD", "Technical Lead", "Jira + GitLab CI"],
];

export const asciiDiagram = `▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
▓░                                         ░▓
▓░  ┌────────── CLIENT LAYER ───────────┐  ░▓
▓░  │  Web (React + TS) | Mobile (RN)   │  ░▓
▓░  │  MUI / AntD / Emotion / Redux     │  ░▓
▓░  └───────────────────────────────────┘  ░▓
▓░                   │                     ░▓
▓░                   ▼                     ░▓
▓░  ┌────────── INTEGRATION ────────────┐  ░▓
▓░  │  RESTful APIs + GraphQL + Node.js │  ░▓
▓░  │  OAuth 2.0 + Xendit/Doku Payments │  ░▓
▓░  └───────────────────────────────────┘  ░▓
▓░                   ↕ CI/CD & Governance  ░▓
▓░  ┌────────── DELIVERY & QA ──────────┐  ░▓
▓░  │  GitLab / GitHub + Jira Sprints   │  ░▓
▓░  │  • Unit & UI Tests + Code Review  │  ░▓
▓░  │  • App Store & Google Play Deploy │  ░▓
▓░  └───────────────────────────────────┘  ░▓
▓░                                         ░▓
▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓`;

export const experience = [
  {
    period: "exp.1.period" as const,
    version: "v4.0 // TECHNICAL LEAD & SR. FRONTEND",
    org: "broom.id — Jakarta, Indonesia",
    desc: "exp.1.desc" as const,
  },
  {
    period: "MAY 2022 — MAR 2023",
    version: "v3.0 // SENIOR FRONTEND & MOBILE",
    org: "KlikDokter & Qalboo — Indonesia",
    desc: "exp.2.desc" as const,
  },
  {
    period: "NOV 2020 — OCT 2022",
    version: "v2.0 // SENIOR FRONTEND DEVELOPER",
    org: "SiCepat Ekspres Indonesia — Jakarta",
    desc: "exp.3.desc" as const,
  },
  {
    period: "MAR 2019 — NOV 2020",
    version: "v1.0 // MOBILE & FRONTEND DEV",
    org: "Wizy, Eatsy, Delos & GOAPP — Jakarta",
    desc: "exp.4.desc" as const,
  },
];

// Engineering Notes section is hidden for now. Set to true to bring it back.
export const showNotes = false;

export const notes = [
  { n: 1, icon: "▲" },
  { n: 2, icon: "◆" },
  { n: 3, icon: "◇" },
] as const;

export const curlCommand =
  `curl -X POST https://api.raufpratama.dev/v1/contact -d "{\\"email\\":\\"you@company.com\\"}"`;

export const curlDisplay =
  `$ curl -X POST https://api.raufpratama.dev/v1/contact \\
  -H "Content-Type: application/json" \\
  -d '{"topic": "frontend-lead-role", "ping": true}'`;
