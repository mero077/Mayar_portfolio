/* =====================================================
   EDIT THIS PART: your projects, skills and contact info
   ===================================================== */

// To add a project, copy one block below and change the text.
// image: path to a picture, e.g. "images/my-app.jpg" (leave "" for a pastel placeholder)
const projects = [
  {
    title: "Kyomi's Menu",
    image: "kyomi.png",
    description: "More than a menu. a fun, interactive experience where matcha lovers can explore, customize, and create their perfect drink.",
    tech: ["JavaScript", "HTML", "CSS", "Git"],
    details: "Traditional menus can be a little boring, so I wanted to create something more engaging for my matcha business. I built an interactive menu that lets customers explore different drinks, customize their own matcha creations, and discover new combinations through a surprise wheel",
    links: [
      { label: "Live demo", url: "https://mero077.github.io/Matcha_Menu/" },
    ],
  },
  {
    title: "Anah Platform",
    image: "Anah.png",
    description: "Anah was created around the idea of making financial education more accessible, enjoyable, and easier to understand through gamification.",
    tech: ["JavaScript", "React", "Node.js", "Supabase"],
    details: "As part of the project, I developed an introductory website to present the platform's vision, highlight its key features, and introduce visitors to its concept. The website also includes an educational blog that presents financial topics through modern, easy-to-follow content. ",
    links: [{ label: "Live demo", url: "https://youtu.be/lO3lhCl8F1E" }],
  },
  {
    title: "BusMate",
    image: "BusMate.png",
    description: "A smarter way to stay connected to your child's school journey, keeping parents informed and drivers organized.",
    tech: ["Figma"],
    details: "BusMate is a school transportation application designed to connect parents and bus drivers while making daily school journeys easier to manage. Parents can track their children's buses, follow trip updates, and notify drivers when their child will be absent. The driver interface allows drivers to view expected students, monitor attendance, and update trip statuses, keeping everyone informed throughout the journey.",
    links: [],
  },
];

// Change the groups and items to match what you know.
const skills = {
  "Languages": ["JavaScript", "Python", "Java", "HTML", "CSS"],
  "Frameworks": ["React", "Node.js","Tailwind CSS"],
  "Tools": ["Git", "GitHub", "VS Code", "Figma"],
};

// Your links. Email is just the address, the others are full URLs.
const contact = {
  email: "mayaralalwan@gmail.com",
  x: "https://x.com/itssmayar?s=11",
  linkedin: "https://www.linkedin.com/in/mayar-alalwan",
};

/* =====================================================
   Below this line builds the page. No need to edit it.
   ===================================================== */

const el = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
};

function renderProjects() {
  const grid = document.getElementById("project-grid");
  projects.forEach((p, i) => {
    const card = el("article", "card");

    const media = el("div", "card-media");
    if (p.image) {
      const img = el("img");
      img.src = p.image;
      img.alt = p.title;
      img.loading = "lazy";
      media.append(img);
    } else {
      media.classList.add("ph");
    }

    const body = el("div", "card-body");
    body.append(el("h3", "", p.title), el("p", "", p.description));

    const tags = el("ul", "tags");
    p.tech.forEach((t) => tags.append(el("li", "", t)));
    body.append(tags);

    const detailsId = `details-${i}`;
    const button = el("button", "more", "Details");
    button.type = "button";
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-controls", detailsId);

    const details = el("div", "details");
    details.id = detailsId;
    const inner = el("div", "details-inner");
    inner.append(el("p", "", p.details));
    (p.links || []).forEach((l) => {
      const a = el("a", "link", l.label);
      a.href = l.url;
      a.target = "_blank";
      a.rel = "noopener";
      inner.append(a);
    });
    details.append(inner);

    button.addEventListener("click", () => {
      const open = card.classList.toggle("open");
      button.setAttribute("aria-expanded", String(open));
      button.textContent = open ? "Close" : "Details";
    });

    body.append(button, details);
    card.append(media, body);
    grid.append(card);
  });
}

function renderSkills() {
  const grid = document.getElementById("skills-grid");
  Object.entries(skills).forEach(([group, items]) => {
    const box = el("div", "skill-group");
    box.append(el("h3", "", group));
    const list = el("ul", "chips");
    items.forEach((s) => list.append(el("li", "", s)));
    box.append(list);
    grid.append(box);
  });
}

function setContactLinks() {
  document.querySelectorAll("[data-contact]").forEach((a) => {
    const key = a.dataset.contact;
    a.href = key === "email" ? `mailto:${contact.email}` : contact[key];
  });
}

renderProjects();
renderSkills();
setContactLinks();