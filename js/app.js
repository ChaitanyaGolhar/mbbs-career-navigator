import { Assessment } from "./assessment.js";
import { buildProfile, detectContradictions, getCandidatePathways } from "./profile.js";
import { generatePrompt } from "./prompt-generator.js";
import { copyText } from "./clipboard.js";

const app = document.querySelector("#app");
const assessment = new Assessment();

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;" }[c]));
}

function screen(html) {
  app.innerHTML = `<div class="brand"><span class="brand-name">MBBS Career Navigator</span><span class="eyebrow">V1</span></div>${html}`;
}

function start() {
  screen(`
    <section class="screen active hero">
      <div class="eyebrow">Career exploration, not career prediction</div>
      <h1>Understand your options before you commit.</h1>
      <p>This assessment maps your preferences, motivations, constraints and uncertainties, then turns them into a personalized ChatGPT research prompt.</p>
      <div class="notice">There is no "perfect career" score here. Your current choice is treated as a hypothesis to investigate.</div>
      <button class="primary-btn" id="startBtn">Start assessment</button>
    </section>
  `);
  document.querySelector("#startBtn").onclick = () => renderQuestion();
}

function renderQuestion(error = "") {
  const q = assessment.current();
  const value = assessment.answers[q.id];
  const progress = ((assessment.index + 1) / assessment.total()) * 100;

  screen(`
    <section class="screen active">
      <div class="progress-wrap">
        <div class="progress-meta"><span>${esc(q.section)}</span><span>${assessment.index + 1} / ${assessment.total()}</span></div>
        <div class="progress-track"><div class="progress-fill" style="width:${progress}%"></div></div>
      </div>
      <article class="question-card">
        <div class="eyebrow">${esc(q.id)}</div>
        <h2>${esc(q.question)}</h2>
        ${q.help ? `<div class="question-help">${esc(q.help)}</div>` : ""}
        <div id="answerArea">${renderInput(q, value)}</div>
        <div class="validation">${esc(error)}</div>
        <div class="question-actions">
          <button class="secondary-btn" id="backBtn" ${assessment.isFirst() ? "disabled" : ""}>Back</button>
          <button class="primary-btn" id="nextBtn">${assessment.isLast() ? "Build my profile" : "Continue"}</button>
        </div>
      </article>
    </section>
  `);

  bindInput(q);
  document.querySelector("#backBtn").onclick = () => { assessment.previous(); renderQuestion(); };
  document.querySelector("#nextBtn").onclick = () => submitQuestion(q);
}

function renderInput(q, value) {
  if (q.type === "single") {
    return `<div class="options">${q.options.map((x, i) => `
      <label class="option ${value === x ? "selected" : ""}">
        <input type="radio" name="${q.id}" value="${esc(x)}" ${value === x ? "checked" : ""}>
        <span>${esc(x)}</span>
      </label>`).join("")}</div>`;
  }

  if (q.type === "multi") {
    const selected = Array.isArray(value) ? value : [];
    return `<div class="options">${q.options.map(x => `
      <label class="option ${selected.includes(x) ? "selected" : ""}">
        <input type="checkbox" name="${q.id}" value="${esc(x)}" ${selected.includes(x) ? "checked" : ""}>
        <span>${esc(x)}</span>
      </label>`).join("")}</div>
      <div class="small-note">${q.max ? `Select up to ${q.max}.` : "Select all that apply."}</div>`;
  }

  if (q.type === "scale") {
    return `<div class="scale">${[1,2,3,4,5].map(n => `<button type="button" class="scale-btn ${Number(value) === n ? "selected" : ""}" data-value="${n}">${n}</button>`).join("")}</div>
      <div class="scale-labels"><span>${esc(q.minLabel || "Lower")}</span><span>${esc(q.maxLabel || "Higher")}</span></div>`;
  }

  if (q.type === "textarea") {
    return `<textarea class="text-input" id="${q.id}" placeholder="${esc(q.placeholder || "")}">${esc(value || "")}</textarea>`;
  }

  if (q.type === "ranking") {
    const current = Array.isArray(value) && value.length ? value : [...q.options];
    return `<div class="rank-list">${current.map((x, i) => `
      <div class="rank-row">
        <span class="rank-number">${i + 1}</span>
        <span>${esc(x)}</span>
        <button type="button" class="rank-up" data-index="${i}" ${i === 0 ? "disabled" : ""}>↑</button>
        <button type="button" class="rank-down" data-index="${i}" ${i === current.length - 1 ? "disabled" : ""}>↓</button>
      </div>`).join("")}</div>
      <div class="small-note">Rank the five priorities that matter most. The first five positions will be saved.</div>`;
  }
}

