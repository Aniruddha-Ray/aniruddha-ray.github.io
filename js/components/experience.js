import { each, esc, points } from "../utils.js";

const job = (j) => `
  <article class="job">
    <div>
      <div class="when">${esc(j.when)}</div>
      <div class="where">${esc(j.where)}</div>
      ${j.badge ? `<span class="badge">${esc(j.badge)}</span>` : ""}
    </div>
    <div>
      <h3>${esc(j.org)}</h3>
      <p class="role">${esc(j.role)}</p>
      ${j.points.length ? points(j.points) : ""}
      ${j.more ? `<p class="more"><a href="${esc(j.more.url)}">${esc(j.more.label)}</a></p>` : ""}
    </div>
  </article>`;

export const experienceList = (jobs) => each(jobs, job);
