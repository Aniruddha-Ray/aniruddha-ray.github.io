import { each, esc } from "../utils.js";

export const contact = ({ email, links }) => `
  <h2>Get in touch</h2>
  <a class="mail" href="mailto:${esc(email)}">${esc(email).replace("@", "@<wbr>")}</a>
  <ul>${each(links, (l) => `<li><a href="${esc(l.url)}">${esc(l.label)}</a></li>`)}</ul>`;
