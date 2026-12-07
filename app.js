(function () {
  "use strict";

  const DATA = window.STUDY_DATA;
  const STORAGE_KEY = "nam_java_exam_prep_v1";

  const state = loadState();

  const dom = {
    nav: document.getElementById("phase-nav"),
    content: document.getElementById("app-content"),
    searchInput: document.getElementById("search-input"),
    clearSearch: document.getElementById("clear-search"),
    themeToggle: document.getElementById("theme-toggle"),
    themeMeta: document.getElementById("theme-color-meta"),
    progressPill: document.getElementById("overall-progress-pill"),
    progressFill: document.getElementById("overall-progress-fill"),
    prevBtn: document.getElementById("prev-phase-btn"),
    nextBtn: document.getElementById("next-phase-btn"),
    pagerIndicator: document.getElementById("pager-indicator"),
    pager: document.getElementById("phase-pager"),
    scrollTopBtn: document.getElementById("scroll-top-btn"),
    toast: document.getElementById("toast")
  };

  function defaultState() {
    return {
      theme: "dark",
      activePhase: "overview",
      qaFilter: "ALL",
      masteredQa: {},
      doneScenarios: {},
      checklist: {}
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      return Object.assign(defaultState(), JSON.parse(raw));
    } catch (_) {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // Ignore storage quota errors in private browsing
    }
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  let toastTimer = null;
  function showToast(msg) {
    dom.toast.textContent = msg;
    dom.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      dom.toast.classList.remove("show");
    }, 1800);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast("Đã copy vào clipboard"),
        () => fallbackCopy(text)
      );
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast("Đã copy vào clipboard");
    } catch (_) {
      showToast("Không copy được, hãy chọn thủ công");
    }
    document.body.removeChild(ta);
  }

  function renderCodeBox(title, code) {
    const id = "code_" + Math.random().toString(36).slice(2, 9);
    return `
      <div class="code-box">
        <div class="code-toolbar">
          <span>${esc(title)}</span>
          <button type="button" class="copy-btn" data-copy-id="${id}">Copy</button>
        </div>
        <pre><code id="${id}">${esc(code)}</code></pre>
      </div>
    `;
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    dom.themeToggle.textContent = state.theme === "dark" ? "☀️" : "🌙";
    dom.themeMeta.setAttribute("content", state.theme === "dark" ? "#0b1120" : "#f4f7fb");
  }

  function updateProgress() {
    const total = DATA.qa.length + DATA.scenarios.length + DATA.checklist.length;
    const qaDone = DATA.qa.filter((q) => state.masteredQa[q.id]).length;
    const scDone = DATA.scenarios.filter((s) => state.doneScenarios[s.id]).length;
    const clDone = DATA.checklist.filter((c) => state.checklist[c.id]).length;
    const done = qaDone + scDone + clDone;
    const pct = total === 0 ? 0 : Math.round((done / total) * 100);
    dom.progressPill.textContent = `${pct}% (${done}/${total})`;
    dom.progressFill.style.width = `${pct}%`;
  }

  function renderNav() {
    dom.nav.innerHTML = DATA.phases
      .map((p) => {
        const active = p.id === state.activePhase ? "active" : "";
        return `
          <button type="button" class="phase-tab ${active}" data-phase="${p.id}">
            <span class="phase-code">${esc(p.code)}</span>
            <span>${esc(p.shortTitle)}</span>
          </button>
        `;
      })
      .join("");

    const activeBtn = dom.nav.querySelector(".phase-tab.active");
    if (activeBtn) {
      activeBtn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  }

  function updatePager() {
    const q = dom.searchInput.value.trim();
    if (q) {
      dom.pager.classList.add("hidden");
      return;
    }
    dom.pager.classList.remove("hidden");
    const idx = DATA.phases.findIndex((p) => p.id === state.activePhase);
    dom.prevBtn.disabled = idx <= 0;
    dom.nextBtn.disabled = idx >= DATA.phases.length - 1;
    dom.pagerIndicator.textContent = `${DATA.phases[idx].code} / Phase ${DATA.phases.length - 1}`;
  }

  function renderBanner(phase) {
    return `
      <div class="phase-banner">
        <span class="phase-kicker">${esc(phase.code)}</span>
        <h2>${esc(phase.title.replace(/^Phase \d+\s+—\s+/, ""))}</h2>
        <p>${esc(DATA.student.name)} (${esc(DATA.student.studentCode)} · MSV ${esc(DATA.student.msv)})</p>
      </div>
    `;
  }

  function renderOverview(phase) {
    const ov = DATA.overview;
    return `
      ${renderBanner(phase)}
      <section class="card">
        <h3>🎤 Kịch bản nói trôi chảy trong 2 phút <span class="badge badge-accent">Mở màn</span></h3>
        <div class="speech-box">${esc(ov.speechScript)}</div>
      </section>

      <section class="card">
        <h3>🗂️ 3 Commit chính chủ của bạn trong Git</h3>
        ${ov.commits
          .map(
            (c) => `
          <div class="commit-item">
            <div class="commit-head">
              <span class="badge badge-purple">${esc(c.hash)}</span>
              <span class="badge badge-accent">${esc(c.date)}</span>
            </div>
            <p><strong>${esc(c.summary)}</strong></p>
            <p>Files: ${c.files.map((f) => `<code>${esc(f)}</code>`).join(" ")}</p>
            <ul>
              ${c.details.map((d) => `<li>${esc(d)}</li>`).join("")}
            </ul>
          </div>
        `
          )
          .join("")}
      </section>

      <section class="card">
        <h3>🧱 Vị trí của bạn trong kiến trúc phân tầng</h3>
        <div class="flow-strip">
          ${ov.layers
            .map((l, idx) => {
              const cls = l.highlight ? "flow-node highlight" : "flow-node";
              const arrow = idx < ov.layers.length - 1 ? `<span class="flow-arrow">→</span>` : "";
              return `<span class="${cls}">${esc(l.name)}</span>${arrow}`;
            })
            .join("")}
        </div>
        <ul>
          ${ov.layers
            .map(
              (l) =>
                `<li><strong>${esc(l.name)}:</strong> ${esc(l.desc)} ${
                  l.highlight ? `<span class="badge badge-success">Phần của Nam</span>` : ""
                }</li>`
            )
            .join("")}
        </ul>
      </section>
    `;
  }

  function calcScale4(score10) {
    if (score10 >= 8.5) return { s4: "4.0", letter: "A", status: "Đạt" };
    if (score10 >= 8.0) return { s4: "3.5", letter: "B+", status: "Đạt" };
    if (score10 >= 7.0) return { s4: "3.0", letter: "B", status: "Đạt" };
    if (score10 >= 6.5) return { s4: "2.5", letter: "C+", status: "Đạt" };
    if (score10 >= 5.5) return { s4: "2.0", letter: "C", status: "Đạt" };
    if (score10 >= 5.0) return { s4: "1.5", letter: "D+", status: "Đạt" };
    if (score10 >= 4.0) return { s4: "1.0", letter: "D", status: "Đạt" };
    return { s4: "0.0", letter: "F", status: "Học lại" };
  }

  function renderService(phase) {
    const sv = DATA.servicePhase;
    return `
      ${renderBanner(phase)}
      <section class="card">
        <h3>💉 Dependency Injection qua Constructor <span class="badge badge-accent">Dòng 14–24</span></h3>
        <p>${esc(sv.diNote)}</p>
      </section>

      <section class="card">
        <h3>📊 Bảng quy đổi hệ 10 → hệ 4 & điểm chữ (<code>static</code>)</h3>
        <div class="table-scroll">
          <table>
            <thead>
              <tr><th>Khoảng hệ 10</th><th>Thang 4</th><th>Điểm chữ</th><th>Kết quả</th></tr>
            </thead>
            <tbody>
              ${sv.conversionTable
                .map(
                  (r) => `
                <tr>
                  <td><code>${esc(r.range)}</code></td>
                  <td><strong>${esc(r.scale4)}</strong></td>
                  <td><span class="badge badge-accent">${esc(r.letter)}</span></td>
                  <td>${esc(r.status)}</td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>
        <div class="tester-box">
          <strong>⚡ Thử nhanh quy đổi (giống hệt logic code Java):</strong>
          <div class="tester-row" style="margin-top:8px;">
            <input type="number" id="score-tester-input" class="tester-input" step="0.05" min="0" max="10" value="8.45" />
            <div class="tester-result" id="score-tester-output"></div>
          </div>
        </div>
      </section>

      <section class="card">
        <h3>🧮 Công thức GPA & Tính tay trên chính SV003 (Nguyễn Thành Nam)</h3>
        <div class="formula-box">GPA = Σ(score4_i × credits_i) / Σ(credits_i)</div>
        <div class="table-scroll">
          <table>
            <thead>
              <tr><th>Môn</th><th>TC</th><th>Hệ 10</th><th>Hệ 4 (Chữ)</th><th>Trọng số 4</th><th>Trọng số 10</th></tr>
            </thead>
            <tbody>
              ${sv.sv003Steps
                .map(
                  (r) => `
                <tr>
                  <td><code>${esc(r.subject)}</code></td>
                  <td>${r.credits}</td>
                  <td>${esc(r.score10)}</td>
                  <td>${esc(r.scale4)}</td>
                  <td>${esc(r.weighted4)}</td>
                  <td>${esc(r.weighted10)}</td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>
        <div class="callout success">${esc(sv.sv003Summary)}</div>
      </section>

      <section class="card">
        <h3>🛡️ Chốt an toàn & Làm tròn trong tính toán</h3>
        <ul>
          ${sv.guards.map((g) => `<li>${esc(g)}</li>`).join("")}
        </ul>
      </section>

      <section class="card">
        <h3>🏅 Ngưỡng xếp loại (<code>classify(double gpa)</code>) & 3 Bảng báo cáo</h3>
        <div class="table-scroll">
          <table>
            <thead><tr><th>Điều kiện</th><th>Xếp loại</th></tr></thead>
            <tbody>
              ${sv.classifyTable
                .map((c) => `<tr><td><code>${esc(c.condition)}</code></td><td><strong>${esc(c.rank)}</strong></td></tr>`)
                .join("")}
            </tbody>
          </table>
        </div>
        <ul>
          ${sv.reportMethods
            .map(
              (m) =>
                `<li><code>${esc(m.name)}</code> <span class="badge badge-purple">${esc(m.cols)}</span>: ${esc(m.desc)}</li>`
            )
            .join("")}
        </ul>
      </section>
    `;
  }

  function renderUi(phase) {
    const ui = DATA.uiPhase;
    return `
      ${renderBanner(phase)}
      <section class="card">
        <h3>🖥️ Bố cục & Thiết kế <code>GradePanel.java</code> (374 dòng)</h3>
        <ul>${ui.gradePanelLayout.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        ${renderCodeBox("Wrapper item cho JComboBox (StudentItem / SubjectItem)", ui.comboWrapperCode)}
      </section>

      <section class="card">
        <h3>✅ 6 bước xử lý khi bấm "Lưu điểm" (<code>saveGrade()</code>)</h3>
        <ol>${ui.saveSteps.map((x) => `<li>${esc(x)}</li>`).join("")}</ol>
      </section>

      <section class="card">
        <h3>🔄 Đồng bộ chọn dòng & Chuyển tab (<code>MainFrame.java</code>)</h3>
        <ul>${ui.syncPoints.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      </section>

      <section class="card">
        <h3>💾 Tầng lưu trữ & Upsert (<code>GradeManager.java</code>)</h3>
        <ul>${ui.managerPoints.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      </section>

      <section class="card">
        <h3>📄 Xuất CSV tiếng Việt & Mở rộng ở <code>ReportPanel.java</code></h3>
        <ul>${ui.csvPoints.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      </section>
    `;
  }

  function renderQaCard(item, showGroupBadge) {
    const mastered = !!state.masteredQa[item.id];
    const bodyId = `qa_body_${item.id}`;
    return `
      <article class="qa-card ${mastered ? "mastered" : ""}" data-qa-id="${item.id}">
        <div class="qa-meta">
          <span class="badge badge-accent">Câu ${item.id}${showGroupBadge ? " · Nhóm " + esc(item.group) : ""}</span>
          <span class="badge badge-purple">${esc(item.codeRef)}</span>
        </div>
        <h3 class="qa-question">${esc(item.question)}</h3>
        <div class="qa-actions">
          <button type="button" class="btn-soft" data-toggle-target="${bodyId}">👁️ Xem đáp án</button>
          <button type="button" class="btn-master ${mastered ? "active" : ""}" data-master-qa="${item.id}">
            ${mastered ? "✓ Đã thuộc" : "Đánh dấu thuộc"}
          </button>
        </div>
        <div class="qa-body hidden" id="${bodyId}">
          <div class="qa-label">Trả lời nhanh (nói ngay trên bàn chấm)</div>
          <p>${esc(item.quickAnswer)}</p>
          <div class="qa-label" style="margin-top:10px; color: var(--success);">Giải thích sâu</div>
          <p>${esc(item.deepDive)}</p>
        </div>
      </article>
    `;
  }

  function renderQa(phase) {
    const masteredCount = DATA.qa.filter((q) => state.masteredQa[q.id]).length;
    const filters = [
      { key: "ALL", label: `Tất cả (${DATA.qa.length})` },
      { key: "TODO", label: `Chưa thuộc (${DATA.qa.length - masteredCount})` },
      { key: "A", label: "Nhóm A: ReportService" },
      { key: "B", label: "Nhóm B: float & d1c518d" },
      { key: "C", label: "Nhóm C: Swing UI" },
      { key: "D", label: "Nhóm D: Kiến trúc" }
    ];

    const list = DATA.qa.filter((q) => {
      if (state.qaFilter === "ALL") return true;
      if (state.qaFilter === "TODO") return !state.masteredQa[q.id];
      return q.group === state.qaFilter;
    });

    return `
      ${renderBanner(phase)}
      <div class="callout success">Đã thuộc: <strong>${masteredCount} / ${DATA.qa.length}</strong> câu. Chạm "Xem đáp án" để tự kiểm tra trí nhớ trước khi lật đáp án.</div>
      <div class="chip-row">
        ${filters
          .map(
            (f) =>
              `<button type="button" class="chip ${state.qaFilter === f.key ? "active" : ""}" data-qa-filter="${f.key}">${esc(f.label)}</button>`
          )
          .join("")}
      </div>
      ${
        list.length === 0
          ? `<div class="card"><p>Tuyệt vời! Bạn đã đánh dấu thuộc hết các câu trong mục lọc này.</p></div>`
          : list.map((q) => renderQaCard(q, true)).join("")
      }
    `;
  }

  function renderScenarioCard(s) {
    const done = !!state.doneScenarios[s.id];
    const bodyId = `sc_body_${s.id}`;
    return `
      <article class="qa-card ${done ? "mastered" : ""}">
        <div class="qa-meta">
          <span class="badge badge-${esc(s.levelType)}">Bài ${s.id} · ${esc(s.level)}</span>
          <span class="badge badge-accent">${esc(s.files.join(" + "))}</span>
        </div>
        <h3 class="qa-question">${esc(s.title)}</h3>
        <div class="callout">${esc(s.prompt)}</div>
        <div class="qa-actions">
          <button type="button" class="btn-soft" data-toggle-target="${bodyId}">💡 Xem gợi ý & Code sửa</button>
          <button type="button" class="btn-master ${done ? "active" : ""}" data-done-sc="${s.id}">
            ${done ? "✓ Đã nắm cách sửa" : "Đánh dấu đã nắm"}
          </button>
        </div>
        <div class="qa-body hidden" id="${bodyId}">
          <div class="qa-label">Tư duy nhanh</div>
          <ul>${s.hints.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>
          ${renderCodeBox("Code tham khảo", s.solution)}
          <div class="callout warn"><strong>Lưu ý kiểm thử:</strong> ${esc(s.testNote)}</div>
        </div>
      </article>
    `;
  }

  function renderScenarios(phase) {
    const doneCount = DATA.scenarios.filter((s) => state.doneScenarios[s.id]).length;
    return `
      ${renderBanner(phase)}
      <div class="callout">Đã nắm hướng sửa: <strong>${doneCount} / ${DATA.scenarios.length}</strong> tình huống thực chiến.</div>
      ${DATA.scenarios.map((s) => renderScenarioCard(s)).join("")}
    `;
  }

  function renderGit(phase) {
    const g = DATA.gitPhase;
    return `
      ${renderBanner(phase)}
      <section class="card">
        <h3>👥 Hình thức chấm nhóm & Hiện tượng 2 tên tác giả</h3>
        <p>${esc(g.groupFormat)}</p>
        <div class="callout warn">
          <strong>Tại sao <code>git shortlog -sn --all</code> hiện mỗi người 2 tên?</strong><br/>
          ${esc(g.dualNamesWhy)}
        </div>
      </section>

      <section class="card">
        <h3>🧹 Chuẩn bị BẮT BUỘC trước khi vào bàn chấm</h3>
        ${g.prepCommands
          .map(
            (c) => `
          <div style="margin-bottom:12px;">
            <strong>${esc(c.title)}</strong>
            ${renderCodeBox("Git Bash", c.cmd)}
            <p style="font-size:13.5px; color: var(--text-muted);">${esc(c.note)}</p>
          </div>
        `
          )
          .join("")}
      </section>

      <section class="card">
        <h3>🔎 Bộ lệnh thầy thường check (hoặc bạn gõ giúp thầy)</h3>
        ${g.teacherCommands
          .map(
            (c) => `
          <div style="margin-bottom:12px;">
            <strong>${esc(c.title)}</strong>
            ${renderCodeBox("Git Bash", c.cmd)}
            <p style="font-size:13.5px; color: var(--text-muted);">${esc(c.note)}</p>
          </div>
        `
          )
          .join("")}
      </section>

      <section class="card">
        <h3>♻️ Quy trình: Sửa VS Code → Biên dịch chạy OK → Trả code về ban đầu</h3>
        <ol>${g.discardFlow.map((step) => `<li>${esc(step)}</li>`).join("")}</ol>
        ${renderCodeBox("Lệnh Discard chuẩn trên Git Bash", g.discardCommands)}
      </section>
    `;
  }

  function renderChecklist(phase) {
    const doneCount = DATA.checklist.filter((c) => state.checklist[c.id]).length;
    return `
      ${renderBanner(phase)}
      <section class="card">
        <h3>🏁 Checklist Chốt hạ (${doneCount}/${DATA.checklist.length})</h3>
        <p style="margin-bottom:12px; color: var(--text-muted);">Chạm từng mục khi bạn đã chắc chắn thuộc lòng để theo dõi tiến độ trước giờ vào thi.</p>
        ${DATA.checklist
          .map((item) => {
            const checked = !!state.checklist[item.id];
            return `
            <label class="check-item ${checked ? "checked" : ""}">
              <input type="checkbox" data-check-id="${item.id}" ${checked ? "checked" : ""} />
              <div class="check-text">
                <strong>${esc(item.title)}</strong>
                <span>${esc(item.desc)}</span>
              </div>
            </label>
          `;
          })
          .join("")}
        <div style="margin-top:14px; display:flex; justify-content:flex-end;">
          <button type="button" class="btn-soft" id="reset-progress-btn">↺ Reset toàn bộ tiến độ</button>
        </div>
      </section>
    `;
  }

  function renderSearch(query) {
    const kw = query.toLowerCase();
    const qaMatches = DATA.qa.filter(
      (q) =>
        q.question.toLowerCase().includes(kw) ||
        q.quickAnswer.toLowerCase().includes(kw) ||
        q.deepDive.toLowerCase().includes(kw) ||
        q.codeRef.toLowerCase().includes(kw)
    );
    const scMatches = DATA.scenarios.filter(
      (s) =>
        s.title.toLowerCase().includes(kw) ||
        s.prompt.toLowerCase().includes(kw) ||
        s.solution.toLowerCase().includes(kw) ||
        s.hints.some((h) => h.toLowerCase().includes(kw))
    );
    const gitMatches = DATA.gitPhase.teacherCommands.concat(DATA.gitPhase.prepCommands).filter(
      (c) =>
        c.title.toLowerCase().includes(kw) ||
        c.cmd.toLowerCase().includes(kw) ||
        c.note.toLowerCase().includes(kw)
    );

    const total = qaMatches.length + scMatches.length + gitMatches.length;

    return `
      <div class="phase-banner">
        <span class="phase-kicker">TÌM KIẾM NHANH</span>
        <h2>Kết quả cho "${esc(query)}" (${total})</h2>
        <p>Tìm xuyên suốt 22 câu vấn đáp, 8 tình huống sửa code và các lệnh Git.</p>
      </div>
      ${total === 0 ? `<div class="card"><p>Không tìm thấy mục nào khớp từ khóa này.</p></div>` : ""}
      ${qaMatches.length > 0 ? `<h3>Vấn đáp (${qaMatches.length})</h3>${qaMatches.map((q) => renderQaCard(q, true)).join("")}` : ""}
      ${scMatches.length > 0 ? `<h3 style="margin-top:16px;">Tình huống sửa code (${scMatches.length})</h3>${scMatches.map((s) => renderScenarioCard(s)).join("")}` : ""}
      ${
        gitMatches.length > 0
          ? `<h3 style="margin-top:16px;">Lệnh Git (${gitMatches.length})</h3><section class="card">${gitMatches
              .map((c) => `<strong>${esc(c.title)}</strong>${renderCodeBox("Git Bash", c.cmd)}<p>${esc(c.note)}</p>`)
              .join("")}</section>`
          : ""
      }
    `;
  }

  function wireScoreTester() {
    const input = document.getElementById("score-tester-input");
    const out = document.getElementById("score-tester-output");
    if (!input || !out) return;

    const update = () => {
      const val = parseFloat(input.value);
      if (Number.isNaN(val) || val < 0 || val > 10) {
        out.innerHTML = `<span class="badge badge-danger">Ngoài miền [0.0 – 10.0]</span>`;
        return;
      }
      const res = calcScale4(val);
      const badgeCls = res.status === "Đạt" ? "badge-success" : "badge-danger";
      out.innerHTML = `
        <span class="badge badge-accent">Hệ 4: ${res.s4}</span>
        <span class="badge badge-purple">Chữ: ${res.letter}</span>
        <span class="badge ${badgeCls}">${res.status}</span>
      `;
    };

    input.addEventListener("input", update);
    update();
  }

  function render() {
    renderNav();
    updateProgress();
    updatePager();

    const query = dom.searchInput.value.trim();
    dom.clearSearch.classList.toggle("hidden", query.length === 0);

    if (query) {
      dom.content.innerHTML = renderSearch(query);
      return;
    }

    const phase = DATA.phases.find((p) => p.id === state.activePhase) || DATA.phases[0];
    switch (phase.id) {
      case "overview":
        dom.content.innerHTML = renderOverview(phase);
        break;
      case "service":
        dom.content.innerHTML = renderService(phase);
        wireScoreTester();
        break;
      case "ui":
        dom.content.innerHTML = renderUi(phase);
        break;
      case "qa":
        dom.content.innerHTML = renderQa(phase);
        break;
      case "scenarios":
        dom.content.innerHTML = renderScenarios(phase);
        break;
      case "git":
        dom.content.innerHTML = renderGit(phase);
        break;
      case "checklist":
        dom.content.innerHTML = renderChecklist(phase);
        break;
      default:
        dom.content.innerHTML = renderOverview(phase);
    }
  }

  function switchPhase(phaseId) {
    state.activePhase = phaseId;
    saveState();
    dom.searchInput.value = "";
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Event Listeners
  dom.nav.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-phase]");
    if (!btn) return;
    switchPhase(btn.getAttribute("data-phase"));
  });

  dom.content.addEventListener("click", (e) => {
    const copyBtn = e.target.closest("[data-copy-id]");
    if (copyBtn) {
      const codeEl = document.getElementById(copyBtn.getAttribute("data-copy-id"));
      if (codeEl) copyText(codeEl.textContent);
      return;
    }

    const toggleBtn = e.target.closest("[data-toggle-target]");
    if (toggleBtn) {
      const target = document.getElementById(toggleBtn.getAttribute("data-toggle-target"));
      if (target) {
        const hidden = target.classList.toggle("hidden");
        const isScenario = toggleBtn.textContent.includes("Code");
        toggleBtn.textContent = hidden
          ? isScenario
            ? "💡 Xem gợi ý & Code sửa"
            : "👁️ Xem đáp án"
          : "🔼 Thu gọn";
      }
      return;
    }

    const masterBtn = e.target.closest("[data-master-qa]");
    if (masterBtn) {
      const id = masterBtn.getAttribute("data-master-qa");
      state.masteredQa[id] = !state.masteredQa[id];
      saveState();
      render();
      return;
    }

    const scBtn = e.target.closest("[data-done-sc]");
    if (scBtn) {
      const id = scBtn.getAttribute("data-done-sc");
      state.doneScenarios[id] = !state.doneScenarios[id];
      saveState();
      render();
      return;
    }

    const filterBtn = e.target.closest("[data-qa-filter]");
    if (filterBtn) {
      state.qaFilter = filterBtn.getAttribute("data-qa-filter");
      saveState();
      render();
      return;
    }

    if (e.target.id === "reset-progress-btn") {
      state.masteredQa = {};
      state.doneScenarios = {};
      state.checklist = {};
      saveState();
      render();
      showToast("Đã đặt lại toàn bộ tiến độ");
    }
  });

  dom.content.addEventListener("change", (e) => {
    const cb = e.target.closest("[data-check-id]");
    if (!cb) return;
    const id = cb.getAttribute("data-check-id");
    state.checklist[id] = cb.checked;
    saveState();
    render();
  });

  dom.searchInput.addEventListener("input", () => {
    render();
  });

  dom.clearSearch.addEventListener("click", () => {
    dom.searchInput.value = "";
    dom.searchInput.focus();
    render();
  });

  dom.themeToggle.addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    applyTheme();
  });

  dom.prevBtn.addEventListener("click", () => {
    const idx = DATA.phases.findIndex((p) => p.id === state.activePhase);
    if (idx > 0) switchPhase(DATA.phases[idx - 1].id);
  });

  dom.nextBtn.addEventListener("click", () => {
    const idx = DATA.phases.findIndex((p) => p.id === state.activePhase);
    if (idx < DATA.phases.length - 1) switchPhase(DATA.phases[idx + 1].id);
  });

  window.addEventListener("scroll", () => {
    dom.scrollTopBtn.classList.toggle("hidden", window.scrollY < 260);
  });

  dom.scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  applyTheme();
  render();
})();
