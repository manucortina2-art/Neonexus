'use client';

import Link from 'next/link';
import { documents } from '@/data/documents';

const stats = [
  { label: 'Total Assets', value: '46', color: '#00d4ff' },
  { label: 'Departments', value: '6', color: '#a855f7' },
  { label: 'Team Members', value: '24', color: '#10b981' },
  { label: 'Active Projects', value: '12', color: '#f59e0b' },
  { label: 'Pending Reviews', value: '3', color: '#ef4444' },
  { label: "Month's Tasks", value: '87', color: '#34d399' },
];

const departments = [
  { id: 'operations', label: 'Operations', href: '/departments/operations', color: '#00d4ff', desc: 'Processes, SOPs & systems' },
  { id: 'talent', label: 'Talent Management', href: '/departments/talent-management', color: '#a855f7', desc: 'People, HR & culture' },
  { id: 'content', label: 'Content Team', href: '/departments/content-team', color: '#10b981', desc: 'Brand, content & media' },
  { id: 'chatting', label: 'Chatting', href: '/departments/chatting', color: '#f59e0b', desc: 'Comms & community' },
  { id: 'finance', label: 'Finance', href: '/departments/finance', color: '#34d399', desc: 'Budget, invoicing & reporting' },
  { id: 'hiring', label: 'Hiring', href: '/departments/hiring', color: '#ef4444', desc: 'Recruitment & onboarding' },
];

const activity = [
  { text: 'Employee Handbook updated to v4.0', time: '2h ago', dot: '#a855f7' },
  { text: 'New doc added: Employer Branding Guide', time: '4h ago', dot: '#ef4444' },
  { text: 'Revenue Tracking doc revised', time: '6h ago', dot: '#34d399' },
  { text: 'Content Calendar Template published', time: 'Yesterday', dot: '#10b981' },
  { text: 'Q4 Budget Template finalized', time: 'Yesterday', dot: '#34d399' },
  { text: 'Crisis Communication Plan created', time: '2d ago', dot: '#f59e0b' },
];

export default function CommandCenter() {
  const recentDocs = documents.slice(-3).reverse();

  return (
    <div className="p-8 max-w-7xl">
      {/* Hero */}
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-2">
          <div
            className="h-px flex-1"
            style={{ background: 'linear-gradient(90deg, #00d4ff40, transparent)' }}
          />
          <span className="text-xs tracking-widest" style={{ color: '#00d4ff' }}>
            NEONEXUS BUSINESS OS
          </span>
          <div
            className="h-px flex-1"
            style={{ background: 'linear-gradient(90deg, transparent, #00d4ff40)' }}
          />
        </div>
        <h1
          className="text-5xl font-bold tracking-tight mb-3"
          style={{
            background: 'linear-gradient(135deg, #ffffff 0%, #00d4ff 50%, #a855f7 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          COMMAND CENTER
        </h1>
        <p style={{ color: '#64748b' }}>
          Your central hub for all operations, assets, and team activity.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-xl p-4"
            style={{
              background: '#1a1a2e',
              border: `1px solid ${s.color}30`,
            }}
          >
            <div
              className="text-3xl font-bold mb-1"
              style={{ color: s.color }}
            >
              {s.value}
            </div>
            <div className="text-xs" style={{ color: '#64748b' }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
        {/* Department quick access */}
        <div className="lg:col-span-2">
          <h2 className="text-sm font-semibold tracking-widest mb-4" style={{ color: '#94a3b8' }}>
            DEPARTMENTS
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {departments.map((dept) => {
              const count = documents.filter((d) => d.department === dept.id).length;
              return (
                <Link
                  key={dept.id}
                  href={dept.href}
                  className="rounded-xl p-5 transition-all duration-200 group"
                  style={{
                    background: '#1a1a2e',
                    border: `1px solid #2d2d4e`,
                    textDecoration: 'none',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = dept.color + '60';
                    (e.currentTarget as HTMLElement).style.background = dept.color + '0d';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = '#2d2d4e';
                    (e.currentTarget as HTMLElement).style.background = '#1a1a2e';
                  }}
                >
                  <div
                    className="text-lg font-bold mb-1"
                    style={{ color: dept.color }}
                  >
                    {dept.label}
                  </div>
                  <div className="text-xs mb-3" style={{ color: '#64748b' }}>
                    {dept.desc}
                  </div>
                  <div className="text-xs font-medium" style={{ color: '#475569' }}>
                    {count} docs
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Activity feed */}
        <div>
          <h2 className="text-sm font-semibold tracking-widest mb-4" style={{ color: '#94a3b8' }}>
            RECENT ACTIVITY
          </h2>
          <div
            className="rounded-xl p-4"
            style={{ background: '#1a1a2e', border: '1px solid #2d2d4e' }}
          >
            {activity.map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-3 py-3"
                style={{
                  borderBottom: i < activity.length - 1 ? '1px solid #2d2d4e' : 'none',
                }}
              >
                <div
                  className="mt-1.5 flex-shrink-0 rounded-full"
                  style={{ width: 6, height: 6, background: item.dot }}
                />
                <div className="flex-1 min-w-0">
                  <div className="text-xs leading-relaxed" style={{ color: '#94a3b8' }}>
                    {item.text}
                  </div>
                  <div className="text-xs mt-0.5" style={{ color: '#475569' }}>{item.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Documents */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold tracking-widest" style={{ color: '#94a3b8' }}>
            RECENT DOCUMENTS
          </h2>
          <Link href="/asset-library" className="text-xs" style={{ color: '#00d4ff' }}>
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {recentDocs.map((doc) => (
            <Link
              key={doc.id}
              href={`/documents/${doc.id}`}
              className="rounded-xl p-5 transition-all duration-200 block"
              style={{
                background: '#1a1a2e',
                border: '1px solid #2d2d4e',
                textDecoration: 'none',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = '#00d4ff40';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = '#2d2d4e';
              }}
            >
              <div className="text-sm font-semibold mb-2" style={{ color: '#e2e8f0' }}>
                {doc.title}
              </div>
              <div className="text-xs mb-3 leading-relaxed" style={{ color: '#64748b' }}>
                {doc.description}
              </div>
              <div className="text-xs" style={{ color: '#475569' }}>
                Updated {doc.lastUpdated}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
