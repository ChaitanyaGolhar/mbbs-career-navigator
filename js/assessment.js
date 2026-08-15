import { QUESTIONS, ADAPTIVE } from "./questions.js";
import { chooseAdaptiveBranch } from "./branching.js";
import { setNested } from "./state.js";

export class Assessment {
  constructor() {
    this.answers = {};
    this.index = 0;
    this.branch = null;
    this.queue = [...QUESTIONS];
    this.selectedPathway = null;
    this.profile = null;
  }

  current() {
    return this.queue[this.index];
  }

  record(value) {
    const question = this.current();

    if (!question) return;

    this.answers[question.id] = value;

    if (question.field) {
      setNested(
        this.answers,
        question.field,
        value
      );
    }
  }

  next() {
    /*
     * IMPORTANT:
     *
     * The adaptive branch is inserted when the
     * student has just completed Q26.
     */

    if (
      this.index === QUESTIONS.length - 1 &&
      !this.branch
    ) {
      this.branch =
        chooseAdaptiveBranch(
          this.answers
        );

      const adaptiveQuestions =
        ADAPTIVE[this.branch] || [];

      this.queue = [
        ...QUESTIONS,
        ...adaptiveQuestions
      ];
    }

    if (
      this.index <
      this.queue.length - 1
    ) {
      this.index++;
    }
  }

  previous() {
    if (this.index > 0) {
      this.index--;
    }
  }

  isFirst() {
    return this.index === 0;
  }

  isLast() {
    return (
      this.index ===
      this.queue.length - 1
    );
  }

  total() {
    return this.queue.length;
  }

  currentNumber() {
    return this.index + 1;
  }
}
