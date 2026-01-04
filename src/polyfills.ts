const g = globalThis as any;
if (typeof g.global === "undefined") {
  g.global = globalThis;
}
