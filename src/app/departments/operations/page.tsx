'use client';

import Link from 'next/link';
import { getDocumentsByDepartment } from '@/data/documents';

const kpis = [
  { label: 'Active SOPs', value: '23', color: '#00d4ff' },
  { label: 'Process Efficiency', value: '94%', color: '#10b981' },
  { label: 'Open Incidents', value: '1', color: '#f59e0b' },
  { label: 'Q4 Milestones', value: '8/10', color: '#a855f7' },
];

const team = [
  { name: 'Marcus Chen', role: 'VP of Operations', status: 'Active' },
  { name: 'Priya Nair', role: 'Operations Manager', status: 'Active' },
  { name: 'James Okafor', role: 'Operations Manager', status: 'Active' },
  { name: 'Sofia Reyes', role: 'Systems Analyst', status: 'Active' },
  { name: 'Dev Patel', role: 'Ops Coordinator', status: 'Hiring' },
];

const accent = '#00d4ff';

export default function OperationsPage() {
  const docs = getDocumentsByDepartment('operations');

  return (
    <div className="p-8 max-w-6xl">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <Link href="/" className="text-xs" style={{ color: '#475569' }}>Home</Link>
          <span style={{ color: '#2d2d4e' }}>/</span>
          <span className="text-xs" style={{ color: accent }}>Operations</span>
        </div>
        <div
          className="inline-block px-3 py-1 rounded-full text-xs font-medium mb-3"
          style={{ background: accent + '18', color: accent, border: `1px solid ${accent}40` }}
        >
          Department Hub
        </div>
        <h1
          className="text-4xl font-bold tracking-tight mb-3"
          style={{
            background: `linear-gradient(135deg, #ffffff, ${accent})`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          OPERATIONS
        </h1>
        <p className="max-w-2xl" style={{ color: '#64748b' }}>
          The operational backbone of NeoNexus. This department owns all internal processes, SOPs,
          quality standards, and the systems that keep the company running at full capacity.
        </p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {kpis.map((k) => (
          <div
            key={k.label}
            className="rounded-xl p-5"
            style={{ background: '#1a1a2e', border: `1px solid ${k.color}30` }}
          >
            <div className="text-3xl font-bold mb-1" style={{ color: k.color }}>{k.value}</div>
            <div className="text-xs" style={{ color: '#64748b' }}>{k.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Documents */}
        <div className="lg:col-span-2">
          <h2 className="text-sm font-semibold tracking-widest mb-4" style={{ color: '#94a3b8' }}>
            DEPARTMENT DOCUMENTS
          </h2>
          <div className="space-y-3">
            {docs.map((doc) => (
              <Link
                key={doc.id}
                href={`/documents/${doc.id}`}
                className="rounded-xl p-5 flex items-start justify-between transition-all duration-200 block"
                style={{
                  background: '#1a1a2e',
                  border: '1px solid #2d2d4e',
                  textDecoration: 'none',
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.borderColor = accent + '50')}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.borderColor = '#2d2d4e')}
              >
                <div className="flex-1">
                  <div className="text-sm font-semibold mb-1" style={{ color: '#e2e8f0' }}>
                    {doc.title}
                  </div>
                  <div className="text-xs" style={{ color: '#64748b' }}>{doc.description}</div>
                </div>
                <div className="ml-4 flex-shrink-0 text-right">
                  <div className="text-xs font-mono mb-1" style={{ color: '#475569' }}>v{doc.version}</div>
                  <div className="text-xs" style={{ color: '#374151' }}>{doc.lastUpdated}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Team */}
        <div>
          <h2 className="text-sm font-semibold tracking-widest mb-4" style={{ color: '#94a3b8' }}>
            TEAM
          </h2>
          <div
            className="rounded-xl overflow-hidden"
            style={{ background: '#1a1a2e', border: '1px solid #2d2d4e' }}
          >
            {team.map((member, i) => (
              <div
                key={member.name}
                className="px-5 py-4"
                style={{ borderBottom: i < team.length - 1 ? '1px solid #2d2d4e' : 'none' }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium" style={{ color: '#e2e8f0' }}>{member.name}</div>
                    <div className="text-xs" style={{ color: '#64748b' }}>{member.role}</div>
                  </div>
                  <span
                    className="text-xs px-2 py-0.5 rounded-full"
                    style={{
                      color: member.status === 'Active' ? '#10b981' : '#f59e0b',
                      background: member.status === 'Active' ? '#10b98118' : '#f59e0b18',
                      border: `1px solid ${member.status === 'Active' ? '#10b98140' : '#f59e0b40'}`,
                    }}
                  >
                    {member.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
