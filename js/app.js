import { Assessment } from "./assessment.js";
import {
  buildProfile,
  detectContradictions,
  getCandidatePathways
} from "./profile.js";
import { generatePrompt } from "./prompt-generator.js";
import { copyText } from "./clipboard.js";
import { getNested } from "./state.js";

const app =
  document.querySelector("#app");

const assessment =
  new Assessment();

function esc(value) {
  return String(value ?? "").replace(
    /[&<>"']/g,
    (char) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
      })[char]
  );
}

function screen(html) {
  app.innerHTML = `
    <div class="brand">
      <span class="brand-name">
        MBBS Career Navigator
      </span>

      <span class="eyebrow">
        V2
      </span>
    </div>

    ${html}
  `;
}

function start() {
  screen(`
    <section class="hero">

      <div class="eyebrow">
        Career exploration, not career prediction
      </div>

      <h1>
        Understand your options before you commit.
      </h1>

      <p>
        This assessment maps your preferences,
        motivations, constraints and uncertainties,
        then turns them into a personalized
        ChatGPT research prompt.
      </p>

      <div class="notice">
        There is no "perfect career" score here.
        Your current choice is treated as a hypothesis
        to investigate.
      </div>

      <button
        class="primary-btn"
        id="startBtn"
      >
        Start assessment
      </button>

    </section>
  `);

  document.querySelector(
    "#startBtn"
  ).onclick = () =>
    renderQuestion();
}

function renderQuestion(
  error = ""
) {
  const question =
    assessment.current();

  if (!question) {
    showProfile();
    return;
  }

  const value =
    assessment.answers[
      question.id
    ];

  const progress =
    (
      (assessment.index + 1) /
      assessment.total()
    ) * 100;

  screen(`
    <section>

      <div class="progress-wrap">

        <div class="progress-meta">

          <span>
            ${esc(question.section)}
          </span>

          <span>
            ${assessment.currentNumber()}
            /
            ${assessment.total()}
          </span>

        </div>

        <div class="progress-track">
          <div
            class="progress-fill"
            style="width:${progress}%"
          ></div>
        </div>

      </div>

      <article class="question-card">

        <div class="eyebrow">
          ${esc(question.id)}
        </div>

        <h2>
          ${esc(question.question)}
        </h2>

        ${
          question.help
            ? `
              <div class="question-help">
                ${esc(question.help)}
              </div>
            `
            : ""
        }

        <div id="answerArea">
          ${renderInput(
            question,
            value
          )}
        </div>

        <div class="validation">
          ${esc(error)}
        </div>

        <div class="question-actions">

          <button
            class="secondary-btn"
            id="backBtn"
            ${
              assessment.isFirst()
                ? "disabled"
                : ""
            }
          >
            Back
          </button>

          <button
            class="primary-btn"
            id="nextBtn"
          >
            ${
              assessment.isLast()
                ? "Build my profile"
                : "Continue"
            }
          </button>

        </div>

      </article>

    </section>
  `);

  bindInput(question);

  document.querySelector(
    "#backBtn"
  ).onclick = () => {
    assessment.previous();
    renderQuestion();
  };

  document.querySelector(
    "#nextBtn"
  ).onclick = () =>
    submitQuestion(question);
}

