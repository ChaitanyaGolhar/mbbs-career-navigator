import { QUESTIONS, ADAPTIVE } from "./questions.js";
import { chooseAdaptiveBranch } from "./branching.js";
import { setNested } from "./state.js";

export class Assessment {
  constructor() {
    this.answers = {};
    this.questions = QUESTIONS;
    this.index = 0;
    this.branch = null;
    this.queue = [...QUESTIONS];
  }

  current() { return this.queue[this.index]; }

  record(value) {
    const q = this.current();
    this.answers[q.id] = value;
    setNested(this.answers, q.field, value);
  }

  next() {
    if (this.index === QUESTIONS.length - 1 && !this.branch) {
      this.branch = chooseAdaptiveBranch(this.answers);
      this.queue = [...QUESTIONS, ...ADAPTIVE[this.branch]];
    }
    if (this.index < this.queue.length - 1) this.index++;
  }

  previous() {
    if (this.index > 0) this.index--;
  }

  isFirst() { return this.index === 0; }
  isLast() { return this.index === this.queue.length - 1; }
  total() { return this.queue.length; }
}
