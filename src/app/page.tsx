import Link from 'next/link';

const sectors = [
  {
    title: 'AI Stack',
    href: '/sector/ai',
    description: 'Foundation models, compute infrastructure, dev tools, agents, and AI applications across enterprise and vertical markets.',
    subSectors: ['AI Hardware/Compute', 'Foundation Models', 'Dev Tools & Agents', 'Application Layer'],
    count: 9,
  },
  {
    title: 'Enterprise & SaaS',
    href: '/sector/enterprise/software',
    description: 'Enterprise software, developer tooling, cybersecurity, and the future of work — the backbone of modern business technology.',
    subSectors: ['Enterprise Software', 'Developer Tools', 'Cybersecurity', 'Future of Work'],
    count: 7,
  },
  {
    title: 'Fintech',
    href: '/sector/fintech',
    description: 'Payments infrastructure, banking & lending, wealth management, insurance, and digital assets reshaping global finance.',
    subSectors: ['Payments', 'Banking & Lending', 'Wealth & Investment', 'Crypto & Digital Assets'],
    count: 6,
  },
  {
    title: 'Health & Bio',
    href: '/sector/health/healthtech',
    description: 'Healthtech, medtech, and biotech — including AI-powered drug discovery transforming medicine and life sciences.',
    subSectors: ['Healthtech', 'Medtech', 'Biotech', 'AI Drug Discovery'],
    count: 4,
  },
  {
    title: 'Energy & Climate',
    href: '/sector/energy',
    description: 'Clean energy transition, climate tech, carbon markets, and next-generation energy infrastructure.',
    subSectors: ['Solar & Wind', 'Storage', 'Nuclear', 'Carbon Markets', 'Agri-tech'],
    count: 8,
  },
  {
    title: 'Industrial & Automation',
    href: '/sector/industrial/robotics',
    description: 'Robotics, automation, logistics and supply chain — the physical layer of the technology economy.',
    subSectors: ['Robotics & Automation', 'Logistics & Supply Chain'],
    count: 2,
  },
  {
    title: 'Deep Tech',
    href: '/sector/deeptech',
    description: 'Space, quantum computing, advanced materials and manufacturing — the next frontier of scientific-driven technology.',
    subSectors: ['Space', 'Quantum Computing', 'Advanced Materials', 'Advanced Manufacturing'],
    count: 4,
  },
  {
    title: 'Defense Tech',
    href: '/sector/defense',
    description: 'Dual-use technology, autonomous systems, and the growing intersection of venture capital and national security.',
    subSectors: ['Defense Technology'],
    count: 1,
  },
  {
    title: 'Consumer & Commerce',
    href: '/sector/consumer',
    description: 'Consumer apps, marketplaces, e-commerce, social, and gaming — where technology meets end consumers at scale.',
    subSectors: ['Marketplaces', 'E-commerce', 'Consumer Apps & Social', 'Gaming'],
    count: 5,
  },
];

export default function HomePage() {
  return (
    <div className="px-6 py-10 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-12">
        <div
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium mb-6"
          style={{
            background: 'rgba(99,102,241,0.1)',
            border: '1px solid rgba(99,102,241,0.3)',
            color: 'var(--accent)',
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-current" />
          Paris-focused
        </div>
        <h1
          className="text-4xl sm:text-5xl font-bold mb-4 leading-tight"
          style={{ color: 'var(--text-primary)' }}
        >
          Sector Map
        </h1>
        <p className="text-lg max-w-2xl leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          A comprehensive intelligence resource covering the tech sector landscape for venture capital.
          Deep-dive analyses on market structure, key players, investment dynamics, and Paris ecosystem context.
        </p>
      </div>

      {/* Stats bar */}
      <div
        className="flex flex-wrap gap-6 mb-10 pb-8 border-b"
        style={{ borderColor: 'var(--border)' }}
      >
        {[
          { label: 'Sectors', value: '9' },
          { label: 'Sub-sectors', value: '40+' },
          { label: 'Pages', value: '45+' },
          { label: 'Coverage', value: 'Paris & Global' },
        ].map((stat) => (
          <div key={stat.label}>
            <div className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
              {stat.value}
            </div>
            <div className="text-sm" style={{ color: 'var(--text-muted)' }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Sector grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
        {sectors.map((sector) => (
          <Link
            key={sector.title}
            href={sector.href}
            className="group block p-5 rounded-xl border transition-all duration-200"
            style={{
              background: 'var(--surface)',
              borderColor: 'var(--border)',
            }}
          >
            <div className="flex items-start justify-between mb-2">
              <h2
                className="text-base font-semibold"
                style={{ color: 'var(--text-primary)' }}
              >
                {sector.title}
              </h2>
              <span
                className="text-xs px-2 py-0.5 rounded-full flex-shrink-0 ml-2"
                style={{
                  background: 'rgba(99,102,241,0.08)',
                  color: 'var(--accent)',
                  border: '1px solid rgba(99,102,241,0.2)',
                }}
              >
                {sector.count} pages
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-3" style={{ color: 'var(--text-muted)' }}>
              {sector.description}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {sector.subSectors.slice(0, 3).map((sub) => (
                <span
                  key={sub}
                  className="text-xs px-2 py-0.5 rounded"
                  style={{
                    background: '#1a1a1a',
                    color: 'var(--text-muted)',
                    border: '1px solid var(--border)',
                  }}
                >
                  {sub}
                </span>
              ))}
              {sector.subSectors.length > 3 && (
                <span
                  className="text-xs px-2 py-0.5 rounded"
                  style={{
                    background: '#1a1a1a',
                    color: 'var(--text-muted)',
                    border: '1px solid var(--border)',
                  }}
                >
                  +{sector.subSectors.length - 3}
                </span>
              )}
            </div>
          </Link>
        ))}
      </div>

      {/* Coming soon */}
      <div
        className="rounded-xl border p-6"
        style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
      >
        <div className="flex items-center gap-2 mb-3">
          <h3 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
            Coming Soon
          </h3>
          <span
            className="text-xs px-2 py-0.5 rounded-full"
            style={{
              background: 'rgba(99,102,241,0.08)',
              color: 'var(--accent)',
              border: '1px solid rgba(99,102,241,0.2)',
            }}
          >
            In development
          </span>
        </div>
        <div className="flex flex-wrap gap-3">
          {['Funding Rounds Database', 'VC Funds Directory', 'Portfolio Tracking', 'Deal Flow Analytics'].map((item) => (
            <div
              key={item}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm"
              style={{
                background: '#1a1a1a',
                color: 'var(--text-muted)',
                border: '1px solid var(--border)',
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                style={{ background: 'var(--text-muted)', opacity: 0.4 }}
              />
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
