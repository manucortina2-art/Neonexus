import Link from 'next/link';
import { documents } from '@/data/documents';

const kpis = [
  { label: 'Revenue', value: '$248K', change: '+18%', up: true, color: '#34d399' },
  { label: 'MRR Growth', value: '+18%', change: '+3.2pp', up: true, color: '#00d4ff' },
  { label: 'Headcount', value: '24', change: '+2 this Q', up: true, color: '#a855f7' },
  { label: 'Open Roles', value: '3', change: '5 apps', up: false, color: '#f59e0b' },
];

const deptActivity = [
  { label: 'Operations', value: 92, color: '#00d4ff' },
  { label: 'Finance', value: 88, color: '#34d399' },
  { label: 'Content', value: 74, color: '#10b981' },
  { label: 'Talent', value: 68, color: '#a855f7' },
  { label: 'Hiring', value: 55, color: '#ef4444' },
  { label: 'Chatting', value: 47, color: '#f59e0b' },
];

const tasks = [
  { title: 'Q4 Budget review', status: 'Done', statusColor: '#10b981' },
  { title: 'New hire onboarding — Sarah M.', status: 'In Progress', statusColor: '#00d4ff' },
  { title: 'Update brand voice guide', status: 'In Progress', statusColor: '#00d4ff' },
  { title: 'Recruitment process audit', status: 'Pending', statusColor: '#f59e0b' },
  { title: 'Annual financial report', status: 'Pending', statusColor: '#f59e0b' },
  { title: 'Content calendar — December', status: 'Done', statusColor: '#10b981' },
  { title: 'Performance reviews Q3', status: 'Done', statusColor: '#10b981' },
  { title: 'Crisis comm plan review', status: 'Overdue', statusColor: '#ef4444' },
];

export default function Dashboard() {
  const recentDocs = documents.slice(0, 6);

  return (
    <div className="p-8 max-w-7xl">
      <div className="mb-8">
        <h1
          className="text-4xl font-bold tracking-tight mb-2"
          style={{
            background: 'linear-gradient(135deg, #ffffff, #00d4ff)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          DASHBOARD
        </h1>
        <p style={{ color: '#64748b' }}>Company overview and key metrics at a glance.</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl p-5"
            style={{ background: '#1a1a2e', border: `1px solid ${kpi.color}30` }}
          >
            <div className="text-xs mb-2" style={{ color: '#64748b' }}>{kpi.label}</div>
            <div className="text-3xl font-bold mb-2" style={{ color: kpi.color }}>
              {kpi.value}
            </div>
            <div
              className="text-xs font-medium"
              style={{ color: kpi.up ? '#10b981' : '#f59e0b' }}
            >
              {kpi.up ? '↑' : '→'} {kpi.change}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Department Activity */}
        <div
          className="rounded-xl p-6"
          style={{ background: '#1a1a2e', border: '1px solid #2d2d4e' }}
        >
          <h2 className="text-sm font-semibold tracking-widest mb-6" style={{ color: '#94a3b8' }}>
            DEPARTMENT ACTIVITY SCORE
          </h2>
          <div className="space-y-4">
            {deptActivity.map((dept) => (
              <div key={dept.label}>
                <div className="flex justify-between text-xs mb-1.5">
                  <span style={{ color: '#94a3b8' }}>{dept.label}</span>
                  <span style={{ color: dept.color }}>{dept.value}%</span>
                </div>
                <div
                  className="h-2 rounded-full overflow-hidden"
                  style={{ background: '#2d2d4e' }}
                >
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${dept.value}%`,
                      background: `linear-gradient(90deg, ${dept.color}, ${dept.color}80)`,
                      boxShadow: `0 0 8px ${dept.color}60`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tasks */}
        <div
          className="rounded-xl p-6"
          style={{ background: '#1a1a2e', border: '1px solid #2d2d4e' }}
        >
          <h2 className="text-sm font-semibold tracking-widest mb-6" style={{ color: '#94a3b8' }}>
            ACTIVE TASKS
          </h2>
          <div className="space-y-3">
            {tasks.map((task, i) => (
              <div
                key={i}
                className="flex items-center justify-between py-2"
                style={{
                  borderBottom: i < tasks.length - 1 ? '1px solid #2d2d4e' : 'none',
                }}
              >
                <span className="text-sm" style={{ color: '#94a3b8' }}>
                  {task.title}
                </span>
                <span
                  className="text-xs font-medium px-2 py-0.5 rounded-full flex-shrink-0 ml-3"
                  style={{
                    color: task.statusColor,
                    background: task.statusColor + '18',
                    border: `1px solid ${task.statusColor}40`,
                  }}
                >
                  {task.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Documents Table */}
      <div
        className="rounded-xl overflow-hidden"
        style={{ background: '#1a1a2e', border: '1px solid #2d2d4e' }}
      >
        <div
          className="px-6 py-4 flex items-center justify-between"
          style={{ borderBottom: '1px solid #2d2d4e' }}
        >
          <h2 className="text-sm font-semibold tracking-widest" style={{ color: '#94a3b8' }}>
            RECENT DOCUMENTS
          </h2>
          <Link href="/asset-library" className="text-xs" style={{ color: '#00d4ff' }}>
            View all →
          </Link>
        </div>
        <table className="w-full">
          <thead>
            <tr style={{ borderBottom: '1px solid #2d2d4e' }}>
              <th className="text-left px-6 py-3 text-xs font-medium tracking-wider" style={{ color: '#475569' }}>DOCUMENT</th>
              <th className="text-left px-6 py-3 text-xs font-medium tracking-wider" style={{ color: '#475569' }}>DEPARTMENT</th>
              <th className="text-left px-6 py-3 text-xs font-medium tracking-wider" style={{ color: '#475569' }}>VERSION</th>
              <th className="text-left px-6 py-3 text-xs font-medium tracking-wider" style={{ color: '#475569' }}>UPDATED</th>
            </tr>
          </thead>
          <tbody>
            {recentDocs.map((doc, i) => (
              <tr
                key={doc.id}
                style={{ borderBottom: i < recentDocs.length - 1 ? '1px solid #1e1e35' : 'none' }}
              >
                <td className="px-6 py-4">
                  <Link
                    href={`/documents/${doc.id}`}
                    className="text-sm font-medium"
                    style={{ color: '#e2e8f0' }}
                  >
                    {doc.title}
                  </Link>
                </td>
                <td className="px-6 py-4">
                  <span className="text-xs capitalize" style={{ color: '#64748b' }}>
                    {doc.department}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-xs font-mono" style={{ color: '#475569' }}>
                    v{doc.version}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-xs" style={{ color: '#475569' }}>
                    {doc.lastUpdated}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
