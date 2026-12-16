"use client";

import { useEffect, useRef, useState } from "react";
import {
  AppWindow,
  ArrowDown,
  ArrowDownRight,
  ArrowUp,
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  CodeXml,
  Download,
  ExternalLink,
  Gamepad2,
  Mail,
  MapPin,
  Menu,
  Mouse,
  Play,
  Smartphone,
  X,
} from "lucide-react";
import type {
  Experience,
  PortfolioData,
  Project,
  SiteSettings,
} from "@/lib/types";
import AboutMascot from "./AboutMascot";
import { Github, Linkedin } from "./BrandIcons";
import LiquidImage from "./LiquidImage";
import { GlassButton } from "./liquid-glass/glass-button";
import { GlassCard } from "./liquid-glass/glass-card";
import { GlassTabs } from "./liquid-glass/glass-tabs";

const categories = {
  android: { label: "Android", icon: Smartphone },
  unity: { label: "Unity", icon: Gamepad2 },
  app: { label: "App", icon: AppWindow },
};

type Filter = "all" | Project["category"];
const options = [
  { value: "all", label: "Semua" },
  { value: "unity", label: "Unity" },
  { value: "android", label: "Android" },
  { value: "app", label: "App" },
] as const;

const optics = {
  tintColor: "#203956",
  borderColor: "#ffffff",
  borderAlpha: 0.2,
  bendMode: "bezel",
  bendDepth: 0.2,
  refraction: 1.2,
  rimShine: 0.4,
  dark: { borderAlpha: 0.2, outlineAlpha: 0 },
} as const;

function socialLinks(settings: SiteSettings) {
  return [
    { title: "GitHub", url: settings.githubUrl, icon: Github },
    { title: "LinkedIn", url: settings.linkedinUrl, icon: Linkedin },
    {
      title: "Email",
      url: settings.email ? `mailto:${settings.email}` : "",
      icon: Mail,
    },
  ].filter((link) => link.url);
}

