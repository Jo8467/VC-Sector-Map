export interface NavItem {
  title: string;
  href: string;
  hasContent: boolean;
  children?: NavItem[];
}

export const navigation: NavItem[] = [
  {
    title: 'AI Stack',
    href: '/sector/ai',
    hasContent: true,
    children: [
      { title: 'AI Overview', href: '/sector/ai', hasContent: true },
      { title: 'AI Hardware/Compute', href: '/sector/ai/compute', hasContent: true },
      { title: 'Foundation Models', href: '/sector/ai/foundation-models', hasContent: true },
      {
        title: 'Dev Tools & Agents',
        href: '/sector/ai/dev-tools',
        hasContent: true,
        children: [
          { title: 'AI Coding', href: '/sector/ai/dev-tools/coding', hasContent: true },
          { title: 'Agentic Software', href: '/sector/ai/dev-tools/agentic', hasContent: true },
          { title: 'MLOps & AI Infrastructure', href: '/sector/ai/dev-tools/mlops', hasContent: true },
          { title: 'Observability & Reliability', href: '/sector/ai/dev-tools/observability', hasContent: true },
        ],
      },
      {
        title: 'Application Layer',
        href: '/sector/ai/application-layer',
        hasContent: true,
        children: [
          { title: 'Enterprise AI', href: '/sector/ai/application-layer/enterprise', hasContent: true },
          { title: 'Vertical AI', href: '/sector/ai/application-layer/vertical', hasContent: true },
        ],
      },
    ],
  },
  {
    title: 'Enterprise & SaaS',
    href: '/sector/enterprise',
    hasContent: false,
    children: [
      { title: 'Enterprise Software', href: '/sector/enterprise/software', hasContent: true },
      {
        title: 'Developer Tools',
        href: '/sector/enterprise/dev-tools',
        hasContent: true,
        children: [
          { title: 'Cloud', href: '/sector/enterprise/dev-tools/cloud', hasContent: true },
          { title: 'Databases', href: '/sector/enterprise/dev-tools/databases', hasContent: true },
          { title: 'DevOps', href: '/sector/enterprise/dev-tools/devops', hasContent: true },
        ],
      },
      { title: 'Cybersecurity', href: '/sector/enterprise/cybersecurity', hasContent: true },
      { title: 'Future of Work', href: '/sector/enterprise/future-of-work', hasContent: true },
    ],
  },
  {
    title: 'Fintech',
    href: '/sector/fintech',
    hasContent: true,
    children: [
      { title: 'Fintech Overview', href: '/sector/fintech', hasContent: true },
      { title: 'Payments & Infrastructure', href: '/sector/fintech/payments', hasContent: true },
      { title: 'Banking & Lending', href: '/sector/fintech/banking', hasContent: true },
      { title: 'Wealth & Investment', href: '/sector/fintech/wealth', hasContent: true },
      { title: 'Insurance', href: '/sector/fintech/insurance', hasContent: true },
      { title: 'Crypto & Digital Assets', href: '/sector/fintech/crypto', hasContent: true },
    ],
  },
  {
    title: 'Health & Bio',
    href: '/sector/health',
    hasContent: false,
    children: [
      { title: 'Healthtech', href: '/sector/health/healthtech', hasContent: true },
      { title: 'Medtech', href: '/sector/health/medtech', hasContent: true },
      {
        title: 'Biotech',
        href: '/sector/health/biotech',
        hasContent: true,
        children: [
          { title: 'AI Drug Discovery', href: '/sector/health/biotech/ai-drug-discovery', hasContent: true },
        ],
      },
    ],
  },
  {
    title: 'Energy & Climate',
    href: '/sector/energy',
    hasContent: true,
    children: [
      { title: 'Energy Overview', href: '/sector/energy', hasContent: true },
      { title: 'Solar & Wind', href: '/sector/energy/solar-wind', hasContent: true },
      { title: 'Storage', href: '/sector/energy/storage', hasContent: true },
      { title: 'Grid & Infrastructure', href: '/sector/energy/grid', hasContent: true },
      { title: 'Nuclear', href: '/sector/energy/nuclear', hasContent: true },
      { title: 'Advanced Geothermal', href: '/sector/energy/geothermal', hasContent: true },
      {
        title: 'Climate Tech',
        href: '/sector/energy/climate',
        hasContent: true,
        children: [
          { title: 'Carbon Markets', href: '/sector/energy/climate/carbon-markets', hasContent: true },
          { title: 'Carbon Capture & Removal', href: '/sector/energy/climate/carbon-capture', hasContent: true },
          { title: 'Agri-tech', href: '/sector/energy/climate/agritech', hasContent: true },
        ],
      },
    ],
  },
  {
    title: 'Industrial & Automation',
    href: '/sector/industrial',
    hasContent: false,
    children: [
      {
        title: 'Robotics & Automation',
        href: '/sector/industrial/robotics',
        hasContent: true,
        children: [
          { title: 'Industrial Robots', href: '/sector/industrial/robotics/industrial-robots', hasContent: false },
          { title: 'Warehouse Automation', href: '/sector/industrial/robotics/warehouse', hasContent: false },
          { title: 'Logistics Hardware', href: '/sector/industrial/robotics/logistics-hardware', hasContent: false },
          { title: 'Manufacturing Tech', href: '/sector/industrial/robotics/manufacturing', hasContent: false },
        ],
      },
      {
        title: 'Logistics & Supply Chain',
        href: '/sector/industrial/logistics',
        hasContent: true,
        children: [
          { title: 'Freight & Transportation', href: '/sector/industrial/logistics/freight', hasContent: false },
          { title: 'Last-Mile Delivery', href: '/sector/industrial/logistics/last-mile', hasContent: false },
          { title: 'Supply Chain Visibility', href: '/sector/industrial/logistics/supply-chain-visibility', hasContent: false },
        ],
      },
    ],
  },
  {
    title: 'Deep Tech',
    href: '/sector/deeptech',
    hasContent: true,
    children: [
      { title: 'Deep Tech Overview', href: '/sector/deeptech', hasContent: true },
      { title: 'Space', href: '/sector/deeptech/space', hasContent: false },
      { title: 'Quantum Computing', href: '/sector/deeptech/quantum', hasContent: false },
      { title: 'Advanced Materials', href: '/sector/deeptech/materials', hasContent: false },
      { title: 'Advanced Manufacturing', href: '/sector/deeptech/manufacturing', hasContent: false },
    ],
  },
  {
    title: 'Defense Tech',
    href: '/sector/defense',
    hasContent: true,
    children: [
      { title: 'Defense Tech', href: '/sector/defense', hasContent: true },
    ],
  },
  {
    title: 'Consumer & Commerce',
    href: '/sector/consumer',
    hasContent: true,
    children: [
      { title: 'Consumer Overview', href: '/sector/consumer', hasContent: true },
      { title: 'Marketplaces', href: '/sector/consumer/marketplaces', hasContent: true },
      { title: 'E-commerce & Retail Tech', href: '/sector/consumer/ecommerce', hasContent: true },
      { title: 'Consumer Apps & Social', href: '/sector/consumer/apps', hasContent: true },
      { title: 'Gaming', href: '/sector/consumer/gaming', hasContent: true },
    ],
  },
];

export function findNavItem(href: string): NavItem | undefined {
  function search(items: NavItem[]): NavItem | undefined {
    for (const item of items) {
      if (item.href === href) return item;
      if (item.children) {
        const found = search(item.children);
        if (found) return found;
      }
    }
    return undefined;
  }
  return search(navigation);
}

export function findParent(href: string): NavItem | undefined {
  function search(items: NavItem[], parent?: NavItem): NavItem | undefined {
    for (const item of items) {
      if (item.href === href) return parent;
      if (item.children) {
        const found = search(item.children, item);
        if (found !== undefined) return found;
      }
    }
    return undefined;
  }
  return search(navigation);
}

export function getBreadcrumbs(href: string): NavItem[] {
  const crumbs: NavItem[] = [];
  function search(items: NavItem[], path: NavItem[]): boolean {
    for (const item of items) {
      const newPath = [...path, item];
      if (item.href === href) {
        crumbs.push(...newPath);
        return true;
      }
      if (item.children && search(item.children, newPath)) return true;
    }
    return false;
  }
  search(navigation, []);
  return crumbs;
}
