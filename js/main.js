// Puts the content from js/data/ into index.html using the templates in js/components/.
import { profile } from "./data/profile.js";
import { experience } from "./data/experience.js";
import { research } from "./data/research.js";
import { projects } from "./data/projects.js";
import { skills } from "./data/skills.js";
import { education, achievements } from "./data/education.js";

import { status } from "./components/status.js";
import { experienceList } from "./components/experience.js";
import { researchFeature } from "./components/research.js";
import { startGuardDemo } from "./components/guardDemo.js";
import { projectList } from "./components/projects.js";
import { skillGroups } from "./components/skills.js";
import { educationAndAwards } from "./components/education.js";
import { contact } from "./components/contact.js";
import { startNav } from "./nav.js";

const mount = (name, html) => {
  document.querySelector(`[data-mount="${name}"]`).innerHTML = html;
};

mount("status", status(profile));
mount("experience", experienceList(experience));
mount("research", researchFeature(research));
mount("projects", projectList(projects));
mount("skills", skillGroups(skills));
mount("education", educationAndAwards(education, achievements));
mount("contact", contact(profile));

startGuardDemo();
startNav();

// Sections were empty when the browser first looked for the #link target.
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
