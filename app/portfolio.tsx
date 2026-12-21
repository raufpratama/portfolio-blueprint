"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import {
  asciiDiagram,
  codeTabs,
  curlCommand,
  curlDisplay,
  experience,
  expertise,
  i18n,
  links,
  metrics,
  notes,
  showNotes,
  projects,
  queryButtons,
  sandboxResponses,
  specs,
  type CodeTab,
  type I18nKey,
  type Lang,
  type QueryKey,
} from "./content";

/* ------------------------------------------------------------------ */
/* Language store: persisted in localStorage, "id" on the server.      */
/* ------------------------------------------------------------------ */

const LANG_KEY = "rauf_lang";
const listeners = new Set<() => void>();

function readLang(): Lang {
  try {
    return localStorage.getItem(LANG_KEY) === "en" ? "en" : "id";
  } catch {
    return "id";
  }
}

function writeLang(lang: Lang) {
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {}
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function useLang() {
  const lang = useSyncExternalStore(subscribe, readLang, () => "id" as Lang);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  const t = (key: I18nKey) => i18n[lang][key];
  return { lang, t };
}

/* ------------------------------------------------------------------ */
/* Theme store: the <html data-theme> attribute (set pre-paint in      */
/* layout.tsx), persisted in localStorage.                             */
/* ------------------------------------------------------------------ */

type Theme = "light" | "dark";
const THEME_KEY = "rauf_theme";
const themeListeners = new Set<() => void>();

function readTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function writeTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {}
  themeListeners.forEach((l) => l());
}

function subscribeTheme(cb: () => void) {
  themeListeners.add(cb);
  return () => themeListeners.delete(cb);
}

function useTheme() {
  return useSyncExternalStore(subscribeTheme, readTheme, () => "dark" as Theme);
}

/* ------------------------------------------------------------------ */
/* Shared pieces                                                       */
/* ------------------------------------------------------------------ */

const btnBase =
  "inline-flex min-h-[44px] items-center justify-center border-2 border-outline-strong font-mono text-label-lg nb-btn";
const btnPrimary = `${btnBase} bg-primary text-on-primary`;
const btnSecondary = `${btnBase} bg-surface-lowest text-on-surface`;

function useCopy(resetMs = 1600) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = (text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), resetMs);
  };
  return { copied, copy };
}

