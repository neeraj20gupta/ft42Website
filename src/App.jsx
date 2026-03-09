import React from 'react';
import { motion } from 'framer-motion';

const navItems = ['Platform', 'Capabilities', 'Solutions', 'Industries', 'Ecosystem'];

const proofPoints = [
  { label: 'Identities Protected', value: '30M+' },
  { label: 'Secure Transactions / Day', value: '100M+' },
  { label: 'Deployment Footprint', value: 'Banking · Defense · Enterprise' },
];

const trustDomains = [
  'Identity',
  'Authentication',
  'Secure APIs',
  'Data Protection',
  'Transactions',
  'Communications',
  'Access Control',
];

const capabilities = [
  'Cryptographic Identity',
  'Quantum-Safe Authentication',
  'Passwordless & MFA',
  'Device Binding & Transaction Signing',
  'Secure APIs & Payload Protection',
  'Data Protection & Encryption',
  'Trust-Based Access Control',
  'Crypto Agility',
];

const problems = [
  'Siloed identity and access tools create fragmented trust boundaries.',
  'Weak API trust chains compromise platform-level assurance.',
  'Disjointed encryption controls increase operational risk.',
  'Legacy stacks are not prepared for post-quantum cryptographic transition.',
  'Point products cannot deliver systemic trust architecture.',
];

const solutions = [
  'Identity & Authentication',
  'API & Application Trust',
  'Data & Transaction Protection',
  'Communication & Access Assurance',
];

const industries = [
  'Banking & Financial Services',
  'Defense & Aerospace',
  'Government',
  'Critical Infrastructure',
  'Enterprise Platforms',
];

const differentiators = [
  'Deep cryptography DNA grounded in protocol and infrastructure engineering.',
  'Platform architecture that unifies trust signals across systems.',
  'Quantum-safe readiness designed into the trust control plane.',
  'Built for highly regulated, mission-critical operating environments.',
  'Composable trust model that scales across digital ecosystems.',
];

const ecosystem = [
  'Cloud Platforms',
  'Enterprise Applications',
  'System Integrators',
  'Digital Transformation Ecosystems',
];

const section = 'mx-auto w-full max-w-7xl px-6 md:px-10';
const title = 'text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-white';

const fadeIn = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

