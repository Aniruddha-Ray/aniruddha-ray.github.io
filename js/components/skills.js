import { each, esc } from "../utils.js";

const row = ([label, items]) =>
  label ? `<div><dt>${esc(label)}</dt><dd>${esc(items)}</dd></div>` : "";

const group = (g) => {
  const plain = g.rows.filter(([label]) => !label);
  const labelled = g.rows.filter(([label]) => label);
  return `
  <div class="skill">
    <h3>${esc(g.group)}</h3>
    <div>
      ${each(plain, ([, items]) => `<p>${esc(items)}</p>`)}
      ${labelled.length ? `<dl>${each(labelled, row)}</dl>` : ""}
    </div>
  </div>`;
};

export const skillGroups = (skills) => each(skills, group);
