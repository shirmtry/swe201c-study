/* SWE201C · PE Typing — standalone typing practice for B5 / NO1 / NO2. */
(() => {
  'use strict';

  const KEY_THEME = 'swe201c-typing:theme';
  const KEY_BEST = 'swe201c-typing:best:';
  const COUNTDOWN_SECONDS = 5;

  const state = {
    index: null,
    papers: new Map(),
    theme:
      localStorage.getItem(KEY_THEME) ||
      (window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'),
    attempt: null,
  };

  const app = document.getElementById('app');
  const crumbs = document.getElementById('crumbs');
  const toggleThemeBtn = document.getElementById('toggle-theme');
  const countdown = document.getElementById('countdown');
  const countdownNumber = document.getElementById('countdown-number');
  const countdownSeconds = document.getElementById('countdown-seconds');
  const countdownCard = countdown.querySelector('.countdown-card');
  const toast = document.getElementById('toast');

  let toastTimer = 0;

  /* ---------------- helpers ---------------- */

  const escapeHtml = (value) =>
    String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  const formatNumber = (value) => new Intl.NumberFormat('vi-VN').format(Math.round(Number(value) || 0));

  const formatPoints = (value) => {
    const n = Number(value);
    if (!Number.isFinite(n)) return '';
    return `${Number.isInteger(n) ? n : n.toFixed(1)} điểm`;
  };

  const formatDuration = (seconds) => {
    const total = Math.max(0, Math.round(seconds));
    const minutes = Math.floor(total / 60);
    const rest = total % 60;
    if (!minutes) return `${rest}s`;
    return `${minutes}m ${String(rest).padStart(2, '0')}s`;
  };

  const normalizeComparable = (value) => String(value ?? '').replace(/\s+/g, ' ').trim();

  function editDistance(a, b) {
    if (!a.length) return b.length;
    if (!b.length) return a.length;

    let prev = new Uint32Array(b.length + 1);
    let cur = new Uint32Array(b.length + 1);

    for (let j = 0; j <= b.length; j += 1) prev[j] = j;

    for (let i = 1; i <= a.length; i += 1) {
      cur[0] = i;
      for (let j = 1; j <= b.length; j += 1) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        cur[j] = Math.min(cur[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
      }
      const swap = prev;
      prev = cur;
      cur = swap;
    }

    return prev[b.length];
  }

  function computeStats(target, typed, elapsedSeconds) {
    const cleanTarget = normalizeComparable(target);
    const cleanTyped = normalizeComparable(typed);
    // Accuracy only judges the part the learner has already typed, so a correct
    // prefix reads as ~100% while the completion bar shows progress separately.
    const comparableTarget = cleanTarget.slice(0, cleanTyped.length);
    const distance = editDistance(comparableTarget, cleanTyped);
    const seconds = Math.max(1, elapsedSeconds || 1);
    const correct = Math.max(0, cleanTyped.length - distance);
    const accuracy = cleanTyped.length ? Math.max(0, 1 - distance / cleanTyped.length) * 100 : 0;
    const completion = cleanTarget.length
      ? Math.min(100, (cleanTyped.length / cleanTarget.length) * 100)
      : 0;
    const wpm = correct / 5 / (seconds / 60);
    const cpm = correct / (seconds / 60);

    return {
      accuracy,
      completion,
      correct,
      errors: distance,
      wpm,
      cpm,
      seconds,
      typedLength: cleanTyped.length,
      targetLength: cleanTarget.length,
    };
  }

  function gradeFor(stats) {
    if (stats.completion < 99) return { label: 'Chưa gõ hết', className: 'bad' };
    if (stats.accuracy >= 98) return { label: 'Xuất sắc', className: '' };
    if (stats.accuracy >= 90) return { label: 'Tốt', className: '' };
    if (stats.accuracy >= 70) return { label: 'Cần cố gắng', className: 'warn' };
    return { label: 'Luyện thêm', className: 'bad' };
  }

  function currentRoute() {
    const raw = window.location.hash.replace(/^#\/?/, '');
    return raw.split('/').filter(Boolean);
  }

  function toastMessage(message) {
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('show'), 1800);
  }

  function bestKey(slug, number) {
    return `${KEY_BEST}${slug}:${number}`;
  }

  function getBest(slug, number) {
    try {
      const raw = localStorage.getItem(bestKey(slug, number));
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function saveBest(slug, number, stats) {
    const old = getBest(slug, number);
    // Only a finished attempt can become a personal best; a perfect but
    // half-typed run should not outrank a complete one.
    if (!stats.typedLength || stats.completion < 99) return { best: old, isNew: false };

    const next = {
      accuracy: Number(stats.accuracy.toFixed(2)),
      wpm: Number(stats.wpm.toFixed(1)),
      cpm: Number(stats.cpm.toFixed(1)),
      completion: Number(stats.completion.toFixed(2)),
      at: Date.now(),
    };
    const isBetter =
      !old ||
      next.accuracy > old.accuracy ||
      (next.accuracy === old.accuracy && next.wpm > old.wpm);
    if (isBetter) {
      try {
        localStorage.setItem(bestKey(slug, number), JSON.stringify(next));
      } catch {
        /* storage may be unavailable: the score still shows for this attempt */
      }
      return { best: next, isNew: true };
    }
    return { best: old, isNew: false };
  }

  function applyTheme() {
    document.documentElement.classList.toggle('dark', state.theme === 'dark');
    document.documentElement.classList.toggle('light', state.theme !== 'dark');
    toggleThemeBtn.setAttribute(
      'aria-label',
      state.theme === 'dark' ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối',
    );
  }

  /* ---------------- top navigation ---------------- */

  function renderCrumbs(paper, exercise) {
    const items = [{ label: 'Trang chủ', href: '#/' }];
    if (paper) {
      items.push({
        label: paper.slug.toUpperCase(),
        href: `#/${encodeURIComponent(paper.slug)}`,
        active: !exercise,
      });
    }
    if (paper && exercise) {
      items.push({
        label: `Câu ${exercise.number}`,
        href: `#/${encodeURIComponent(paper.slug)}/${exercise.number}`,
        active: true,
      });
    }

    crumbs.innerHTML = items
      .map((item, index) => {
        const sep = index ? '<span class="crumb-sep" aria-hidden="true">/</span>' : '';
        return `${sep}<a class="crumb${item.active ? ' active' : ''}" href="${item.href}"${
          item.active ? ' aria-current="page"' : ''
        }>${escapeHtml(item.label)}</a>`;
      })
      .join('');
  }

  /* ---------------- home ---------------- */

  function renderHome() {
    renderCrumbs(null);
    const papers = state.index?.papers || [];
    const totalExercises = papers.reduce((sum, p) => sum + (p.totalExercises || 0), 0);
    const totalWords = papers.reduce((sum, p) => sum + (p.totalWords || 0), 0);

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
            <span class="chip"><b>${paper.totalExercises}</b> bài</span>
            <span class="chip"><b>${formatNumber(paper.totalWords)}</b> từ</span>
            <span class="chip"><b>${formatPoints(paper.totalPoints)}</b></span>
          </div>
          <div class="card-foot">
            Vào luyện gõ <span class="arrow">→</span>
          </div>
        </a>`,
      )
      .join('');

    app.innerHTML = `
      <section class="hero">
        <p class="eyebrow">SWE201C · PE Typing</p>
        <h1>Nhìn đáp án. Gõ lại. <span>Đo tốc độ.</span></h1>
        <p class="lead">
          Luyện gõ chính xác 3 đề PE: <strong>B5</strong>, <strong>NO1</strong> và <strong>NO2</strong>.
          Chọn một câu, nhìn đáp án tiếng Anh ở bên trái và gõ lại ở bên phải. Khi gõ xong,
          nhấn <kbd>Enter</kbd> — hệ thống đếm ngược <strong>5 giây</strong> rồi chấm
          <strong>% chính xác</strong>, <strong>WPM</strong> và <strong>CPM</strong>.
        </p>
        <div class="hero-chips">
          <span class="chip accent">${papers.length} đề PE</span>
          <span class="chip"><b>${totalExercises}</b> bài luyện</span>
          <span class="chip"><b>${formatNumber(totalWords)}</b> từ đáp án</span>
          <span class="chip green">Enter → 5s → kết quả</span>
        </div>
      </section>

      <div class="grid-cards">${cards}</div>

      <div class="note">
        <span aria-hidden="true">⌨️</span>
        <p style="margin:0">
          <strong>Cách luyện:</strong> gõ đúng từng ký tự như đáp án, không cần gõ dấu xuống dòng.
          Nhấn <kbd>Enter</kbd> để nộp; <kbd>Shift</kbd> + <kbd>Enter</kbd> nếu muốn xuống dòng.
          Điểm tốt nhất của mỗi bài được lưu trên trình duyệt này.
        </p>
      </div>
    `;
  }

  /* ---------------- exercise list ---------------- */

  function renderPaper(paper) {
    renderCrumbs(paper);
    const bestCount = paper.exercises.filter((ex) => getBest(paper.slug, ex.number)).length;

    const cards = paper.exercises
      .map((exercise) => {
        const best = getBest(paper.slug, exercise.number);
        return `
          <a class="exercise-card" href="#/${encodeURIComponent(paper.slug)}/${exercise.number}">
            <div class="ex-top">
              <span class="ex-num">Câu ${exercise.number}</span>
              ${exercise.points ? `<span class="ex-points">${escapeHtml(formatPoints(exercise.points))}</span>` : ''}
              ${best ? `<span class="best">Tốt nhất ${best.accuracy.toFixed(1)}% · ${Math.round(best.wpm)} WPM</span>` : ''}
            </div>
            <p class="ex-question">${escapeHtml(exercise.question)}</p>
            <div class="ex-meta">
              <span>${formatNumber(exercise.words)} từ</span>
              <span>${formatNumber(exercise.chars)} ký tự</span>
            </div>
            <div class="ex-foot">
              ${best ? 'Luyện lại' : 'Bắt đầu gõ'} <span class="arrow">→</span>
            </div>
          </a>`;
      })
      .join('');

    app.innerHTML = `
      <section class="paper-head">
        <div>
          <span class="badge">PE · TYPING PRACTICE</span>
          <h1>${escapeHtml(paper.title)}</h1>
          <p class="sub">${escapeHtml(paper.subtitle || '')}</p>
          <div class="chips">
            <span class="chip"><b>${paper.exercises.length}</b> bài</span>
            <span class="chip"><b>${formatNumber(paper.exercises.reduce((s, q) => s + q.words, 0))}</b> từ</span>
            <span class="chip"><b>${formatNumber(paper.exercises.reduce((s, q) => s + q.chars, 0))}</b> ký tự</span>
            ${bestCount ? `<span class="chip green"><b>${bestCount}</b> bài đã luyện</span>` : ''}
          </div>
        </div>
        <div class="head-actions">
          <a class="btn" href="#/">← Danh sách đề</a>
        </div>
      </section>

      <div class="exercise-list">${cards}</div>

      <p class="foot-note">Chọn một câu để bắt đầu. Nhấn Enter sau khi gõ xong để nộp bài.</p>
    `;
  }

  /* ---------------- drill ---------------- */

  function renderDrill(paper, exercise) {
    renderCrumbs(paper, exercise);
    const best = getBest(paper.slug, exercise.number);
    const index = paper.exercises.findIndex((ex) => ex.number === exercise.number);
    const prev = index > 0 ? paper.exercises[index - 1] : null;
    const next = index >= 0 && index < paper.exercises.length - 1 ? paper.exercises[index + 1] : null;

    app.innerHTML = `
      <section class="drill-head">
        <div>
          <span class="badge">PE · ${escapeHtml(paper.slug.toUpperCase())} · TYPING</span>
          <h1>Câu ${exercise.number}${exercise.points ? ` — ${escapeHtml(formatPoints(exercise.points))}` : ''}</h1>
          <p class="sub">${escapeHtml(paper.title)} · Nhìn đáp án bên trái và gõ lại ở bên phải.</p>
          <div class="chips">
            <span class="chip"><b>${formatNumber(exercise.words)}</b> từ</span>
            <span class="chip"><b>${formatNumber(exercise.chars)}</b> ký tự</span>
            <span class="chip green">Enter → 5s → chấm điểm</span>
            ${best ? `<span class="chip">Tốt nhất: <b>${best.accuracy.toFixed(1)}%</b> · ${Math.round(best.wpm)} WPM</span>` : ''}
          </div>
        </div>
        <div class="head-actions">
          ${prev ? `<a class="btn" href="#/${encodeURIComponent(paper.slug)}/${prev.number}">← Câu ${prev.number}</a>` : ''}
          <a class="btn" href="#/${encodeURIComponent(paper.slug)}">Danh sách</a>
          ${next ? `<a class="btn" href="#/${encodeURIComponent(paper.slug)}/${next.number}">Câu ${next.number} →</a>` : ''}
        </div>
      </section>

      <details class="question-details">
        <summary>Xem đề bài (tiếng Anh)</summary>
        <div class="question-body">${escapeHtml(exercise.question)}</div>
      </details>

      <div class="drill-grid">
        <section class="panel target-panel">
          <div class="panel-head">
            <span class="label-dot" aria-hidden="true"></span>
            <h2>Đáp án để gõ</h2>
            <span class="meta">${formatNumber(exercise.words)} từ</span>
          </div>
          <div class="target-scroll">
            <p class="target-text">${escapeHtml(exercise.answer)}</p>
            <div class="target-hint">
              <kbd>Enter</kbd> để nộp · <kbd>Shift</kbd> + <kbd>Enter</kbd> để xuống dòng
            </div>
          </div>
        </section>

        <section class="panel typing-panel">
          <div class="panel-head">
            <span class="label-dot" aria-hidden="true"></span>
            <h2>Bài gõ của bạn</h2>
            <span class="meta" id="typing-meta">Bắt đầu gõ để tính giờ</span>
          </div>
          <div class="typing-body">
            <div class="live-stats">
              <div class="live-stat">
                <span>Đã gõ</span>
                <strong id="live-typed">0%</strong>
              </div>
              <div class="live-stat">
                <span>Chính xác</span>
                <strong id="live-accuracy">—</strong>
              </div>
              <div class="live-stat">
                <span>Tốc độ</span>
                <strong id="live-wpm">—</strong>
              </div>
            </div>

            <textarea
              id="type-input"
              class="type-input"
              placeholder="Gõ đáp án ở đây…"
              spellcheck="false"
              autocapitalize="off"
              autocomplete="off"
              autocorrect="off"
              aria-label="Nhập bài gõ"
            ></textarea>

            <div class="typing-actions">
              <button type="button" class="btn btn-primary" id="submit-typing">Nộp bài</button>
              <span class="hint"><kbd>Enter</kbd> nộp bài · <kbd>Shift</kbd> + <kbd>Enter</kbd> xuống dòng</span>
            </div>

            <div class="progress-wrap">
              <div class="progress-meta">
                <span id="progress-label">0 / ${formatNumber(exercise.chars)} ký tự</span>
                <span id="progress-percent">0%</span>
              </div>
              <div class="progress-track">
                <div class="progress-fill" id="progress-fill"></div>
              </div>
            </div>

            <div id="result-slot"></div>
          </div>
        </section>
      </div>

      <p class="foot-note">
        Mẹo: gõ đúng cả dấu câu và chữ hoa để đạt 100% chính xác. Có thể thu gọn đáp án bằng cách cuộn panel bên trái.
      </p>
    `;

    setupDrill(paper, exercise);
  }

  function setupDrill(paper, exercise) {
    const input = document.getElementById('type-input');
    const submit = document.getElementById('submit-typing');
    const liveTyped = document.getElementById('live-typed');
    const liveAccuracy = document.getElementById('live-accuracy');
    const liveWpm = document.getElementById('live-wpm');
    const progressLabel = document.getElementById('progress-label');
    const progressPercent = document.getElementById('progress-percent');
    const progressFill = document.getElementById('progress-fill');
    const typingMeta = document.getElementById('typing-meta');
    const resultSlot = document.getElementById('result-slot');

    const attempt = {
      paper,
      exercise,
      startedAt: 0,
      liveTimer: 0,
      countdownTimer: 0,
      submitted: false,
      counting: false,
    };
    state.attempt = attempt;

    const updateLive = () => {
      if (attempt.submitted) return;
      const elapsed = attempt.startedAt ? (Date.now() - attempt.startedAt) / 1000 : 0;
      const stats = computeStats(exercise.answer, input.value, elapsed);
      liveTyped.textContent = `${Math.min(100, Math.round(stats.completion))}%`;
      liveAccuracy.textContent = input.value.trim() ? `${stats.accuracy.toFixed(1)}%` : '—';
      liveWpm.textContent = input.value.trim() ? `${Math.round(stats.wpm)}` : '—';
      progressLabel.textContent = `${formatNumber(stats.typedLength)} / ${formatNumber(stats.targetLength)} ký tự`;
      progressPercent.textContent = `${Math.min(100, Math.round(stats.completion))}%`;
      progressFill.style.width = `${Math.min(100, stats.completion)}%`;
      if (attempt.startedAt) typingMeta.textContent = `Đang gõ · ${formatDuration(elapsed)}`;
    };

    const startTimer = () => {
      if (attempt.startedAt || attempt.submitted) return;
      attempt.startedAt = Date.now();
      typingMeta.textContent = 'Đang gõ · 0s';
      attempt.liveTimer = window.setInterval(updateLive, 200);
    };

    input.addEventListener('input', () => {
      startTimer();
      updateLive();
    });

    input.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' || event.shiftKey || event.isComposing) return;
      event.preventDefault();
      submitAttempt();
    });

    input.addEventListener('paste', (event) => {
      event.preventDefault();
      toastMessage('Hãy gõ tay để luyện tập, đừng dán nhé!');
    });

    submit.addEventListener('click', submitAttempt);

    function submitAttempt() {
      if (attempt.submitted || attempt.counting) return;
      if (!input.value.trim()) {
        toastMessage('Hãy gõ ít nhất một ký tự trước khi nộp nhé!');
        input.focus();
        return;
      }
      if (!attempt.startedAt) attempt.startedAt = Date.now();
      const elapsed = Math.max(1, (Date.now() - attempt.startedAt) / 1000);
      const stats = computeStats(exercise.answer, input.value, elapsed);

      updateLive();
      attempt.submitted = true;
      attempt.counting = true;
      window.clearInterval(attempt.liveTimer);
      input.disabled = true;
      submit.disabled = true;
      typingMeta.textContent = 'Đã nộp bài';

      const bestUpdate = saveBest(paper.slug, exercise.number, stats);
      startCountdown(() => renderResult(stats, bestUpdate));
    }

    function startCountdown(onDone) {
      let remaining = COUNTDOWN_SECONDS;
      countdownNumber.textContent = String(remaining);
      countdownSeconds.textContent = String(remaining);
      countdown.hidden = false;
      countdownCard.classList.add('pulse');

      attempt.countdownTimer = window.setInterval(() => {
        remaining -= 1;
        if (remaining <= 0) {
          window.clearInterval(attempt.countdownTimer);
          countdown.hidden = true;
          countdownCard.classList.remove('pulse');
          attempt.counting = false;
          onDone();
          return;
        }
        countdownNumber.textContent = String(remaining);
        countdownSeconds.textContent = String(remaining);
      }, 1000);
    }

    function renderResult(stats, bestUpdate) {
      const grade = gradeFor(stats);
      resultSlot.innerHTML = `
        <div class="result">
          <div class="result-head">
            <h3>Kết quả bài ${exercise.number}</h3>
            <span class="result-grade ${grade.className}">${grade.label}</span>
            ${bestUpdate.isNew ? '<span class="best-badge">Kỷ lục mới</span>' : ''}
          </div>
          <div class="result-score">
            <strong>${stats.accuracy.toFixed(1)}%</strong>
            <span>chính xác</span>
          </div>
          <div class="result-grid">
            <div class="result-cell">
              <span>WPM</span>
              <strong>${Math.round(stats.wpm)}</strong>
            </div>
            <div class="result-cell">
              <span>CPM</span>
              <strong>${Math.round(stats.cpm)}</strong>
            </div>
            <div class="result-cell">
              <span>Thời gian</span>
              <strong>${formatDuration(stats.seconds)}</strong>
            </div>
            <div class="result-cell">
              <span>Hoàn thành</span>
              <strong>${stats.completion.toFixed(0)}%</strong>
            </div>
          </div>
          <p class="result-note">
            ${
              stats.completion < 99.9
                ? `Đã gõ <strong>${formatNumber(stats.typedLength)}</strong> / ${formatNumber(
                    stats.targetLength,
                  )} ký tự. Sai khoảng <strong>${formatNumber(stats.errors)}</strong> ký tự trong phần đã gõ. Còn thiếu <strong>${formatNumber(
                    Math.max(0, stats.targetLength - stats.typedLength),
                  )}</strong> ký tự.`
                : `Đúng khoảng <strong>${formatNumber(stats.correct)}</strong> / ${formatNumber(
                    stats.targetLength,
                  )} ký tự. Sai hoặc thiếu khoảng <strong>${formatNumber(stats.errors)}</strong> ký tự.`
            }
            ${
              bestUpdate.isNew
                ? 'Đây là điểm tốt nhất của bạn cho bài này.'
                : bestUpdate.best
                  ? `Kỷ lục hiện tại: ${bestUpdate.best.accuracy.toFixed(1)}% · ${Math.round(bestUpdate.best.wpm)} WPM.`
                  : ''
            }
          </p>
          <div class="result-actions">
            <button type="button" class="btn" data-retry>Làm lại</button>
            <a class="btn" href="#/${encodeURIComponent(paper.slug)}">Danh sách câu</a>
            ${
              exercise.number < paper.exercises.length
                ? `<a class="btn btn-primary" href="#/${encodeURIComponent(paper.slug)}/${exercise.number + 1}">Bài tiếp theo →</a>`
                : `<a class="btn btn-primary" href="#/${encodeURIComponent(paper.slug)}">Hết bài · Về danh sách</a>`
            }
          </div>
        </div>`;
      resultSlot.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    // Focus on desktop; on phones opening the keyboard immediately is intrusive.
    if (window.matchMedia?.('(pointer: fine)').matches) {
      window.setTimeout(() => input.focus(), 60);
    }
  }

  /* ---------------- routing ---------------- */

  function cleanupAttempt() {
    if (state.attempt) {
      window.clearInterval(state.attempt.liveTimer);
      window.clearInterval(state.attempt.countdownTimer);
      state.attempt = null;
    }
    countdown.hidden = true;
    countdownCard.classList.remove('pulse');
  }

  function render() {
    const [slug, numberRaw] = currentRoute();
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

    if (!numberRaw) {
      renderPaper(paper);
      window.scrollTo({ top: 0 });
      return;
    }

    const number = Number(numberRaw);
    const exercise = paper.exercises.find((item) => Number(item.number) === number);
    if (!exercise) {
      window.location.hash = `#/${encodeURIComponent(paper.slug)}`;
      return;
    }

    renderDrill(paper, exercise);
    window.scrollTo({ top: 0 });
  }

  /* ---------------- events ---------------- */

  toggleThemeBtn.addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem(KEY_THEME, state.theme);
    applyTheme();
  });

  app.addEventListener('click', (event) => {
    if (event.target.closest('[data-retry]')) {
      cleanupAttempt();
      render();
      toastMessage('Làm lại nào!');
    }
  });

  window.addEventListener('hashchange', () => {
    cleanupAttempt();
    render();
  });

  window.addEventListener('storage', (event) => {
    if (event.key === KEY_THEME && event.newValue) {
      state.theme = event.newValue === 'dark' ? 'dark' : 'light';
      applyTheme();
    }
  });

  /* ---------------- boot ---------------- */

  async function boot() {
    applyTheme();

    if (window.__TYPING_DATA__?.index) {
      state.index = window.__TYPING_DATA__.index;
      for (const [slug, paper] of Object.entries(window.__TYPING_DATA__.papers || {})) {
        state.papers.set(slug, paper);
      }
      render();
      return;
    }

    try {
      const index = await fetch('data/index.json', { cache: 'no-cache' }).then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      });
      state.index = index;
      await Promise.all(
        (index.papers || []).map(async (meta) => {
          const paper = await fetch(`data/${encodeURIComponent(meta.slug)}.json`, { cache: 'no-cache' }).then(
            (res) => {
              if (!res.ok) throw new Error(`HTTP ${res.status}`);
              return res.json();
            },
          );
          state.papers.set(meta.slug, paper);
        }),
      );
      render();
    } catch (error) {
      app.innerHTML = `
        <section class="hero">
          <p class="eyebrow">Lỗi tải dữ liệu</p>
          <h1>Không mở được bài luyện gõ</h1>
          <p class="lead">${escapeHtml(error?.message || String(error))}</p>
          <p class="lead">
            Nếu bạn mở trực tiếp file <code>index.html</code> bằng <code>file://</code>, hãy chạy
            một static server (ví dụ <code>npx serve typing</code>) hoặc dùng link đã deploy.
          </p>
        </section>`;
    }
  }

  boot();
})();
