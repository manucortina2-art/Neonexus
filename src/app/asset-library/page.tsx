'use client';

import Link from 'next/link';
import { useState } from 'react';
import { documents, departmentMeta, type Department } from '@/data/documents';

const deptFilters: { id: 'all' | Department; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'operations', label: 'Operations' },
  { id: 'talent', label: 'Talent' },
  { id: 'content', label: 'Content' },
  { id: 'chatting', label: 'Chatting' },
  { id: 'finance', label: 'Finance' },
  { id: 'hiring', label: 'Hiring' },
];

export default function AssetLibrary() {
  const [query, setQuery] = useState('');
  const [activeDept, setActiveDept] = useState<'all' | Department>('all');

  const filtered = documents.filter((doc) => {
    const matchesDept = activeDept === 'all' || doc.department === activeDept;
    const q = query.toLowerCase();
    const matchesQuery =
      !q ||
      doc.title.toLowerCase().includes(q) ||
      doc.description.toLowerCase().includes(q) ||
      doc.tags.some((t) => t.toLowerCase().includes(q)) ||
      doc.category.toLowerCase().includes(q);
    return matchesDept && matchesQuery;
  });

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
          ASSET LIBRARY
        </h1>
        <p style={{ color: '#64748b' }}>
          All {documents.length} Fundamentals documents across every department.
        </p>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative max-w-lg">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2"
            width="16" height="16" viewBox="0 0 24 24" fill="none"
            stroke="#475569" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Search documents, tags, categories..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl text-sm outline-none"
            style={{
              background: '#1a1a2e',
              border: '1px solid #2d2d4e',
              color: '#e2e8f0',
            }}
            onFocus={(e) => (e.currentTarget.style.borderColor = '#00d4ff60')}
            onBlur={(e) => (e.currentTarget.style.borderColor = '#2d2d4e')}
          />
        </div>
      </div>

      {/* Department Filters */}
      <div className="flex flex-wrap gap-2 mb-8">
        {deptFilters.map((f) => {
          const active = activeDept === f.id;
          const color = f.id === 'all' ? '#00d4ff' : departmentMeta[f.id as Department]?.color || '#00d4ff';
          return (
            <button
              key={f.id}
              onClick={() => setActiveDept(f.id)}
              className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-150"
              style={{
                background: active ? color + '20' : '#1a1a2e',
                border: `1px solid ${active ? color : '#2d2d4e'}`,
                color: active ? color : '#94a3b8',
              }}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {/* Results count */}
      <div className="mb-4 text-sm" style={{ color: '#475569' }}>
        Showing <span style={{ color: '#94a3b8' }}>{filtered.length}</span> document{filtered.length !== 1 ? 's' : ''}
        {query && <span> matching &quot;{query}&quot;</span>}
      </div>

      {/* Document Grid */}
      {filtered.length === 0 ? (
        <div
          className="rounded-xl p-16 text-center"
          style={{ background: '#1a1a2e', border: '1px solid #2d2d4e' }}
        >
          <div className="text-lg mb-2" style={{ color: '#475569' }}>No documents found</div>
          <div className="text-sm" style={{ color: '#374151' }}>
            Try adjusting your search or filters
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((doc) => {
            const meta = departmentMeta[doc.department];
            return (
              <Link
                key={doc.id}
                href={`/documents/${doc.id}`}
                className="rounded-xl p-5 block transition-all duration-200"
                style={{
                  background: '#1a1a2e',
                  border: '1px solid #2d2d4e',
                  textDecoration: 'none',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = meta.color + '50';
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(-1px)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = '#2d2d4e';
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                }}
              >
                <div className="flex items-start justify-between mb-3">
                  <span
                    className="text-xs font-medium px-2 py-0.5 rounded-full"
                    style={{
                      color: meta.color,
                      background: meta.color + '18',
                      border: `1px solid ${meta.color}30`,
                    }}
                  >
                    {meta.label}
                  </span>
                  <span className="text-xs font-mono" style={{ color: '#475569' }}>
                    v{doc.version}
                  </span>
                </div>

                <h3 className="text-sm font-semibold mb-2 leading-snug" style={{ color: '#e2e8f0' }}>
                  {doc.title}
                </h3>

                <p className="text-xs mb-4 leading-relaxed" style={{ color: '#64748b' }}>
                  {doc.description}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex flex-wrap gap-1">
                    {doc.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-1.5 py-0.5 rounded"
                        style={{ background: '#2d2d4e', color: '#64748b' }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs" style={{ color: '#374151' }}>
                    {doc.lastUpdated}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
