import { motion } from "framer-motion";
import { ArrowUpRight, Lock, Sparkles } from "lucide-react";
import SectionTitle from "./SectionTitle.jsx";
import portfolioData from "../data/portfolio.generated.json";

const projects = portfolioData.projects ?? [];

const sectionReveal = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const cardReveal = {
  hidden: { opacity: 0, y: 45 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: "easeOut" },
  },
};

function handleSpotlight(event) {
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  card.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
  card.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
}

function ProjectCard({ project, index }) {
  const {
    name,
    kicker,
    summary,
    category,
    features = [],
    accent,
    url,
    host,
    screenshot,
  } = project;

  const from = accent?.from ?? "#38BDF8";
  const to = accent?.to ?? "#6366F1";
  const rgb = accent?.rgb ?? "56, 189, 248";

  return (
    <motion.article
      variants={cardReveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay: index * 0.12 }}
      whileHover={{ y: -10 }}
      onMouseMove={handleSpotlight}
      style={{ "--accent-from": from, "--accent-to": to, "--accent-rgb": rgb }}
      className="group relative flex h-full rounded-[1.9rem] bg-gradient-to-b from-[color:var(--card-edge-from)] via-[color:var(--card-edge-via)] to-[color:var(--card-edge-to)] p-px portfolio-card transition-shadow duration-500 hover:shadow-[0_42px_100px_-35px_rgba(var(--accent-rgb),0.5)]"
    >
      <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[calc(1.9rem_-_1px)] bg-[color:var(--bg-panel)]">
        {/* Hover spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(520px circle at var(--spot-x, 50%) var(--spot-y, 0px), rgba(var(--accent-rgb), 0.13), transparent 45%)",
          }}
        />

        {/* Browser frame with live screenshot */}
        <div className="relative p-3 pb-0">
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            aria-label={`Visit ${name}`}
            className="relative block overflow-hidden rounded-2xl border border-[color:var(--border)] bg-[color:var(--card-frame)] transition-colors duration-500 group-hover:border-[rgba(var(--accent-rgb),0.35)]"
          >
            <div className="flex items-center gap-2 border-b border-[color:var(--border-soft)] bg-[color:var(--card-toolbar)] px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
              <span className="ml-2 flex min-w-0 flex-1 items-center gap-1.5 rounded-lg bg-[color:var(--url-bg)] px-3 py-1 font-mono text-[11px] text-[color:var(--text-3)]">
                <Lock size={10} className="shrink-0 text-[color:var(--success)]" />
                <span className="truncate">{host}</span>
              </span>
            </div>

            <div className="relative aspect-[16/10] overflow-hidden">
              <img
                src={screenshot}
                alt={`${name} website preview`}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="h-full w-full object-cover object-top transition duration-700 ease-out group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[color:var(--shot-fade)] via-transparent to-transparent" />
              <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md">
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: from }}
                />
                {category}
              </span>
            </div>
          </a>
        </div>

        {/* Card content */}
        <div className="flex flex-1 flex-col px-6 pb-6 pt-6">
          <div className="flex items-center justify-between gap-3">
            <p
              className="portfolio-kicker text-[11px] font-semibold uppercase tracking-[0.22em]"
              style={{ "--kicker-color": from }}
            >
              {kicker}
            </p>
            <span className="shrink-0 font-mono text-[11px] text-[color:var(--text-5)]">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <h3 className="mt-2 text-2xl font-black tracking-tight text-[color:var(--text-1)]">
            {name}
          </h3>
          <p className="mt-3 text-sm leading-7 text-[color:var(--text-3)]">{summary}</p>

          <ul className="mt-5 flex flex-wrap gap-2">
            {features.map((feature) => (
              <li
                key={feature}
                className="rounded-lg border border-[color:var(--border-soft)] bg-[color:var(--surface-2)] px-2.5 py-1.5 text-[11px] font-medium text-[color:var(--text-2)] transition group-hover:border-[color:var(--border-strong)] group-hover:text-[color:var(--text-1)]"
              >
                {feature}
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-7">
            <div className="flex items-center justify-between gap-4 border-t border-[color:var(--border-soft)] pt-5">
              <span className="inline-flex items-center gap-2 text-xs font-medium text-[color:var(--text-3)]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[color:var(--success)] opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[color:var(--success)]" />
                </span>
                Live
              </span>

              <a
                href={url}
                target="_blank"
                rel="noreferrer"
                className="group/btn inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold text-[#05121C] transition duration-300 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent-border)]"
                style={{
                  background: `linear-gradient(120deg, ${from}, ${to})`,
                  boxShadow: `0 14px 34px -14px rgba(${rgb}, 0.85)`,
                }}
              >
                Kunjungi
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function Portfolio() {
  if (!projects.length) return null;

  return (
    <section id="portfolio" className="relative scroll-mt-24 px-6 py-28 lg:px-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/4 mx-auto h-[420px] max-w-5xl rounded-full bg-sky-500/[0.07] blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          variants={sectionReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <SectionTitle
            eyebrow="02 — Selected Work"
            title="Portfolio"
            description="Live digital products I have designed, engineered, and shipped — crafted for real businesses and real users."
            aside={
              <div className="flex w-fit items-center gap-2 rounded-full border border-[color:var(--border)] bg-[color:var(--surface-2)] px-4 py-2 text-xs font-semibold text-[color:var(--text-2)]">
                <Sparkles size={14} className="text-[color:var(--accent-text-strong)]" />
                {projects.length} Live Products
              </div>
            }
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={index}
              />
            ))}

            {/* CTA banner spans the remaining columns so the grid always stays balanced */}
            <motion.div
              variants={cardReveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="relative flex flex-col justify-center overflow-hidden rounded-[1.9rem] border border-[color:var(--border)] bg-gradient-to-br from-[color:var(--cta-from)] via-[color:var(--cta-via)] to-[color:var(--cta-to)] p-8 md:col-span-2 md:p-10 lg:col-span-2 lg:p-10 xl:p-12"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[color:var(--cta-glow-1)] blur-[90px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-28 left-1/3 h-72 w-72 rounded-full bg-[color:var(--cta-glow-2)] blur-[100px]"
              />

              <div className="relative grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
                <div>
                  <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[color:var(--accent-border-soft)] bg-[color:var(--accent-tint)] px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[color:var(--accent-text)]">
                    <Sparkles size={13} />
                    Open for Collaboration
                  </span>

                  <h3 className="mt-6 max-w-2xl text-3xl font-black leading-tight tracking-tight text-[color:var(--text-1)] md:text-4xl lg:text-[2.6rem]">
                    Have a similar product in mind?
                    <span className="block text-gradient">
                      Let&apos;s build it together.
                    </span>
                  </h3>

                  <p className="mt-4 max-w-2xl text-sm leading-7 text-[color:var(--text-3)] md:text-base md:leading-8">
                    I build web apps end-to-end — from UI/UX design and frontend
                    polish to backend architecture, REST API integration, and
                    deployment.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {["Web Applications", "UI/UX Design", "REST API", "Deployment"].map(
                      (item) => (
                        <span
                          key={item}
                          className="rounded-lg border border-[color:var(--border-soft)] bg-[color:var(--surface-2)] px-2.5 py-1.5 text-[11px] font-medium text-[color:var(--text-2)]"
                        >
                          {item}
                        </span>
                      ),
                    )}
                  </div>
                </div>

                <div className="lg:w-full lg:max-w-xs lg:justify-self-end">
                  <div className="pt-2 lg:pt-0">
                    <a
                      href="#contact"
                      className="group/cta flex w-full items-center justify-center gap-2 rounded-full bg-[color:var(--accent)] px-6 py-3.5 text-sm font-bold text-[color:var(--accent-solid-text)] transition hover:bg-[color:var(--accent-hover)]"
                    >
                      Start a Project
                      <ArrowUpRight
                        size={16}
                        className="transition-transform duration-300 group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5"
                      />
                    </a>
                    <p className="mt-3 text-center text-[11px] text-[color:var(--text-4)]">
                      Based in Bali · Available for remote work
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Portfolio;
