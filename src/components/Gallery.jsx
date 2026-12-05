import { useEffect, useMemo, useState } from 'react';
import { navigate } from '../lib/store.js';
import { IconBook, IconChevronLeft, IconChevronRight, IconClose, IconZoom } from './Icons.jsx';

function Lightbox({ items, start, onClose }) {
  const [i, setI] = useState(start);
  const [zoom, setZoom] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') setI((v) => Math.min(items.length - 1, v + 1));
      else if (e.key === 'ArrowLeft') setI((v) => Math.max(0, v - 1));
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [items.length, onClose]);

  const item = items[i];

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-black/85 p-3 backdrop-blur-sm">
      <div className="mb-2 flex items-center justify-between gap-2 text-white">
        <span className="text-xs opacity-80">{item.label}</span>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setZoom((z) => !z)}
            className="rounded-lg border border-white/25 px-2 py-1 text-xs hover:bg-white/10"
          >
            {zoom ? 'Thu nhỏ' : 'Phóng to'}
          </button>
          <button onClick={onClose} className="rounded-lg border border-white/25 p-1 hover:bg-white/10" aria-label="Đóng">
            <IconClose className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="flex min-h-0 flex-1 items-center justify-center overflow-auto">
        <img
          src={item.src}
          alt={item.label}
          onClick={() => setZoom((z) => !z)}
          className={`rounded-lg bg-white ${zoom ? 'max-w-none cursor-zoom-out' : 'max-h-full w-auto cursor-zoom-in'}`}
        />
      </div>

      <div className="mt-2 flex items-center justify-between text-white">
        <button
          disabled={i === 0}
          onClick={() => setI((v) => Math.max(0, v - 1))}
          className="flex items-center gap-1 rounded-lg border border-white/25 px-2 py-1.5 text-xs disabled:opacity-30 hover:bg-white/10"
        >
          <IconChevronLeft className="h-3.5 w-3.5" /> Trang trước
        </button>
        <span className="text-[11px] opacity-80 tabular-nums">
          {i + 1}/{items.length}
        </span>
        <button
          disabled={i === items.length - 1}
          onClick={() => setI((v) => Math.min(items.length - 1, v + 1))}
          className="flex items-center gap-1 rounded-lg border border-white/25 px-2 py-1.5 text-xs disabled:opacity-30 hover:bg-white/10"
        >
          Trang sau <IconChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

function ExamImages({ exam }) {
  const [open, setOpen] = useState(null);
  const items = useMemo(
    () =>
      (exam.images || []).map((src, idx) => ({
        src,
        label: `${exam.title} — trang ${idx + 1}/${exam.images.length}`,
      })),
    [exam],
  );

  return (
    <section className="card p-4">
      <div className="flex flex-wrap items-center gap-2">
        <span
          className="rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase"
          style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
        >
          {exam.group}
        </span>
        <h2 className="text-sm font-semibold">{exam.title}</h2>
        <span className="text-[11px]" style={{ color: 'var(--muted)' }}>
          {items.length} ảnh · {exam.subtitle}
        </span>
        <button
          onClick={() => navigate(`exam/${exam.slug}`)}
          className="ml-auto flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-medium hover:bg-[var(--surface-2)]"
          style={{ borderColor: 'var(--border)' }}
        >
          <IconBook className="h-3.5 w-3.5" /> Luyện trắc nghiệm
        </button>
      </div>

      {items.length ? (
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4 xl:grid-cols-6">
          {items.map((img, idx) => (
            <button
              key={img.src}
              onClick={() => setOpen(idx)}
              className="group relative overflow-hidden rounded-lg border"
              style={{ borderColor: 'var(--border)' }}
              title="Bấm để xem ảnh gốc"
            >
              <img
                src={img.src}
                alt={`${exam.title} trang ${idx + 1}`}
                className="h-28 w-full object-cover object-top opacity-90 transition group-hover:opacity-100"
                decoding="async"
              />
              <span
                className="absolute inset-x-0 bottom-0 flex items-center gap-1 px-1.5 py-0.5 text-[10px] font-medium text-white"
                style={{ background: 'rgba(15,23,42,0.7)' }}
              >
                <IconZoom className="h-3 w-3" /> Trang {idx + 1}
              </span>
            </button>
          ))}
        </div>
      ) : (
        <p className="mt-3 text-[12px]" style={{ color: 'var(--muted)' }}>
          Đề này không có ảnh gốc.
        </p>
      )}

      {open !== null ? <Lightbox items={items} start={open} onClose={() => setOpen(null)} /> : null}
    </section>
  );
}

export default function Gallery({ exams, slug }) {
  const list = useMemo(() => (slug ? exams.filter((e) => e.slug === slug) : exams), [exams, slug]);
  const total = list.reduce((s, e) => s + (e.images?.length || 0), 0);

  return (
    <div className="mx-auto max-w-[1500px] px-3 py-4 sm:px-4">
      <div className="card mb-4 p-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em]" style={{ color: 'var(--accent)' }}>
          SWE201C · SP26
        </p>
        <h1 className="mt-1 text-xl font-bold">Ảnh đề gốc</h1>
        <p className="mt-1 max-w-2xl text-[13px] leading-relaxed" style={{ color: 'var(--muted)' }}>
          Toàn bộ ảnh đề nằm ở đây để xem lại. Tab luyện trắc nghiệm chỉ dùng nội dung đề + đáp án, không còn ảnh —
          bấm “Luyện trắc nghiệm” để chuyển tab.
        </p>
        <div className="mt-3 flex flex-wrap gap-2 text-xs">
          {[`${list.length} đề`, `${total} ảnh`].map((s) => (
            <span
              key={s}
              className="rounded-lg border px-2.5 py-1 font-medium"
              style={{ borderColor: 'var(--border)', background: 'var(--surface-2)' }}
            >
              {s}
            </span>
          ))}
          {slug ? (
            <button
              onClick={() => navigate('images')}
              className="rounded-lg border px-2.5 py-1 font-medium hover:bg-[var(--surface-2)]"
              style={{ borderColor: 'var(--border)' }}
            >
              Xem tất cả đề
            </button>
          ) : null}
        </div>
      </div>

      <div className="space-y-3">
        {list.map((exam) => (
          <ExamImages key={exam.slug} exam={exam} />
        ))}
      </div>
    </div>
  );
}
