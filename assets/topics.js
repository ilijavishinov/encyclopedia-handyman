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
  { slug: "carbon-monoxide", cat: "safety", year: null, title: "Carbon monoxide: the poison you cannot smell",
    who: "", paper: "",
    blurb: "Starved of air, a flame makes carbon monoxide instead of carbon dioxide; it sticks to your blood 245 times harder than oxygen, and only an alarm tells you it is there." },
  { slug: "multimeter", cat: "tools", year: null, title: "The multimeter",
    who: "Donald Macadie's AVO meter (1923)", paper: "",
    blurb: "One dial, three jobs: volts across a thing, ohms with the power off, amps through a break — and one mistake that turns the meter into a fuse." },
  { slug: "ohms-law", cat: "elec", year: null, title: "Voltage, current and resistance",
    who: "Georg Simon Ohm (1827)", paper: "Die galvanische Kette, mathematisch bearbeitet (1827)",
    blurb: "Voltage pushes, resistance holds back, current is what gets through — and wherever current meets resistance, something gets hot." },
  { slug: "live-neutral-earth", cat: "elec", year: null, title: "Live, neutral and earth",
    who: "", paper: "",
    blurb: "Three wires with three different jobs — and the colours only tell you what somebody intended, which is why you test instead of assuming." },
  { slug: "when-to-call-a-pro", cat: "safety", year: null, title: "When to call a professional",
    who: "", paper: "",
    blurb: "Four questions decide every job: is it legally restricted, does it need a permit, can it hurt you today, and would a mistake stay hidden until it becomes a fire or a flood." },
  { slug: "fuses-breakers", cat: "elec", year: null, title: "Fuses and circuit breakers",
    who: "", paper: "",
    blurb: "How a fuse melts and a breaker trips: a bimetal strip for slow overloads, an electromagnet for short circuits, the B, C and D curves, and why the rating protects the cable, not the appliance." },
  { slug: "rcd-gfci", cat: "elec", year: null, title: "RCDs and GFCIs",
    who: "", paper: "",
    blurb: "How a residual current device compares the current going out with the current coming back, trips in milliseconds when a few milliamps leak through a person, and why you press its test button." },
  { slug: "tripping-breaker", cat: "elecfix", year: null, title: "Diagnosing a tripping breaker or RCD",
    who: "", paper: "",
    blurb: "Telling an overload, a short circuit and earth leakage apart from what tripped and when, and finding the culprit by unplugging everything and reconnecting one item at a time." },
  { slug: "replace-socket", cat: "elecfix", year: null, title: "Replacing a socket outlet or receptacle",
    who: "", paper: "",
    blurb: "A like-for-like socket swap done safely: isolate and prove dead, photograph the wiring, strip and tighten properly, connect the earth, test afterwards, and see why a loose terminal turns into a heater." },
  { slug: "replace-light-fitting", cat: "elecfix", year: null, title: "Replacing a ceiling light fitting",
    who: "", paper: "",
    blurb: "Why a ceiling rose or junction box holds a permanent live, neutrals, a switch wire and earths, how to identify each group before you disconnect it, and how to connect, support and earth a new fitting." },
  { slug: "leak-emergency", cat: "plumbfix", year: null, title: "Leak emergency: stopping the water",
    who: "", paper: "",
    blurb: "The first minutes of a burst pipe: make the electrics safe, close the stopcock, switch off the water heating, drain the pipes down the taps and contain the water." },
  { slug: "dripping-tap", cat: "plumbfix", year: null, title: "Fixing a dripping tap or faucet",
    who: "", paper: "",
    blurb: "A drip is water squeezing through a gap a few micrometres high at the tap's seal; a new washer or cartridge closes it." },
  { slug: "running-toilet", cat: "plumbfix", year: null, title: "A toilet that keeps running",
    who: "", paper: "",
    blurb: "A cistern fills until its float shuts the valve below the overflow; a leaking flush seal, a float set too high or a valve that passes keeps water running all day." },
  { slug: "blocked-drain", cat: "plumbfix", year: null, title: "Clearing a blocked sink, bath or shower",
    who: "", paper: "",
    blurb: "A plunger turns your push into pressure in the water; seal the overflow so it reaches the blockage, clean the trap, use a snake, and keep chemicals for last." },
  { slug: "u-values-heat-loss", cat: "heat", year: null, title: "Heat loss and U-values",
    who: "", paper: "",
    blurb: "Every layer of a wall resists heat; the resistances add up, the U-value is one over the total, and the first few centimetres of insulation save the most." },
  { slug: "boiler-pressure", cat: "heat", year: null, title: "Boiler pressure and the expansion vessel",
    who: "", paper: "",
    blurb: "Why a sealed heating system sits at about 1–1.5 bar cold, why the gauge climbs when it heats up, and what the expansion vessel's cushion of air has to do with it." },
  { slug: "bleeding-radiators", cat: "heat", year: null, title: "Bleeding radiators",
    who: "", paper: "",
    blurb: "Why a radiator goes cold at the top, how to let the trapped air out safely, and how to tell air from sludge or a stuck valve by where the radiator is cold." },
  { slug: "dew-point-condensation", cat: "damp", year: null, title: "Dew point and condensation",
    who: "", paper: "",
    blurb: "Every parcel of room air has a dew point, and any surface colder than it gets wet: why windows, outside-wall corners and the backs of wardrobes stream with water in winter." },
  { slug: "mould-cleanup", cat: "damp", year: null, title: "Cleaning small mould patches",
    who: "", paper: "",
    blurb: "When you can clean mould yourself (under about 1 m² or 10 sq ft, on hard surfaces, after the damp is fixed), how to do it without breathing it in, and when it is a job for a professional." },
  { slug: "wall-anchors", cat: "walls", year: null, title: "Wall anchors and fixings",
    who: "", paper: "",
    blurb: "Matching the fixing to the wall, why a shelf or a TV arm pulls hardest on its top screws, and how to check that a fixing will hold before you hang anything heavy." },
];

// The learning path follows the area order above; within an area, the order written here.
(function () {
  const order = Object.keys(window.CATS);
  const pos = new Map(window.TOPICS.map((t, i) => [t, i]));
  window.TOPICS.sort((a, b) => order.indexOf(a.cat) - order.indexOf(b.cat) || pos.get(a) - pos.get(b));
})();
