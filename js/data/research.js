// The featured research section. demoThreshold only drives the illustration.
export const research = {
  title: "Guarded refinement: keep a correction only if it agrees",
  intro:
    "A second model can sharpen an organ’s outline, or ruin it, and at test time there are no labels to tell which. At IIT (ISM) Dhanbad I proposed a label-free agreement check: the refiner’s output is used only if it stays close to the base prediction.",
  gain: "+0.018 to +0.046 Dice",
  gainNote: "on all five external test sets (AMOS, BTCV, FLARE22 and two RAOS sets), with 95% intervals above zero.",
  points: [
    "Common failure-detection scores (uncertainty, seed agreement) rank the benefit of an organ swap below chance. A gate must instead be trained against the pipeline’s output without it.",
    "The evaluation was pre-registered, with bootstrap intervals, Holm correction, three seeds, and ablation and control runs.",
    "Re-selecting the guard threshold on held-out TotalSegmentator data confirmed the gain on untouched splits.",
  ],
  demoThreshold: 0.8,
};
