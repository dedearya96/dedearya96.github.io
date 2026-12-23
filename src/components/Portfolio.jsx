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
      className="group relative flex h-full rounded-[1.9rem] bg-gradient-to-b from-white/[0.16] via-white/[0.06] to-white/[0.03] p-px shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)] transition-shadow duration-500 hover:shadow-[0_42px_100px_-35px_rgba(var(--accent-rgb),0.5)]"
    >
      <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[calc(1.9rem_-_1px)] bg-[#0A1120]">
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
            className="relative block overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0D1628] transition-colors duration-500 group-hover:border-[rgba(var(--accent-rgb),0.35)]"
          >
            <div className="flex items-center gap-2 border-b border-white/[0.06] bg-white/[0.03] px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
              <span className="ml-2 flex min-w-0 flex-1 items-center gap-1.5 rounded-lg bg-black/30 px-3 py-1 font-mono text-[11px] text-slate-400">
                <Lock size={10} className="shrink-0 text-emerald-400" />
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
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1120]/75 via-transparent to-transparent" />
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
              className="text-[11px] font-semibold uppercase tracking-[0.22em]"
              style={{ color: from }}
            >
              {kicker}
            </p>
            <span className="shrink-0 font-mono text-[11px] text-slate-600">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <h3 className="mt-2 text-2xl font-black tracking-tight text-white">
            {name}
          </h3>
          <p className="mt-3 text-sm leading-7 text-slate-400">{summary}</p>

          <ul className="mt-5 flex flex-wrap gap-2">
            {features.map((feature) => (
              <li
                key={feature}
                className="rounded-lg border border-white/[0.07] bg-white/[0.04] px-2.5 py-1.5 text-[11px] font-medium text-slate-300 transition group-hover:border-white/[0.12] group-hover:text-slate-200"
              >
                {feature}
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-7">
            <div className="flex items-center justify-between gap-4 border-t border-white/[0.07] pt-5">
              <span className="inline-flex items-center gap-2 text-xs font-medium text-slate-400">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Live
              </span>

              <a
                href={url}
                target="_blank"
                rel="noreferrer"
                className="group/btn inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold text-[#05121C] transition duration-300 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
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
              <div className="flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-slate-300">
                <Sparkles size={14} className="text-sky-400" />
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

            {/* CTA card fills the last grid cell so the bento always stays balanced */}
            <motion.div
              variants={cardReveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="relative flex flex-col overflow-hidden rounded-[1.9rem] border border-white/[0.08] bg-gradient-to-br from-[#12213A] via-[#0C1526] to-[#0A1120] p-7 md:col-span-2 md:p-10 lg:col-span-1 lg:p-7 xl:p-8"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-sky-500/25 blur-[90px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-28 -left-16 h-64 w-64 rounded-full bg-indigo-500/25 blur-[100px]"
              />

              <div className="relative flex h-full flex-col">
                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-sky-400/20 bg-sky-400/[0.08] px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-sky-300">
                  <Sparkles size={13} />
                  Open for Collaboration
                </span>

                <h3 className="mt-6 text-3xl font-black leading-tight tracking-tight text-white xl:text-[2rem]">
                  Have a similar product in mind?
                  <span className="mt-1 block bg-gradient-to-r from-sky-300 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                    Let&apos;s build it together.
                  </span>
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-400">
                  I build web apps end-to-end — from UI/UX design and frontend
                  polish to backend architecture, REST API integration, and
                  deployment.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {["Web Applications", "UI/UX Design", "REST API", "Deployment"].map(
                    (item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-white/[0.07] bg-white/[0.04] px-2.5 py-1.5 text-[11px] font-medium text-slate-300"
                      >
                        {item}
                      </span>
                    ),
                  )}
                </div>

                <div className="mt-auto pt-8">
                  <div className="border-t border-white/[0.07] pt-6">
                    <a
                      href="#contact"
                      className="group/cta flex w-full items-center justify-center gap-2 rounded-full bg-sky-400 px-6 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-sky-300 md:w-fit lg:w-full"
                    >
                      Start a Project
                      <ArrowUpRight
                        size={16}
                        className="transition-transform duration-300 group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5"
                      />
                    </a>
                    <p className="mt-3 text-center text-[11px] text-slate-500">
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
