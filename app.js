const STORAGE_KEY = "agent_learning_lab_progress_v1";

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}

function saveProgress(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    // ignore storage errors
  }
}

function isLessonComplete(progress, id) {
  const entry = progress[id];
  return Boolean(entry && entry.read && entry.quizPassed);
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function initHomePage() {
  const gridEl = document.getElementById("lesson-grid");
  if (!gridEl) return;

  const progress = loadProgress();
  let doneCount = 0;

  const cards = LESSONS.map((lesson) => {
    const entry = progress[lesson.id] || {};
    const done = isLessonComplete(progress, lesson.id);
    if (done) doneCount += 1;

    const badge = done
      ? '<span class="badge badge-done">Completed</span>'
      : entry.read || entry.quizPassed
      ? '<span class="badge badge-progress">In progress</span>'
      : '<span class="badge badge-todo">Not started</span>';

    return `
      <article class="lesson-card">
        <div>
          <div class="lesson-card-top">
            <span class="lesson-num">Lesson ${lesson.number}</span>
            ${badge}
          </div>
          <h3><a href="lesson.html?id=${lesson.id}">${escapeHtml(lesson.title)}</a></h3>
          <p>${escapeHtml(lesson.shortDesc)}</p>
        </div>
        <div class="lesson-card-meta">
          <span>Read: ${entry.read ? "Yes" : "No"} · Quiz: ${entry.quizPassed ? "Passed" : "Pending"}</span>
          <a href="lesson.html?id=${lesson.id}">Open lesson &rarr;</a>
        </div>
      </article>
    `;
  });

  gridEl.innerHTML = cards.join("");

  const fill = document.getElementById("progress-fill");
  const label = document.getElementById("overall-label");
  if (fill) {
    fill.style.width = `${(doneCount / LESSONS.length) * 100}%`;
  }
  if (label) {
    label.textContent = `${doneCount} of ${LESSONS.length} lessons completed`;
  }

  const resetBtn = document.getElementById("reset-btn");
  if (resetBtn) {
    resetBtn.onclick = function () {
      if (confirm("Reset all lesson progress?")) {
        saveProgress({});
        initHomePage();
      }
    };
  }
}

function initLessonPage() {
  const container = document.getElementById("lesson-content");
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id") || LESSONS[0].id;
  const idx = Math.max(0, LESSONS.findIndex((l) => l.id === id));
  const lesson = LESSONS[idx];
  const progress = loadProgress();
  if (!progress[lesson.id]) {
    progress[lesson.id] = { read: false, quizPassed: false };
  }

  document.title = `Lesson ${lesson.number}: ${lesson.title} — Agent Learning Lab`;

  const sidebarEl = document.getElementById("lesson-sidebar");
  if (sidebarEl) {
    sidebarEl.innerHTML = LESSONS.map((l) => {
      const done = isLessonComplete(progress, l.id);
      const active = l.id === lesson.id ? "active" : "";
      const marker = done ? '<span class="badge badge-done">Done</span>' : "";
      return `<li><a class="${active}" href="lesson.html?id=${l.id}"><span>${l.number}. ${escapeHtml(l.title)}</span>${marker}</a></li>`;
    }).join("");
  }

  const parasHtml = lesson.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
  const headersHtml = lesson.tableHeaders.map((h) => `<th>${escapeHtml(h)}</th>`).join("");
  const rowsHtml = lesson.tableRows
    .map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`)
    .join("");

  const quizHtml = lesson.quiz
    .map((item, qIndex) => {
      const opts = item.options
        .map(
          (opt, oIndex) => `
          <label>
            <input type="radio" name="q${qIndex}" value="${oIndex}">
            ${escapeHtml(opt)}
          </label>
        `
        )
        .join("");
      return `
        <div class="quiz-q">
          <p>${qIndex + 1}. ${escapeHtml(item.q)}</p>
          ${opts}
        </div>
      `;
    })
    .join("");

  const prev = LESSONS[idx - 1];
  const next = LESSONS[idx + 1];

  container.innerHTML = `
    <span class="lesson-num">Lesson ${lesson.number} of ${LESSONS.length}</span>
    <h1>${escapeHtml(lesson.title)}</h1>
    <p class="lead">${escapeHtml(lesson.intro)}</p>
    ${parasHtml}

    <h3>${escapeHtml(lesson.tableTitle)}</h3>
    <table>
      <thead><tr>${headersHtml}</tr></thead>
      <tbody>${rowsHtml}</tbody>
    </table>

    <div class="callout">
      <strong>Try it:</strong> ${escapeHtml(lesson.tryTip)}
      <a href="playground.html">Open Playground &rarr;</a>
    </div>

    <label class="read-check">
      <input type="checkbox" id="mark-read-cb" ${progress[lesson.id].read ? "checked" : ""}>
      Mark lesson as read
    </label>

    <div class="quiz-block">
      <h3>Quick Quiz</h3>
      <form id="quiz-form">
        ${quizHtml}
        <button type="submit" class="btn btn-primary">Check Answers</button>
      </form>
      <div id="quiz-result"></div>
    </div>

    <div class="nav-bottom">
      <div>${prev ? `<a class="btn" href="lesson.html?id=${prev.id}">&larr; Lesson ${prev.number}</a>` : `<a class="btn" href="index.html">&larr; Home</a>`}</div>
      <div>${next ? `<a class="btn btn-primary" href="lesson.html?id=${next.id}">Lesson ${next.number} &rarr;</a>` : `<a class="btn btn-primary" href="playground.html">Open Playground &rarr;</a>`}</div>
    </div>
  `;

  const readCb = document.getElementById("mark-read-cb");
  readCb.onchange = function () {
    const p = loadProgress();
    if (!p[lesson.id]) p[lesson.id] = { read: false, quizPassed: false };
    p[lesson.id].read = readCb.checked;
    saveProgress(p);
  };

  const resultEl = document.getElementById("quiz-result");
  if (progress[lesson.id].quizPassed) {
    resultEl.innerHTML = '<div class="result-ok">Quiz passed. Lesson complete.</div>';
  }

  document.getElementById("quiz-form").onsubmit = function (e) {
    e.preventDefault();
    let score = 0;
    const total = lesson.quiz.length;

    lesson.quiz.forEach((item, qIndex) => {
      const checked = document.querySelector(`input[name="q${qIndex}"]:checked`);
      if (checked && Number(checked.value) === item.answer) {
        score += 1;
      }
    });

    if (score === total) {
      const p = loadProgress();
      if (!p[lesson.id]) p[lesson.id] = { read: false, quizPassed: false };
      p[lesson.id].quizPassed = true;
      p[lesson.id].read = true;
      saveProgress(p);
      readCb.checked = true;
      resultEl.innerHTML = `<div class="result-ok">You scored ${score}/${total}. Lesson marked complete.</div>`;
    } else {
      resultEl.innerHTML = `<div class="result-bad">You scored ${score}/${total}. Review the lesson and try again.</div>`;
    }
  };
}

function findReply(agent, version, text) {
  const lower = text.toLowerCase();
  for (const item of agent.replies) {
    if (item.match.some((word) => lower.includes(word))) {
      return item.both || item[version];
    }
  }
  return agent.fallback;
}

function initPlaygroundPage() {
  const agentSelect = document.getElementById("agent-select");
  if (!agentSelect) return;

  const versionSelect = document.getElementById("version-select");
  const promptBox = document.getElementById("agent-prompt");
  const descBox = document.getElementById("agent-desc");
  const chipRow = document.getElementById("chip-row");
  const chatLog = document.getElementById("chat-log");
  const stepsEl = document.getElementById("steps-output");
  const chatForm = document.getElementById("chat-form");
  const chatInput = document.getElementById("chat-input");
  const clearBtn = document.getElementById("clear-chat-btn");

  function renderAgentInfo() {
    const agent = AGENTS[agentSelect.value];
    const ver = versionSelect.value;
    descBox.textContent = agent.description;
    promptBox.textContent = agent.prompts[ver];
    chipRow.innerHTML = agent.chips
      .map((chip) => `<button type="button" class="chip" data-chip="${escapeHtml(chip)}">${escapeHtml(chip)}</button>`)
      .join("");

    chipRow.querySelectorAll("button").forEach((btn) => {
      btn.onclick = function () {
        sendMessage(btn.getAttribute("data-chip"));
      };
    });
  }

  function sendMessage(rawText) {
    const text = rawText.trim();
    if (!text) return;

    const agent = AGENTS[agentSelect.value];
    const ver = versionSelect.value;
    const reply = findReply(agent, ver, text);

    const emptyHint = document.getElementById("empty-chat");
    if (emptyHint) emptyHint.remove();

    chatLog.innerHTML += `
      <div class="msg msg-user">${escapeHtml(text)}</div>
      <div class="msg msg-bot"><strong>${escapeHtml(agent.name)} (${ver}):</strong> ${escapeHtml(reply.answer)}</div>
    `;
    chatLog.scrollTop = chatLog.scrollHeight;

    stepsEl.innerHTML = `
      <p><strong>${escapeHtml(agent.name)} (${ver})</strong> — "${escapeHtml(text)}"</p>
      <ol class="steps-list">
        ${reply.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
      </ol>
    `;

    chatInput.value = "";
  }

  agentSelect.onchange = renderAgentInfo;
  versionSelect.onchange = renderAgentInfo;

  chatForm.onsubmit = function (e) {
    e.preventDefault();
    sendMessage(chatInput.value);
  };

  clearBtn.onclick = function () {
    chatLog.innerHTML = '<p id="empty-chat" class="muted">Select an example question above or type a message to start.</p>';
    stepsEl.innerHTML = '<p class="muted">Send a message to inspect the steps the agent took.</p>';
  };

  renderAgentInfo();
}

document.addEventListener("DOMContentLoaded", function () {
  initHomePage();
  initLessonPage();
  initPlaygroundPage();
});
