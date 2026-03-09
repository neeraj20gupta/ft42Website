import React from 'react';
import { motion } from 'framer-motion';

const navItems = ['Platform', 'Capabilities', 'Industries', 'Partners', 'Company', 'Contact'];

const proofPoints = [
  { label: 'Cryptographic identities secured', value: '30M+' },
  { label: 'Protected digital interactions daily', value: '100M+' },
  { label: 'Operational environments', value: 'Banking · Defense · Enterprise' },
];

const credibilityStrip = [
  'Deployed across mission-critical sectors',
  'Large-scale identity and transaction assurance',
  'High-throughput trust verification for digital operations',
  'Enterprise and government-grade integration patterns',
];

const trustNodes = ['Identity', 'Authentication', 'APIs', 'Data', 'Transactions', 'Access', 'Communication'];

const problemPoints = [
  'Identity systems operate separately from API trust controls, creating fractured assurance boundaries.',
  'Authentication flows are frequently disconnected from transaction verification and non-repudiation.',
  'Encryption policies are implemented inconsistently across applications, services, and integrations.',
  'Expanding API attack surfaces outpace point-tool governance and verification coverage.',
  'Quantum risk is rising while legacy cryptographic stacks remain difficult to modernize safely.',
  'Operational complexity increases as teams stitch together disconnected controls across environments.',
];

const capabilityCards = [
  {
    title: 'Cryptographic Identity',
    description: 'Tamper-proof identity for users, devices, APIs, and workloads as the root of digital trust.',
  },
  {
    title: 'Quantum-Safe Authentication',
    description: 'Passwordless and MFA journeys backed by cryptographic identity and post-quantum readiness.',
  },
  {
    title: 'Secure APIs',
    description: 'Dynamic request signing, replay protection, and integrity controls for distributed services.',
  },
  {
    title: 'Transaction Integrity',
    description: 'End-to-end transaction verification with traceable cryptographic evidence.',
  },
  {
    title: 'Secure Communication',
    description: 'Encrypted application-layer channels to protect data-in-motion across ecosystems.',
  },
  {
    title: 'Access Control',
    description: 'Zero-trust access decisions grounded in identity context and continuous verification.',
  },
  {
    title: 'Crypto Agility',
    description: 'Support for evolving cryptographic standards without destabilizing production systems.',
  },
  {
    title: 'Provable Operations',
    description: 'Auditability, non-repudiation, and verifiable records for high-assurance digital operations.',
  },
];

const solutionDomains = [
  'Identity & Authentication',
  'API Security',
  'Transaction Security',
  'Data Protection',
  'Secure Communications',
  'Zero-Trust Access',
];

const industries = [
  {
    name: 'Banking & Financial Services',
    body: 'Secure digital banking, transaction authentication, and fraud-resistant trust controls for financial ecosystems.',
  },
  {
    name: 'Defense & National Security',
    body: 'High-assurance communication, access control, and identity trust for sensitive operational environments.',
  },
  {
    name: 'Government & Public Infrastructure',
    body: 'Trusted digital identity and secure service delivery for citizens, institutions, and critical programs.',
  },
  {
    name: 'Enterprise Platforms',
    body: 'API trust, application integrity, and secure workforce access across modern digital platforms.',
  },
];

const differentiators = [
  'Deep cryptography engineering across identity protocols, trust controls, and infrastructure systems.',
  'A platform architecture that replaces fragmented point products with a unified cryptographic control plane.',
  'A quantum-safe roadmap designed for practical migration and long-horizon resilience.',
  'Proven fit for high-assurance environments where trust, compliance, and continuity are non-negotiable.',
  'Composable platform design that integrates with enterprise stacks and digital ecosystems.',
  'Built to embed trust directly into operations—not bolt security onto workflows after the fact.',
];

const partnerGroups = [
  'System integrators',
  'Cloud platforms',
  'Infrastructure partners',
  'Enterprise application vendors',
  'Digital transformation consultancies',
];

const section = 'mx-auto w-full max-w-7xl px-6 md:px-10';
const sectionTitle = 'text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-white';

const fadeInUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
};

function SectionHeading({ eyebrow, title, body }) {
  return (
    <div className="max-w-4xl">
      {eyebrow ? (
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-copper/90">{eyebrow}</p>
      ) : null}
      <h2 className={sectionTitle}>{title}</h2>
      {body ? <p className="mt-5 text-base text-white/70 md:text-lg">{body}</p> : null}
    </div>
  );
}

