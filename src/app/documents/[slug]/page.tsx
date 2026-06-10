'use client';

import { useState, useEffect, useCallback } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { documents, departmentMeta } from '@/data/documents';

function renderMarkdown(content: string) {
  const lines = content.split('\n');
  const elements: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.startsWith('# ')) {
      elements.push(
        <h1 key={i} style={{ color: '#e2e8f0', fontSize: 24, fontWeight: 700, marginBottom: 16, marginTop: 8 }}>
          {line.slice(2)}
        </h1>
      );
    } else if (line.startsWith('## ')) {
      elements.push(
        <h2 key={i} style={{ color: '#00d4ff', fontSize: 16, fontWeight: 600, marginBottom: 10, marginTop: 24, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          {line.slice(3)}
        </h2>
      );
    } else if (line.startsWith('### ')) {
      elements.push(
        <h3 key={i} style={{ color: '#94a3b8', fontSize: 14, fontWeight: 600, marginBottom: 8, marginTop: 16 }}>
          {line.slice(4)}
        </h3>
      );
    } else if (line.startsWith('- ') || line.startsWith('* ')) {
      const bullets: string[] = [];
      while (i < lines.length && (lines[i].startsWith('- ') || lines[i].startsWith('* '))) {
        bullets.push(lines[i].slice(2));
        i++;
      }
      elements.push(
        <ul key={`ul-${i}`} style={{ marginBottom: 12, paddingLeft: 20 }}>
          {bullets.map((b, bi) => (
            <li key={bi} style={{ color: '#94a3b8', fontSize: 14, lineHeight: 1.7, marginBottom: 4, listStyleType: 'disc' }}>
              {renderInline(b)}
            </li>
          ))}
        </ul>
      );
      continue;
    } else if (/^\d+\.\s/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i])) {
        items.push(lines[i].replace(/^\d+\.\s/, ''));
        i++;
      }
      elements.push(
        <ol key={`ol-${i}`} style={{ marginBottom: 12, paddingLeft: 24 }}>
          {items.map((item, oi) => (
            <li key={oi} style={{ color: '#94a3b8', fontSize: 14, lineHeight: 1.7, marginBottom: 4 }}>
              {renderInline(item)}
            </li>
          ))}
        </ol>
      );
      continue;
    } else if (line.startsWith('|')) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].startsWith('|')) {
        tableLines.push(lines[i]);
        i++;
      }
      elements.push(
        <div key={`table-${i}`} style={{ overflowX: 'auto', marginBottom: 16 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            {tableLines.map((tl, ti) => {
              if (tl.includes('---')) return null;
              const cells = tl.split('|').filter((c) => c.trim() !== '');
              const isHeader = ti === 0;
              const Tag = isHeader ? 'th' : 'td';
              return (
                <tr key={ti} style={{ borderBottom: '1px solid #2d2d4e' }}>
                  {cells.map((cell, ci) => (
                    <Tag
                      key={ci}
                      style={{
                        padding: '8px 12px',
                        textAlign: 'left',
                        color: isHeader ? '#64748b' : '#94a3b8',
                        fontWeight: isHeader ? 600 : 400,
                        background: isHeader ? '#1e1e35' : 'transparent',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {renderInline(cell.trim())}
                    </Tag>
                  ))}
                </tr>
              );
            })}
          </table>
        </div>
      );
      continue;
    } else if (line.startsWith('---')) {
      elements.push(
        <hr key={i} style={{ border: 'none', borderTop: '1px solid #2d2d4e', margin: '20px 0' }} />
      );
    } else if (line.trim() === '') {
      elements.push(<div key={i} style={{ height: 8 }} />);
    } else {
      elements.push(
        <p key={i} style={{ color: '#94a3b8', fontSize: 14, lineHeight: 1.8, marginBottom: 8 }}>
          {renderInline(line)}
        </p>
      );
    }
    i++;
  }

  return elements;
}

function renderInline(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} style={{ color: '#e2e8f0', fontWeight: 600 }}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return <em key={i} style={{ color: '#94a3b8' }}>{part.slice(1, -1)}</em>;
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code key={i} style={{ background: '#2d2d4e', color: '#00d4ff', padding: '1px 6px', borderRadius: 4, fontSize: 12, fontFamily: 'monospace' }}>
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

const deptHrefMap: Record<string, string> = {
  operations: '/departments/operations',
  talent: '/departments/talent-management',
  content: '/departments/content-team',
  chatting: '/departments/chatting',
  finance: '/departments/finance',
  hiring: '/departments/hiring',
};

export default function DocumentPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const doc = documents.find((d) => d.id === slug);

  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState('');
  const [saved, setSaved] = useState(false);
  const [hasLocalEdit, setHasLocalEdit] = useState(false);

  useEffect(() => {
    if (!doc) return;
    const local = localStorage.getItem(`doc-${slug}`);
    if (local) {
      setContent(local);
      setHasLocalEdit(true);
    } else {
      setContent(doc.content);
    }
  }, [slug, doc]);

  const handleSave = useCallback(() => {
    localStorage.setItem(`doc-${slug}`, content);
    setIsEditing(false);
    setHasLocalEdit(true);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }, [slug, content]);

  const handleReset = useCallback(() => {
    if (!doc) return;
    localStorage.removeItem(`doc-${slug}`);
    setContent(doc.content);
    setHasLocalEdit(false);
    setIsEditing(false);
  }, [slug, doc]);

  if (!doc) {
    return (
      <div className="p-8 text-center" style={{ color: '#64748b' }}>
        <div className="text-2xl mb-2">Document not found</div>
        <Link href="/asset-library" style={{ color: '#00d4ff' }}>← Back to Asset Library</Link>
      </div>
    );
  }

  const meta = departmentMeta[doc.department];

  return (
    <div className="p-8 max-w-4xl">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 mb-6 text-xs" style={{ color: '#475569' }}>
        <Link href="/" style={{ color: '#475569' }}>Home</Link>
        <span>/</span>
        <Link href={deptHrefMap[doc.department] || '/'} style={{ color: meta.color }}>
          {meta.label}
        </Link>
        <span>/</span>
        <span style={{ color: '#94a3b8' }}>{doc.title}</span>
      </div>

      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span
                className="text-xs font-medium px-2 py-0.5 rounded-full"
                style={{ color: meta.color, background: meta.color + '18', border: `1px solid ${meta.color}40` }}
              >
                {meta.label}
              </span>
              <span
                className="text-xs px-2 py-0.5 rounded-full"
                style={{ color: '#94a3b8', background: '#2d2d4e' }}
              >
                {doc.category}
              </span>
              {hasLocalEdit && (
                <span
                  className="text-xs px-2 py-0.5 rounded-full"
                  style={{ color: '#f59e0b', background: '#f59e0b18', border: '1px solid #f59e0b40' }}
                >
                  Locally edited
                </span>
              )}
            </div>
            <h1 className="text-3xl font-bold mb-2" style={{ color: '#e2e8f0' }}>
              {doc.title}
            </h1>
            <p style={{ color: '#64748b', fontSize: 14 }}>{doc.description}</p>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 flex-shrink-0">
            {hasLocalEdit && !isEditing && (
              <button
                onClick={handleReset}
                className="text-xs px-3 py-2 rounded-lg transition-colors"
                style={{ color: '#ef4444', background: '#ef444418', border: '1px solid #ef444440' }}
              >
                Reset
              </button>
            )}
            {saved && (
              <span className="text-xs px-3 py-2" style={{ color: '#10b981' }}>
                ✓ Saved
              </span>
            )}
            {isEditing ? (
              <>
                <button
                  onClick={() => setIsEditing(false)}
                  className="text-xs px-3 py-2 rounded-lg transition-colors"
                  style={{ color: '#64748b', background: '#1a1a2e', border: '1px solid #2d2d4e' }}
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="text-xs px-4 py-2 rounded-lg font-medium transition-colors"
                  style={{ color: '#0d0d16', background: '#00d4ff' }}
                >
                  Save Changes
                </button>
              </>
            ) : (
              <button
                onClick={() => setIsEditing(true)}
                className="text-xs px-4 py-2 rounded-lg font-medium transition-colors"
                style={{ color: '#00d4ff', background: '#00d4ff18', border: '1px solid #00d4ff40' }}
              >
                Edit
              </button>
            )}
          </div>
        </div>

        {/* Metadata row */}
        <div className="flex flex-wrap gap-4 text-xs" style={{ color: '#475569' }}>
          <span>Version <span className="font-mono" style={{ color: '#64748b' }}>v{doc.version}</span></span>
          <span>Updated <span style={{ color: '#64748b' }}>{doc.lastUpdated}</span></span>
          <div className="flex gap-1">
            {doc.tags.map((tag) => (
              <span key={tag} className="px-1.5 py-0.5 rounded" style={{ background: '#1a1a2e', color: '#64748b' }}>
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div
        className="rounded-xl overflow-hidden"
        style={{ background: '#1a1a2e', border: '1px solid #2d2d4e' }}
      >
        {isEditing ? (
          <div>
            <div
              className="flex items-center justify-between px-5 py-3"
              style={{ borderBottom: '1px solid #2d2d4e', background: '#16162a' }}
            >
              <span className="text-xs" style={{ color: '#475569' }}>
                Markdown supported — changes saved to your browser
              </span>
              <span className="text-xs" style={{ color: '#374151' }}>
                {content.length} chars
              </span>
            </div>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full p-6 outline-none resize-none font-mono text-sm"
              rows={40}
              style={{
                background: '#1a1a2e',
                color: '#94a3b8',
                border: 'none',
                lineHeight: 1.7,
              }}
            />
          </div>
        ) : (
          <div className="p-8">
            {renderMarkdown(content)}
          </div>
        )}
      </div>

      {/* Footer nav */}
      <div className="mt-8 flex items-center justify-between">
        <Link href={deptHrefMap[doc.department] || '/'} style={{ color: '#475569', fontSize: 13 }}>
          ← Back to {meta.label}
        </Link>
        <Link href="/asset-library" style={{ color: '#475569', fontSize: 13 }}>
          Asset Library →
        </Link>
      </div>
    </div>
  );
}
