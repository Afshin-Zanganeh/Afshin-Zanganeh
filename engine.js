// Two-path network model around the recovery function. One tick = one frame period.
import { VectorSequenceRecovery } from "./recovery.js";

export class Network {
  constructor({ delay = { A: 3, B: 5 }, loss = { A: 0, B: 0 }, history = 8, resetTimeout = 20, random = Math.random } = {}) {
    Object.assign(this, { delay: { ...delay }, loss: { ...loss }, resetTimeout, random });
    this.cut = { A: false, B: false };
    this.recovery = new VectorSequenceRecovery(history);
    this.now = 0;
    this.lastAccepted = null;
    this.copies = [];
    this.frames = [];
    this.count = { sent: 0, delivered: 0, duplicate: 0, rogue: 0, missing: 0, repeated: 0, resets: 0 };
  }

  setCut(path, cut) {
    this.cut[path] = cut;
    if (cut) for (const c of this.copies) if (c.path === path && c.state === "flight") this.drop(c, this.now);
  }

  drop(copy, at) {
    copy.state = "lost";
    copy.lostAt = at;
    this.frames[copy.seq - 1][copy.path] = "lost";
    this.settle(this.frames[copy.seq - 1]);
  }

  settle(frame) {
    if (frame.receiver === "waiting" && frame.A !== "flight" && frame.B !== "flight") {
      frame.receiver = "missing";
      this.count.missing++;
    }
  }

  tick() {
    this.now++;
    // The merger's timer fires before frames that arrive at the same moment.
    if (this.lastAccepted !== null && this.now - this.lastAccepted >= this.resetTimeout) {
      this.recovery.reset();
      this.count.resets++;
      this.lastAccepted = null;
    }
    for (const c of this.copies) {
      if (c.state !== "flight") continue;
      if (c.dropAt !== null && this.now >= c.dropAt) this.drop(c, this.now);
      else if (this.now >= c.arrives) this.arrive(c);
    }
    this.copies = this.copies.filter((c) => c.state === "flight" || this.now - (c.arrivedAt ?? c.lostAt) < 4);
    this.send();
  }

  arrive(copy) {
    const { decision } = this.recovery.process(copy.seq);
    const frame = this.frames[copy.seq - 1];
    const passed = decision === "accept" || decision === "out-of-order";
    copy.arrivedAt = this.now;
    copy.state = frame[copy.path] = passed ? "passed" : decision;
    if (passed) {
      this.lastAccepted = this.now;
      if (frame.receiver === "delivered" || frame.receiver === "repeated") {
        frame.receiver = "repeated";
        this.count.repeated++;
      } else {
        frame.receiver = "delivered";
        this.count.delivered++;
      }
    } else this.count[decision]++;
    this.settle(frame);
  }

  send() {
    const seq = ++this.count.sent;
    this.frames.push({ seq, A: "flight", B: "flight", receiver: "waiting" });
    for (const path of ["A", "B"]) {
      const delay = this.delay[path];
      const copy = { seq, path, sentAt: this.now, arrives: this.now + delay, dropAt: null, state: "flight" };
      this.copies.push(copy);
      if (this.cut[path]) this.drop(copy, this.now);
      else if (this.random() < this.loss[path]) copy.dropAt = this.now + Math.ceil(delay / 2);
    }
  }
}

export const scenarios = {
  failure: {
    name: "Path failure",
    options: { delay: { A: 3, B: 5 }, history: 8, resetTimeout: 20 },
    text: "Both paths work. Path A is about to be cut.",
    events: [
      [12, "A", true, "Path A is cut. Path B already carries the same frames, so the receiver misses nothing."],
      [28, "A", false, "Path A is back. Its copies arrive first again, and path B's become duplicates."],
    ],
  },
  loss: {
    name: "Random loss",
    options: { delay: { A: 3, B: 5 }, loss: { A: 0.25, B: 0.25 }, history: 8, resetTimeout: 20 },
    text: "Each path loses about 1 frame in 4. The receiver only misses a frame when both copies are lost, about 1 in 16.",
    events: [],
  },
  history: {
    name: "History too short",
    options: { delay: { A: 2, B: 11 }, history: 4, resetTimeout: 16 },
    text: "Path B is 9 frames behind, but the history only covers 4. Path B's copies look rogue. So far that is harmless.",
    events: [
      [16, "A", true, "Path A is cut. The merge point has to wait until path B catches up."],
      [40, "A", false, "Path A is back, but its frames are now too far ahead, so they are rejected as rogue."],
      [54, "B", true, "Path B is cut. Path A works, yet nothing gets through until the reset timer clears the history."],
      [71, null, null, "The reset timer cleared the history and delivery resumed. A history longer than the delay difference avoids this outage."],
    ],
  },
};