function TrustFabricVisualization() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-black/50 p-6 shadow-glow md:p-10">
      <div className="absolute inset-0 bg-radial opacity-60" />
      <svg viewBox="0 0 1000 520" className="relative h-auto w-full">
        <defs>
          <linearGradient id="trustLine" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8f5c3e" />
            <stop offset="100%" stopColor="#c77b52" />
          </linearGradient>
          <filter id="nodeGlow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <motion.g
          initial={{ opacity: 0.2 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.8, repeat: Infinity, repeatType: 'reverse' }}
        >
          <rect x="390" y="190" width="220" height="120" rx="18" fill="rgba(199,123,82,0.12)" stroke="url(#trustLine)" />
          <text x="500" y="245" textAnchor="middle" fill="#fff" fontSize="28" fontWeight="600">
            π-Control
          </text>
          <text x="500" y="272" textAnchor="middle" fill="#d1d5db" fontSize="14">
            Cryptographic Trust Core
          </text>
        </motion.g>

        {trustNodes.map((node, index) => {
          const angle = (Math.PI * 2 * index) / trustNodes.length;
          const x = 500 + Math.cos(angle) * 330;
          const y = 250 + Math.sin(angle) * 185;
          return (
            <g key={node}>
              <motion.line
                x1="500"
                y1="250"
                x2={x}
                y2={y}
                stroke="url(#trustLine)"
                strokeOpacity="0.7"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                transition={{ duration: 0.8, delay: index * 0.08 }}
                viewport={{ once: true }}
              />
              <circle cx={x} cy={y} r="7" fill="#c77b52" filter="url(#nodeGlow)" />
              <text x={x} y={y - 16} textAnchor="middle" fill="#d1d5db" fontSize="14">
                {node}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-obsidian text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/75 backdrop-blur-xl">
        <div className={`${section} flex items-center justify-between py-4`}>
          <div>
            <p className="text-xs tracking-[0.25em] text-white/70">FORTYTWO LABS</p>
            <p className="text-sm text-copper">Digital Trust Infrastructure</p>
          </div>

          <nav className="hidden items-center gap-7 text-sm text-white/70 lg:flex">
            {navItems.map((item) => (
              <a key={item} href="#" className="transition hover:text-copper">
                {item}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button className="hidden rounded-full border border-white/20 px-5 py-2 text-sm font-medium text-white/85 transition hover:border-copper hover:text-copper md:block">
              Explore π-Control
            </button>
            <button className="rounded-full border border-copper/50 px-5 py-2 text-sm font-medium text-copper transition hover:bg-copper hover:text-black">
              Talk to Us
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden border-b border-white/10">
          <div className="absolute inset-0 bg-radial" />
          <div className={`${section} relative grid gap-14 py-24 md:py-32 lg:grid-cols-[1.1fr_1fr] lg:items-center`}>
            <motion.div initial="hidden" animate="show" variants={fadeInUp}>
              <SectionHeading
                eyebrow="π-Control Platform"
                title="Trust Infrastructure for a Post-Quantum World"
                body="Fortytwo Labs builds π-Control, a quantum-safe cryptographic trust platform that unifies identity, authentication, encryption, secure APIs, and trusted digital operations across mission-critical ecosystems."
              />
              <div className="mt-10 flex flex-wrap gap-4">
                <button className="rounded-full bg-copper px-7 py-3 text-sm font-semibold text-black transition hover:brightness-110">
                  Explore π-Control
                </button>
                <button className="rounded-full border border-white/25 px-7 py-3 text-sm font-semibold transition hover:border-copper hover:text-copper">
                  Talk to Us
                </button>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {proofPoints.map((point) => (
                  <div key={point.label} className="rounded-xl border border-white/15 bg-white/[0.04] p-5">
                    <p className="text-2xl font-semibold text-copper">{point.value}</p>
                    <p className="mt-1 text-sm text-white/70">{point.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}>
              <TrustFabricVisualization />
            </motion.div>
          </div>
        </section>

        <section className="border-b border-white/10 py-6">
          <div className={`${section} grid gap-3 text-sm text-slate md:grid-cols-2 lg:grid-cols-4`}>
            {credibilityStrip.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
        </section>

        <section className="border-b border-white/10 py-20">
          <div className={section}>
            <SectionHeading
              eyebrow="Platform Overview"
              title="What is π-Control?"
              body="π-Control is cryptographic trust infrastructure. It embeds verifiable trust into identity, APIs, data, communication, and transactions so every digital interaction is treated as untrusted until cryptographically verified."
            />
            <div className="mt-10">
              <TrustFabricVisualization />
            </div>
          </div>
        </section>

        <section className="border-b border-white/10 py-20">
          <div className={section}>
            <SectionHeading
              eyebrow="Systemic Challenge"
              title="Why Fragmented Security Fails"
              body="Most organizations still assemble trust from disconnected controls. That model cannot deliver consistent assurance across distributed, high-velocity digital systems."
            />
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {problemPoints.map((problem) => (
                <div key={problem} className="rounded-xl border border-white/10 bg-graphite/70 p-6 text-white/80">
                  {problem}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-white/10 py-20">
          <div className={section}>
            <SectionHeading
              eyebrow="Core Functions"
              title="Platform Capabilities"
              body="π-Control consolidates critical trust functions into one composable cryptographic platform for enterprise and public-sector operations."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {capabilityCards.map((capability) => (
                <motion.div
                  key={capability.title}
                  whileHover={{ y: -5 }}
                  className="rounded-xl border border-copper/30 bg-black p-5"
                >
                  <h3 className="text-lg font-medium text-white">{capability.title}</h3>
                  <p className="mt-3 text-sm text-white/70">{capability.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-white/10 py-20">
          <div className={section}>
            <SectionHeading
              eyebrow="Platform-Driven Solutions"
              title="One Trust Layer, Multiple Security Domains"
              body="From identity to transactions, π-Control remains the architectural core while solution modules adapt to ecosystem-specific needs."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {solutionDomains.map((domain) => (
                <div key={domain} className="rounded-xl border border-white/15 bg-white/[0.03] p-6">
                  <h3 className="text-xl font-medium">{domain}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-white/10 py-20">
          <div className={section}>
            <SectionHeading eyebrow="Industry Focus" title="Built for High-Assurance Sectors" />
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {industries.map((industry) => (
                <div key={industry.name} className="rounded-xl border border-white/10 bg-graphite/60 p-6">
                  <h3 className="text-xl font-medium text-copper">{industry.name}</h3>
                  <p className="mt-3 text-sm text-white/75">{industry.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-white/10 py-20">
          <div className={section}>
            <SectionHeading
              eyebrow="Fortytwo Labs"
              title="Building the Architecture of Digital Trust"
              body="Fortytwo Labs is focused on cryptographic trust systems that scale across institutions, infrastructures, and digital economies."
            />
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {differentiators.map((item) => (
                <div key={item} className="rounded-xl border border-copper/25 bg-copper/5 p-6 text-white/85">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-white/10 py-20">
          <div className={section}>
            <SectionHeading
              eyebrow="Partner Ecosystem"
              title="Embed π-Control Across Strategic Ecosystems"
              body="Fortytwo Labs collaborates with technology and delivery partners to integrate cryptographic trust as a foundational layer in large-scale digital programs."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {partnerGroups.map((item) => (
                <div key={item} className="rounded-xl border border-white/15 bg-graphite/60 p-5 text-center text-sm text-white/80">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-white/10 py-20">
          <div className={section}>
            <SectionHeading
              eyebrow="Vision"
              title="Beyond Security. Toward Trust Infrastructure."
              body="The next era of digital systems requires embedded cryptographic trust, post-quantum readiness, secure machine-to-machine interactions, and composable architectures that continuously verify integrity at scale."
            />
          </div>
        </section>

        <section className="py-20">
          <div className={`${section} rounded-3xl border border-copper/35 bg-gradient-to-r from-copper/15 via-copper/5 to-transparent p-10`}>
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Design Your Trust Stack with π-Control</h2>
            <p className="mt-4 max-w-3xl text-white/75">
              Explore the platform, engage our team, or build a strategic partnership to bring verifiable trust into mission-critical digital operations.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button className="rounded-full bg-copper px-6 py-3 text-sm font-semibold text-black">Explore π-Control</button>
              <button className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold">Talk to Our Team</button>
              <button className="rounded-full border border-copper/50 px-6 py-3 text-sm font-semibold text-copper">
                Partner with Fortytwo Labs
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-black/70 py-12">
        <div className={`${section} grid gap-10 md:grid-cols-[1.2fr_repeat(3,minmax(0,1fr))]`}>
          <div>
            <p className="text-xs tracking-[0.25em] text-white/65">FORTYTWO LABS</p>
            <p className="mt-3 max-w-sm text-sm text-white/70">
              Fortytwo Labs builds π-Control, a cryptographic digital trust platform for identity, authentication, APIs, data, communication, and transaction integrity.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Platform</h3>
            <ul className="mt-3 space-y-2 text-sm text-white/65">
              <li>π-Control Overview</li>
              <li>Capabilities</li>
              <li>Trust Architecture</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Industries</h3>
            <ul className="mt-3 space-y-2 text-sm text-white/65">
              <li>Banking & Financial Services</li>
              <li>Defense & National Security</li>
              <li>Government</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Contact</h3>
            <ul className="mt-3 space-y-2 text-sm text-white/65">
              <li>Talk to Us</li>
              <li>Partner with Us</li>
              <li>Company</li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
