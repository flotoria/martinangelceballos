import Image from "next/image";
import Navigation from "@/components/Navigation";
import ScrollReveal from "@/components/ScrollReveal";

const experiences = [
  {
    company: "Fetch.ai",
    role: "Software Engineering Intern",
    period: "September 2025 - Present",
    location: "San Francisco, CA",
    bullets: [
      "Developed ChainGuard AI using LangGraph and uAgents, reducing supply chain disruption response time by 25%",
      "Collaborating with senior engineers on multi-agent architecture design using ASI:One and communication protocols",
      "Containerized and deployed 5+ AI agents on Google Cloud Run via ASI:One and the Agentverse",
    ],
    roast: "Man really said 'let me talk to the AI agents' like they're his anime harem",
  },
  {
    company: "SJSU Computer Science Systems Group",
    role: "Undergraduate Research Assistant",
    period: "August 2025 - Present",
    location: "San Jose, CA",
    bullets: [
      "Collaborated with 12+ developers on distributed systems, delivering internet infrastructure to Ukraine",
      "Conducted end-to-end testing with JUnit, improving code coverage by 25% across Android clients and server",
      "Added email server response localization for multilingual clients implementing locale control using Kotlin/Spring Boot",
    ],
    roast: "Sending internet to Ukraine while his own WiFi drops during ranked games",
  },
  {
    company: "SJSU College of Engineering",
    role: "Software Engineering Intern",
    period: "January 2025 - August 2025",
    location: "San Jose, CA",
    bullets: [
      "Created a LeetCode leaderboard using FastAPI, GraphQL, and Raspberry Pi, increasing prep rate for 50+ students",
      "Automated hourly leaderboard updates via CRON task aggregating 150+ problems with weighted difficulty scoring",
      "Developed REST APIs with JWT authentication, managing 100+ users and 500+ leaderboard fetches monthly",
      "Integrated Prometheus metrics, tracking 300+ items and $1000+ revenue, visualizing real-time sales trends in Grafana",
    ],
    roast: "Built a LeetCode leaderboard on a Raspberry Pi. Peak engineer energy right there.",
  },
];

const projects = [
  {
    name: "HireSense",
    tech: "Python, FastAPI, FetchAI, ASI:One, Next.js, Supabase",
    description:
      "Agent-powered hiring system that replaces keyword screening with autonomous, debate-style evaluation. Winner of Fetch.ai's Best Interoperable Agents at UC Berkeley AI Hackathon 2025.",
    highlight: "UC Berkeley AI Hackathon Winner",
    roast: "Replaced HR with AI agents. HR still hasn't noticed.",
  },
  {
    name: "MedScribe",
    tech: "Next.js, Node.js, MongoDB, Google Gemini, Eleven Labs, Twilio, Fastify, TailwindCSS",
    description:
      "AI-powered platform that automates medical documentation and streamlines healthcare workflows. Won Best Entrepreneurship Hack, placing 1st out of 165 teams at HackDavis 2025.",
    highlight: "1st Place / 165 Teams at HackDavis",
    roast: "Doctor's handwriting so bad he had to build an entire AI to read it.",
  },
  {
    name: "GatorGuard",
    tech: "FastAPI, Next.js, Supabase, Google Gemini, TailwindCSS",
    description:
      "AI productivity tool that detects off-task browsing and redirects based on focus mode. Generates Gemini-powered song recommendations from Spotify.",
    highlight: null,
    roast: "Built a tool to stop procrastinating. Procrastinated building it for 3 weeks.",
  },
  {
    name: "QuakeSafe",
    tech: "FastAPI, React Native, Supabase, Claude AI, Groq AI, TailwindCSS",
    description:
      "AI earthquake safety app analyzing structural risk from photos and providing real-time preparedness assistance. Improved safety prediction accuracy by 20%.",
    highlight: null,
    roast: "This man's buildings are more stable than his sleep schedule.",
  },
];

