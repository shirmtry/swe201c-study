import { useEffect, useState } from 'react';

const THEME_KEY = 'swe201c:theme';
const REVEAL_KEY = 'swe201c:revealed';

export function useHashRoute() {
  const read = () => window.location.hash.replace(/^#\/?/, '');
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const onChange = () => setRoute(read());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  const path = route.split('/').filter(Boolean);
  const imagesView = path[0] === 'images';
  const imagesSlug = imagesView ? path[1] : undefined;
  const [examSlug, question] = path[0] === 'exam' ? [path[1], path[2]] : [undefined, undefined];
  return {
    route,
    imagesView,
    imagesSlug,
    examSlug,
    question: question ? Number(question) : undefined,
    navigate,
  };
}

export function navigate(to) {
  window.location.hash = to ? `#/${to.replace(/^#?\/?/, '')}` : '#/';
}

export function useTheme() {
  const [theme, setTheme] = useState(() => localStorage.getItem(THEME_KEY) || 'light');
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.classList.toggle('light', theme !== 'dark');
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);
  return [theme, () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))];
}

function readRevealMap() {
  try {
    return JSON.parse(localStorage.getItem(REVEAL_KEY) || '{}');
  } catch {
    return {};
  }
}

export function useRevealed(slug) {
  const [map, setMap] = useState(readRevealMap);
  const set = (numbers) => {
    const next = { ...readRevealMap(), [slug]: [...new Set(numbers)] };
    localStorage.setItem(REVEAL_KEY, JSON.stringify(next));
    setMap(next);
  };
  const revealed = new Set(map[slug] || []);
  return {
    revealed,
    reveal(numbers) {
      const next = new Set(revealed);
      for (const n of [].concat(numbers)) next.add(n);
      set([...next]);
    },
    hide(numbers) {
      const next = new Set(revealed);
      for (const n of [].concat(numbers)) next.delete(n);
      set([...next]);
    },
    reset() {
      const next = { ...readRevealMap() };
      delete next[slug];
      localStorage.setItem(REVEAL_KEY, JSON.stringify(next));
      setMap(next);
    },
  };
}

export function resetAllProgress() {
  localStorage.removeItem(REVEAL_KEY);
}

export async function loadIndex() {
  const res = await fetch('data/index.json');
  if (!res.ok) throw new Error('Không tải được data/index.json');
  const json = await res.json();
  return json.exams || [];
}

export async function loadExam(slug) {
  const res = await fetch(`data/${slug}.json`);
  if (!res.ok) throw new Error(`Không tải được đề ${slug}`);
  return res.json();
}

export function useFetch(loader, deps) {
  const [state, setState] = useState({ loading: true, error: null, data: null });
  useEffect(() => {
    let alive = true;
    setState({ loading: true, error: null, data: null });
    loader()
      .then((data) => alive && setState({ loading: false, error: null, data }))
      .catch((error) => alive && setState({ loading: false, error, data: null }));
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return state;
}
