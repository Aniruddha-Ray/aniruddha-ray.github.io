// Interactive illustration of guarded refinement. The Dice value is really
// computed from the two drawn shapes; the threshold is only for this demo.
const BASE = "M92 34c44-10 80 26 76 66-2 20-26 16-30 36-4 24-28 40-56 30-40-12-58-50-46-86 8-26 30-41 56-46Z";
const REFINED = "M94 30c46-8 80 28 74 68-3 20-28 18-31 38-3 24-30 40-57 29-39-14-55-50-43-86 9-26 31-44 57-49Z";
const STEP = 4;

export const guardDemo = (threshold) => `
  <div class="guard" id="guard" data-threshold="${threshold}">
    <div class="guard-views">
      <figure>
        <svg viewBox="0 0 200 200" role="img" aria-label="Base prediction with the refiner’s outline on top">
          <path class="base-shape" d="${BASE}"/><path class="refined-shape" d="${REFINED}"/>
        </svg>
        <figcaption>Base prediction (pink) and refiner (yellow outline)</figcaption>
      </figure>
      <figure>
        <svg viewBox="0 0 200 200" role="img" aria-label="The shape the pipeline outputs"><path class="out" d="${BASE}"/></svg>
        <figcaption>What the pipeline outputs</figcaption>
      </figure>
    </div>
    <label for="drift">Move the refiner away from the base</label>
    <input id="drift" type="range" min="0" max="100" value="12">
    <div class="verdict"><b id="agreement"></b><span id="verdict" aria-live="polite"></span></div>
    <small>The number is the Dice overlap of the two shapes above. Illustration only: the ${threshold.toFixed(2)} threshold here is for the demo, not the one from the study.</small>
  </div>`;

const drift = (t) => ({ x: 62 * t, y: -26 * t, scale: 1 - 0.35 * t });

function dice(base, refined, { x, y, scale }) {
  let inBase = 0, inRefined = 0, inBoth = 0;
  for (let px = -20; px <= 240; px += STEP) {
    for (let py = -40; py <= 220; py += STEP) {
      const a = base.isPointInFill(new DOMPoint(px, py));
      const b = refined.isPointInFill(new DOMPoint((px - x) / scale, (py - y) / scale));
      inBase += a; inRefined += b; inBoth += a && b;
    }
  }
  return (2 * inBoth) / (inBase + inRefined);
}

export function startGuardDemo() {
  const root = document.getElementById("guard");
  const slider = root.querySelector("#drift");
  const base = root.querySelector(".base-shape");
  const refined = root.querySelector(".refined-shape");
  const out = root.querySelector(".out");
  const threshold = Number(root.dataset.threshold);

  const update = () => {
    const d = drift(slider.value / 100);
    const move = `translate(${d.x} ${d.y}) scale(${d.scale})`;
    const agreement = dice(base, refined, d);
    const kept = agreement >= threshold;

    refined.setAttribute("transform", move);
    out.setAttribute("d", kept ? REFINED : BASE);
    out.setAttribute("transform", kept ? move : "");
    out.setAttribute("class", `out ${kept ? "out-refined" : "base-shape"}`);
    root.querySelector("#agreement").textContent = agreement.toFixed(2);

    const text = kept ? "Close enough: the refined shape is kept." : "Too far apart: the base prediction is used instead.";
    const verdict = root.querySelector("#verdict");
    if (verdict.textContent !== text) verdict.textContent = text;
  };

  slider.addEventListener("input", update);
  update();
}
