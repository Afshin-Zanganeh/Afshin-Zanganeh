// JavaScript port of VectorSequenceRecovery from INET 4.8.0 (LGPL-3.0-or-later).
// https://github.com/inet-framework/inet/blob/v4.8.0/src/inet/protocolelement/redundancy/VectorSequenceRecovery.cc
const SPACE = 65536;

export class VectorSequenceRecovery {
  constructor(historyLength = 2) {
    this.history = new Array(historyLength);
    this.reset();
  }

  reset() {
    this.recovered = SPACE - 1;
    this.history.fill(false);
    this.takeAny = true;
  }

  delta(seq) {
    const d = (seq - this.recovered + SPACE) % SPACE;
    return d >= SPACE / 2 ? d - SPACE : d;
  }

  classify(seq) {
    if (this.takeAny) return "accept";
    const d = this.delta(seq);
    const h = this.history.length;
    if (d > h || d <= -h) return "rogue";
    if (d <= 0) return this.history[-d] ? "duplicate" : "out-of-order";
    return d === 1 ? "accept" : "out-of-order";
  }

  process(seq) {
    const decision = this.classify(seq);
    let lost = 0;
    if (decision === "duplicate" || decision === "rogue") return { decision, lost };
    if (this.takeAny) {
      this.takeAny = false;
      this.history[0] = true;
      this.recovered = seq;
      return { decision, lost };
    }
    const d = this.delta(seq);
    if (d <= 0) {
      this.history[-d] = true;
    } else {
      for (let i = 0; i < d; i++) {
        if (!this.history.pop()) lost++;
        this.history.unshift(i === d - 1);
      }
      this.recovered = seq;
    }
    return { decision, lost };
  }
}
