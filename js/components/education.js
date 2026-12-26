import { each, esc } from "../utils.js";

export const educationAndAwards = (e, achievements) => `
  <div class="learning">
    <div>
      <h2>Education</h2>
      <h3>${esc(e.school)}</h3>
      <p>${esc(e.degree)}<br>${esc(e.when)}, ${esc(e.where)}</p>
      <p class="cgpa">${esc(e.cgpa)} <small>CGPA out of 10</small></p>
    </div>
    <div>
      <h2>Achievements</h2>
      <ul class="awards">${each(achievements, (a) => `<li><b>${esc(a.title)}</b>${esc(a.by)}</li>`)}</ul>
    </div>
  </div>`;