function renderInput(
  question,
  value
) {
  if (
    question.type ===
    "single"
  ) {
    return `
      <div class="options">

        ${question.options
          .map(
            (option) => `
              <label
                class="option ${
                  value === option
                    ? "selected"
                    : ""
                }"
              >

                <input
                  type="radio"
                  name="${question.id}"
                  value="${esc(option)}"
                  ${
                    value === option
                      ? "checked"
                      : ""
                  }
                />

                <span>
                  ${esc(option)}
                </span>

              </label>
            `
          )
          .join("")}

      </div>
    `;
  }

  if (
    question.type ===
    "multi"
  ) {
    const selected =
      Array.isArray(value)
        ? value
        : [];

    return `
      <div class="options">

        ${question.options
          .map(
            (option) => `
              <label
                class="option ${
                  selected.includes(
                    option
                  )
                    ? "selected"
                    : ""
                }"
              >

                <input
                  type="checkbox"
                  name="${question.id}"
                  value="${esc(option)}"
                  ${
                    selected.includes(
                      option
                    )
                      ? "checked"
                      : ""
                  }
                />

                <span>
                  ${esc(option)}
                </span>

              </label>
            `
          )
          .join("")}

      </div>

      <div class="small-note">
        ${
          question.max
            ? `Select up to ${question.max}.`
            : "Select all that apply."
        }
      </div>
    `;
  }

  if (
    question.type ===
    "scale"
  ) {
    return `
      <div class="scale">

        ${[1,2,3,4,5]
          .map(
            (number) => `
              <button
                type="button"
                class="scale-btn ${
                  Number(value) === number
                    ? "selected"
                    : ""
                }"
                data-value="${number}"
              >
                ${number}
              </button>
            `
          )
          .join("")}

      </div>

      <div class="scale-labels">

        <span>
          ${esc(
            question.minLabel ||
            "Lower"
          )}
        </span>

        <span>
          ${esc(
            question.maxLabel ||
            "Higher"
          )}
        </span>

      </div>
    `;
  }

  if (
    question.type ===
    "textarea"
  ) {
    return `
      <textarea
        class="text-input"
        id="${question.id}"
        placeholder="${esc(
          question.placeholder ||
          ""
        )}"
      >${esc(value || "")}</textarea>
    `;
  }

  if (
    question.type ===
    "ranking"
  ) {
    const current =
      Array.isArray(value) &&
      value.length
        ? value
        : [
            ...question.options
          ];

    return `
      <div class="rank-list">

        ${current
          .map(
            (option,index) => `
              <div class="rank-row">

                <span class="rank-number">
                  ${index + 1}
                </span>

                <span>
                  ${esc(option)}
                </span>

                <button
                  type="button"
                  class="rank-up"
                  data-index="${index}"
                  ${
                    index === 0
                      ? "disabled"
                      : ""
                  }
                >
                  ↑
                </button>

                <button
                  type="button"
                  class="rank-down"
                  data-index="${index}"
                  ${
                    index ===
                    current.length - 1
                      ? "disabled"
                      : ""
                  }
                >
                  ↓
                </button>

              </div>
            `
          )
          .join("")}

      </div>

      <div class="small-note">
        Rank the five priorities
        that matter most.
      </div>
    `;
  }

  return "";
}

function bindInput(question) {
  if (
    question.type ===
    "single"
  ) {
    document
      .querySelectorAll(
        `input[name="${question.id}"]`
      )
      .forEach((input) => {

        input.onchange =
          () => {

            document
              .querySelectorAll(
                `.option:has(input[name="${question.id}"])`
              )
              .forEach(
                (element) =>
                  element.classList.remove(
                    "selected"
                  )
              );

            input
              .closest(".option")
              .classList.add(
                "selected"
              );
          };
      });
  }

  if (
    question.type ===
    "multi"
  ) {
    document
      .querySelectorAll(
        `input[name="${question.id}"]`
      )
      .forEach((input) => {

        input.onchange =
          () => {

            const checked =
              [
                ...document.querySelectorAll(
                  `input[name="${question.id}"]:checked`
                )
              ];

            if (
              question.max &&
              checked.length >
                question.max
            ) {
              input.checked =
                false;

              return;
            }

            input
              .closest(".option")
              .classList.toggle(
                "selected",
                input.checked
              );
          };
      });
  }

  if (
    question.type ===
    "scale"
  ) {
    document
      .querySelectorAll(
        ".scale-btn"
      )
      .forEach((button) => {

        button.onclick =
          () => {

            document
              .querySelectorAll(
                ".scale-btn"
              )
              .forEach(
                (element) =>
                  element.classList.remove(
                    "selected"
                  )
              );

            button.classList.add(
              "selected"
            );
          };
      });
  }

  if (
    question.type ===
    "ranking"
  ) {
    document
      .querySelectorAll(
        ".rank-up,.rank-down"
      )
      .forEach((button) => {

        button.onclick =
          () => {

            const current =
              [
                ...(
                  assessment
                    .answers[
                      question.id
                    ] ||
                  question.options
                )
              ];

            const index =
              Number(
                button.dataset.index
              );

            const next =
              button.classList.contains(
                "rank-up"
              )
                ? index - 1
                : index + 1;

            if (
              next < 0 ||
              next >=
                current.length
            ) {
              return;
            }

            [
              current[index],
              current[next]
            ] = [
              current[next],
              current[index]
            ];

            assessment
              .answers[
                question.id
              ] = current;

            renderQuestion();
          };
      });
  }
}

