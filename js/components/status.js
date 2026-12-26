import { each, esc } from "../utils.js";

export const status = ({ status }) =>
  `<dl class="status">${each(status, (s) => `<dt>${esc(s.label)}</dt><dd>${esc(s.text)}</dd>`)}</dl>`;
