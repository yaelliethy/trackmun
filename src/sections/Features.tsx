import {
  Users,
  ClipboardList,
  UserPlus,
  FileText,
  CalendarCheck,
  Award,
  Settings,
  CreditCard,
  Newspaper,
  ShieldCheck,
  QrCode,
  BarChart3,
} from 'lucide-react';

const FEATURES = [
  {
    icon: Users,
    title: 'Role-Based Access Control',
    description: 'Four distinct roles — Admin, Chair, OC, and Delegate — each with precise permissions and tailored dashboards.',
  },
  {
    icon: ClipboardList,
    title: 'Configurable Registration',
    description: 'Build multi-step registration forms with custom question types: text, choices, dropdowns, and council preference selection.',
  },
  {
    icon: UserPlus,
    title: 'Country Assignment',
    description: 'Chairs assign countries to delegates within their council. Prevents duplicates and tracks assignment history.',
  },
  {
    icon: FileText,
    title: 'Payment Tracking',
    description: 'Deposit and full payment statuses with proof upload via presigned R2 URLs. Admins review and approve in one click.',
  },
  {
    icon: CalendarCheck,
    title: 'Attendance Scanning',
    description: 'OC and Chairs scan delegate QR codes during active conference periods. Duplicate scans are prevented automatically.',
  },
  {
    icon: Award,
    title: 'Awards Management',
    description: 'Chairs give Best Delegate, Honorable Mention, and custom awards to delegates within their committee.',
  },
  {
    icon: Settings,
    title: 'Council Management',
    description: 'Create committees with capacity limits — from Security Council (15) to General Assembly (193). Full CRUD control.',
  },
  {
    icon: QrCode,
    title: 'QR Code Badges',
    description: 'Static QR tokens for physical delegate badges. Scanning validates identity and logs attendance or benefit redemption.',
  },
  {
    icon: Newspaper,
    title: 'Press & Social Feed',
    description: 'Delegates post updates with media attachments. Likes, replies, and a live feed keep the conference connected.',
  },
  {
    icon: CreditCard,
    title: 'Benefit Redemption',
    description: 'Track meals, kits, and event access. OC scans to redeem — each benefit can only be claimed once per delegate.',
  },
  {
    icon: ShieldCheck,
    title: 'Admin Impersonation',
    description: 'Admins temporarily assume Chair or OC roles for troubleshooting. All sessions are logged for audit compliance.',
  },
  {
    icon: BarChart3,
    title: 'Registration Insights',
    description: 'View all delegate responses, filter by status and payment, and manage the approval queue from a single dashboard.',
  },
];

export function Features() {
  return (
    <section id="features" className="bg-black border-t border-white/[0.04] py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-20">
          <p
            className="text-xs uppercase mb-4"
            style={{ color: '#04316c', letterSpacing: '0.15em' }}
          >
            Everything You Need
          </p>
          <h2
            className="text-3xl md:text-5xl font-semibold text-white leading-tight m-0"
            style={{ letterSpacing: '-0.03em' }}
          >
            One platform. Every committee.
          </h2>
          <p className="text-white/50 text-base max-w-xl mx-auto mt-4">
            From registration to the final gavel — manage delegates, track attendance, assign countries, and hand out awards without spreadsheets.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="liquid-glass rounded-2xl p-6 flex flex-col gap-4 hover:bg-white/[0.02] transition-colors"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: 'rgba(4,49,108,0.15)' }}
                >
                  <Icon className="w-5 h-5" style={{ color: '#04316c' }} />
                </div>
                <div>
                  <h3 className="text-white font-medium text-base m-0">{feature.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed mt-1.5 m-0">{feature.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