const skills = {
  Languages: [
    "Python",
    "Java",
    "JavaScript/TypeScript",
    "SQL",
    "HTML/CSS",
    "C++",
    "Go (Golang)",
  ],
  Frameworks: [
    "React",
    "Node.js",
    "Express.js",
    "FastAPI",
    "TailwindCSS",
    "Next.js",
    "Flask",
    "Spring Boot",
  ],
  "Developer Tools": [
    "Git",
    "AWS",
    "MongoDB",
    "Docker",
    "MySQL",
    "PostgreSQL",
    "SQLite",
    "Prometheus",
    "Grafana",
  ],
};

const animeConfessions = [
  {
    title: "3 AM Isekai Sessions",
    description:
      'Regularly deploys to production at 3 AM after "just one more episode" of whatever isekai trash is airing. Has strong opinions about which Sword Art Online season is the least mid.',
  },
  {
    title: "Waifu Tier List Architect",
    description:
      "Maintains a meticulously ranked waifu tier list with the same rigor he applies to system architecture. Has gotten into heated debates about whether Makima or Power is best girl. (It\'s Power. Obviously.)",
  },
  {
    title: "Anime Convention Speedrunner",
    description:
      "Can navigate an anime convention floor faster than he can navigate a Kubernetes cluster. Has impulse-bought enough figurines to fund a small startup.",
  },
  {
    title: "Naruto Runner at Heart",
    description:
      'Was once caught Naruto running to his algorithms final. Claims "it helped with aerodynamics." Got an A on the exam so who are we to judge.',
  },
  {
    title: "Taco-Fueled Development",
    description:
      "Runs exclusively on carne asada burritos and al pastor tacos. Has a mental tier list of every taqueria within a 10-mile radius of SJSU ranked by salsa quality. Claims the secret to winning hackathons is a California burrito at 2 AM. He might be right.",
  },
  {
    title: "Hinge ABG Specialist",
    description:
      'Swipes right on ABGs with the same confidence he deploys to production on a Friday. His Hinge prompts are just his GitHub stats. Somehow it works. His ideal date is boba, tacos, and explaining Kubernetes — in that order. Ladies, he\'s single and his uptime is 99.9%.',
  },
  {
    title: "Biological Gas Pipeline",
    description:
      "Farts daily with the consistency of a well-configured CRON job. His teammates have learned to identify the severity level by sound alone — from a silent WARNING to a full-on CRITICAL alert that clears the room. The California burritos aren't helping. Neither is the protein. He's basically a one-man distributed denial-of-smell attack.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-cream">
      <Navigation />

      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-screen flex flex-col justify-center px-6 lg:px-12 pt-16">
        <div className="mx-auto max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="mb-6">
              <span className="inline-block rounded-full bg-accent/20 px-4 py-1.5 text-sm font-medium text-accent-dark">
                Open to Opportunities (and anime recommendations)
              </span>
            </div>
            <h1 className="hero-title font-[family-name:var(--font-playfair)] font-bold text-foreground max-w-5xl">
              Martin Angel
              <br />
              <span className="italic">Ceballos.</span>
            </h1>
            <p className="mt-8 max-w-2xl text-xl leading-relaxed text-muted">
              Software engineer who builds AI agents by day and argues about anime
              power scaling by night. Currently shipping multi-agent systems at{" "}
              <span className="font-semibold text-foreground">Fetch.ai</span>,
              studying Software Engineering at{" "}
              <span className="font-semibold text-foreground">San Jose State</span>,
              and collecting hackathon W&apos;s like they&apos;re rare gacha pulls.
            </p>
            <div className="mt-12 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="rounded-full bg-foreground px-8 py-3.5 text-sm font-medium text-cream transition-all hover:scale-105 hover:shadow-lg"
              >
                View My Work
              </a>
              <a
                href="#beyond"
                className="rounded-full border border-foreground/20 px-8 py-3.5 text-sm font-medium text-foreground transition-all hover:border-foreground hover:scale-105"
              >
                See My True Form
              </a>
            </div>
          </div>

          {/* Profile photo */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative">
              <a
                href="https://www.youtube.com/shorts/GT0QcseUq2M"
                target="_blank"
                rel="noopener noreferrer"
                className="block relative h-72 w-72 md:h-96 md:w-96 overflow-hidden rounded-2xl border-2 border-border shadow-2xl transition-transform hover:scale-[1.02] cursor-pointer"
              >
                <Image
                  src="/martin.jpeg"
                  alt="Martin Angel Ceballos"
                  fill
                  className="object-cover"
                  priority
                />
              </a>
              {/* Decorative accent block */}
              <div className="absolute -bottom-4 -right-4 h-72 w-72 md:h-96 md:w-96 rounded-2xl border-2 border-accent/30 -z-10" />
              <div className="absolute -top-3 -left-3 rounded-full bg-accent px-3 py-1 text-xs font-bold text-white shadow-lg">
                he&apos;s him
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-xs text-muted tracking-widest uppercase">
            Scroll
          </span>
          <div className="h-12 w-px bg-foreground/20 animate-pulse" />
        </div>
      </section>

      {/* ===== ABOUT / EDUCATION ===== */}
      <section id="about" className="py-32 px-6 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <h2 className="section-title font-[family-name:var(--font-playfair)] font-bold">
              The Origin
              <br />
              <span className="italic text-accent">Arc.</span>
            </h2>
          </ScrollReveal>

          <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-16">
            <ScrollReveal delay={100}>
              <div>
                <h3 className="text-2xl font-bold font-[family-name:var(--font-playfair)]">
                  San Jose State University
                </h3>
                <p className="mt-2 text-lg text-muted">
                  B.S. Software Engineering — December 2026
                </p>
                <p className="mt-1 text-sm text-accent-dark font-medium">
                  San Jose, CA
                </p>
                <div className="mt-6 space-y-3">
                  <p className="text-muted leading-relaxed">
                    <span className="font-semibold text-foreground">
                      Organizations:
                    </span>{" "}
                    SJSU Software and Computer Engineering Society, Society of
                    Latino Engineers and Scientists
                  </p>
                  <p className="text-muted leading-relaxed">
                    <span className="font-semibold text-foreground">
                      Coursework:
                    </span>{" "}
                    Data Structures and Algorithms, Operating Systems, Database
                    Management Systems, Software Engineering, Software Engineering
                    Process Management
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="rounded-2xl border border-border bg-card p-8">
                <p className="text-lg leading-relaxed text-muted">
                  &ldquo;Martin is the kind of engineer who will build you an
                  entire multi-agent AI system over a weekend hackathon, win first
                  place, and then spend the afterparty explaining why{" "}
                  <span className="font-semibold text-foreground italic">
                    Fullmetal Alchemist: Brotherhood
                  </span>{" "}
                  is objectively the greatest anime of all time. You can&apos;t even
                  argue with him because he&apos;ll pull out a GraphQL query to prove
                  it.&rdquo;
                </p>
                <p className="mt-6 text-sm font-semibold text-foreground">
                  — Ryan Tran
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ===== EXPERIENCE ===== */}
      <section id="experience" className="py-32 px-6 lg:px-12 bg-foreground text-cream">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <h2 className="section-title font-[family-name:var(--font-playfair)] font-bold">
              The Training
              <br />
              <span className="italic text-accent">Arc.</span>
            </h2>
            <p className="mt-6 text-lg text-cream/60 max-w-2xl">
              Every protagonist needs a training arc. Here&apos;s where Martin leveled
              up his stats, unlocked new abilities, and occasionally rage-quit
              debugging sessions.
            </p>
          </ScrollReveal>

          <div className="mt-20 space-y-16">
            {experiences.map((exp, i) => (
              <ScrollReveal key={exp.company} delay={i * 100}>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-t border-cream/10 pt-8">
                  <div className="lg:col-span-4">
                    <h3 className="text-2xl font-bold font-[family-name:var(--font-playfair)]">
                      {exp.company}
                    </h3>
                    <p className="mt-1 text-accent">{exp.role}</p>
                    <p className="mt-1 text-sm text-cream/50">
                      {exp.period} &middot; {exp.location}
                    </p>
                  </div>
                  <div className="lg:col-span-8">
                    <ul className="space-y-3">
                      {exp.bullets.map((bullet, j) => (
                        <li
                          key={j}
                          className="flex gap-3 text-cream/80 leading-relaxed"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-6 text-sm italic text-cream/40 border-l-2 border-accent/30 pl-4">
                      {exp.roast}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PROJECTS ===== */}
      <section id="projects" className="py-32 px-6 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <h2 className="section-title font-[family-name:var(--font-playfair)] font-bold">
              Boss Fights
              <br />
              <span className="italic text-accent">Conquered.</span>
            </h2>
            <p className="mt-6 text-lg text-muted max-w-2xl">
              Each project is a boss fight. Some dropped legendary loot (hackathon
              trophies). Others dropped pain, suffering, and &ldquo;why is this not
              working it was working 5 minutes ago.&rdquo;
            </p>
          </ScrollReveal>

          <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, i) => (
              <ScrollReveal key={project.name} delay={i * 100}>
                <div className="group relative rounded-2xl border border-border bg-card p-8 transition-all hover:shadow-xl hover:-translate-y-1">
                  {project.highlight && (
                    <span className="mb-4 inline-block rounded-full bg-accent/20 px-3 py-1 text-xs font-semibold text-accent-dark">
                      {project.highlight}
                    </span>
                  )}
                  <h3 className="text-2xl font-bold font-[family-name:var(--font-playfair)]">
                    {project.name}
                  </h3>
                  <p className="mt-2 text-sm text-accent-dark font-medium">
                    {project.tech}
                  </p>
                  <p className="mt-4 text-muted leading-relaxed">
                    {project.description}
                  </p>
                  <p className="mt-6 text-sm italic text-muted/60 border-l-2 border-accent/30 pl-4">
                    {project.roast}
                  </p>

                  {/* Hover accent bar */}
                  <div className="absolute bottom-0 left-0 h-1 w-0 bg-accent transition-all duration-500 group-hover:w-full rounded-b-2xl" />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SKILLS ===== */}
      <section id="skills" className="py-32 px-6 lg:px-12 bg-foreground text-cream">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <h2 className="section-title font-[family-name:var(--font-playfair)] font-bold">
              Skill
              <br />
              <span className="italic text-accent">Tree.</span>
            </h2>
            <p className="mt-6 text-lg text-cream/60 max-w-2xl">
              Martin has been grinding his skill tree like it&apos;s an RPG. Every
              technology unlocked through blood, sweat, and mass quantities of
              energy drinks at 4 AM hackathons.
            </p>
          </ScrollReveal>

          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-12">
            {Object.entries(skills).map(([category, items], i) => (
              <ScrollReveal key={category} delay={i * 100}>
                <div>
                  <h3 className="text-lg font-semibold text-accent mb-6 uppercase tracking-widest text-sm">
                    {category}
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-cream/20 px-4 py-2 text-sm text-cream/80 transition-colors hover:border-accent hover:text-accent"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={400}>
            <div className="mt-16 rounded-2xl border border-cream/10 p-8">
              <h3 className="text-lg font-semibold text-accent mb-4 uppercase tracking-widest text-sm">
                Hidden Skills (Unlocked After Midnight)
              </h3>
              <div className="flex flex-wrap gap-3">
                {[
                  "Anime Discourse",
                  "Waifu Tier Lists",
                  "3AM Debugging",
                  "Energy Drink Mixology",
                  "Speedrunning Hackathons",
                  "Naruto Running",
                  "Gacha Addiction Management",
                  "Touch Grass (Rare)",
                ].map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-accent/40 px-4 py-2 text-sm text-accent italic"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== BEYOND THE CODE (Anime Section) ===== */}
      <section id="beyond" className="py-32 px-6 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <h2 className="section-title font-[family-name:var(--font-playfair)] font-bold">
              Beyond
              <br />
              <span className="italic text-accent">the Code.</span>
            </h2>
            <p className="mt-6 text-lg text-muted max-w-2xl">
              Look, every software engineer has a secret life. Martin&apos;s just
              happens to involve an unhealthy amount of anime, questionable sleep
              habits, and strong opinions about fictional characters.
            </p>
          </ScrollReveal>

          <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8">
            {animeConfessions.map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 100}>
                <div className="rounded-2xl border border-border bg-card p-8 transition-all hover:shadow-lg">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-2xl">
                      {["🌙", "👑", "🏃", "🍥", "🌮", "💅", "💨"][i]}
                    </span>
                    <h3 className="text-xl font-bold font-[family-name:var(--font-playfair)]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-muted leading-relaxed">{item.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={500}>
            <div className="mt-16 rounded-2xl bg-foreground text-cream p-10 text-center">
              <p className="text-2xl font-[family-name:var(--font-playfair)] italic leading-relaxed max-w-3xl mx-auto">
                &ldquo;I don&apos;t have a type in women, but I do have a type in
                tech stacks — and it&apos;s FastAPI + Next.js + a sprinkle of
                existential dread.&rdquo;
              </p>
              <p className="mt-4 text-sm text-cream/50">
                — Martin, probably, at 4 AM during a hackathon
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={600}>
            <div className="mt-12 text-center">
              <p className="text-sm text-muted italic max-w-xl mx-auto">
                Disclaimer: Despite the anime references, Martin is a highly
                competent engineer who has won multiple hackathons and builds
                production-grade AI systems. The anime girls are just... a bonus
                personality trait. Recruiters, please don&apos;t be alarmed. He will
                show up to standup on time. Probably.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== BIG STATEMENT ===== */}
      <section className="py-32 px-6 lg:px-12 bg-foreground text-cream">
        <div className="mx-auto max-w-7xl text-center">
          <ScrollReveal>
            <h2 className="hero-title font-[family-name:var(--font-playfair)] font-bold max-w-5xl mx-auto">
              Ships code faster than
              <br />
              <span className="italic text-accent">
                his internet connection.
              </span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <p className="mt-8 text-xl text-cream/60 max-w-2xl mx-auto">
              2 hackathon wins. 5+ AI agents deployed. 1 Raspberry Pi doing the
              Lord&apos;s work. 0 hours of sleep.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== CONTACT ===== */}
      <section id="contact" className="py-32 px-6 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <h2 className="section-title font-[family-name:var(--font-playfair)] font-bold">
              Let&apos;s
              <br />
              <span className="italic text-accent">Connect.</span>
            </h2>
            <p className="mt-6 text-lg text-muted max-w-2xl">
              Whether you want to talk about AI agents, distributed systems, or
              debate which anime season was peak fiction — I&apos;m always down.
              Slide into my inbox.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="mt-12 flex flex-wrap gap-6">
              <a
                href="mailto:martinceballos789@gmail.com"
                className="group flex items-center gap-3 rounded-2xl border border-border bg-card px-8 py-5 transition-all hover:shadow-lg hover:-translate-y-1"
              >
                <svg
                  className="h-5 w-5 text-muted group-hover:text-accent transition-colors"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <div>
                  <p className="text-xs text-muted uppercase tracking-widest">
                    Email
                  </p>
                  <p className="font-medium">martinceballos789@gmail.com</p>
                </div>
              </a>

              <a
                href="https://linkedin.com/in/martin-angel-ceballos"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-2xl border border-border bg-card px-8 py-5 transition-all hover:shadow-lg hover:-translate-y-1"
              >
                <svg
                  className="h-5 w-5 text-muted group-hover:text-accent transition-colors"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                <div>
                  <p className="text-xs text-muted uppercase tracking-widest">
                    LinkedIn
                  </p>
                  <p className="font-medium">martin-angel-ceballos</p>
                </div>
              </a>

              <a
                href="https://github.com/mceballos123"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-2xl border border-border bg-card px-8 py-5 transition-all hover:shadow-lg hover:-translate-y-1"
              >
                <svg
                  className="h-5 w-5 text-muted group-hover:text-accent transition-colors"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
                <div>
                  <p className="text-xs text-muted uppercase tracking-widest">
                    GitHub
                  </p>
                  <p className="font-medium">mceballos123</p>
                </div>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="border-t border-border py-12 px-6 lg:px-12">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted">
            &copy; 2025 Martin Angel Ceballos. Built with Next.js, Tailwind, and
            an unreasonable amount of caffeine.
          </p>
          <p className="text-xs text-muted/50 italic">
            No anime girls were harmed in the making of this portfolio.
            His MyAnimeList is still private though. Suspicious.
          </p>
        </div>
      </footer>
    </div>
  );
}
