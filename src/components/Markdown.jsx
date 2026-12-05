import { useEffect, useMemo, useRef, useState } from 'react';
import { marked } from 'marked';

marked.setOptions({ gfm: true, breaks: true });

function Mermaid({ code }) {
  const ref = useRef(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const mermaid = (await import('mermaid')).default;
        const dark = document.documentElement.classList.contains('dark');
        mermaid.initialize({
          startOnLoad: false,
          theme: dark ? 'dark' : 'neutral',
          securityLevel: 'loose',
          fontFamily: 'Inter, sans-serif',
          flowchart: { htmlLabels: true, curve: 'basis' },
        });
        const id = `m${Math.random().toString(36).slice(2, 9)}`;
        const { svg } = await mermaid.render(id, code.trim());
        if (alive && ref.current) ref.current.innerHTML = svg;
      } catch (e) {
        if (alive) setError(String(e.message || e));
      }
    })();
    return () => {
      alive = false;
    };
  }, [code]);

  if (error) {
    return (
      <pre className="overflow-x-auto rounded-lg border p-3 text-xs" style={{ borderColor: 'var(--border)' }}>
        {code}
      </pre>
    );
  }
  return <div ref={ref} className="mermaid overflow-x-auto py-1" />;
}

export default function Markdown({ text, className = '' }) {
  const parts = useMemo(() => {
    const chunks = [];
    const re = /```mermaid\n([\s\S]*?)```/g;
    let last = 0;
    let m;
    while ((m = re.exec(text || ''))) {
      if (m.index > last) chunks.push({ type: 'md', value: text.slice(last, m.index) });
      chunks.push({ type: 'mermaid', value: m[1] });
      last = m.index + m[0].length;
    }
    if (last < (text || '').length) chunks.push({ type: 'md', value: text.slice(last) });
    return chunks;
  }, [text]);

  return (
    <div className={`md ${className}`}>
      {parts.map((p, i) =>
        p.type === 'mermaid' ? (
          <Mermaid key={i} code={p.value} />
        ) : (
          <div key={i} dangerouslySetInnerHTML={{ __html: marked.parse(p.value || '') }} />
        )
      )}
    </div>
  );
}
