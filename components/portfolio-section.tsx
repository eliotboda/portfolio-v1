"use client"

const experience = [
  {
    company: "Peraton",
    role: "Incoming Software Engineering Co-op",
    period: "Jan 2027 - Aug 2027",
    description:
      "Will support County of San Diego technology initiatives, including AI-assisted improvements to departmental workflows and public services.",
    links: [{ label: "peraton", href: "https://www.peraton.com/" }],
  },
  {
    company: "RevX",
    role: "Founding Software Engineer",
    period: "Apr 2026 - Present",
    description:
      "Co-founded an automotive repair marketplace on the App Store that connects drivers with nearby mechanics through location-based matching, real-time messaging, and AI diagnostics.",
    links: [
      { label: "revx", href: "https://revx.website/" },
      { label: "app store", href: "https://apps.apple.com/us/app/revx-website/id6831411289" },
    ],
  },
  {
    company: "Maynooth University",
    role: "Robotics Software Intern",
    period: "Summer 2026",
    description:
      "Developed computer vision pipelines and modular ROS 2 services for AURA, an autonomous agricultural robotics research platform.",
    links: [{ label: "aura", href: "https://aura-mu.github.io/" }],
  },
  {
    company: "Triton Web Developers",
    role: "Vice President & Web Developer",
    period: "Apr 2026 - Present",
    description:
      "Leading a 20+ member student development organization building software for campus and community organizations.",
    links: [{ label: "twd", href: "https://tritonwebdev.github.io" }],
  },
  {
    company: "UCSD",
    role: "Information Technology Support Specialist",
    period: "2025 - 2026",
    description:
      "Supported user accounts, device deployments, and technical troubleshooting across UC San Diego's enterprise IT environment.",
  },
]

const projects = [
  {
    title: "DurableQ",
    description:
      "A fault-tolerant PostgreSQL-backed job queue in Go with leases, retries, and fencing, chaos-tested against worker crashes and database restarts.",
    links: [
      { label: "github", href: "https://github.com/eliotboda/durableq" },
      { label: "site", href: "https://eliotboda.github.io/durableq/" },
    ],
  },
  {
    title: "NetProbe",
    description:
      "A zero-copy C++20 packet capture analyzer with TCP stream reassembly, decoding 38.6 million packets per second on a single core.",
    links: [{ label: "github", href: "https://github.com/eliotboda/netprobe" }],
  },
  {
    title: "FlightSim",
    description:
      "A six-degree-of-freedom F-16 flight dynamics simulator in C++ with an altitude and airspeed autopilot, validated against JSBSim.",
    links: [
      { label: "github", href: "https://github.com/eliotboda/flightsim" },
      { label: "report", href: "https://eliotboda.github.io/flightsim/" },
    ],
  },
  {
    title: "EngineRUL",
    description:
      "A machine learning pipeline predicting aircraft engine remaining useful life on NASA's C-MAPSS data, with leakage-safe evaluation and conformal prediction intervals.",
    links: [
      { label: "github", href: "https://github.com/eliotboda/engine-rul" },
      { label: "dashboard", href: "https://eliotboda.github.io/engine-rul/" },
    ],
  },
  {
    title: "RTTelemetry",
    description:
      "Real-time FreeRTOS telemetry firmware for the STM32F407 with DMA-driven sampling and lock-free buffering, validated in Renode emulation.",
    links: [{ label: "github", href: "https://github.com/eliotboda/rttelemetry" }],
  },
  {
    title: "Tripboard",
    description:
      "A travel planner with a day-by-day itinerary, route map, and budget, plus AI extraction of booking details from uploaded confirmations.",
    links: [
      { label: "github", href: "https://github.com/eliotboda/tripboard" },
      { label: "demo", href: "https://tripboard-coral.vercel.app/demo" },
    ],
  },
  {
    title: "SourceCheck",
    description:
      "A fact verification tool that checks claims in research writing against source papers and identifies unsupported information, built @ SDxUCSD Agent Hackathon.",
    links: [{ label: "github", href: "https://github.com/eliotboda/SourceCheck" }],
  },
  {
    title: "CAfE",
    description:
      "An automated compliance form-filling engine that streamlines paperwork and reduces manual data entry, built @ LPL Financial Hackathon.",
    links: [{ label: "github", href: "https://github.com/Rafael215/compliance-autofill-engine" }],
  },
  {
    title: "FlipIt",
    description:
      "An autonomous resale agent that identifies thrift store finds, estimates profit, and drafts marketplace listings, built @ UCSD DiamondHacks.",
    links: [{ label: "github", href: "https://github.com/Jay-Thpr/FlipIt" }],
  },
  {
    title: "Malaysian Housing Predictor",
    description:
      "A machine learning model that predicts Malaysian housing prices from market and property features.",
    links: [
      {
        label: "github",
        href: "https://github.com/piqim/Malaysian-Housing-Price-Predictive-Model",
      },
    ],
  },
]

const socialLinks = [
  { label: "github", href: "https://github.com/eliotboda" },
  { label: "linkedin", href: "https://www.linkedin.com/in/eliotboda/" },
  { label: "email", href: "mailto:eboda@ucsd.edu" },
]

export function PortfolioSection() {
  return (
    <div className="font-sans w-full max-w-xl">
      {/* Name */}
      <header className="mb-2">
        <h1 className="text-foreground text-4xl md:text-5xl font-normal leading-tight">
          Eliot Boda
        </h1>
      </header>

      {/* Social Links */}
      <nav className="flex flex-wrap gap-x-4 gap-y-1 mb-12">
        {socialLinks.map((link, i) => (
          <a
            key={link.label}
            href={link.href}
            className="text-foreground/40 hover:text-foreground/80 text-sm transition-colors"
          >
            {link.label}
            {i < socialLinks.length - 1 && <span className="ml-4 text-foreground/20">·</span>}
          </a>
        ))}
      </nav>

      {/* About */}
      <section className="mb-10">
        <h2 className="text-foreground text-xl mb-3">about</h2>
        <p className="text-foreground/60 text-sm leading-relaxed">
          Hi, I&apos;m Eliot. I study computer science at UCSD and enjoy building software across systems, AI, and robotics. Outside of programming, I like staying active and spending time outdoors.
        </p>
      </section>

      {/* Experience */}
      <section className="mb-10">
        <h2 className="text-foreground text-xl mb-4">experience</h2>
        <div className="space-y-5">
          {experience.map((item) => (
            <div key={item.company} className="group">
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <span className="text-foreground text-sm">{item.company}</span>
                  <span className="text-foreground/40 text-sm"> · {item.role}</span>
                </div>
                <span className="text-foreground/30 text-xs shrink-0">{item.period}</span>
              </div>
              <p className="text-foreground/50 text-sm mt-0.5">{item.description}</p>
              {item.links && (
                <div className="flex gap-3 mt-1">
                  {item.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      className="text-foreground/30 hover:text-foreground/60 text-xs transition-colors"
                    >
                      [{link.label}]
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section>
        <h2 className="text-foreground text-xl mb-4">projects</h2>
        <div className="space-y-6">
          {projects.map((project) => (
            <div key={project.title}>
              <h3 className="text-foreground text-sm font-medium">{project.title}</h3>
              <p className="text-foreground/50 text-sm mt-0.5 leading-relaxed">
                {project.description}
              </p>
              {project.links && (
                <div className="flex gap-3 mt-1">
                  {project.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      className="text-foreground/30 hover:text-foreground/60 text-xs transition-colors"
                    >
                      ·{link.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