function readInput(
  question
) {
  if (
    question.type ===
    "single"
  ) {
    return document.querySelector(
      `input[name="${question.id}"]:checked`
    )?.value;
  }

  if (
    question.type ===
    "multi"
  ) {
    return [
      ...document.querySelectorAll(
        `input[name="${question.id}"]:checked`
      )
    ].map(
      (input) =>
        input.value
    );
  }

  if (
    question.type ===
    "scale"
  ) {
    const selected =
      document.querySelector(
        ".scale-btn.selected"
      );

    return selected
      ? Number(
          selected.dataset.value
        )
      : null;
  }

  if (
    question.type ===
    "textarea"
  ) {
    return document
      .querySelector(
        `#${question.id}`
      )
      .value
      .trim();
  }

  if (
    question.type ===
    "ranking"
  ) {
    return (
      assessment
        .answers[
          question.id
        ] ||
      question.options
    );
  }

  return null;
}

function validate(
  question,
  value
) {
  if (
    question.type ===
      "multi" &&
    (!value ||
      value.length === 0)
  ) {
    return "Select at least one option.";
  }

  if (
    question.type !==
      "multi" &&
    question.type !==
      "ranking" &&
    !value
  ) {
    return "Please answer this question.";
  }

  if (
    question.type ===
      "textarea" &&
    value.length <
      (
        question.minLength ||
        10
      )
  ) {
    return `Please write at least ${
      question.minLength ||
      10
    } characters.`;
  }

  return "";
}

function submitQuestion(
  question
) {
  const value =
    readInput(question);

  const error =
    validate(
      question,
      value
    );

  if (error) {
    renderQuestion(error);
    return;
  }

  /*
   * Save the answer.
   */
  assessment.record(value);

  /*
   * Move forward.
   *
   * If this was Q26, Assessment.next()
   * creates the adaptive branch.
   */
  assessment.next();

  /*
   * If no question remains, we are finished.
   */
  if (
    assessment.isLast()
  ) {
    showProfile();
    return;
  }

  /*
   * Otherwise render the next question.
   */
  renderQuestion();
}

function showProfile() {
  const profile =
    buildProfile(
      assessment.answers
    );

  const contradictions =
    detectContradictions(
      assessment.answers,
      profile
    );

  const candidates =
    getCandidatePathways(
      assessment.answers,
      profile
    );

  assessment.profile = {
    ...profile,
    contradictions,
    candidates
  };

  screen(`
    <section>

      <div class="eyebrow">
        Your career exploration profile
      </div>

      <h1>
        Patterns, not a verdict.
      </h1>

      <p class="question-help">
        This describes your current preferences,
        constraints and uncertainties. It is not
        a prediction of your career.
      </p>

      <div class="result-grid">

        <div class="result-card">

          <h3>
            Current direction
          </h3>

          <p>
            ${esc(
              getNested(assessment.answers, "currentThinking.currentPreference") ||
              "Not sure"
            )}
          </p>

        </div>

        <div class="result-card">

          <h3>
            Career clarity
          </h3>

          <p>
            ${esc(
              profile.careerClarity
            )}
          </p>

        </div>

        <div class="result-card">

          <h3>
            Work orientation
          </h3>

          <div class="tag-list">

            <span class="tag">
              Clinical:
              ${profile.clinicalOrientation}
            </span>

            <span class="tag">
              Patient:
              ${profile.patientOrientation}
            </span>

            <span class="tag">
              Research:
              ${profile.researchOrientation}
            </span>

            <span class="tag">
              Technology:
              ${profile.technologyOrientation}
            </span>

            <span class="tag">
              Entrepreneurship:
              ${profile.entrepreneurshipOrientation}
            </span>

          </div>

        </div>

        <div class="result-card">

          <h3>
            Priorities
          </h3>

          <ul>
            ${
              (
                getNested(assessment.answers, "tradeoffs.careerPriorities", []) || []
              )
              .slice(0,5)
              .map(
                (item) =>
                  `<li>${esc(item)}</li>`
              )
              .join("") ||
              "<li>Not specified</li>"
            }
          </ul>

        </div>

        <div class="result-card">

          <h3>
            Constraints
          </h3>

          <ul>
            ${
              (
                profile.majorConstraints
                  .length
                  ? profile.majorConstraints
                  : [
                      "None explicitly identified"
                    ]
              )
              .map(
                (item) =>
                  `<li>${esc(item)}</li>`
              )
              .join("")
            }
          </ul>

        </div>

        <div class="result-card">

          <h3>
            Potential tensions
          </h3>

          <ul>
            ${
              (
                contradictions.length
                  ? contradictions
                  : [
                      "No major tension detected from the current answers."
                    ]
              )
              .map(
                (item) =>
                  `<li>${esc(item)}</li>`
              )
              .join("")
            }
          </ul>

        </div>

      </div>

      <div class="result-card">

        <h3>
          Choose a pathway to investigate
        </h3>

        <p class="small-note">
          These are investigation candidates,
          not career recommendations.
        </p>

        <div
          class="candidate-grid"
          id="candidates"
        >

          ${
            candidates.length
              ? candidates
                  .map(
                    (
                      candidate,
                      index
                    ) => `
                      <button
                        class="candidate ${
                          index === 0
                            ? "selected"
                            : ""
                        }"
                        data-path="${esc(
                          candidate.path
                        )}"
                      >

                        <div>
                          ${esc(
                            candidate.path
                          )}
                        </div>

                        <div class="small-note">
                          ${esc(
                            candidate.reason
                          )}
                        </div>

                      </button>
                    `
                  )
                  .join("")
              : `
                <p class="small-note">
                  No candidates detected.
                </p>
              `
          }

        </div>

        <button
          class="primary-btn"
          id="generateBtn"
        >
          Generate my ChatGPT prompt
        </button>

      </div>

    </section>
  `);

  let selected =
    candidates[0]?.path ||
    null;

  document
    .querySelectorAll(
      ".candidate"
    )
    .forEach(
      (button) => {

        button.onclick =
          () => {

            document
              .querySelectorAll(
                ".candidate"
              )
              .forEach(
                (element) =>
                  element.classList.remove(
                    "selected"
                  )
              );

            button.classList.add(
              "selected"
            );

            selected =
              button.dataset.path;
          };
      }
    );

  document.querySelector(
    "#generateBtn"
  ).onclick = () => {

    assessment.selectedPathway =
      selected;

    showPrompt(
      selected
    );
  };
}

