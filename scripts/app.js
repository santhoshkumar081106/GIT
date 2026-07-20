/* Shared utilities for Calculator Galaxy */

(function (global) {
  const app = {
    // Sleep helper for simulated async
    sleep(ms) {
      return new Promise((r) => setTimeout(r, ms));
    },

    // localStorage JSON helpers
    readJSON(key, fallback = null) {
      try {
        const raw = localStorage.getItem(key);
        if (!raw) return fallback;
        return JSON.parse(raw);
      } catch {
        return fallback;
      }
    },
    writeJSON(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
      } catch {
        return false;
      }
    },

    // Append history items; keep it bounded
    pushHistory(item, maxItems = 200) {
      const key = 'calc:history';
      const list = this.readJSON(key, []) || [];
      list.unshift(item);
      const next = list.slice(0, maxItems);
      this.writeJSON(key, next);
      return next;
    },

    clearHistory() {
      this.writeJSON('calc:history', []);
    },

    getHistory() {
      return this.readJSON('calc:history', []) || [];
    },

    // Safe formatting
    formatNumber(n) {
      if (!Number.isFinite(n)) return 'NaN';
      // Avoid exponential surprises for typical calculator use
      const abs = Math.abs(n);
      if (abs !== 0 && (abs >= 1e12 || abs < 1e-9)) {
        return n.toExponential(10).replace(/(?:\.0+|0+)e/, 'e');
      }
      // Trim trailing zeros
      return String(n).replace(/\.0+$/, '').replace(/(\.\d*?)0+$/, '$1');
    },

    // Calculator engine: computes a binary op.
    // op: '+', '-', '*', '/', '%'
    compute(a, b, op) {
      switch (op) {
        case '+':
          return a + b;
        case '-':
          return a - b;
        case '*':
          return a * b;
        case '/':
          return b === 0 ? NaN : a / b;
        case '%':
          return b === 0 ? NaN : (a / 100) * b;
        default:
          return NaN;
      }
    },
  };

  global.app = app;
})(window);

