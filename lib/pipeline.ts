import { evaluateCulture } from "./rules";
import { STEP_ORDER } from "./steps";
import type { CaseFixture, Channel, Market, StepKey, StepRuntime } from "./types";

export type PipelineUpdate = {
  steps: StepRuntime[];
  activeKey: StepKey | null;
};

function delay(ms: number, signal: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    const timer = setTimeout(resolve, ms);
    const onAbort = () => {
      clearTimeout(timer);
      reject(new DOMException("已停止", "AbortError"));
    };
    if (signal.aborted) onAbort();
    else signal.addEventListener("abort", onAbort, { once: true });
  });
}

function clone(steps: StepRuntime[]) {
  return steps.map((step) => ({ ...step }));
}

export async function runPipeline(options: {
  fixture: CaseFixture;
  market: Market;
  channel: Channel;
  roughness: number;
  pace: number;
  signal: AbortSignal;
  onUpdate: (update: PipelineUpdate) => void;
}) {
  const steps = STEP_ORDER.map(
    (step): StepRuntime => ({
      key: step.key,
      status: "pending",
      phase: "",
      elapsedMs: 0,
    }),
  );
  const culture = evaluateCulture(options.market, options.fixture.draftFlags);
  const fidelityFailed = options.fixture.fidelity.attempts.some((item) => !item.pass);

  for (const spec of STEP_ORDER) {
    const index = steps.findIndex((step) => step.key === spec.key);
    if (options.fixture.skipSearch && (spec.key === "search" || spec.key === "rank")) {
      steps[index] = {
        key: spec.key,
        status: "skipped",
        phase: "skipped",
        elapsedMs: 0,
      };
      options.onUpdate({ steps: clone(steps), activeKey: spec.key });
      await delay(280 * options.pace, options.signal);
      continue;
    }

    steps[index] = { key: spec.key, status: "running", phase: "run", elapsedMs: 0 };
    options.onUpdate({ steps: clone(steps), activeKey: spec.key });
    const started = performance.now();

    let duration = spec.ms;
    if (spec.key === "fidelity" && fidelityFailed) duration = 2100;
    if (spec.key === "culture" && culture.alcoholIntercepted) duration = 2300;

    if (spec.key === "fidelity" && fidelityFailed) {
      steps[index].phase = "fail";
      options.onUpdate({ steps: clone(steps), activeKey: spec.key });
      await delay(duration * 0.55 * options.pace, options.signal);
      steps[index].phase = "retry";
      options.onUpdate({ steps: clone(steps), activeKey: spec.key });
      await delay(duration * 0.45 * options.pace, options.signal);
    } else if (spec.key === "culture" && culture.alcoholIntercepted) {
      steps[index].phase = "hit";
      options.onUpdate({ steps: clone(steps), activeKey: spec.key });
      await delay(duration * 0.5 * options.pace, options.signal);
      steps[index].phase = "regen";
      options.onUpdate({ steps: clone(steps), activeKey: spec.key });
      await delay(duration * 0.5 * options.pace, options.signal);
    } else {
      if (spec.key === "style" && options.fixture.skipSearch) {
        steps[index].phase = "own";
        options.onUpdate({ steps: clone(steps), activeKey: spec.key });
      }
      await delay(duration * options.pace, options.signal);
    }

    steps[index] = {
      key: spec.key,
      status: "done",
      phase: steps[index].phase === "run" ? "done" : steps[index].phase,
      elapsedMs: Math.round(performance.now() - started),
    };
    options.onUpdate({ steps: clone(steps), activeKey: spec.key });
  }

  options.onUpdate({ steps: clone(steps), activeKey: null });
}