function bindInput(q) {
  if (q.type === "single") {
    document.querySelectorAll(`input[name="${q.id}"]`).forEach(input => {
      input.onchange = () => {
        document.querySelectorAll(`.option:has(input[name="${q.id}"])`).forEach(el => el.classList.remove("selected"));
        input.closest(".option").classList.add("selected");
      };
    });
  }

  if (q.type === "multi") {
    document.querySelectorAll(`input[name="${q.id}"]`).forEach(input => {
      input.onchange = () => {
        const checked = [...document.querySelectorAll(`input[name="${q.id}"]:checked`)];
        if (q.max && checked.length > q.max) {
          input.checked = false;
          return;
        }
        input.closest(".option").classList.toggle("selected", input.checked);
      };
    });
  }

  if (q.type === "scale") {
    document.querySelectorAll(".scale-btn").forEach(btn => {
      btn.onclick = () => {
        document.querySelectorAll(".scale-btn").forEach(x => x.classList.remove("selected"));
        btn.classList.add("selected");
      };
    });
  }

  if (q.type === "ranking") {
    document.querySelectorAll(".rank-up, .rank-down").forEach(btn => {
      btn.onclick = () => {
        const current = [...(assessment.answers[q.id] || q.options)];
        const i = Number(btn.dataset.index);
        const j = btn.classList.contains("rank-up") ? i - 1 : i + 1;
        if (j < 0 || j >= current.length) return;
        [current[i], current[j]] = [current[j], current[i]];
        assessment.answers[q.id] = current;
        renderQuestion();
      };
    });
  }
}

function readInput(q) {
  if (q.type === "single") return document.querySelector(`input[name="${q.id}"]:checked`)?.value;
  if (q.type === "multi") return [...document.querySelectorAll(`input[name="${q.id}"]:checked`)].map(x => x.value);
  if (q.type === "scale") return Number(document.querySelector(".scale-btn.selected")?.dataset.value);
  if (q.type === "textarea") return document.querySelector(`#${q.id}`).value.trim();
  if (q.type === "ranking") return assessment.answers[q.id] || q.options;
}

function validate(q, value) {
  if (q.type === "multi" && (!value || value.length === 0)) return "Select at least one option.";
  if (q.type !== "multi" && q.type !== "ranking" && !value) return "Please answer this question.";
  if (q.type === "textarea" && value.length < (q.minLength || 10)) return `Please write at least ${q.minLength || 10} characters.`;
  return "";
}

function submitQuestion(q) {
  const value = readInput(q);
  const error = validate(q, value);
  if (error) return renderQuestion(error);
  assessment.record(value);
  if (assessment.isLast()) return showProfile();
  assessment.next();
  renderQuestion();
}

