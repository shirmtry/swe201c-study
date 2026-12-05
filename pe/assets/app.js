/* SWE201C · PE — standalone study page (B5 / NO1 / NO2 only). */
(() => {
  'use strict';

  const KEY_THEME = 'swe201c-pe:theme';
  const KEY_HIDE = 'swe201c-pe:hide-exam';

  const state = {
    index: null,
    papers: new Map(),
    hideExam: localStorage.getItem(KEY_HIDE) === '1',
    theme: localStorage.getItem(KEY_THEME) || (window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'),
  };

  const app = document.getElementById('app');
  const tabs = document.getElementById('paper-tabs');
  const toggleExamBtn = document.getElementById('toggle-exam');
  const toggleExamLabel = document.getElementById('toggle-exam-label');
  const toggleThemeBtn = document.getElementById('toggle-theme');
  const lightbox = document.getElementById('lightbox');
  const lightboxBody = document.getElementById('lightbox-body');
  const lightboxTitle = document.getElementById('lightbox-title');
  const toast = document.getElementById('toast');

  let renderToken = 0;
  let toastTimer = 0;

  /* ---------------- helpers ---------------- */

  const escapeHtml = (value) =>
    String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  const md = (text) => {
    const source = String(text ?? '');
    if (!window.marked) return `<p>${escapeHtml(source)}</p>`;
    try {
      return window.marked.parse(source);
    } catch {
      return `<p>${escapeHtml(source)}</p>`;
    }
  };

  const paragraphs = (text) =>
    String(text ?? '')
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean)
      .map((p) => `<p>${escapeHtml(p).replace(/\n/g, '<br />')}</p>`)
      .join('');

  const formatPoints = (value) => {
    const n = Number(value);
    if (!Number.isFinite(n)) return '';
    return `${Number.isInteger(n) ? n : n.toFixed(1)} điểm`;
  };

  function toastMessage(message) {
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('show'), 1800);
  }

  function currentRoute() {
    const raw = window.location.hash.replace(/^#\/?/, '');
    return raw.split('/').filter(Boolean);
  }

  function applyTheme() {
    document.documentElement.classList.toggle('dark', state.theme === 'dark');
    document.documentElement.classList.toggle('light', state.theme !== 'dark');
    toggleThemeBtn.setAttribute('aria-label', state.theme === 'dark' ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối');
    initMermaid();
  }

  function applyExamVisibility() {
    document.body.classList.toggle('hide-exam', state.hideExam);
    toggleExamBtn.setAttribute('aria-pressed', state.hideExam ? 'true' : 'false');
    toggleExamLabel.textContent = state.hideExam ? 'Hiện đề' : 'Ẩn đề';
  }

  function initMermaid() {
    if (!window.mermaid) return;
    try {
      window.mermaid.initialize({
        startOnLoad: false,
        theme: state.theme === 'dark' ? 'dark' : 'neutral',
        securityLevel: 'loose',
        fontFamily: 'Inter, sans-serif',
        flowchart: { htmlLabels: true, curve: 'basis' },
      });
    } catch {
      /* mermaid is optional: keep the source block visible instead */
    }
  }

  async function renderMermaid(scope, token) {
    if (!window.mermaid) return;
    const hosts = [...scope.querySelectorAll('[data-mermaid]')];
    for (let i = 0; i < hosts.length; i += 1) {
      const host = hosts[i];
      const code = (host.dataset.diagram || '').trim();
      if (!code) continue;
      const id = `mmd-${token}-${i}-${Math.random().toString(36).slice(2, 7)}`;
      try {
        const { svg } = await window.mermaid.render(id, code);
        if (token !== renderToken) return;
        host.innerHTML = svg;
        host.classList.add('rendered');
      } catch {
        if (token !== renderToken) return;
        host.classList.add('mermaid-failed');
        host.textContent = code;
        /* leave the source visible when a diagram cannot be rendered */
      }
    }
  }

  function fetchJson(url) {
    return fetch(url, { cache: 'no-cache' }).then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status} — ${url}`);
      return res.json();
    });
  }

  /* ---------------- top navigation ---------------- */

  function renderTabs(activeSlug) {
    const items = [
      { slug: null, label: 'Tất cả' },
      ...(state.index?.papers || []).map((p) => ({ slug: p.slug, label: p.slug.toUpperCase() })),
    ];
    tabs.innerHTML = items
      .map((item) => {
        const href = item.slug ? `#/${item.slug}` : '#/';
        const active = item.slug === activeSlug;
        return `<a class="tab${active ? ' active' : ''}" href="${href}"${active ? ' aria-current="page"' : ''}>${escapeHtml(
          item.label,
        )}</a>`;
      })
      .join('');
  }

  /* ---------------- home ---------------- */

  function renderHome() {
    renderTabs(null);
    toggleExamBtn.hidden = true;

    const papers = state.index?.papers || [];
    const cards = papers
      .map(
        (paper) => `
        <a class="paper-card" href="#/${encodeURIComponent(paper.slug)}">
          <div class="card-top">
            <span class="badge-big">${escapeHtml(paper.slug.toUpperCase())}</span>
            <div>
              <h3>${escapeHtml(paper.title)}</h3>
              <p class="sub">${escapeHtml(paper.subtitle || '')}</p>
            </div>
          </div>
          <div class="chips">
            <span class="chip"><b>${paper.totalQuestions}</b> câu</span>
            <span class="chip"><b>${formatPoints(paper.totalPoints)}</b></span>
            <span class="chip">Hướng dẫn VI + bài làm EN</span>
          </div>
          <div class="card-foot">
            Mở đề &amp; bài làm <span class="arrow">→</span>
          </div>
        </a>`,
      )
      .join('');

    app.innerHTML = `
      <section class="hero">
        <p class="eyebrow">SWE201C · Practical Exam</p>
        <h1>Bài làm <span>PE</span> — hướng dẫn Việt, bài giải Anh</h1>
        <p class="lead">
          Chỉ gồm 3 đề thực hành: <strong>B5</strong>, <strong>NO1</strong> và <strong>NO2</strong>.
          Mỗi câu hiển thị đề ở bên trái và bài làm ở bên phải; bấm <strong>Ẩn đề</strong> để đọc bài làm
          trên toàn bộ chiều rộng. Dưới mỗi câu có thêm <strong>hướng dẫn làm &amp; suy luận bằng tiếng Việt</strong>;
          phần bài làm giữ nguyên tiếng Anh.
        </p>
        <div class="hero-chips">
          <span class="chip accent">${papers.length} đề PE</span>
          <span class="chip"><b>${papers.reduce((sum, p) => sum + (p.totalQuestions || 0), 0)}</b> câu hỏi</span>
          <span class="chip"><b>${papers.reduce((sum, p) => sum + (Number(p.totalPoints) || 0), 0)}</b> điểm</span>
          <span class="chip">Hướng dẫn tiếng Việt</span>
          <span class="chip">Không gồm FE</span>
        </div>
      </section>

      <div class="grid-cards">${cards}</div>

      <div class="note">
        <span aria-hidden="true">ℹ️</span>
        <p style="margin:0">
          <strong>Bài làm PE do AI đề xuất</strong> — ngắn gọn, bám sát case study. Mỗi câu có thêm
          <strong>hướng dẫn &amp; suy luận tiếng Việt</strong> để bạn tự viết trước, rồi mới đối chiếu với
          bài làm tiếng Anh. Hãy kiểm tra lại với slide môn học trước khi nộp. Phần <em>đề</em> có thể ẩn/hiện bất cứ lúc nào.
        </p>
      </div>
    `;
  }

  /* ---------------- paper view ---------------- */

  function renderPaper(paper, token) {
    renderTabs(paper.slug);
    toggleExamBtn.hidden = false;

    const chips = [
      `<span class="chip"><b>${paper.questions.length}</b> câu</span>`,
      paper.totalPoints ? `<span class="chip"><b>${formatPoints(paper.totalPoints)}</b></span>` : '',
      paper.source ? `<span class="chip">${escapeHtml(paper.source)}</span>` : '',
      `<span class="chip guide-chip">Hướng dẫn tiếng Việt</span>`,
      `<span class="chip accent">PE · ${escapeHtml(paper.slug.toUpperCase())}</span>`,
    ]
      .filter(Boolean)
      .join('');

    const questions = paper.questions
      .map((q, index) => {
        const diagram = q.diagram
          ? `
            <details class="diagram" open>
              <summary>Sơ đồ minh hoạ</summary>
              <div class="mermaid" data-mermaid data-diagram="${escapeHtml(q.diagram)}"></div>
            </details>`
          : '';

        const guide = q.guide
          ? `
            <details class="guide" open>
              <summary>
                <span class="guide-dot" aria-hidden="true"></span>
                Hướng dẫn làm &amp; suy luận
                <span class="guide-tag">Tiếng Việt</span>
              </summary>
              <div class="guide-body">
                ${
                  q.guide.reasoning
                    ? `<section class="guide-block">
                        <h4>Trích xuất suy luận</h4>
                        <div class="md">${md(q.guide.reasoning)}</div>
                      </section>`
                    : ''
                }
                ${
                  q.guide.steps
                    ? `<section class="guide-block">
                        <h4>Các bước làm</h4>
                        <div class="md">${md(q.guide.steps)}</div>
                      </section>`
                    : ''
                }
                ${
                  q.guide.tips
                    ? `<section class="guide-block guide-tips">
                        <h4>Mẹo ăn điểm</h4>
                        <div class="md">${md(q.guide.tips)}</div>
                      </section>`
                    : ''
                }
              </div>
            </details>`
          : '';

        return `
          <section class="qa" id="q-${q.number}" data-question="${q.number}">
            <div class="qa-head">
              <span class="num">Câu ${q.number}</span>
              ${q.points ? `<span class="points">${escapeHtml(formatPoints(q.points))}</span>` : ''}
              <div class="qa-actions">
                <button type="button" class="mini" data-toggle-exam="${q.number}">Ẩn đề</button>
                <button type="button" class="mini" data-copy="${q.number}">Copy bài làm</button>
              </div>
            </div>
            <div class="qa-grid">
              <article class="panel exam-panel">
                <div class="panel-label">Đề</div>
                <div class="md">${md(q.content)}</div>
                ${q.notes ? `<p class="chip" style="margin-top:14px">${escapeHtml(q.notes)}</p>` : ''}
              </article>
              <article class="panel answer-panel">
                <div class="panel-label">Bài làm · English</div>
                <div class="md">${q.answer ? md(q.answer) : '<p><em>Chưa có bài làm cho câu này.</em></p>'}</div>
                ${diagram}
              </article>
            </div>
            ${guide}
          </section>`;
      })
      .join('');

    const papers = state.index?.papers || [];
    const position = papers.findIndex((p) => p.slug === paper.slug);
    const prev = position > 0 ? papers[position - 1] : null;
    const next = position >= 0 && position < papers.length - 1 ? papers[position + 1] : null;

    app.innerHTML = `
      <section class="paper-head">
        <div>
          <span class="badge">PE · PRACTICAL EXAM</span>
          <h1>${escapeHtml(paper.title)}</h1>
          <p class="sub">${escapeHtml(paper.subtitle || '')}</p>
          <div class="chips">${chips}</div>
        </div>
        <div class="head-actions">
          ${
            paper.images?.length
              ? `<button type="button" class="btn" data-images="${escapeHtml(paper.slug)}">Ảnh đề (${paper.images.length})</button>`
              : ''
          }
          <button type="button" class="btn" data-print>In / PDF</button>
          <a class="btn" href="#/">← Danh sách</a>
        </div>
      </section>

      <div class="toolbar">
        <span class="panel-label" style="margin:0">Chế độ xem</span>
        <div class="seg" role="group" aria-label="Chế độ xem đề và bài làm">
          <button type="button" data-view="both" class="${state.hideExam ? '' : 'active'}">Đề + bài làm</button>
          <button type="button" data-view="answers" class="${state.hideExam ? 'active' : ''}">Chỉ bài làm</button>
        </div>
        <span class="count">${paper.questions.length} câu · ${formatPoints(paper.totalPoints)}</span>
      </div>

      ${
        paper.caseStudy
          ? `<details class="case-study" open>
              <summary><span class="case-dot"></span> Case study <span class="tag">Bối cảnh đề bài</span></summary>
              <div class="case-body">${paragraphs(paper.caseStudy)}</div>
            </details>`
          : ''
      }

      <div class="qa-list">${questions}</div>

      <div class="pager">
        ${
          prev
            ? `<a class="btn" href="#/${encodeURIComponent(prev.slug)}">← ${escapeHtml(prev.slug.toUpperCase())}</a>`
            : '<span></span>'
        }
        <span class="spacer"></span>
        ${
          next
            ? `<a class="btn btn-primary" href="#/${encodeURIComponent(next.slug)}">${escapeHtml(next.slug.toUpperCase())} →</a>`
            : '<a class="btn btn-primary" href="#/">Về danh sách</a>'
        }
      </div>

      <p class="foot-note">SWE201C · PE — bài làm AI đề xuất, dùng để ôn tập. Đề gốc xem ở nút “Ảnh đề”.</p>
    `;

    void renderMermaid(app, token);
  }

  /* ---------------- routing ---------------- */

  function render() {
    const token = ++renderToken;
    const [slug] = currentRoute();
    if (!slug) {
      renderHome();
      window.scrollTo({ top: 0 });
      return;
    }

    const paper = state.papers.get(slug);
    if (!paper) {
      window.location.hash = '#/';
      return;
    }
    renderPaper(paper, token);
    window.scrollTo({ top: 0 });
  }

  /* ---------------- events ---------------- */

  toggleThemeBtn.addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem(KEY_THEME, state.theme);
    applyTheme();
    const scrollY = window.scrollY;
    render();
    window.scrollTo({ top: scrollY });
  });

  toggleExamBtn.addEventListener('click', () => {
    state.hideExam = !state.hideExam;
    localStorage.setItem(KEY_HIDE, state.hideExam ? '1' : '0');
    applyExamVisibility();
    document.querySelectorAll('[data-view]').forEach((btn) => {
      btn.classList.toggle('active', (btn.dataset.view === 'answers') === state.hideExam);
    });
  });

  app.addEventListener('click', (event) => {
    const toggle = event.target.closest('[data-toggle-exam]');
    if (toggle) {
      const section = toggle.closest('.qa');
      const off = section.classList.toggle('exam-off');
      toggle.textContent = off ? 'Hiện đề' : 'Ẩn đề';
      return;
    }

    const copy = event.target.closest('[data-copy]');
    if (copy) {
      const number = Number(copy.dataset.copy);
      const paper = state.papers.get(currentRoute()[0]);
      const question = paper?.questions.find((q) => Number(q.number) === number);
      if (!question) return;
      const text = [
        `Câu ${question.number}${question.points ? ` (${formatPoints(question.points)})` : ''}`,
        '',
        question.content || '',
        '',
        '--- BÀI LÀM ---',
        '',
        question.answer || '',
        question.diagram ? `\n\n${question.diagram}` : '',
      ].join('\n');
      copyText(text);
      toastMessage(`Đã copy bài làm câu ${question.number}`);
      return;
    }

    const view = event.target.closest('[data-view]');
    if (view) {
      state.hideExam = view.dataset.view === 'answers';
      localStorage.setItem(KEY_HIDE, state.hideExam ? '1' : '0');
      applyExamVisibility();
      document.querySelectorAll('[data-view]').forEach((btn) => {
        btn.classList.toggle('active', (btn.dataset.view === 'answers') === state.hideExam);
      });
      return;
    }

    const images = event.target.closest('[data-images]');
    if (images) {
      openImages(images.dataset.images);
      return;
    }

    if (event.target.closest('[data-print]')) {
      window.print();
    }
  });

  lightbox.addEventListener('click', (event) => {
    if (event.target.closest('[data-close]')) closeImages();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeImages();
  });

  function copyText(text) {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand('copy');
    } catch {
      /* ignore */
    }
    area.remove();
  }

  /* ---------------- image lightbox ---------------- */

  function openImages(slug) {
    const paper = state.papers.get(slug);
    if (!paper?.images?.length) return;
    lightboxTitle.textContent = `Ảnh đề gốc — ${paper.slug.toUpperCase()}`;
    lightboxBody.innerHTML = paper.images
      .map(
        (src, index) =>
          `<img src="${escapeHtml(src)}" alt="Ảnh đề ${escapeHtml(paper.slug.toUpperCase())} — trang ${index + 1}" loading="lazy" />`,
      )
      .join('');
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lightbox.querySelector('[data-close]')?.focus();
  }

  function closeImages() {
    if (lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
    lightboxBody.innerHTML = '';
  }

  /* ---------------- boot ---------------- */

  async function boot() {
    applyTheme();
    applyExamVisibility();

    // Embedded data (assets/data.js) lets the page work from file:// too.
    if (window.__PE_DATA__?.index) {
      state.index = window.__PE_DATA__.index;
      for (const [slug, paper] of Object.entries(window.__PE_DATA__.papers || {})) {
        state.papers.set(slug, paper);
      }
      render();
      return;
    }

    try {
      const index = await fetchJson('data/index.json');
      state.index = index;
      const papers = await Promise.all(
        (index.papers || []).map((meta) =>
          fetchJson(`data/${encodeURIComponent(meta.slug)}.json`).then((paper) => [meta.slug, paper]),
        ),
      );
      for (const [slug, paper] of papers) state.papers.set(slug, paper);
      render();
    } catch (error) {
      app.innerHTML = `
        <div class="hero">
          <p class="eyebrow">Lỗi tải dữ liệu</p>
          <h1>Không mở được bài PE</h1>
          <p class="lead">${escapeHtml(error?.message || String(error))}</p>
          <p class="lead">
            Nếu bạn đang mở trực tiếp file <code>index.html</code> bằng <code>file://</code>, hãy chạy một
            static server (ví dụ <code>npx serve pe</code>) hoặc dùng link đã deploy.
          </p>
        </div>`;
    }
  }

  window.addEventListener('hashchange', render);
  window.addEventListener('storage', (event) => {
    if (event.key === KEY_THEME && event.newValue) {
      state.theme = event.newValue === 'dark' ? 'dark' : 'light';
      applyTheme();
      render();
    }
    if (event.key === KEY_HIDE) {
      state.hideExam = event.newValue === '1';
      applyExamVisibility();
    }
  });

  boot();
})();
