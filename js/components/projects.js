import { each, esc, points } from "../utils.js";

const bar = (max) => (b) => `
  <div${b.main ? ' class="main"' : ""}>
    <dt><span>${esc(b.label)}</span><b>${esc(b.text)}</b></dt>
    <dd class="track"><div class="fill" style="width:${(b.value / max) * 100}%"></div></dd>
  </div>`;

const barGroup = (g) => `<h4>${esc(g.title)}</h4><dl class="bars">${each(g.bars, bar(g.max))}</dl>`;

const flow = (f) => `<h4>${esc(f.title)}</h4><ol class="flow">${each(f.steps, (s) => `<li>${esc(s)}</li>`)}</ol>`;

const panel = (p) => `
  <div class="panel ${p.tone}">
    ${p.groups ? each(p.groups, barGroup) : ""}
    ${p.flow ? flow(p.flow) : ""}
    ${p.note ? `<p class="note">${esc(p.note)}</p>` : ""}
  </div>`;

const project = (p) => `
  <article class="project" id="${esc(p.id)}">
    <div>
      <h3>${esc(p.title)}</h3>
      <p class="meta">${esc(p.meta)}</p>
      ${points(p.points)}
      <p class="stack">${esc(p.stack.join(", "))}</p>
      <a class="repo" href="${esc(p.repo)}" aria-label="${esc(p.title)}: code on GitHub">Code on GitHub</a>
    </div>
    ${panel(p.panel)}
  </article>`;

export const projectList = (projects) => each(projects, project);