function Header({
  settings,
  hasExperience,
}: {
  settings: SiteSettings;
  hasExperience: boolean;
}) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    if (open) firstLink.current?.focus({ preventScroll: true });
  }, [open]);
  const initials = settings.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toLowerCase();
  const navigation = [
    { id: "top", label: "Beranda" },
    { id: "about", label: "Tentang" },
    ...(hasExperience ? [{ id: "experience", label: "Pengalaman" }] : []),
    { id: "work", label: "Karya" },
  ];
  return (
    <header
      className="masthead wrap"
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <a
        className="signature"
        href="#top"
        aria-label={`Beranda ${settings.name}`}
        onClick={() => setOpen(false)}
      >
        {initials}
        <span>.</span>
      </a>
      <nav id="navigation" data-open={open} aria-label="Navigasi utama">
        <GlassCard
          optics={optics}
          tint={0.38}
          blur={9}
          className="glass nav-glass"
        >
          {navigation.map(({ id, label }) => (
            <a
              ref={id === "top" ? firstLink : undefined}
              href={`#${id}`}
              key={id}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </GlassCard>
      </nav>
      <div className="header-actions">
        <GlassButton
          asChild
          size="lg"
          className="glass-contact"
          icon={<ArrowUpRight />}
        >
          <a href="#contact" onClick={() => setOpen(false)}>
            Hubungi saya
          </a>
        </GlassButton>
        <button
          className="compact-menu"
          ref={toggle}
          type="button"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          aria-controls="navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

function Hero({
  settings,
  hasExperience,
}: {
  settings: SiteSettings;
  hasExperience: boolean;
}) {
  const [selected, setSelected] = useState(0);
  const scenes = [
    ...new Set(
      [
        "/images/twilight.webp",
        settings.heroImage,
        settings.heroSecondaryImage,
      ].filter(Boolean),
    ),
  ];
  const name = settings.name.trim().split(/\s+/);
  const lastName = name.length > 1 ? name.pop() : "";
  function cycle(direction: number) {
    setSelected(
      (current) => (current + direction + scenes.length) % scenes.length,
    );
  }
  const links = socialLinks(settings);
  return (
    <section
      className="landscape"
      id="top"
      aria-labelledby="identity"
      data-alternate={selected !== 0}
    >
      <img
        className="scene-image"
        key={scenes[selected]}
        src={scenes[selected]}
        alt=""
        fetchPriority="high"
        onError={() => setSelected(0)}
      />
      <Header settings={settings} hasExperience={hasExperience} />
      <div className="hero-intro wrap">
        <p className="role-line">{settings.role}</p>
        <h1 id="identity">
          {name.join(" ")}
          {lastName && (
            <em>
              {lastName}
              <span>.</span>
            </em>
          )}
        </h1>
        {settings.intro && <p className="hero-description">{settings.intro}</p>}
        <div className="hero-buttons">
          <GlassButton
            asChild
            size="lg"
            material="tinted"
            className="show-work"
            icon={<ArrowDownRight />}
          >
            <a href="#work">Lihat karya</a>
          </GlassButton>
          {links.map(({ title, url, icon: Icon }) => (
            <GlassButton
              asChild
              key={title}
              size="lg"
              className="social-icon"
              pull={false}
            >
              <a
                href={url}
                aria-label={title}
                title={title}
                target={title === "Email" ? undefined : "_blank"}
                rel="noopener noreferrer"
              >
                <Icon size={20} />
              </a>
            </GlassButton>
          ))}
        </div>
      </div>
      <div className="hero-bottom wrap">
        <a href="#about" className="more">
          <Mouse size={19} strokeWidth={1.6} />
          <span>Gulir ke bawah</span>
          <ArrowDown size={14} />
        </a>
        {scenes.length > 1 && (
          <GlassCard
            className="glass scene-controls"
            role="group"
            aria-label="Ganti latar"
            optics={optics}
            tint={0.44}
            blur={8}
          >
            <button
              type="button"
              aria-label="Latar sebelumnya"
              onClick={() => cycle(-1)}
            >
              <ChevronLeft size={19} />
            </button>
            <span className="scene-dots" aria-live="polite">
              <span className="sr-only">
                Latar {selected + 1} dari {scenes.length}
              </span>
              {scenes.map((src, index) => (
                <i
                  aria-hidden="true"
                  data-selected={index === selected}
                  key={src}
                />
              ))}
            </span>
            <button
              type="button"
              aria-label="Latar berikutnya"
              onClick={() => cycle(1)}
            >
              <ChevronRight size={19} />
            </button>
          </GlassCard>
        )}
      </div>
    </section>
  );
}

function About({ settings: s }: { settings: SiteSettings }) {
  return (
    <section
      id="about"
      className="section split wrap"
      aria-labelledby="about-title"
    >
      <div>
        <p className="section-label">
          <CodeXml size={17} /> Tentang saya
        </p>
        <h2 id="about-title">
          {s.headline}
          <em>{s.headlineAccent}</em>
        </h2>
        <div className="companion">
          <AboutMascot />
        </div>
      </div>
      <div className="story">
        <h3>{s.aboutTitle}</h3>
        {s.aboutText
          .split(/\n\s*\n/)
          .filter(Boolean)
          .map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        {s.skills.length > 0 && (
          <ul className="pills" aria-label="Keahlian">
            {s.skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

const monthFormatter = new Intl.DateTimeFormat("id-ID", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});
function period(month: string) {
  return (
    <time dateTime={month}>
      {monthFormatter.format(new Date(month + "-01T00:00:00Z"))}
    </time>
  );
}

function Career({
  entries,
  linkedin,
}: {
  entries: Experience[];
  linkedin: string;
}) {
  if (!entries.length) return null;
  return (
    <section
      className="section wrap"
      id="experience"
      aria-labelledby="career-title"
    >
      <div className="section-top">
        <h2 id="career-title">
          Pengalaman <em>kerja</em>
        </h2>
        {linkedin && (
          <GlassButton
            asChild
            icon={<ArrowUpRight />}
            className="glass-contact"
          >
            <a href={linkedin} rel="noopener noreferrer" target="_blank">
              LinkedIn
            </a>
          </GlassButton>
        )}
      </div>
      <GlassCard className="glass career" tint={0.48} optics={optics} blur={8}>
        <ol>
          {entries.map((entry) => (
            <li key={entry.id}>
              <span className="career-icon">
                <BriefcaseBusiness size={21} />
              </span>
              <div className="career-info">
                <h3>{entry.role}</h3>
                <p className="company">{entry.company}</p>
                {entry.description && (
                  <p className="details">{entry.description}</p>
                )}
              </div>
              <div className="period">
                <CalendarDays aria-hidden="true" size={15} />
                {period(entry.start)}
                <span>–</span>
                {entry.end ? period(entry.end) : "Sekarang"}
              </div>
            </li>
          ))}
        </ol>
      </GlassCard>
    </section>
  );
}

function ProjectCard({
  project,
  liquid,
}: {
  project: Project;
  liquid: boolean;
}) {
  const { label, icon: Icon } = categories[project.category];
  const actions = [
    {
      show: project.category !== "android",
      url: project.playUrl,
      label: project.category === "unity" ? "Mainkan game" : "Buka aplikasi",
      icon: project.category === "unity" ? Play : ExternalLink,
    },
    { show: true, url: project.downloadUrl, label: "Download", icon: Download },
    {
      show: project.category !== "unity",
      url: project.githubUrl,
      label: "Repositori GitHub",
      icon: Github,
    },
  ].filter((action) => action.show && action.url);
  return (
    <article
      className={`project-card ${project.category}`}
      id={`project-${project.id}`}
    >
      <GlassCard
        className="glass project-glass"
        tint={0.48}
        optics={optics}
        blur={6}
      >
        <div className="project-picture">
          {project.image ? (
            <LiquidImage src={project.image} enabled={liquid} loading="lazy" />
          ) : (
            <div className="project-placeholder">
              <Icon strokeWidth={1.2} />
            </div>
          )}
        </div>
        <div className="project-info">
          <div className="project-meta">
            <Icon size={16} />
            {label}
            {project.year && <span>{project.year}</span>}
            {project.sample && <span>Contoh</span>}
          </div>
          <div className="project-title">
            <h3>{project.title}</h3>
            {actions.length > 0 && (
              <div className="project-links">
                {actions.map(({ url, label, icon: ActionIcon }) => (
                  <GlassButton
                    asChild
                    size="md"
                    className="social-icon"
                    pull={false}
                    key={label}
                  >
                    <a
                      aria-label={`${label}: ${project.title}`}
                      title={label}
                      href={url}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      <ActionIcon />
                    </a>
                  </GlassButton>
                ))}
              </div>
            )}
          </div>
          {project.description && <p>{project.description}</p>}
          {project.tags.length > 0 && (
            <ul className="pills" aria-label="Teknologi proyek">
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          )}
        </div>
      </GlassCard>
    </article>
  );
}

function Projects({ data }: { data: PortfolioData }) {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = data.projects.filter(
    (p) => filter === "all" || p.category === filter,
  );
  return (
    <section id="work" className="section wrap" aria-labelledby="work-title">
      <div className="section-top">
        <h2 id="work-title">
          Karya <em>pilihan</em>
        </h2>
        <GlassTabs<Filter>
          aria-label="Filter proyek"
          size="lg"
          className="work-filter"
          highlightClassName="selected-filter"
          value={filter}
          onValueChange={setFilter}
          options={options}
        />
      </div>
      <p className="sr-only" role="status">
        {visible.length} karya ditampilkan
      </p>
      {visible.length ? (
        <div className="gallery">
          {visible.map((p) => (
            <ProjectCard
              key={p.id}
              project={p}
              liquid={data.settings.liquidEnabled}
            />
          ))}
        </div>
      ) : (
        <div className="missing-projects">
          <p>
            {filter === "all"
              ? "Karya baru sedang disiapkan."
              : `Belum ada karya ${categories[filter].label}.`}
          </p>
          {filter !== "all" && (
            <GlassButton
              className="glass-contact"
              onClick={() => setFilter("all")}
            >
              Lihat semua karya
            </GlassButton>
          )}
        </div>
      )}
    </section>
  );
}

function Contact({ settings: s }: { settings: SiteSettings }) {
  const socials = socialLinks(s);
  return (
    <section
      id="contact"
      className="contact-view"
      aria-labelledby="contact-title"
    >
      <div className="wrap">
        <GlassCard
          className="glass contact-glass"
          blur={14}
          tint={0.56}
          optics={optics}
        >
          <div>
            <p className="section-label">
              <Mail size={17} /> Kontak
            </p>
            <h2 id="contact-title">{s.contactTitle}</h2>
          </div>
          <div className="contact-links">
            {socials.length ? (
              socials.map(({ title, url, icon: Icon }) => (
                <a
                  href={url}
                  key={title}
                  target={title === "Email" ? undefined : "_blank"}
                  rel="noopener noreferrer"
                >
                  <Icon size={20} />
                  <span>{title === "Email" ? s.email : title}</span>
                  <ArrowUpRight size={17} />
                </a>
              ))
            ) : (
              <p>Informasi kontak belum tersedia.</p>
            )}
          </div>
        </GlassCard>
        <footer className="site-footer">
          <span>
            © {new Date().getFullYear()} {s.name}
          </span>
          {s.location && (
            <span>
              <MapPin size={15} /> {s.location}
            </span>
          )}
          <a href="#top">
            Kembali ke atas <ArrowUp size={16} />
          </a>
        </footer>
      </div>
    </section>
  );
}

export default function Portfolio({ data }: { data: PortfolioData }) {
  return (
    <div className="portfolio">
      <a className="skip-link" href="#main">
        Lewati ke konten
      </a>
      <Hero
        settings={data.settings}
        hasExperience={data.experience.length > 0}
      />
      <main id="main" tabIndex={-1}>
        <About settings={data.settings} />
        <Career
          entries={data.experience}
          linkedin={data.settings.linkedinUrl}
        />
        <Projects data={data} />
        <Contact settings={data.settings} />
      </main>
    </div>
  );
}
