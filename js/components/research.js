import { esc, points } from "../utils.js";
import { guardDemo } from "./guardDemo.js";

export const researchFeature = (r) => `
  <div class="research">
    <div>
      <h2>${esc(r.title)}</h2>
      <p>${esc(r.intro)}</p>
      <p class="gain"><b>${esc(r.gain)}</b>${esc(r.gainNote)}</p>
      ${points(r.points)}
    </div>
    ${guardDemo(r.demoThreshold)}
  </div>`;
