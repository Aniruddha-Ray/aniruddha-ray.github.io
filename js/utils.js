const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

/** Escape text before it goes into a template string. */
export const esc = (text) => String(text).replace(/[&<>"']/g, (c) => entities[c]);

/** Render an array with a template and join the result. */
export const each = (items, template) => items.map(template).join("");

export const points = (items) => `<ul class="points">${each(items, (p) => `<li>${esc(p)}</li>`)}</ul>`;
