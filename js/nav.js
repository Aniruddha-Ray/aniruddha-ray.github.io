/** Underline the header link of the section being read. */
export function startNav() {
  const links = [...document.querySelectorAll(".site-header nav a")];
  const targets = [document.getElementById("top"), ...links.map((a) => document.querySelector(a.hash)), document.getElementById("education")];

  const observer = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        for (const a of links) {
          if (a.hash === `#${target.id}`) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        }
      }
    },
    { rootMargin: "-45% 0px -54% 0px" },
  );
  targets.forEach((t) => observer.observe(t));
}