function LangSwitch({ shadow = false }: { shadow?: boolean }) {
  const { lang } = useLang();
  return (
    <div
      role="group"
      aria-label="Language switcher"
      className={`inline-flex border-2 border-outline-strong bg-surface-lowest ${shadow ? "nb-shadow" : ""}`}
    >
      {(["id", "en"] as const).map((l, i) => (
        <button
          key={l}
          type="button"
          aria-pressed={lang === l}
          onClick={() => writeLang(l)}
          className={`min-h-[44px] cursor-pointer px-2 font-mono text-label-sm ${
            i === 0 ? "border-r-2 border-outline-strong" : ""
          } ${lang === l ? "bg-selected text-on-selected" : "bg-surface-lowest text-on-surface"}`}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

function ThemeToggle({ shadow = false }: { shadow?: boolean }) {
  const theme = useTheme();
  const next: Theme = theme === "dark" ? "light" : "dark";
  return (
    <button
      type="button"
      onClick={() => writeTheme(next)}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
      className={`inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center gap-2 border-2 border-outline-strong bg-surface-lowest px-2 font-mono text-label-sm text-on-surface ${
        shadow ? "nb-shadow" : ""
      }`}
    >
      <span aria-hidden>{theme === "dark" ? "◐" : "◑"}</span>
      <span className="hidden xl:inline">{next.toUpperCase()}</span>
    </button>
  );
}

function SectionHeader({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) {
  return (
    <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
      <div>
        <span className="mb-2 inline-block border-2 border-outline-strong bg-primary px-2 py-1 font-mono text-label-sm uppercase text-on-primary">
          {eyebrow}
        </span>
        <h2 className="text-headline-sm text-on-surface md:text-headline-lg">{title}</h2>
      </div>
      <p className="font-mono text-mono-sm text-on-surface-variant md:max-w-sm md:text-right">{subtitle}</p>
    </div>
  );
}

function Section({ id, children, last = false }: { id?: string; children: ReactNode; last?: boolean }) {
  return (
    <section id={id} className={`scroll-mt-16 py-8 lg:py-16 ${last ? "" : "border-b border-outline"}`}>
      {children}
    </section>
  );
}

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

/* ------------------------------------------------------------------ */
/* Header                                                              */
/* ------------------------------------------------------------------ */

const navItems: { href: string; key: I18nKey }[] = [
  { href: "#projects", key: "nav.projects" },
  { href: "#architecture", key: "nav.architecture" },
  { href: "#experience", key: "nav.experience" },
  ...(showNotes ? [{ href: "#notes", key: "nav.notes" } as const] : []),
];

function Header() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-outline bg-surface">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <div className="flex h-16 items-center justify-between">
          <a
            href="#top"
            className="inline-flex min-h-[44px] items-center gap-2 font-mono text-mono-md text-on-surface transition-colors duration-100 hover:text-on-surface-variant"
          >
            <span aria-hidden>■</span>
            <span className="tracking-tight">rauf.sys</span>
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex xl:gap-8">
            {navItems.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="inline-flex min-h-[44px] items-center font-mono text-label-lg text-on-surface-variant transition-colors duration-100 hover:text-on-surface"
              >
                {t(n.key)}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <ThemeToggle shadow />
            <LangSwitch shadow />
            <a href={links.github} {...ext} className={`${btnSecondary} px-4 py-2`}>
              GitHub ↗
            </a>
            <a href={links.resume} {...ext} className={`${btnPrimary} px-4 py-2`}>
              Resume.pdf ↗
            </a>
          </div>

          <div className="flex items-center gap-1 lg:hidden">
            <ThemeToggle />
            <LangSwitch />
            <button
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu-panel"
              aria-label="Toggle navigation menu"
              onClick={() => setOpen((o) => !o)}
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 border-2 border-outline-strong bg-surface-lowest px-4 font-mono text-label-lg text-on-surface"
            >
              <span aria-hidden>{open ? "×" : "≡"}</span>
              <span>{open ? t("nav.close") : t("nav.menu")}</span>
            </button>
          </div>
        </div>
      </div>

      <div id="mobile-menu-panel" hidden={!open} className="border-t border-outline bg-surface-lowest lg:hidden">
        <div className="flex flex-col gap-1 p-4">
          {navItems.map((n) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="flex min-h-[44px] items-center justify-between border-b border-outline px-2 font-mono text-label-lg text-on-surface"
            >
              <span>{t(n.key)}</span>
              <span aria-hidden>→</span>
            </a>
          ))}
          <div className="grid grid-cols-2 gap-2 pt-2">
            <a
              href={links.github}
              {...ext}
              className="inline-flex min-h-[44px] items-center justify-center border-2 border-outline-strong bg-surface-lowest font-mono text-label-lg text-on-surface"
            >
              GitHub ↗
            </a>
            <a
              href={links.resume}
              {...ext}
              className="inline-flex min-h-[44px] items-center justify-center border-2 border-outline-strong bg-selected font-mono text-label-lg text-on-selected"
            >
              Resume.pdf ↗
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Hero + sandbox                                                      */
/* ------------------------------------------------------------------ */

function Hero() {
  const { lang, t } = useLang();
  const [query, setQuery] = useState<QueryKey>("arch");
  const whoami = useCopy();
  const whoamiCmd = "npx whoami --engineer=rauf";

  return (
    <Section>
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-6 lg:col-span-7">
          <div className="inline-flex w-fit items-center gap-2 border-2 border-outline bg-primary px-2 py-1 text-on-primary nb-shadow-accent">
            <span className="font-mono text-label-sm" aria-hidden>
              ●
            </span>
            <span className="font-mono text-label-sm font-semibold uppercase">{t("hero.status")}</span>
          </div>

          <div className="flex flex-col gap-2">
            <h1 className="text-balance text-display-sm text-on-surface md:text-display-lg">Rauf Pratama</h1>
            <p className="text-balance text-headline-sm text-on-surface-variant md:text-headline-lg">
              Technical Lead &amp; Frontend / Mobile Engineer
            </p>
          </div>

          <p className="max-w-prose text-pretty text-body-lg text-on-surface-variant">{t("hero.summary")}</p>

          <div className="flex max-w-lg items-center justify-between gap-2 border-2 border-outline-strong bg-surface-lowest p-1 nb-shadow">
            <div className="overflow-x-auto px-2 py-1">
              <code className="whitespace-pre font-mono text-mono-md text-on-surface">$ {whoamiCmd}</code>
            </div>
            <button
              type="button"
              onClick={() => whoami.copy(whoamiCmd)}
              className={`${btnPrimary} shrink-0 cursor-pointer px-4`}
            >
              <span aria-live="polite">{whoami.copied ? t("btn.copied") : t("btn.copy")}</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a href={links.resume} {...ext} className={`${btnPrimary} gap-2 px-6 py-2`}>
              <span aria-hidden>↓</span>
              <span>{t("cta.downloadResume")}</span>
            </a>
            <a href="#contact" className={`${btnSecondary} px-6 py-2`}>
              {t("cta.contact")}
            </a>
          </div>
        </div>

        <div className="min-w-0 border-2 border-outline-strong bg-surface-lowest nb-shadow-lg lg:col-span-5">
          <div className="flex items-center justify-between border-b border-outline bg-surface-low px-4 py-2">
            <span className="font-mono text-label-lg uppercase text-on-surface">Query Portfolio // Sandbox</span>
            <span className="font-mono text-label-sm text-on-surface-variant">v2.4.0</span>
          </div>
          <div className="flex flex-col gap-4 p-4">
            <p className="font-mono text-mono-sm text-on-surface-variant">{t("sandbox.prompt")}</p>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Portfolio quick queries">
              {queryButtons.map((b) => {
                const active = query === b.key;
                return (
                  <button
                    key={b.key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setQuery(b.key)}
                    className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 border-2 px-4 py-2 font-mono text-label-lg transition-colors duration-100 ${
                      active
                        ? "border-outline-strong bg-selected text-on-selected"
                        : "border-outline-strong bg-surface-lowest text-on-surface nb-btn"
                    }`}
                  >
                    <span aria-hidden>{b.icon}</span>
                    <span>{t(`sandbox.btn.${b.key}`)}</span>
                  </button>
                );
              })}
            </div>
            <div className="overflow-x-auto border-2 border-outline-strong bg-terminal p-4 text-on-terminal">
              <pre aria-live="polite" className="whitespace-pre font-mono text-mono-sm">
                {sandboxResponses[lang][query]}
              </pre>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 border-l border-t border-outline md:grid-cols-3">
        {metrics.map((m) => (
          <div key={m.value} className="flex flex-col gap-1 border-b border-r border-outline bg-surface-lowest p-6">
            <span className="font-mono text-mono-lg tabular-nums text-on-surface">{m.value}</span>
            <span className="font-mono text-label-sm uppercase text-on-surface-variant">{t(m.label)}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Expertise                                                           */
/* ------------------------------------------------------------------ */

function Expertise() {
  const { t } = useLang();
  return (
    <Section>
      <SectionHeader
        eyebrow={t("expertise.eyebrow")}
        title={t("expertise.title")}
        subtitle={t("expertise.subtitle")}
      />
      <div className="grid grid-cols-1 border-l border-t border-outline md:grid-cols-2 lg:grid-cols-3">
        {expertise.map((icon, i) => {
          const n = (i + 1) as 1 | 2 | 3 | 4 | 5 | 6;
          return (
            <article
              key={n}
              className="flex flex-col justify-between gap-4 border-b border-r border-outline bg-surface-lowest p-6"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-mono-lg text-on-surface" aria-hidden>
                  {icon}
                </span>
                <span className="font-mono text-label-sm text-on-surface-variant">0{n}</span>
              </div>
              <div>
                <h3 className="mb-2 font-mono text-title-md text-on-surface">{t(`expertise.${n}.title`)}</h3>
                <p className="text-body-md text-on-surface-variant">{t(`expertise.${n}.desc`)}</p>
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Projects + code tabs                                                */
/* ------------------------------------------------------------------ */

function Projects() {
  const { t } = useLang();
  const [tab, setTab] = useState<CodeTab>("ts");
  const snippet = useCopy();
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const active = codeTabs.find((c) => c.key === tab)!;

  const onTabKey = (e: React.KeyboardEvent, index: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = codeTabs[(index + (e.key === "ArrowRight" ? 1 : -1) + codeTabs.length) % codeTabs.length];
    setTab(next.key);
    tabRefs.current[next.key]?.focus();
  };

  return (
    <Section id="projects">
      <SectionHeader
        eyebrow={t("projects.eyebrow")}
        title={t("projects.title")}
        subtitle={t("projects.subtitle")}
      />
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <div className="flex flex-col border-l border-t border-outline lg:col-span-5">
          {projects.map((p) => (
            <article key={p.n} className="flex flex-col gap-4 border-b border-r border-outline bg-surface-lowest p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-label-sm uppercase text-on-surface-variant">
                  {t(`projects.${p.n}.tag`)}
                </span>
                <span className="font-mono text-mono-sm tabular-nums text-on-surface">{p.meta}</span>
              </div>
              <h3 className="text-headline-md text-on-surface">{p.title}</h3>
              <p className="text-body-md text-on-surface-variant">{t(`projects.${p.n}.desc`)}</p>
              <div className="flex flex-wrap gap-2 border-t border-outline pt-2">
                {p.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border-2 border-outline bg-surface-low px-2 py-1 font-mono text-label-sm text-on-surface"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              {p.links ? (
                <div className="flex flex-wrap gap-3">
                  {p.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border-2 border-outline-strong bg-surface px-3 py-2 font-mono text-label-sm uppercase text-on-surface transition-colors hover:bg-primary hover:text-on-primary"
                    >
                      {l.label} ↗
                    </a>
                  ))}
                </div>
              ) : (
                <span className="font-mono text-label-sm uppercase text-on-surface-variant">
                  {t("projects.private")}
                </span>
              )}
            </article>
          ))}
        </div>

        <div className="flex min-w-0 flex-col border-2 border-outline-strong bg-surface-lowest nb-shadow-lg lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between border-b border-outline bg-surface-low">
            <div role="tablist" aria-label="SDK language examples" className="flex overflow-x-auto">
              {codeTabs.map((c, i) => {
                const selected = c.key === tab;
                return (
                  <button
                    key={c.key}
                    ref={(el) => {
                      tabRefs.current[c.key] = el;
                    }}
                    role="tab"
                    id={`tab-${c.key}`}
                    aria-selected={selected}
                    aria-controls={`panel-${c.key}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setTab(c.key)}
                    onKeyDown={(e) => onTabKey(e, i)}
                    className={`min-h-[44px] shrink-0 cursor-pointer whitespace-nowrap border-r border-outline px-4 py-2 font-mono text-label-lg sm:px-6 ${
                      selected
                        ? "bg-selected text-on-selected"
                        : "bg-surface-low text-on-surface-variant hover:text-on-surface"
                    }`}
                  >
                    {c.label}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => snippet.copy(active.code)}
              className="min-h-[44px] cursor-pointer border-l border-outline px-4 font-mono text-label-sm text-on-surface-variant hover:text-on-surface"
            >
              <span aria-live="polite">{snippet.copied ? t("btn.copied") : t("btn.copySnippet")}</span>
            </button>
          </div>

          {codeTabs.map((c) => (
            <div
              key={c.key}
              role="tabpanel"
              id={`panel-${c.key}`}
              aria-labelledby={`tab-${c.key}`}
              tabIndex={0}
              hidden={c.key !== tab}
              className="overflow-x-auto border-b border-outline bg-surface-lowest p-6"
            >
              <pre className="whitespace-pre font-mono text-mono-sm text-on-surface">{c.code}</pre>
            </div>
          ))}

          <div className="bg-terminal text-on-terminal">
            <div className="flex items-center justify-between border-b border-outline-strong px-4 py-2">
              <span className="font-mono text-label-sm uppercase text-on-terminal-muted">{t("terminal.title")}</span>
              <span className="font-mono text-label-sm text-on-terminal-muted">{active.badge}</span>
            </div>
            <div className="overflow-x-auto p-6">
              <pre className="whitespace-pre font-mono text-mono-sm">{active.terminal}</pre>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Architecture                                                        */
/* ------------------------------------------------------------------ */

function Architecture() {
  const { t } = useLang();
  return (
    <Section id="architecture">
      <SectionHeader eyebrow={t("arch.eyebrow")} title={t("arch.title")} subtitle={t("arch.subtitle")} />
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-4">
          <div className="w-full overflow-x-auto border-2 border-outline bg-surface-lowest">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-outline bg-surface-low">
                  {(["arch.th.param", "arch.th.measured", "arch.th.baseline"] as const).map((k, i) => (
                    <th
                      key={k}
                      scope="col"
                      className={`whitespace-nowrap px-4 py-2 font-mono text-label-sm uppercase text-on-surface-variant ${
                        i < 2 ? "border-r border-outline" : ""
                      }`}
                    >
                      {t(k)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {specs.map((row, r) => (
                  <tr key={row[0]} className={r < specs.length - 1 ? "border-b border-outline" : ""}>
                    {row.map((cell, i) => (
                      <td
                        key={i}
                        className={`px-4 py-2 font-mono text-mono-sm tabular-nums ${
                          i === 2 ? "text-on-surface-variant" : "border-r border-outline text-on-surface"
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {(
              [
                ["✓ Scalable monorepo", "arch.note1.desc"],
                ["✓ Automated QA & CI/CD", "arch.note2.desc"],
              ] as const
            ).map(([title, key]) => (
              <div key={key} className="border-2 border-outline bg-surface-lowest p-4">
                <span className="block font-mono text-mono-sm text-on-surface">{title}</span>
                <span className="text-body-md text-on-surface-variant">{t(key)}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="min-w-0 border-2 border-outline-strong bg-surface-lowest">
          <div className="flex items-center justify-between gap-2 border-b border-outline bg-surface-low px-4 py-2">
            <span className="font-mono text-label-sm uppercase text-on-surface">{t("arch.ascii.title")}</span>
            <span className="shrink-0 font-mono text-label-sm text-on-surface-variant">scroll ↔</span>
          </div>
          <div className="overflow-x-auto bg-surface-lowest p-4 md:p-6">
            {/* System monospace: web-font subsets lack box-drawing glyphs, which breaks alignment */}
            <pre className="whitespace-pre font-[ui-monospace,Menlo,Consolas,monospace] text-mono-sm leading-relaxed text-on-surface">
              {asciiDiagram}
            </pre>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Experience                                                          */
/* ------------------------------------------------------------------ */

function Experience() {
  const { t } = useLang();
  return (
    <Section id="experience">
      <SectionHeader eyebrow={t("exp.eyebrow")} title={t("exp.title")} subtitle={t("exp.subtitle")} />
      <div className="border-t border-outline">
        {experience.map((e) => (
          <div
            key={e.org}
            className="grid grid-cols-1 gap-4 border-b border-outline py-6 last:border-b-0 lg:grid-cols-12 lg:gap-8"
          >
            <div className="flex flex-col gap-1 lg:col-span-4">
              <span className="font-mono text-mono-md tabular-nums text-on-surface">
                {e.period === "exp.1.period" ? t(e.period) : e.period}
              </span>
              <span className="font-mono text-label-sm uppercase text-on-surface-variant">{e.version}</span>
            </div>
            <div className="flex flex-col gap-2 lg:col-span-8">
              <h3 className="text-headline-md text-on-surface">{e.org}</h3>
              <p className="text-body-md text-on-surface-variant">{t(e.desc)}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Notes                                                               */
/* ------------------------------------------------------------------ */

function Notes() {
  const { t } = useLang();
  return (
    <Section id="notes">
      <SectionHeader eyebrow={t("notes.eyebrow")} title={t("notes.title")} subtitle={t("notes.subtitle")} />
      <div className="grid grid-cols-1 border-l border-t border-outline md:grid-cols-2 lg:grid-cols-3">
        {notes.map((note, i) => (
          <a
            key={note.n}
            href="#notes"
            className={`flex flex-col justify-between gap-6 border-b border-r border-outline bg-surface-lowest p-6 transition-colors duration-100 hover:bg-surface-low ${
              i === 2 ? "md:col-span-2 lg:col-span-1" : ""
            }`}
          >
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-label-sm uppercase tabular-nums text-on-surface-variant">
                  {t(`notes.${note.n}.meta`)}
                </span>
                <span className="font-mono text-mono-sm text-on-surface" aria-hidden>
                  {note.icon}
                </span>
              </div>
              <h3 className="text-headline-md text-on-surface">{t(`notes.${note.n}.title`)}</h3>
              <p className="text-body-md text-on-surface-variant">{t(`notes.${note.n}.desc`)}</p>
            </div>
            <span className="border-t border-outline pt-2 font-mono text-label-lg text-on-surface">
              {t("notes.readMore")}
            </span>
          </a>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Contact                                                             */
/* ------------------------------------------------------------------ */

function Contact() {
  const { t } = useLang();
  const curl = useCopy();
  return (
    <Section id="contact" last>
      <div className="border-2 border-outline-strong bg-surface-lowest p-6 nb-shadow-lg md:p-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-7">
            <span className="font-mono text-label-sm uppercase text-on-surface-variant">{t("contact.eyebrow")}</span>
            <h2 className="text-headline-sm text-on-surface md:text-headline-lg">{t("contact.title")}</h2>
            <p className="max-w-prose text-body-md text-on-surface-variant">{t("contact.desc")}</p>
            <div className="flex flex-wrap gap-2 pt-1">
              <a href={`mailto:${links.email}`} className={`${btnPrimary} break-all px-6`}>
                mailto:{links.email}
              </a>
              <a href={links.github} {...ext} className={`${btnSecondary} px-6`}>
                GitHub ↗
              </a>
              <a href={links.linkedin} {...ext} className={`${btnSecondary} px-6`}>
                LinkedIn ↗
              </a>
              <a href={links.resume} {...ext} className={`${btnSecondary} gap-2 px-6`}>
                <span aria-hidden>↓</span>
                <span>{t("cta.downloadResume")}</span>
              </a>
            </div>
          </div>

          <div className="min-w-0 border-2 border-outline-strong bg-terminal p-4 text-on-terminal lg:col-span-5">
            <div className="mb-2 flex items-center justify-between border-b border-outline-strong pb-2">
              <span className="font-mono text-label-sm uppercase text-on-terminal-muted">{t("contact.curlTitle")}</span>
              <button
                type="button"
                onClick={() => curl.copy(curlCommand)}
                className="cursor-pointer font-mono text-label-sm text-on-terminal hover:text-on-terminal-muted"
              >
                <span aria-live="polite">{curl.copied ? t("btn.copied") : t("btn.copy")}</span>
              </button>
            </div>
            <div className="overflow-x-auto">
              <pre className="whitespace-pre font-mono text-mono-sm">{curlDisplay}</pre>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

function Footer() {
  const { t } = useLang();
  const linkCls = "font-mono text-mono-sm text-on-surface hover:underline";
  return (
    <footer className="border-t border-outline bg-surface-low">
      <div className="mx-auto max-w-[1440px] px-4 py-8 md:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-outline pb-8 md:grid-cols-3">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-mono-md font-semibold text-on-surface">■ rauf.sys</span>
            <p className="text-body-md text-on-surface-variant">{t("footer.tagline")}</p>
          </div>
          <div className="flex flex-col gap-1">
            <span className="mb-1 font-mono text-label-sm uppercase text-on-surface-variant">{t("footer.nav")}</span>
            {navItems.slice(0, 3).map((n) => (
              <a key={n.href} href={n.href} className={linkCls}>
                {t(n.key)}
              </a>
            ))}
          </div>
          <div className="flex flex-col gap-1">
            <span className="mb-1 font-mono text-label-sm uppercase text-on-surface-variant">
              {t("footer.connect")}
            </span>
            <a href={links.github} {...ext} className={linkCls}>
              GitHub ↗
            </a>
            <a href={links.linkedin} {...ext} className={linkCls}>
              LinkedIn ↗
            </a>
            <a href={`mailto:${links.email}`} className={`${linkCls} break-all`}>
              {links.email}
            </a>
          </div>
        </div>
        <div className="flex flex-col items-start justify-between gap-2 pt-6 sm:flex-row sm:items-center">
          <span className="font-mono text-label-sm text-on-surface-variant">{t("footer.copy")}</span>
          <span className="font-mono text-label-sm text-on-surface-variant">1440PX / 768PX / 375PX RESPONSIVE</span>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */

export default function Portfolio() {
  return (
    <div className="flex min-h-screen flex-col bg-surface text-on-surface">
      <Header />
      <main id="top" className="mx-auto w-full max-w-[1440px] flex-1 px-4 md:px-8">
        <Hero />
        <Expertise />
        <Projects />
        <Architecture />
        <Experience />
        {showNotes && <Notes />}
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
