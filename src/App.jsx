import { useEffect, useMemo, useState } from 'react';
import Header from './components/Header.jsx';
import Sidebar from './components/Sidebar.jsx';
import Home from './components/Home.jsx';
import ExamView from './components/ExamView.jsx';
import Gallery from './components/Gallery.jsx';
import { IconClose, IconSpark } from './components/Icons.jsx';
import { loadExam, loadIndex, navigate, useHashRoute, useTheme } from './lib/store.js';

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const { examSlug, question, imagesView, imagesSlug } = useHashRoute();
  const [list, setList] = useState(null);
  const [exams, setExams] = useState([]);
  const [error, setError] = useState(null);
  const [drawer, setDrawer] = useState(false);
  const [loadingExam, setLoadingExam] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const index = await loadIndex();
        setList(index);
        const loaded = await Promise.all(index.map((e) => loadExam(e.slug).catch(() => null)));
        setExams(loaded.filter(Boolean));
      } catch (e) {
        setError(e.message);
      }
    })();
  }, []);

  useEffect(() => {
    setDrawer(false);
  }, [examSlug, imagesSlug]);

  useEffect(() => {
    if (!examSlug && !imagesView && window.location.hash === '') navigate('');
  }, [examSlug, imagesView]);

  const active = useMemo(() => exams.find((e) => e.slug === examSlug) || null, [exams, examSlug]);
  const activeIndex = useMemo(() => exams.findIndex((e) => e.slug === examSlug), [exams, examSlug]);
  const prev = activeIndex > 0 ? exams[activeIndex - 1] : null;
  const next = activeIndex >= 0 && activeIndex < exams.length - 1 ? exams[activeIndex + 1] : null;
  const sidebarActive = imagesView ? imagesSlug : examSlug;

  useEffect(() => {
    if (imagesView) {
      const exam = exams.find((e) => e.slug === imagesSlug);
      document.title = exam ? `Ảnh đề ${exam.title} — SWE201C Study` : 'Ảnh đề — SWE201C Study';
    } else {
      document.title = active ? `${active.title} — SWE201C Study` : 'SWE201C Study — FE / PE';
    }
  }, [active, exams, imagesSlug, imagesView]);

  useEffect(() => {
    setLoadingExam(Boolean(examSlug) && !active && Boolean(exams.length));
  }, [examSlug, active, exams.length]);

  if (error) {
    return (
      <div className="grid min-h-screen place-items-center p-6">
        <div className="card max-w-md p-6 text-sm">
          <p className="font-semibold">Không tải được dữ liệu</p>
          <p className="mt-1" style={{ color: 'var(--muted)' }}>
            {error}
          </p>
          <p className="mt-3 text-xs" style={{ color: 'var(--muted)' }}>
            Chạy <code>npm run sync-data</code> để tạo <code>public/data</code>.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen flex-col" style={{ background: 'var(--bg)' }}>
      <Header
        exams={exams}
        theme={theme}
        toggleTheme={toggleTheme}
        imagesView={imagesView}
        onOpenSidebar={() => setDrawer(true)}
      />

      <div className="flex min-h-0 flex-1">
        <aside
          className="hidden w-[268px] shrink-0 border-r lg:block"
          style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <Sidebar exams={exams} activeSlug={sidebarActive} />
        </aside>

        {drawer && (
          <div className="fixed inset-0 z-40 flex lg:hidden">
            <div className="absolute inset-0 bg-black/40" onClick={() => setDrawer(false)} />
            <aside
              className="relative h-full w-[280px] border-r shadow-2xl"
              style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              <div className="flex items-center justify-between border-b px-3 py-2.5" style={{ borderColor: 'var(--border)' }}>
                <span className="text-sm font-semibold">Danh sách đề</span>
                <button onClick={() => setDrawer(false)} className="rounded-lg border p-1" style={{ borderColor: 'var(--border)' }}>
                  <IconClose className="h-4 w-4" />
                </button>
              </div>
              <Sidebar exams={exams} activeSlug={sidebarActive} onPick={() => setDrawer(false)} />
            </aside>
          </div>
        )}

        <main className="min-h-0 min-w-0 flex-1 overflow-y-auto scroll-area">
          {!list && (
            <div className="grid h-full place-items-center">
              <p className="flex items-center gap-2 text-sm" style={{ color: 'var(--muted)' }}>
                <IconSpark className="h-4 w-4 animate-pulse" /> Đang tải dữ liệu đề…
              </p>
            </div>
          )}
          {list && imagesView && <Gallery exams={exams} slug={imagesSlug} />}
          {list && !imagesView && !examSlug && <Home exams={exams} />}
          {!imagesView && examSlug && active && (
            <ExamView exam={active} prev={prev} next={next} focusNumber={question} />
          )}
          {!imagesView && examSlug && !active && loadingExam && (
            <div className="grid h-full place-items-center">
              <p className="text-sm" style={{ color: 'var(--muted)' }}>
                Đang tải đề…
              </p>
            </div>
          )}
          {!imagesView && examSlug && !active && !loadingExam && (
            <div className="grid h-full place-items-center p-6">
              <p className="text-sm" style={{ color: 'var(--muted)' }}>
                Không tìm thấy đề “{examSlug}”.{' '}
                <button onClick={() => navigate('')} className="underline" style={{ color: 'var(--accent)' }}>
                  Về trang chủ
                </button>
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