function SectionHeading({ overline, heading, body }) {
  return (
    <div className="max-w-4xl">
      {overline ? <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-copper">{overline}</p> : null}
      <h2 className={title}>{heading}</h2>
      {body ? <p className="mt-5 text-base md:text-lg text-white/70">{body}</p> : null}
    </div>
  );
}

function TrustFabricDiagram() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-black/60 p-8 shadow-glow">
      <div className="absolute inset-0 bg-radial opacity-60" />
      <svg viewBox="0 0 960 480" className="relative h-auto w-full">
        <defs>
          <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8f5c3e" />
            <stop offset="100%" stopColor="#c77b52" />
          </linearGradient>
        </defs>
        <rect x="390" y="190" width="180" height="100" rx="14" fill="rgba(199,123,82,0.12)" stroke="url(#lineGrad)" />
        <text x="480" y="248" textAnchor="middle" fill="#fff" fontSize="22" fontWeight="600">π-Control</text>
        {trustDomains.map((domain, index) => {
          const angle = (Math.PI * 2 * index) / trustDomains.length;
          const x = 480 + Math.cos(angle) * 300;
          const y = 240 + Math.sin(angle) * 170;
          return (
            <g key={domain}>
              <line x1="480" y1="240" x2={x} y2={y} stroke="url(#lineGrad)" strokeOpacity="0.65" />
              <circle cx={x} cy={y} r="6" fill="#c77b52" />
              <text x={x} y={y - 16} textAnchor="middle" fill="#d1d5db" fontSize="14">{domain}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-obsidian text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur-xl">
        <div className={`${section} flex items-center justify-between py-4`}>
          <div>
            <p className="text-xs tracking-[0.25em] text-white/65">FORTYTWO LABS</p>
            <p className="text-sm text-copper">Trust Infrastructure</p>
          </div>
          <nav className="hidden lg:flex items-center gap-8 text-sm text-white/70">
            {navItems.map((item) => (
              <a key={item} href="#" className="transition hover:text-copper">
                {item}
              </a>
            ))}
          </nav>
          <button className="rounded-full border border-copper/50 px-5 py-2 text-sm text-copper transition hover:bg-copper hover:text-black">
            Talk to Our Team
          </button>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden border-b border-white/10">
          <div className="absolute inset-0 bg-radial" />
          <div className={`${section} relative py-24 md:py-32`}>
            <motion.div initial="hidden" animate="show" variants={fadeIn}>
              <SectionHeading
                overline="π-Control Platform"
                heading="Trust Infrastructure for a Post-Quantum World"
                body="Fortytwo Labs builds π-Control, a quantum-safe composable trust platform powering identity, authentication, encryption, secure APIs, and trusted digital operations."
              />
            </motion.div>

            <motion.div className="mt-10 flex flex-wrap gap-4" initial="hidden" animate="show" variants={fadeIn}>
              <button className="rounded-full bg-copper px-7 py-3 text-sm font-semibold text-black hover:brightness-110">Explore π-Control</button>
              <button className="rounded-full border border-white/25 px-7 py-3 text-sm font-semibold hover:border-copper hover:text-copper">Talk to Our Team</button>
            </motion.div>

            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {proofPoints.map((point) => (
                <div key={point.label} className="rounded-xl border border-white/15 bg-white/[0.04] p-5">
                  <p className="text-2xl font-semibold text-copper">{point.value}</p>
                  <p className="mt-1 text-sm text-white/70">{point.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-white/10 py-6">
          <div className={`${section} grid gap-3 text-sm text-slate md:grid-cols-3`}>
            <p>Cryptographic assurance engineered for large-scale systems</p>
            <p>Trusted in regulated and mission-critical environments</p>
            <p>Built for sovereign, enterprise, and defense-grade architectures</p>
          </div>
        </section>

        <section className="border-b border-white/10 py-20">
          <div className={section}>
            <SectionHeading
              heading="What is π-Control"
              body="π-Control is the cryptographic trust layer that embeds identity assurance, API trust, transaction integrity, and communication protection directly into digital infrastructure."
            />
            <div className="mt-10">
              <TrustFabricDiagram />
            </div>
          </div>
        </section>

        <section className="border-b border-white/10 py-20">
          <div className={section}>
            <SectionHeading heading="Fragmented Security Cannot Deliver Systemic Trust" />
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {problems.map((problem) => (
                <div key={problem} className="rounded-xl border border-white/10 bg-graphite/70 p-6 text-white/80">{problem}</div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-white/10 py-20">
          <div className={section}>
            <SectionHeading heading="Platform Capabilities" />
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {capabilities.map((capability) => (
                <motion.div key={capability} whileHover={{ y: -4 }} className="rounded-xl border border-copper/25 bg-black p-5 text-sm text-white/85">
                  {capability}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-white/10 py-20">
          <div className={section}>
            <SectionHeading heading="Platform Solutions Powered by π-Control" />
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {solutions.map((solution) => (
                <div key={solution} className="rounded-xl border border-white/15 bg-white/[0.03] p-6">
                  <h3 className="text-xl font-medium">{solution}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-white/10 py-20">
          <div className={section}>
            <SectionHeading heading="Industries" />
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {industries.map((industry) => (
                <div key={industry} className="rounded-xl border border-white/10 p-5 text-sm text-white/80">{industry}</div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-white/10 py-20">
          <div className={section}>
            <SectionHeading heading="Why Fortytwo Labs" />
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {differentiators.map((item) => (
                <div key={item} className="rounded-xl border border-copper/25 bg-copper/5 p-6 text-white/85">{item}</div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-white/10 py-20">
          <div className={section}>
            <SectionHeading heading="Embed Trust Into Digital Ecosystems" />
            <div className="mt-8 grid gap-4 md:grid-cols-4">
              {ecosystem.map((item) => (
                <div key={item} className="rounded-xl border border-white/15 bg-graphite/60 p-5 text-center text-sm">{item}</div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-white/10 py-20">
          <div className={section}>
            <SectionHeading
              heading="Beyond Security. Toward Trust Infrastructure."
              body="Digital resilience now depends on trust-native architecture. π-Control shifts organizations from fragmented controls to embedded cryptographic assurance spanning identity, access, APIs, data, and transactions."
            />
          </div>
        </section>

        <section className="py-20">
          <div className={`${section} rounded-3xl border border-copper/35 bg-gradient-to-r from-copper/10 via-copper/5 to-transparent p-10`}>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">Build Your Trust Architecture on π-Control</h2>
            <div className="mt-8 flex flex-wrap gap-4">
              <button className="rounded-full bg-copper px-6 py-3 text-sm font-semibold text-black">Explore π-Control</button>
              <button className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold">Talk to Our Team</button>
              <button className="rounded-full border border-copper/50 px-6 py-3 text-sm font-semibold text-copper">Partner with Fortytwo Labs</button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
