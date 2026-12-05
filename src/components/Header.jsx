import { useEffect, useMemo, useRef, useState } from 'react';
import { navigate, resetAllProgress } from '../lib/store.js';
import { IconBook, IconClose, IconMenu, IconMoon, IconReset, IconSearch, IconSun, IconZoom } from './Icons.jsx';

function SearchBox({ exams }) {
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const onDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, []);

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (needle.length < 2) return [];
    const out = [];
    for (const exam of exams) {
      if (exam.title.toLowerCase().includes(needle)) out.push({ kind: 'exam', exam, label: exam.title });
      for (const qq of exam.questions || []) {
        const hay = `${qq.content || ''} ${(qq.options || []).map((o) => o.text).join(' ')}`.toLowerCase();
        if (hay.includes(needle)) {
          out.push({
            kind: 'question',
            exam,
            number: qq.number,
            label: `Câu ${qq.number} · ${(qq.content || '').slice(0, 90)}`,
          });
        }
        if (out.length > 24) break;
      }
    }
    return out.slice(0, 24);
  }, [q, exams]);

  const go = (item) => {
    setOpen(false);
    setQ('');
    navigate(item.kind === 'exam' ? `exam/${item.exam.slug}` : `exam/${item.exam.slug}/${item.number}`);
  };

  return (
    <div ref={ref} className="relative w-full max-w-md">
      <div
        className="flex items-center gap-2 rounded-xl border px-3 py-1.5"
        style={{ background: 'var(--surface-2)', borderColor: 'var(--border)' }}
      >
        <IconSearch className="h-4 w-4 shrink-0" style={{ color: 'var(--muted)' }} />
        <input
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder="Tìm đề, câu hỏi, keyword…"
          className="w-full bg-transparent text-sm outline-none placeholder:opacity-60"
          style={{ color: 'var(--text)' }}
        />
        {q && (
          <button onClick={() => setQ('')} className="rounded p-0.5 hover:opacity-70" aria-label="Xoá tìm kiếm">
            <IconClose className="h-4 w-4" style={{ color: 'var(--muted)' }} />
          </button>
        )}
      </div>
      {open && q.trim().length >= 2 && (
        <div
          className="absolute z-40 mt-2 max-h-[60vh] w-full overflow-auto rounded-xl border p-1 shadow-xl"
          style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          {results.length === 0 && <p className="px-3 py-2 text-sm" style={{ color: 'var(--muted)' }}>Không tìm thấy kết quả.</p>}
          {results.map((r, i) => (
            <button
              key={i}
              onClick={() => go(r)}
              className="flex w-full items-start gap-2 rounded-lg px-2 py-2 text-left text-sm hover:bg-[var(--surface-2)]"
            >
              <span
                className="mt-0.5 shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-semibold uppercase"
                style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
              >
                {r.exam.group}
              </span>
              <span className="min-w-0">
                <span className="block truncate font-medium">{r.label}</span>
                <span className="block text-xs" style={{ color: 'var(--muted)' }}>
                  {r.exam.title}
                </span>
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function NavTab({ active, onClick, icon: Icon, children }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold"
      style={{
        background: active ? 'var(--accent-soft)' : 'transparent',
        color: active ? 'var(--accent)' : 'var(--muted)',
      }}
    >
      <Icon className="h-4 w-4" /> {children}
    </button>
  );
}

export default function Header({ exams, theme, toggleTheme, onOpenSidebar, imagesView }) {
  const [resetDone, setResetDone] = useState(false);
  return (
    <header
      className="sticky top-0 z-30 border-b backdrop-blur"
      style={{ background: 'color-mix(in srgb, var(--surface) 88%, transparent)', borderColor: 'var(--border)' }}
    >
      <div className="mx-auto flex h-16 max-w-[1500px] items-center gap-3 px-3 sm:px-5">
        <button
          onClick={onOpenSidebar}
          className="rounded-lg border p-2 lg:hidden"
          style={{ borderColor: 'var(--border)' }}
          aria-label="Mở danh sách đề"
        >
          <IconMenu className="h-5 w-5" />
        </button>

        <button onClick={() => navigate('')} className="flex items-center gap-2.5">
          <span
            className="grid h-9 w-9 place-items-center rounded-xl text-sm font-bold text-white"
            style={{ background: 'linear-gradient(135deg, var(--color-brand-500), var(--color-brand-700))' }}
          >
            S2
          </span>
          <span className="hidden text-left sm:block">
            <span className="block text-sm font-semibold leading-tight">SWE201C Study</span>
            <span className="block text-[11px] leading-tight" style={{ color: 'var(--muted)' }}>
              FE · PE — SP26
            </span>
          </span>
        </button>

        <nav
          className="hidden items-center gap-0.5 rounded-xl border p-0.5 md:flex"
          style={{ borderColor: 'var(--border)', background: 'var(--surface-2)' }}
        >
          <NavTab active={!imagesView} onClick={() => navigate('')} icon={IconBook}>
            Luyện trắc nghiệm
          </NavTab>
          <NavTab active={imagesView} onClick={() => navigate('images')} icon={IconZoom}>
            Ảnh đề
          </NavTab>
        </nav>

        <div className="ml-auto flex flex-1 items-center justify-end gap-2">
          <SearchBox exams={exams} />
          <button
            onClick={toggleTheme}
            className="rounded-xl border p-2 hover:bg-[var(--surface-2)]"
            style={{ borderColor: 'var(--border)' }}
            aria-label="Đổi giao diện sáng/tối"
            title="Dark mode"
          >
            {theme === 'dark' ? <IconSun className="h-5 w-5" /> : <IconMoon className="h-5 w-5" />}
          </button>
          <button
            onClick={() => {
              resetAllProgress();
              setResetDone(true);
              setTimeout(() => setResetDone(false), 1600);
              window.dispatchEvent(new Event('swe201c:reset'));
            }}
            className="hidden rounded-xl border px-2.5 py-2 text-xs font-medium hover:bg-[var(--surface-2)] sm:flex sm:items-center sm:gap-1.5"
            style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}
            title="Reset tiến độ đã xem đáp án"
          >
            <IconReset className="h-4 w-4" />
            {resetDone ? 'Đã reset' : 'Reset'}
          </button>
        </div>
      </div>

      <div className="flex gap-1 px-3 pb-2 md:hidden">
        {[
          { key: 'quiz', label: 'Luyện trắc nghiệm', active: !imagesView, to: '' },
          { key: 'images', label: 'Ảnh đề', active: imagesView, to: 'images' },
        ].map((t) => (
          <button
            key={t.key}
            onClick={() => navigate(t.to)}
            className="flex-1 rounded-lg border px-3 py-1.5 text-xs font-medium"
            style={{
              borderColor: 'var(--border)',
              background: t.active ? 'var(--accent)' : 'var(--surface)',
              color: t.active ? '#fff' : 'var(--text)',
            }}
          >
            {t.label}
          </button>
        ))}
      </div>
    </header>
  );
}