function showPrompt(
  pathway
) {
  /*
   * ALWAYS rebuild everything from the final
   * assessment answers.
   */

  const profile =
    buildProfile(
      assessment.answers
    );

  const contradictions =
    detectContradictions(
      assessment.answers,
      profile
    );

  const prompt =
    generatePrompt(
      assessment.answers,
      profile,
      contradictions,
      pathway
    );

  assessment.profile = {
    ...profile,
    contradictions,
    candidates:
      assessment.profile?.candidates ||
      []
  };

  assessment.selectedPathway =
    pathway;

  screen(`
    <section>

      <div class="eyebrow">
        Personalized research prompt
      </div>

      <h1>
        Take this conversation to ChatGPT.
      </h1>

      <p class="question-help">
        The prompt below is generated directly
        from your assessment answers.
      </p>

      <div class="notice">

        <strong>
          Pathway being investigated:
        </strong>

        <br />

        ${esc(
          pathway ||
          "No pathway selected"
        )}

      </div>

      <textarea
        class="prompt-box"
        readonly
      >${esc(prompt)}</textarea>

      <div class="prompt-actions">

        <button
          class="copy-btn"
          id="copyBtn"
        >
          Copy prompt
        </button>

        <button
          class="secondary-btn"
          id="restartBtn"
        >
          Retake assessment
        </button>

      </div>

      <p
        class="small-note"
        id="copyStatus"
      ></p>

      <div class="debug">
        Prompt generated from:
        ${Object.keys(
          assessment.answers
        ).length}
        stored answer fields.
        Adaptive branch:
        ${esc(
          assessment.branch ||
          "none"
        )}
      </div>

    </section>
  `);

  document.querySelector(
    "#copyBtn"
  ).onclick = async () => {

    try {

      await copyText(
        prompt
      );

      document.querySelector(
        "#copyStatus"
      ).textContent =
        "Copied to clipboard.";

      document.querySelector(
        "#copyBtn"
      ).textContent =
        "Copied";

    } catch {

      document.querySelector(
        "#copyStatus"
      ).textContent =
        "Clipboard access failed. Select the prompt manually and copy it.";
    }
  };

  document.querySelector(
    "#restartBtn"
  ).onclick = () => {

    location.reload();
  };
}

start();
