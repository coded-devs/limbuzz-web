import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import ts from "typescript";

type Node = { type: unknown; props: Record<string, unknown> };
type Handler = (event?: Record<string, unknown>) => void;
const compiled = ts.transpileModule(
  readFileSync("src/components/landing/sos-signal.tsx", "utf8"),
  {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      jsx: ts.JsxEmit.ReactJSX,
    },
  },
).outputText;

function harness(reducedMotion = false) {
  const state: unknown[] = [];
  let cursor = 0;
  let mounted = false;
  let now = 0;
  let nextId = 0;
  let cleanup: (() => void) | undefined;
  const frames = new Map<number, (time: number) => void>();
  const timers = new Map<number, { due: number; callback: () => void }>();
  const events = new Map<string, () => void>();
  const jsx = (type: unknown, props: Node["props"]): Node => ({ type, props });
  const loaded = { exports: {} as { SOSSignal: () => Node } };
  runInNewContext(compiled, {
    exports: loaded.exports,
    module: loaded,
    require(name: string) {
      if (name === "react/jsx-runtime") return { jsx, jsxs: jsx };
      if (name === "next/image") return { default: "Image" };
      if (name === "lucide-react") return {};
      assert.equal(name, "react");
      return {
        useState(initial: unknown) {
          const index = cursor++;
          if (!mounted) state[index] = initial;
          return [
            state[index],
            (value: unknown) => {
              state[index] = value;
            },
          ];
        },
        useRef(initial: unknown) {
          const index = cursor++;
          if (!mounted) state[index] = { current: initial };
          return state[index];
        },
        useEffect(effect: () => () => void) {
          if (!mounted) cleanup = effect();
        },
      };
    },
    performance: { now: () => now },
    requestAnimationFrame(callback: (time: number) => void) {
      frames.set(++nextId, callback);
      return nextId;
    },
    cancelAnimationFrame(id: number) {
      frames.delete(id);
    },
    setTimeout(callback: () => void, delay: number) {
      timers.set(++nextId, { due: now + delay, callback });
      return nextId;
    },
    clearTimeout(id: number) {
      timers.delete(id);
    },
    matchMedia() {
      return {
        matches: reducedMotion,
        addEventListener() {},
        removeEventListener() {},
      };
    },
    window: {
      addEventListener(name: string, callback: () => void) {
        events.set(`window:${name}`, callback);
      },
      removeEventListener(name: string) {
        events.delete(`window:${name}`);
      },
    },
    document: {
      addEventListener(name: string, callback: () => void) {
        events.set(`document:${name}`, callback);
      },
      removeEventListener(name: string) {
        events.delete(`document:${name}`);
      },
    },
  });
  function render() {
    cursor = 0;
    const result = loaded.exports.SOSSignal();
    mounted = true;
    return result;
  }
  function nodes(value: unknown): Node[] {
    if (Array.isArray(value)) return value.flatMap(nodes);
    if (!value || typeof value !== "object" || !("props" in value)) return [];
    const node = value as Node;
    return [node, ...nodes(node.props.children)];
  }
  function find(selector: string) {
    const node = nodes(render()).find(
      (node) =>
        node.props["aria-label"] === selector ||
        node.props.className === selector,
    );
    assert.ok(node, `Missing control: ${selector}`);
    return node;
  }
  function advance(ms: number) {
    now += ms;
    const pending = [...frames.values()];
    frames.clear();
    pending.forEach((callback) => callback(now));
    for (const [id, timer] of [...timers]) {
      if (timer.due <= now) {
        timers.delete(id);
        timer.callback();
      }
    }
  }
  return {
    hold: () =>
      find("Hold SOS for three seconds to play the simulated sequence"),
    alternative: () =>
      nodes(render()).find(
        (node) => node.props.className === "signal-alternative",
      )!,
    replay: () => find("signal-replay"),
    call(node: Node, handler: string, event?: Record<string, unknown>) {
      (node.props[handler] as Handler)(event);
    },
    advance,
    phase: () => state[0],
    pending: () => frames.size + timers.size,
    interrupt(name: string) {
      events.get(name)?.();
    },
    unmount() {
      cleanup?.();
    },
  };
}
const pointer = () => ({
  button: 0,
  pointerId: 1,
  currentTarget: { setPointerCapture() {} },
});

test("early release resets the full three-second hold", () => {
  const demo = harness();
  const hold = demo.hold();
  demo.call(hold, "onPointerDown", pointer());
  demo.advance(2999);
  assert.equal(demo.phase(), 0);
  assert.equal(demo.pending(), 1);
  demo.call(hold, "onPointerUp");
  demo.advance(1000);
  assert.equal(demo.phase(), 0);
  assert.equal(demo.pending(), 0);
});

test("activation illustrates SMS before primary call, then optional location", () => {
  const demo = harness();
  demo.call(demo.hold(), "onPointerDown", pointer());
  demo.advance(3000);
  assert.equal(demo.phase(), 1);
  demo.advance(600);
  assert.equal(demo.phase(), 2);
  demo.advance(1500);
  assert.equal(demo.phase(), 3);
  demo.advance(1500);
  assert.equal(demo.phase(), 4);
  demo.advance(1500);
  assert.equal(demo.phase(), 5);
});

test("keyboard repeat does not restart the hold; blur cancels it", () => {
  const demo = harness();
  const hold = demo.hold();
  let prevented = 0;
  const key = (repeat: boolean) => ({
    key: " ",
    repeat,
    preventDefault() {
      prevented++;
    },
  });
  demo.call(hold, "onKeyDown", key(false));
  demo.advance(1500);
  demo.call(hold, "onKeyDown", key(true));
  demo.advance(1499);
  assert.equal(demo.phase(), 0);
  demo.interrupt("window:blur");
  demo.advance(1000);
  assert.equal(demo.phase(), 0);
  assert.equal(demo.pending(), 0);
  assert.equal(prevented, 2);
});

test("replay interrupts the sequence and allows a fresh activation", () => {
  const demo = harness();
  demo.call(demo.alternative(), "onClick");
  demo.advance(2100);
  assert.equal(demo.phase(), 3);
  demo.call(demo.replay(), "onClick");
  assert.equal(demo.phase(), 0);
  assert.equal(demo.pending(), 0);
  demo.call(demo.alternative(), "onClick");
  demo.advance(5100);
  assert.equal(demo.phase(), 5);
  demo.unmount();
  assert.equal(demo.pending(), 0);
});

test("reduced motion presents the complete illustrated result immediately", () => {
  const demo = harness(true);
  demo.alternative();
  demo.call(demo.alternative(), "onClick");
  assert.equal(demo.phase(), 5);
  assert.equal(demo.pending(), 0);
});
