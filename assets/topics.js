// Site settings: written by tools/new_site.py (JSON between the SITE markers; the tools read it too).
//   title, brand (topbar HTML), tagline, key (prefix of the browser's saved settings), timeline (true, false, or
//   { segs: [[from, to, share], ...], ticks: [...], eras: [[from, to, "name"], ...] }), python, safetyFirst
window.SITE = /*SITE*/{
  "title": "Interactive Home Repair Atlas",
  "brand": "Interactive <span>Home Repair</span> Atlas",
  "tagline": "Fix things at home, safety first: how they work, what goes wrong, and when to call a professional.",
  "key": "handyman",
  "timeline": false,
  "python": false,
  "safetyFirst": true,
  "skill": "handyman-page",
  "subject": "Home repair from the ground up, safety first: electricity, plumbing, walls, damp and mould, doors and windows, heating and appliances",
  "github": "ilijavishinov"
}/*SITE*/;

// Areas in learning order: written by tools/import_curriculum.py from research/curriculum.md (JSON between the CATS markers).
//   key: { name, short (timeline lanes and buttons), dir (folder under topics/), color (theme series slot "s1".."s8") }
window.CATS = /*CATS*/{
  "safety": {"name": "Safety first", "short": "Safety first", "dir": "01-safety-first", "color": "s1"},
  "tools": {"name": "Tools & measuring", "short": "Tools & measuring", "dir": "02-tools-measuring", "color": "s2"},
  "elec": {"name": "Electricity basics", "short": "Electricity basics", "dir": "03-electricity-basics", "color": "s3"},
  "elecfix": {"name": "Electrical repairs & fault-finding", "short": "Electrical repairs", "dir": "04-electrical-repairs", "color": "s4"},
  "plumb": {"name": "Plumbing systems & hot water", "short": "Plumbing systems", "dir": "05-plumbing-systems", "color": "s5"},
  "plumbfix": {"name": "Plumbing repairs", "short": "Plumbing repairs", "dir": "06-plumbing-repairs", "color": "s6"},
  "heat": {"name": "Heating & cooling", "short": "Heating & cooling", "dir": "07-heating-cooling", "color": "s7"},
  "damp": {"name": "Damp, mould & indoor air", "short": "Damp, mould", "dir": "08-damp-mould", "color": "s8"},
  "walls": {"name": "Walls, ceilings & surfaces", "short": "Walls, ceilings", "dir": "09-walls-surfaces", "color": "s1"},
  "carp": {"name": "Basic carpentry", "short": "Basic carpentry", "dir": "10-carpentry", "color": "s2"},
  "doors": {"name": "Doors & windows", "short": "Doors & windows", "dir": "11-doors-windows", "color": "s3"},
  "floors": {"name": "Floors & stairs", "short": "Floors & stairs", "dir": "12-floors-stairs", "color": "s4"},
  "roof": {"name": "Roofs, gutters & outside", "short": "Roofs, gutters", "dir": "13-roofs-outside", "color": "s5"},
  "appl": {"name": "Appliances", "short": "Appliances", "dir": "14-appliances", "color": "s6"},
  "energy": {"name": "Energy efficiency & insulation", "short": "Energy efficiency", "dir": "15-energy-efficiency", "color": "s7"}
}/*CATS*/;

// Registry of every topic page, appended by tools/newpage.py. Array order = the learning path (prev/next links).
// Area `dir` = its folder: topics/<dir>/<slug>/ holds the page (index.html) and, on sites with Python, its script.
// `year` (or null) places the page on the timeline; `who` and `paper` are the historical anchors (may be empty).
window.TOPICS = [
  { slug: "isolating-power", cat: "safety", year: null, title: "Switching off and isolating power",
    who: "", paper: "",
    blurb: "A light switch is not isolation: find the right breaker, switch it off, lock it off, look for other feeds and prove the work point dead." },
  { slug: "proving-dead", cat: "safety", year: null, title: "Proving dead: test before you touch",
    who: "", paper: "",
    blurb: "Prove the tester on a known live source, test every pair of conductors, prove the tester again: the only way to know a wire is dead." },
  { slug: "ladder-safety", cat: "safety", year: null, title: "Ladders and working at height",
    who: "", paper: "",
    blurb: "Why a ladder slides out or tips over, why the 1-in-4 angle and the belt-buckle rule work, and when a tower, scaffold or professional is the right answer." },
  { slug: "asbestos-awareness", cat: "safety", year: null, title: "Asbestos awareness",
    who: "", paper: "",
    blurb: "Where asbestos hides in older homes, why intact material is low risk while drilling, sanding or breaking it releases fibres, and how surveys and licensed removal work." },
  { slug: "gas-leak", cat: "safety", year: null, title: "If you smell gas",
    who: "", paper: "",
    blurb: "Why gas smells, how a leak builds up toward the explosive range, and what to do: no switches or flames, open windows, turn off at the meter if safe, get out and call from outside." },
];

// The learning path follows the area order above; within an area, the order written here.
(function () {
  const order = Object.keys(window.CATS);
  const pos = new Map(window.TOPICS.map((t, i) => [t, i]));
  window.TOPICS.sort((a, b) => order.indexOf(a.cat) - order.indexOf(b.cat) || pos.get(a) - pos.get(b));
})();