function showProfile() {
  const profile = buildProfile(assessment.answers);
  const contradictions = detectContradictions(assessment.answers, profile);
  const candidates = getCandidatePathways(assessment.answers, profile);
  assessment.profile = { ...profile, contradictions, candidates };

  screen(`
    <section class="screen active">
      <div class="eyebrow">Your career exploration profile</div>
      <h1>Patterns, not a verdict.</h1>
      <p class="question-help">This is a description of your current preferences and decision context. It is not a prediction of your career.</p>

      <div class="result-grid">
        <div class="result-card"><h3>Current direction</h3><p>${esc(assessment.answers["currentThinking.currentPreference"] || "Not sure")}</p></div>
        <div class="result-card"><h3>Career clarity</h3><p>${esc(profile.careerClarity)}</p></div>
        <div class="result-card"><h3>Work orientation</h3><div class="tag-list">
          <span class="tag">Clinical: ${profile.clinicalOrientation}</span>
          <span class="tag">Patient: ${profile.patientOrientation}</span>
          <span class="tag">Research: ${profile.researchOrientation}</span>
          <span class="tag">Technology: ${profile.technologyOrientation}</span>
          <span class="tag">Entrepreneurship: ${profile.entrepreneurshipOrientation}</span>
        </div></div>
        <div class="result-card"><h3>Priorities</h3><ul>${(assessment.answers["tradeoffs.careerPriorities"] || []).slice(0,5).map(x => `<li>${esc(x)}</li>`).join("") || "<li>Not specified</li>"}</ul></div>
        <div class="result-card"><h3>Constraints</h3><ul>${(profile.majorConstraints.length ? profile.majorConstraints : ["None explicitly identified"]).map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>
        <div class="result-card"><h3>Potential tensions</h3><ul>${(contradictions.length ? contradictions : ["No major tension detected from the current answers."]).map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>
        <div class="result-card"><h3>Major unknowns</h3><ul>${(profile.majorUnknowns.length ? profile.majorUnknowns : ["None explicitly identified"]).map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>
      </div>

      <div class="result-card">
        <h3>Choose a pathway to investigate</h3>
        <p class="small-note">These are pathways worth investigating based on your answers. They are not recommendations.</p>
        <div class="candidate-grid" id="candidates">
          ${candidates.map((c, i) => `<button class="candidate ${i===0 ? "selected" : ""}" data-path="${esc(c.path)}"><div>${esc(c.path)}</div><div class="small-note">${esc(c.reason)}</div></button>`).join("")}
        </div>
        <button class="primary-btn" id="generateBtn">Generate my ChatGPT prompt</button>
      </div>
    </section>
  `);

  let selected = candidates[0]?.path;
  document.querySelectorAll(".candidate").forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll(".candidate").forEach(x => x.classList.remove("selected"));
      btn.classList.add("selected");
      selected = btn.dataset.path;
    };
  });

  document.querySelector("#generateBtn").onclick = () => {
    assessment.selectedPathway = selected;
    showPrompt();
  };
}

function showPrompt() {
  const prompt = generatePrompt(assessment.answers, assessment.profile, assessment.profile.contradictions, assessment.selectedPathway);

  screen(`
    <section class="screen active">
      <div class="eyebrow">Personalized research prompt</div>
      <h1>Take this conversation to ChatGPT.</h1>
      <p class="question-help">Copy the prompt below and paste it into ChatGPT. It contains your current context, preferences, constraints, uncertainties and the pathway you want to stress-test.</p>
      <textarea class="prompt-box" readonly>${esc(prompt)}</textarea>
      <div class="prompt-actions">
        <button class="copy-btn" id="copyBtn">Copy prompt</button>
        <button class="secondary-btn" id="restartBtn">Retake assessment</button>
      </div>
      <p class="small-note" id="copyStatus"></p>
    </section>
  `);

  document.querySelector("#copyBtn").onclick = async () => {
    try {
      await copyText(prompt);
      document.querySelector("#copyStatus").textContent = "Copied to clipboard.";
      document.querySelector("#copyBtn").textContent = "Copied";
    } catch {
      document.querySelector("#copyStatus").textContent = "Clipboard access failed. Select the prompt and copy it manually.";
    }
  };

  document.querySelector("#restartBtn").onclick = () => {
    location.reload();
  };
}

start();
