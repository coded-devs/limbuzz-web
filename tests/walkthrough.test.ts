import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import ts from "typescript";
import { emergencyFlow } from "../src/content/emergency-flow";

type Node = { type: unknown; props: Record<string, unknown> };
type Handler = (event?: Record<string, unknown>) => void;

// Exercise the actual component handlers with deterministic time and hook state.
// No network, phone, recording or permission APIs are provided by the harness.
const compiled = ts.transpileModule(
  readFileSync("src/components/landing/sos-walkthrough.tsx", "utf8"),
  {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      jsx: ts.JsxEmit.ReactJSX,
    },
  },
).outputText;

function harness() {
  const state: unknown[] = [];
  let cursor = 0;
  let now = 0;
  let nextFrame = 0;
  let mounted = false;
  let cleanup: (() => void) | undefined;
  const frames = new Map<number, (time: number) => void>();
  const events = new Map<string, () => void>();
  const jsx = (type: unknown, props: Node["props"]): Node => ({ type, props });
  const loaded = { exports: {} as { SOSWalkthrough: () => Node } };
  runInNewContext(compiled, {
    exports: loaded.exports,
    module: loaded,
    require(name: string) {
      if (name === "react/jsx-runtime") return { jsx, jsxs: jsx };
      if (name === "lucide-react") return {};
      if (name === "@/content/emergency-flow") return { emergencyFlow };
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
          if (!mounted) {
            const remove = effect();
            if (remove) cleanup = remove;
          }
        },
      };
    },
    performance: { now: () => now },
    requestAnimationFrame(callback: (time: number) => void) {
      frames.set(++nextFrame, callback);
      return nextFrame;
    },
    cancelAnimationFrame(id: number) {
      frames.delete(id);
    },
    window: {
      addEventListener: (name: string, callback: () => void) =>
        events.set(`window:${name}`, callback),
      removeEventListener: (name: string) => events.delete(`window:${name}`),
    },
    document: {
      addEventListener: (name: string, callback: () => void) =>
        events.set(`document:${name}`, callback),
      removeEventListener: (name: string) => events.delete(`document:${name}`),
    },
  });
  function render() {
    cursor = 0;
    const result = loaded.exports.SOSWalkthrough();
    mounted = true;
    return result;
  }
  function nodes(value: unknown): Node[] {
    if (Array.isArray(value)) return value.flatMap(nodes);
    if (!value || typeof value !== "object" || !("props" in value)) return [];
    const node = value as Node;
    return [node, ...nodes(node.props.children)];
  }
  function find(label: string) {
    const node = nodes(render()).find(
      (node) => node.props["aria-label"] === label,
    );
    assert.ok(node, `Missing control: ${label}`);
    return node;
  }
  return {
    hold: () => find("Hold for three seconds to preview SOS"),
    call(node: Node, handler: string, event?: Record<string, unknown>) {
      (node.props[handler] as Handler)(event);
    },
    press(label: string) {
      (find(label).props.onClick as Handler)();
    },
    tick(milliseconds: number) {
      now += milliseconds;
      const current = [...frames.values()];
      frames.clear();
      current.forEach((callback) => callback(now));
    },
    step: () => state[0],
    progress: () => state[1],
    pending: () => frames.size,
    event: (name: string) => events.get(name)?.(),
    unmount: () => cleanup?.(),
  };
}

function pointer() {
  return { button: 0, pointerId: 1, currentTarget: { setPointerCapture() {} } };
}

test("early release cancels the illustrated hold without advancing", () => {
  const demo = harness();
  const button = demo.hold();
  demo.call(button, "onPointerDown", pointer());
  demo.tick(2999);
  assert.equal(demo.step(), 0);
  assert.ok(Number(demo.progress()) > 0);
  demo.call(button, "onPointerUp");
  demo.tick(1000);
  assert.equal(demo.step(), 0);
  assert.equal(demo.progress(), 0);
  assert.equal(demo.pending(), 0);
});

test("a full three-second hold advances once to SMS and call attempts", () => {
  const demo = harness();
  const button = demo.hold();
  demo.call(button, "onPointerDown", pointer());
  demo.tick(3000);
  assert.equal(demo.step(), 1);
  assert.equal(demo.pending(), 0);
  demo.call(button, "onLostPointerCapture");
  assert.equal(demo.step(), 1);
});

test("keyboard repeats do not restart the hold or allow page scrolling", () => {
  const demo = harness();
  const button = demo.hold();
  let prevented = 0;
  const key = (repeat: boolean) => ({
    key: " ",
    repeat,
    preventDefault() {
      prevented++;
    },
  });
  demo.call(button, "onKeyDown", key(false));
  demo.tick(1500);
  demo.call(button, "onKeyDown", key(true));
  demo.tick(1500);
  assert.equal(demo.step(), 1);
  assert.equal(prevented, 2);
});

test("pointer cancellation, focus loss and page visibility changes cancel the hold", () => {
  for (const interrupt of [
    "onPointerCancel",
    "onBlur",
    "window:blur",
    "document:visibilitychange",
  ]) {
    const demo = harness();
    const button = demo.hold();
    demo.call(button, "onPointerDown", pointer());
    demo.tick(1000);
    if (interrupt.includes(":")) demo.event(interrupt);
    else demo.call(button, interrupt);
    demo.tick(4000);
    assert.equal(demo.step(), 0, interrupt);
    assert.equal(demo.pending(), 0, interrupt);
  }
});

test("leaving the component cancels pending work", () => {
  const demo = harness();
  demo.call(demo.hold(), "onPointerDown", pointer());
  demo.unmount();
  assert.equal(demo.pending(), 0);
});

test("the non-hold alternative and replay navigate every stage", () => {
  const demo = harness();
  demo.hold();
  demo.press("Next walkthrough step");
  assert.equal(demo.step(), 1);
  demo.press("Next walkthrough step");
  assert.equal(demo.step(), 2);
  demo.press("Replay walkthrough");
  assert.equal(demo.step(), 0);
});
