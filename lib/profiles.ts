import type { PortfolioProject, Review } from "./types";

/** Review row: [author, rating, job, comment]. */
export type ReviewRow = [string, number, string, string];

export interface ArtisanProfile {
  /** "About me" paragraphs: the person first, then their craft. */
  about: string[];
  /** Portfolio projects. Project i uses photo i when one exists. */
  projects: PortfolioProject[];
  /** Only used when the seed data has no reviews for this artisan. */
  reviews?: ReviewRow[];
}

const REVIEW_DATES = [
  "2026-02-11", "2026-03-06", "2026-04-19", "2026-05-27", "2026-06-30", "2026-08-08",
  "2026-09-14", "2026-10-03", "2026-11-07", "2026-11-22", "2026-12-05", "2026-12-18",
];

/** Turn review rows into Review objects with stable ids and varied dates. */
export function reviewsFrom(rows: ReviewRow[], seed: number): Review[] {
  return rows.map(([author, rating, job, comment], i) => ({
    id: `r${i + 1}`,
    author,
    rating,
    job,
    comment,
    date: REVIEW_DATES[(seed + i * 4) % REVIEW_DATES.length],
  }));
}

export const artisanProfiles: Record<string, ArtisanProfile> = {
  "chinedu-okafor": {
    about: [
      "I have been on UNIPORT's maintenance team for twelve years, and most of that time has been spent under sinks, behind toilet cisterns and in pump rooms. I came to the work through my uncle, who ran a small plumbing shop in Aba, and I still keep his rule: fix the cause, not just the leak.",
      "My day usually starts with a call from a hostel warden or a department secretary. I like to see the problem before I quote, explain what I found in plain words, and leave the place cleaner than I met it. Borehole pump servicing is my favourite job, because when water comes back to a block, everyone notices.",
    ],
    projects: [
      { title: "Borehole pump overhaul", place: "Staff quarters, Abuja Campus", year: "2026", detail: "Replaced a seized pump, new check valve and pressure switch. Water was back to the block the same afternoon." },
      { title: "Toilet and cistern replacement", place: "Hostel block B, Abuja Campus", year: "2026", detail: "Fitted 14 new cisterns and flush valves in shared toilets, with isolating valves so one unit can be shut off without affecting the block." },
      { title: "Kitchen drainage rebuild", place: "Staff flats, Choba Campus", year: "2025", detail: "Re-laid the waste pipes under a shared kitchen sink, with proper traps and an inspection eye to stop the recurring blockage." },
    ],
  },
  "emeka-eze": {
    about: [
      "I have been a carpenter for about twenty years, starting as an apprentice in a timber yard in Delta State. I work mainly with iroko and mahogany because they hold their shape in our humid weather, and I would rather turn down a job than use wood I do not trust.",
      "Most of my work for the university is shelves, beds, desks and door repairs for staff quarters and hostels. I take measurements on site, draw a simple sketch for the client to approve, and finish with careful sanding and two coats of varnish so the wood can take the weather.",
    ],
    projects: [
      { title: "Iroko study desks", place: "Hostel block C, Delta Campus", year: "2026", detail: "Twelve solid-top study desks with hidden cable channels and reinforced legs, built to take years of use." },
      { title: "Office door rehang", place: "Administrative block, Delta Campus", year: "2026", detail: "Rehung six warped office doors, replaced worn hinges and fitted new locks with the Works team." },
      { title: "Bookshelf unit", place: "Department office, Delta Campus", year: "2025", detail: "Floor-to-ceiling shelving in mahogany with adjustable shelves, made in three sections to fit through a narrow door." },
    ],
  },
  "ngozi-okonkwo": {
    about: [
      "I am a final-year Electrical Engineering student, and I started doing small jobs in my hostel to pay for textbooks. Wiring a socket properly uses the same discipline as the lecture notes on load and protection, so I try to bring the theory to every job.",
      "I focus on safe, tidy work: correct cable sizes, earthing checked, breakers labelled, and a short note for the client on what I did. I am free on weekday evenings and Saturdays, and I am happy to explain any fault in simple terms before I touch it.",
    ],
    projects: [
      { title: "Hostel socket rewiring", place: "Hostel block A, Choba Campus", year: "2026", detail: "Rewired 20 rooms with proper earthing, new sockets and labelled breakers after repeated tripping." },
      { title: "Inverter installation", place: "Staff flat, Choba Campus", year: "2026", detail: "Installed a 1.5kVA inverter with a changeover switch and dedicated circuits for the fridge and fans." },
      { title: "Fault tracing", place: "Lecture hall, Choba Campus", year: "2025", detail: "Traced a fault that kept cutting power to two sockets to a loose joint in a junction box." },
    ],
  },
  "chidi-obi": {
    about: [
      "I am a UNIPORT facility AC technician, and I have looked after split and window units in lecture rooms and staff residences for nine years. I learned on the job from a senior technician who taught me to check the pressure and the drain before I ever reach for the gas.",
      "Servicing is where most problems start. A dirty filter and a blocked drain cause more call-outs than any fault in the compressor, so I clean, check and test every unit before I leave. For a refill or a replacement, I tell you the price and the reason before I start.",
    ],
    projects: [
      { title: "Lecture hall split units", place: "Lecture Theatre 2, Abuja Campus", year: "2026", detail: "Serviced eight split units, cleaned filters and drains, and refilled gas on three that were running warm." },
      { title: "Window unit replacement", place: "Staff flat, Abuja Campus", year: "2025", detail: "Removed an old window unit and fitted a new 1.5HP unit with a proper bracket and drainage." },
      { title: "Office AC repair", place: "Registry office, Abuja Campus", year: "2026", detail: "Found a failing capacitor and a leaking valve, and fixed both the same day so the office was cool before closing time." },
    ],
  },
  "ibrahim-musa": {
    about: [
      "I have painted rooms, offices and outside walls on this campus for fifteen years. I grew up mixing colours for my father's signboard business, so I have a good eye for shade, and I still check the colour in daylight before the client signs off.",
      "Preparation is most of the job for me. I scrape, fill, sand and prime before the first coat, and I tape the edges properly. For exterior walls I use textured finishes that handle the rain, and I will tell you honestly if a wall needs repair before paint goes on.",
    ],
    projects: [
      { title: "Exterior wall repaint", place: "Staff quarters, Delta Campus", year: "2026", detail: "Scraped, filled and repainted a three-storey block with weather-resistant emulsion and a textured finish." },
      { title: "Office repaint", place: "Administrative block, Delta Campus", year: "2025", detail: "Repainted twelve offices in a matt finish with the clean edges the department asked for, done over a weekend." },
      { title: "Hostel room refresh", place: "Hostel block D, Delta Campus", year: "2026", detail: "Painted 18 rooms in one sitting, with a fresh ceiling coat and door frames." },
    ],
  },
  "tobi-adesanya": {
    about: [
      "I have been tiling floors and walls for about eleven years, mostly in offices, lecture rooms and staff flats. My first real job was a bathroom in my family's compound, and I learned that the setting out decides everything: if the first row is off, the whole room looks wrong.",
      "I level the base carefully, mix the adhesive to the right consistency and grout with care. When a tile cracks, I replace only what is needed and match the grout so the repair does not show. Clients often tell me the finish is the cleanest they have seen in the building.",
    ],
    projects: [
      { title: "Lecture hall floor", place: "Lecture Hall 4, Choba Campus", year: "2026", detail: "Laid 120 square metres of 600mm porcelain tiles on a levelled screed, with matching grout lines." },
      { title: "Bathroom re-tiling", place: "Staff flat, Choba Campus", year: "2026", detail: "Stripped old wall tiles, replastered the wall and tiled the floor and walls with a neat border strip." },
      { title: "Corridor tile replacement", place: "Admin block, Choba Campus", year: "2025", detail: "Replaced 30 cracked floor tiles in a busy corridor without closing the whole passage." },
    ],
    reviews: [
      ["Mrs. Ifeoma N.", 5, "Office floor tiling", "Our office floor looks brand new. He came when he said he would and cleaned up after himself."],
      ["Dr. Yusuf A.", 5, "Lecture room tiling", "Neat setting out and the grout lines are very even. Good value for the work."],
      ["Chike M.", 4, "Bathroom re-tiling", "Good job on the staff flat bathroom. A small gap near the door was fixed the next morning."],
    ],
  },
  "musa-garba": {
    about: [
      "I am a welder by trade, and I have worked on gates, window grills and railings across the campus for about fourteen years. My first job was repairing a broken gate on my street with a borrowed machine, and that gave me the taste for metal.",
      "I can do arc and gas welding, and I bring a small mobile unit so I can work on site instead of having everything brought to a workshop. For grills and gates, I always check the frame is square and the paint is sealed, because rust is what makes a good job look bad.",
    ],
    projects: [
      { title: "Hostel gate fabrication", place: "Hostel block A, Choba Campus", year: "2026", detail: "Built and hung a double steel gate with a pedestrian door and new hinges, finished with rust primer and two coats of gloss." },
      { title: "Window grill repair", place: "Staff flats, Choba Campus", year: "2026", detail: "Replaced rusted grills on six windows, with welded joints ground smooth and painted." },
      { title: "Railing installation", place: "Admin block staircase, Choba Campus", year: "2025", detail: "Fitted a handrail along a concrete staircase with fixed brackets and anti-slip ends." },
    ],
    reviews: [
      ["Mr. Okon E.", 5, "Hostel gate", "He welded our new gate quickly and the joints are clean. He also gave good advice on the hinges."],
      ["Mrs. Adaeze U.", 4, "Window grills", "Good work on the window grills. He arrived on time and worked carefully around our furniture."],
      ["Engr. Tunde B.", 5, "Staircase railing", "Solid railing for the staircase, properly fixed and finished. I will call him again for the car park gate."],
    ],
  },
  "emmanuel-ekpo": {
    about: [
      "I have serviced generators on campus for ten years, from small petrol sets in offices to diesel units that power whole hostels. I trained at a technical college in Warri and then in a diesel workshop, where I learned that most breakdowns are maintenance problems in disguise.",
      "I keep a simple maintenance log for each set. I check the oil, filters, fuel lines and battery, and test the auto-start before I leave. When the Works Department needs a changeover to the inverter, I explain the wiring and the switching sequence so the team can run it safely.",
    ],
    projects: [
      { title: "Diesel generator service", place: "Hostel power room, Delta Campus", year: "2026", detail: "Full service on a 30kVA set: oil, fuel and air filters, belts, battery, and a load test." },
      { title: "Auto-start panel fix", place: "Administrative block, Delta Campus", year: "2026", detail: "Replaced a faulty relay and recalibrated the auto-start so the set takes over within seconds of a power cut." },
      { title: "Inverter changeover", place: "Staff quarters, Delta Campus", year: "2025", detail: "Installed a manual changeover switch between the generator and the inverter, with labels for each circuit." },
    ],
    reviews: [
      ["Mr. Peter O.", 5, "Generator service", "He serviced our generator and gave us a written list of what he did. Very professional."],
      ["Miss Esther D.", 4, "Auto-start repair", "Arrived quickly when the power went off in the hostel. Restarted the set and fixed the auto-start the same day."],
      ["Dr. Sola K.", 5, "Inverter changeover", "The changeover is neat and the team now knows how to switch safely. Thank you."],
    ],
  },
  "godwin-amadi": {
    about: [
      "I am a mason with twelve years on construction sites and small repair jobs around the campus. I started by carrying blocks for my uncle, and I still enjoy the moment a wall goes up straight and level, with the line and the plumb bob agreeing.",
      "For repairs, I start by finding out why the crack is there before I fill it. Sometimes it is a settling foundation, and sometimes it is just poor render. I will tell you which it is and give you an estimate after I see the wall. I work well with the plasterers and the concrete crew on bigger jobs.",
    ],
    projects: [
      { title: "Fence wall", place: "Staff residence compound, Choba Campus", year: "2026", detail: "Built 45 metres of block fence with reinforced pillars, a rendered finish and a sturdy gate post." },
      { title: "Cracked wall repair", place: "Lecture block, Choba Campus", year: "2026", detail: "Cut out and rebuilt a cracked section of wall, tied it in with starter bars and rendered over it." },
      { title: "Step repair", place: "Hostel entrance, Choba Campus", year: "2025", detail: "Rebuilt three worn concrete steps with new nosing and a slope for drainage." },
    ],
    reviews: [
      ["Mr. Benson I.", 5, "Fence wall", "Very honest. He checked the foundation first and explained the crack. The fence came out straight."],
      ["Mrs. Florence O.", 4, "Entrance steps", "Good work on the steps. It took a bit longer than planned, but the finish is strong."],
      ["Engr. Dele M.", 5, "Block wall repair", "Reliable mason. He kept the site tidy and the pillars are plumb."],
    ],
  },
  "samuel-ogbonna": {
    about: [
      "I have been plastering walls for about fourteen years, both inside rooms and on the outside of buildings. Good plaster is about patience. You let each coat set at the right time, keep the surface damp at the right moment, and never rush the final finish.",
      "Most of my work is internal plaster for rooms and staff flats, along with patch repairs and render coats. I bring my own tools and clean up at the end. If a wall is damp, I will say so before I plaster it, because plaster will not hold on a wet wall.",
    ],
    projects: [
      { title: "Room re-plastering", place: "Staff flat, Abuja Campus", year: "2026", detail: "Stripped damaged plaster from two rooms and re-plastered them with a smooth finish ready for paint." },
      { title: "Render coat on exterior", place: "Hostel block B, Abuja Campus", year: "2026", detail: "Applied a render coat to a patched exterior wall, with a dampness check and a drip edge at the top." },
      { title: "Patch repairs", place: "Administrative block, Abuja Campus", year: "2025", detail: "Repaired 15 plaster patches around door frames and light switches after the old wiring was replaced." },
    ],
    reviews: [
      ["Mrs. Grace N.", 5, "Room re-plastering", "The walls are smooth and straight. He cleaned up the dust properly, which I did not expect."],
      ["Mr. Kayode A.", 4, "Exterior render", "Good plaster job. He told us the wall was damp first, which saved us trouble later."],
      ["Mr. Samuel E.", 5, "Patch repairs", "Patched the walls after the electrician. You cannot tell where the damage was."],
    ],
  },
  "yakubu-danjuma": {
    about: [
      "I mix and pour concrete for slabs, steps and drainage channels, and I have been doing it for eleven years. I am happiest on a big pour when the crew works as one team and the concrete goes in smooth and steady without a stop.",
      "Good concrete depends on the mix, the water and the curing. I measure the cement and sand carefully, keep the water low and cover the slab to cure. I work with the masons and steel benders on site, and I always leave the forms and the area clean after a pour.",
    ],
    projects: [
      { title: "Slab pour", place: "Staff quarters, Choba Campus", year: "2026", detail: "Poured and screeded a 60 square metre slab for a covered parking area, cured under wet sacking for seven days." },
      { title: "Drainage channel", place: "Hostel compound, Choba Campus", year: "2026", detail: "Cast 40 metres of drainage channel with a sloped base and removable covers for cleaning." },
      { title: "Steps and landing", place: "Lecture block entrance, Choba Campus", year: "2025", detail: "Cast new concrete steps and a landing for a busy entrance, with a non-slip finish." },
    ],
    reviews: [
      ["Mr. Idris S.", 5, "Slab pour", "The pour was done in one day with no cold joints. Hard-working crew."],
      ["Mrs. Ruth A.", 4, "Drainage channel", "Good drainage channel. It has held up well through the rains."],
      ["Engr. Chukwu P.", 5, "Entrance steps", "Clean work and the slab is level. He worked well with the masons."],
    ],
  },
  "peter-amadi": {
    about: [
      "I cut and bend reinforcement bars for slabs, columns and beams, and I have been at it for nine years. Steel is unforgiving: a bar in the wrong place can weaken a whole element, so I work strictly from the drawings and check the spacing and cover before I tie anything.",
      "I bring my own bending machine and bar cutter to site. I tag each bundle with its size and mark, so the masons and engineers can find what they need without searching. If a drawing is unclear, I ask the engineer rather than guess.",
    ],
    projects: [
      { title: "Column reinforcement", place: "Staff block extension, Choba Campus", year: "2026", detail: "Cut and bent the links and main bars for 24 columns, checked against the drawing before fixing." },
      { title: "Beam cage", place: "Administrative block, Choba Campus", year: "2026", detail: "Fabricated and tied beam cages for a first-floor extension, with the correct cover blocks." },
      { title: "Slab mesh", place: "Hostel block E, Choba Campus", year: "2025", detail: "Laid and tied reinforcement mesh for a 90 square metre slab, with proper laps." },
    ],
    reviews: [
      ["Engr. Felix O.", 5, "Column reinforcement", "Accurate bending and every bundle tagged. It made the site much easier to run."],
      ["Mr. Ahmed K.", 4, "Beam cage", "Good work and clean cuts. He checked the drawing before he started."],
      ["Mrs. Joy I.", 5, "Slab mesh", "Very careful with the spacing. The inspector had no issues."],
    ],
  },
  "ibrahim-yusuf": {
    about: [
      "I have erected scaffolding for building, painting and roof work for about eight years. Safety is the whole job. Before anyone climbs, I check the base, the bracing, the boards and the guard rails, and I write down what I checked. I would rather finish late than let someone fall.",
      "I work alongside painters, roofers and masons, and I plan the scaffold around the work, not the other way round. I can build simple tube-and-fitting scaffolds for low buildings, and I know when a job needs a specialist. I am happy to show the site team my inspection checklist.",
    ],
    projects: [
      { title: "Painting scaffold", place: "Three-storey staff block, Delta Campus", year: "2026", detail: "Erected a full-height scaffold with guard rails and toe boards for the exterior repaint, inspected before use." },
      { title: "Roof access scaffold", place: "Hostel block D, Delta Campus", year: "2026", detail: "Built a short access scaffold for roof sheet work, with a safe ladder and a stable base on uneven ground." },
      { title: "Gutter work platform", place: "Administrative block, Delta Campus", year: "2025", detail: "Set up a platform with boards and guard rails for gutter cleaning and fascia repair." },
    ],
    reviews: [
      ["Mr. Dayo L.", 5, "Painting scaffold", "Safe and well built. He checked it every morning before the painters came up."],
      ["Mr. Emeka T.", 4, "Roof access scaffold", "Good scaffold. It was a bit slow to set up, but it was solid and safe."],
      ["Mrs. Blessing F.", 5, "Gutter platform", "He showed us the checklist and explained everything. Very professional."],
    ],
  },
  "chukwuma-eze": {
    about: [
      "I have been fixing roofs for about thirteen years, from leaking gutters to full roof sheet replacements on staff quarters and hostels. Most roof leaks come from loose fixings, worn ridge capping or a blocked gutter, and I like to find the real cause rather than patch the top.",
      "I work with aluminium and long-span roofing sheets, fix them with the right screws and washers, and seal the joints properly. Before I leave a roof, I run water over the sections to check for leaks, so you get a dry roof and not a call-back in the next rain.",
    ],
    projects: [
      { title: "Roof sheet replacement", place: "Staff quarters, Choba Campus", year: "2026", detail: "Replaced the roof on a two-flat building with new long-span sheets, new ridge capping and fresh fixings." },
      { title: "Leak repair", place: "Hostel block C, Choba Campus", year: "2026", detail: "Traced a leak to worn valley flashing and sealed it, with a water test before handover." },
      { title: "Gutter installation", place: "Administrative block, Choba Campus", year: "2025", detail: "Installed 60 metres of gutter and downpipes with a proper fall to the drain." },
    ],
    reviews: [
      ["Mrs. Nkechi E.", 5, "Roof replacement", "The roof stopped leaking after years of buckets in the corridor. He tested it with water before he left."],
      ["Mr. Victor A.", 4, "Gutter installation", "Good replacement roof. Neat ridge capping and the gutters drain well."],
      ["Mr. Lawrence B.", 5, "Leak repair", "Honest quote and no surprises. He is now our go-to roofer."],
    ],
  },
  "tamuno-briggs": {
    about: [
      "I install gypsum and POP ceilings, cornices and coves, and I have been doing this for seven years. I trained with a ceiling contractor in Port Harcourt, and I still measure twice and cut once. A good ceiling should look flat and clean from the doorway, and that is my target on every job.",
      "Offices and lecture rooms often need a ceiling fixed quickly, so I plan the work to keep the room in use. I leave a clean finish, clear up the dust, and leave the room ready for paint. I can also repair cracked ceilings and blend the patch so it does not show.",
    ],
    projects: [
      { title: "Office POP ceiling", place: "Registry office, Choba Campus", year: "2026", detail: "Installed a suspended gypsum ceiling with recessed lights and a neat cornice, finished in two days." },
      { title: "Cornice and cove", place: "Staff flat, Choba Campus", year: "2026", detail: "Fitted a decorative cornice and a cove light in the living room, with smooth joints ready for paint." },
      { title: "Ceiling crack repair", place: "Lecture room, Choba Campus", year: "2025", detail: "Repaired a sagging ceiling section and blended the patch so the ceiling looks even under the lights." },
    ],
    reviews: [
      ["Mrs. Tessy W.", 5, "Office POP ceiling", "Our office ceiling looks so clean. He worked quickly and left no mess."],
      ["Mr. Ebi O.", 4, "Living room cornice", "Nice cornice in the living room. It took a day longer than expected, but the finish is good."],
      ["Dr. Musa R.", 5, "Ceiling crack repair", "The lecture room ceiling is level and the lights look great. Thank you."],
    ],
  },
  "oluwaseun-adebayo": {
    about: [
      "I have fitted aluminium windows, doors and glass partitions for about ten years. Measurement is where I put most of my care. Every frame I fit is measured on site, because a window made from a drawing alone often does not fit the wall in front of you.",
      "I work with sliding and casement windows, shower screens and office partitions. I check the level and plumb of each frame, fix it firmly and seal it so the rain stays out. I will walk you through the options and the cost before any cutting is done.",
    ],
    projects: [
      { title: "Office glass partition", place: "Administrative block, Choba Campus", year: "2026", detail: "Installed a glass partition with an aluminium frame and sliding door for a meeting room, with frosted panels for privacy." },
      { title: "Window replacement", place: "Staff flat, Choba Campus", year: "2026", detail: "Replaced four old windows with new aluminium sliding units, with mosquito nets fitted." },
      { title: "Shower screen", place: "Staff bathroom, Choba Campus", year: "2025", detail: "Fitted a toughened glass shower screen with a sealed base to keep water inside the bathroom." },
    ],
    reviews: [
      ["Mr. Gabriel I.", 5, "Window replacement", "Measured properly and the windows fit perfectly. The sliding action is smooth."],
      ["Mrs. Oyinda P.", 4, "Shower screen", "Good shower screen. He sealed it well, with no leaks so far."],
      ["Mr. Sunny E.", 5, "Office partition", "Clean installation, and he did not leave glass dust everywhere."],
    ],
  },
  "kenneth-okoro": {
    about: [
      "I am a terrazzo and marble fixer with about twelve years in floors, stair treads and kitchen counters. The best floors I have laid were polished slowly over several passes, starting coarse and finishing fine, until the stone shows a deep shine without looking like plastic.",
      "I lay and grind floors on site, and I seal them so they last. I can match an old floor when a section needs repair, which takes patience and a good eye for the stone. At handover I explain the cleaning routine, so the floor keeps its shine.",
    ],
    projects: [
      { title: "Terrazzo floor", place: "Staff lounge, Abuja Campus", year: "2026", detail: "Laid and polished a 40 square metre terrazzo floor in grey and white chips, with brass divider strips." },
      { title: "Stair treads", place: "Administrative block stairs, Abuja Campus", year: "2026", detail: "Replaced worn marble treads on a staircase, ground flush with the old nosing and sealed." },
      { title: "Kitchen counter", place: "Staff flat, Abuja Campus", year: "2025", detail: "Fitted a marble-top counter and polished the edge, with a sealed finish that is easy to clean." },
    ],
    reviews: [
      ["Mrs. Amina S.", 5, "Terrazzo floor", "The terrazzo looks beautiful. He explained the cleaning routine and it is easy to keep up."],
      ["Mr. Eric N.", 4, "Stair treads", "Good stair treads. Polished nicely. There was a little dust during the grinding, but he cleaned up after."],
      ["Dr. Peace U.", 5, "Kitchen counter", "Very skilled. The counter is smooth and the joins are almost invisible."],
    ],
  },
  "ngozi-iwuchukwu": {
    about: [
      "I finish walls with wallpaper, feature walls and texture coatings, and I have been working in interiors for about eight years. I like making a room feel warm without making it busy. The trick is in the prep: a wall that is clean, flat and primed will take paper or texture well.",
      "Offices and bedrooms are my usual jobs. I help clients choose a finish that suits the light and the room, I show samples on the wall before I start, and I keep the work neat around sockets and switches. I work Tuesday to Sunday, so I can fit in around office hours.",
    ],
    projects: [
      { title: "Feature wall", place: "Head of department's office, Choba Campus", year: "2026", detail: "Applied a textured feature wall in soft grey, with a clean edge and no visible joins." },
      { title: "Bedroom wallpaper", place: "Staff flat, Choba Campus", year: "2026", detail: "Hung a floral wallpaper in a bedroom, with careful pattern matching around the window." },
      { title: "Texture coating", place: "Lecture hall foyer, Choba Campus", year: "2025", detail: "Applied a durable textured coating to a scuffed foyer wall, ready for repainting in matching colours." },
    ],
    reviews: [
      ["Mrs. Ofure D.", 5, "Feature wall", "The feature wall is lovely. She showed us samples first and the finish is very neat."],
      ["Mr. Chibuike A.", 4, "Bedroom wallpaper", "Good wallpaper job. The pattern lined up well. There was a small bubble that she fixed the next day."],
      ["Ms. Rachel T.", 5, "Texture coating", "Professional and punctual. The office looks much better now."],
    ],
  },
  "adewale-fashola": {
    about: [
      "I build fitted wardrobes, kitchen cabinets, shelving and interior doors. I have been doing this for about thirteen years, first in a carpentry workshop in Ibadan and later on my own. I work from measured drawings, and I make sure every unit is level, square and sturdy before it goes on the wall.",
      "Most jobs are for staff flats and offices. I measure the room twice, draw the layout with the client and fit the units on site with the right fixings for the wall. I leave the drawers and doors smooth and quiet, and I always fix the adjustments before I leave.",
    ],
    projects: [
      { title: "Fitted wardrobes", place: "Staff flat, Delta Campus", year: "2026", detail: "Built two full-height wardrobes with sliding doors, internal drawers and a hanging rail, fitted to the room." },
      { title: "Kitchen cabinets", place: "Staff flat, Delta Campus", year: "2026", detail: "Installed base and wall units with a laminate finish, soft-close hinges and a pull-out pantry." },
      { title: "Office shelving", place: "Department office, Delta Campus", year: "2025", detail: "Built wall-to-wall shelving with a concealed cable channel behind it, for files and equipment." },
    ],
    reviews: [
      ["Mrs. Chioma N.", 5, "Fitted wardrobes", "The wardrobes are beautiful and the doors slide so smoothly. Very precise measurements."],
      ["Mr. Lanre O.", 4, "Kitchen cabinets", "Good kitchen cabinets. He was a bit late to start, but he worked hard to finish on time."],
      ["Mrs. Kemi A.", 5, "Office shelving", "The office shelving is strong and tidy. He took care of every detail."],
    ],
  },
  "fatima-abdullahi": {
    about: [
      "I design and install solar panel systems, inverters and batteries for hostels and small offices. I have been doing this for six years, and I started after my own power bills got too high. Load planning is the part I enjoy most: working out what needs power, when, and how much.",
      "Before any panel is fixed, I walk the building, check the roof and the shade, and work out a realistic load. I then recommend a system size that fits the budget and the power needs. I keep the wiring neat, label every breaker, and show whoever will use the system how to read the battery and inverter.",
    ],
    projects: [
      { title: "Hostel solar system", place: "Hostel block B, Choba Campus", year: "2026", detail: "Installed a 5kW solar array with a hybrid inverter and battery bank for shared lighting, fans and water pumps." },
      { title: "Office inverter", place: "Registry office, Choba Campus", year: "2026", detail: "Set up a 3kVA inverter and battery for office computers and lights, with a changeover switch and surge protection." },
      { title: "Load planning survey", place: "Small staff block, Choba Campus", year: "2025", detail: "Assessed the building's daily load and recommended a battery size that gives about eight hours of backup." },
    ],
    reviews: [
      ["Mr. Tunde F.", 5, "Hostel solar system", "Our hostel has power at night now. She explained everything clearly and the system works well."],
      ["Dr. Ayo M.", 4, "Office inverter", "Good office inverter installation. Labels on every breaker, which helps a lot."],
      ["Mrs. Hauwa B.", 5, "Load planning", "Very professional. She checked the load first, which made all the difference."],
    ],
  },
  "chidi-nwankwo": {
    about: [
      "I install and repair borehole pumps, pipe lines and overhead tanks, and I have been doing this for eleven years. Water is the most important service on a campus. When a pump stops, a whole block can be without water in a day, so I try to be fast and clear about what needs doing.",
      "I service the pump, check the pressure switch and the non-return valve, and make sure the pipe connection to the tank does not leak. I explain the cause of the fault before I change any part, and I give a clear price for parts and labour. I can usually restore water the same day.",
    ],
    projects: [
      { title: "Pump replacement", place: "Staff residence, Choba Campus", year: "2026", detail: "Replaced a burnt-out submersible pump and cable, and tested the flow and pressure before handover." },
      { title: "Overhead tank connection", place: "Hostel block A, Choba Campus", year: "2026", detail: "Connected a new pipe line from the pump to a 5,000-litre overhead tank, with a float valve and gate valve." },
      { title: "Pressure switch fix", place: "Hostel block E, Choba Campus", year: "2025", detail: "Replaced a faulty pressure switch that was cycling the pump on and off, which saved the motor." },
    ],
    reviews: [
      ["Mrs. Justina E.", 5, "Pump replacement", "Water came back the same day. He explained the pump problem before changing anything."],
      ["Mr. Nnamdi K.", 4, "Overhead tank", "Good pump work and the overhead tank is connected neatly. The price was fair."],
      ["Mr. Ferdinand O.", 5, "Pressure switch", "He checked everything before leaving and told us how to watch the tank. Very helpful."],
    ],
  },
  "emeka-anyanwu": {
    about: [
      "I build septic tanks, soak-aways and drainage pits to sanitary standards. I have been building them for about fifteen years, and I learned from older builders who taught me that a tank is only as good as its base and its outlet. A badly built tank causes smells, overflows and costly repairs later.",
      "Every job starts with a site assessment: the ground, the water table, the number of people using the building, and where the outlet can go. I then give a clear design and price. I build with blocks and reinforced concrete, and I test for leaks before I backfill.",
    ],
    projects: [
      { title: "Septic tank", place: "Staff quarters, Choba Campus", year: "2026", detail: "Built a two-chamber septic tank with a reinforced cover and inspection points, tested for leaks before backfilling." },
      { title: "Soak-away pit", place: "Hostel block C, Choba Campus", year: "2026", detail: "Dug and lined a soak-away pit with graded gravel and a sand filter layer to take the overflow safely." },
      { title: "Drainage pit", place: "Administrative block, Choba Campus", year: "2025", detail: "Built a drainage pit with a removable cover and a sediment trap to stop blockages in the main line." },
    ],
    reviews: [
      ["Mr. Godwin P.", 5, "Septic tank", "The tank is well built and the cover is strong. He did a proper site assessment first."],
      ["Mrs. Victoria C.", 4, "Soak-away pit", "Good soak-away. The smell problem is gone. He also left the site clean."],
      ["Engr. Nwosu D.", 5, "Drainage pit", "Built to standard and well documented. Recommended."],
    ],
  },
  "joseph-akpan": {
    about: [
      "I install CCTV cameras, DVR systems, alarms and gate access wiring. I started with home installations and have been doing this for eight years. Good security is about being able to see clearly, at night too, so I plan each camera to cover the spot that matters without wasting a view on the sky.",
      "Before I install, I walk the site, mark the camera positions and check the cable routes. I keep cables hidden where possible, label every connection, and set up the DVR so you can view and export footage from your phone. I show the person in charge how to use it before I leave.",
    ],
    projects: [
      { title: "Hostel CCTV", place: "Hostel block A, Choba Campus", year: "2026", detail: "Installed eight night-vision cameras covering the entrance, corridors and car park, with a 4-channel DVR." },
      { title: "Gate access system", place: "Staff quarters gate, Choba Campus", year: "2026", detail: "Wired an automatic gate with keypad access and an alarm contact on the gate sensor." },
      { title: "Office alarm", place: "Registry office, Choba Campus", year: "2025", detail: "Fitted a door alarm and motion sensors with a siren and phone alert, tested before handover." },
    ],
    reviews: [
      ["Mr. Oscar N.", 5, "Hostel CCTV", "The cameras are clear even at night. He set up the phone viewing and showed us how."],
      ["Mrs. Lola R.", 4, "Office alarm", "Good alarm installation. He tidied the cables well and labelled everything."],
      ["Mr. Henry U.", 5, "Gate access system", "Installed the gate system quickly and it works smoothly. Very reliable."],
    ],
  },
  "dr-kingsley-wodu": {
    about: [
      "I am a pest control specialist, and I have been fumigating rooms, flats and offices for about nine years. I hold a degree in biological sciences, and I am careful with products, so I use only treatments that are safe for people and pets when used as directed. Termites, bedbugs and rats each need a different approach.",
      "Every job begins with an inspection to find the source, not just the sign. I tell you what I found, what I will treat, and what you need to do before and after: clear the cupboards, cover the food, and keep the windows shut for the agreed time. I always come back for a follow-up visit to check the results.",
    ],
    projects: [
      { title: "Hostel fumigation", place: "Hostel block D, Choba Campus", year: "2026", detail: "Treated 22 rooms for cockroaches and bedbugs, with a follow-up visit two weeks later to confirm the results." },
      { title: "Office rodent control", place: "Administrative block, Choba Campus", year: "2026", detail: "Set bait stations and sealed entry gaps around pipes and doors, with a monthly check scheduled." },
      { title: "Termite treatment", place: "Staff quarters, Choba Campus", year: "2025", detail: "Treated a termite-infested wooden door frame and skirting, with a written report and advice on moisture control." },
    ],
    reviews: [
      ["Mrs. Patience E.", 5, "Hostel fumigation", "The bedbugs are gone after the follow-up visit. He explained exactly what to do before the treatment."],
      ["Mr. Obi N.", 4, "Office rodent control", "Good fumigation service. Quick and clean. He came back to check, which I appreciated."],
      ["Dr. Esi G.", 5, "Termite treatment", "Very professional and careful with the products. Our office is fine now."],
    ],
  },
  "blessing-ekere": {
    about: [
      "I do post-construction cleaning, move-in cleaning and regular cleaning for offices and staff flats, and I have been doing it for about six years. I bring my own cleaning materials and equipment, so I can start straight away and leave the place ready to use.",
      "After construction, dust gets into everything, so I work from top to bottom: ceilings, windows, then floors and fittings. For regular clients I keep a simple checklist so nothing gets missed, and I always take a final walk round with the client before I leave.",
    ],
    projects: [
      { title: "Post-construction clean", place: "New staff flats, Abuja Campus", year: "2026", detail: "Cleaned three flats after building work: dust from ceilings, cement marks from tiles and grit from window tracks." },
      { title: "Office deep clean", place: "Registry office, Abuja Campus", year: "2026", detail: "Deep cleaned an office floor, windows and fittings over a weekend so staff could return on Monday." },
      { title: "Move-in clean", place: "Hostel room, Abuja Campus", year: "2025", detail: "Cleaned and sanitised a student room, bathroom and kitchen, ready for the new occupant." },
    ],
    reviews: [
      ["Mrs. Uche G.", 5, "Post-construction clean", "The flat was spotless after the construction dust. She brought everything she needed."],
      ["Mr. Sani H.", 4, "Regular office cleaning", "Good regular cleaning. Reliable and punctual. The office always looks neat on Monday."],
      ["Miss Bolanle T.", 5, "Move-in clean", "A thorough move-in clean. Very detailed, even the window tracks."],
    ],
  },
  "sunday-ogunbiyi": {
    about: [
      "I keep lawns, hedges and flower beds tidy for staff residences, and I have been a gardener for about sixteen years. I grew up helping my mother with her vegetable garden, and that taught me that good plants need good soil and steady water more than anything else.",
      "My work is lawn cutting, hedge trimming, planting and simple landscaping. I work to a schedule that suits the residence, keep paths clear and always sweep up the cuttings. I can also advise on which plants do well in our climate and need little water.",
    ],
    projects: [
      { title: "Lawn and hedge care", place: "Staff residence compound, Delta Campus", year: "2026", detail: "Monthly lawn cutting and hedge trimming for a row of six staff houses, with neatly defined edges." },
      { title: "Flower bed planting", place: "Administrative block frontage, Delta Campus", year: "2026", detail: "Planted a bed of hardy flowers and shrubs suited to the sun and rain, with mulch to keep the soil moist." },
      { title: "Compound landscaping", place: "Hostel grounds, Delta Campus", year: "2025", detail: "Cleared an overgrown area and laid out paths with planting for shade and easy upkeep." },
    ],
    reviews: [
      ["Mrs. Ebere K.", 5, "Monthly lawn care", "Our compound looks so green and neat. He comes on schedule and is very polite."],
      ["Mr. Musa D.", 4, "Hedge trimming", "Good hedge trimming. It could have been a little faster, but the result is clean."],
      ["Prof. Dorcas I.", 5, "Flower bed planting", "He suggested plants that survive the heat. The flower beds are doing well."],
    ],
  },
  "obinna-chima": {
    about: [
      "I am a locksmith, and I have been fixing locks, cutting keys and helping people out of lockouts for about nine years. I learned the trade from a locksmith in Enugu who always said the best lock is the one fitted properly. A good lock is worth nothing if the door frame is loose.",
      "I replace locks, cut keys, repair door mechanisms and handle emergency lockouts. On security, I will tell you honestly what the weak point is and what I recommend, and I will not push you toward the most expensive option. I keep spare parts for the common lock types on campus.",
    ],
    projects: [
      { title: "Lock replacement", place: "Staff flats, Choba Campus", year: "2026", detail: "Replaced locks on four flat doors with new cylinder locks and keys, and issued a key record to the caretaker." },
      { title: "Emergency lockout", place: "Hostel room, Choba Campus", year: "2026", detail: "Opened a locked room without damage, then fitted a new cylinder lock the same evening." },
      { title: "Office door repair", place: "Registry office, Choba Campus", year: "2025", detail: "Repaired a broken door mechanism and reinforced the strike plate so the door closes securely." },
    ],
    reviews: [
      ["Mr. Chidera M.", 5, "Emergency lockout", "He opened my room quickly and did not damage the door. Very professional."],
      ["Mrs. Stella A.", 4, "Lock replacement", "Good lock replacement on our flat. The keys work smoothly. He gave clear advice."],
      ["Mr. Hyacinth O.", 5, "Office door locks", "Fitted new locks on the office doors and explained how to keep them in good order."],
    ],
  },
  "hassan-bello": {
    about: [
      "I lay interlocking pavers for driveways, walkways and compounds, and I have been doing this for ten years. My father was a builder, and I started by carrying the bedding sand. Good paving is about the base: if the sand and hardcore are compacted well, the pavers will stay level for years.",
      "I level the ground, lay the bedding sand, set each paver tight and sweep sand into the joints. I cut the edges neatly and use edge restraints to keep the pattern from spreading. I also repair sunken or cracked sections, and I work well with the concrete and drainage crews.",
    ],
    projects: [
      { title: "Driveway paving", place: "Staff residence, Choba Campus", year: "2026", detail: "Laid 80 square metres of interlocking pavers in a herringbone pattern, with an edge restraint and sand-filled joints." },
      { title: "Walkway paving", place: "Hostel block B, Choba Campus", year: "2026", detail: "Paved a 30-metre walkway with a slight slope to drain rain away from the building." },
      { title: "Paving repair", place: "Administrative block, Choba Campus", year: "2025", detail: "Lifted and relaid a sunken section after a drainage fix, then levelled and resanded it." },
    ],
    reviews: [
      ["Mr. Yakubu M.", 5, "Driveway paving", "The driveway is level and the pattern looks great. Hard workers and a clean finish."],
      ["Mrs. Halima S.", 4, "Walkway paving", "Good walkway. It took a few extra days, but the surface is smooth and drains well."],
      ["Engr. Sam O.", 5, "Paving repair", "He repaired our sunken section properly. The base was the key, and he did it right."],
    ],
  },
  "friday-nwachukwu": {
    about: [
      "I unblock sinks, toilets and drains, and I clear gutters and manholes. I have been doing this for seven years. The job is not glamorous, but it is one of the most important on campus. A blocked drain can flood a whole corridor, and people need it fixed quickly.",
      "I use proper equipment: rods, a jetting machine for stubborn lines, and a torch to check the pipe. I tell you what I found and where the blockage was, and I suggest how to stop it coming back. I work seven days a week, so I can usually come the same day.",
    ],
    projects: [
      { title: "Drain jetting", place: "Hostel block C, Abuja Campus", year: "2026", detail: "Jetted a main drain line that had been slow for months, clearing grease and debris from 30 metres of pipe." },
      { title: "Manhole cleaning", place: "Administrative block, Abuja Campus", year: "2026", detail: "Cleared two manholes and a blocked soak channel after heavy rains, so the water could run off properly." },
      { title: "Toilet unblocking", place: "Staff flat, Abuja Campus", year: "2025", detail: "Cleared a blocked toilet line and replaced a cracked inspection cover to prevent a repeat." },
    ],
    reviews: [
      ["Mrs. Grace I.", 5, "Flooded drain", "Came the same day when our drain flooded. Quick, clean and fairly priced."],
      ["Mr. Ayuba K.", 4, "Drain jetting", "Good drain work. He showed us where the blockage was and gave useful advice."],
      ["Miss Doris N.", 5, "Toilet unblocking", "Our toilet was blocked for a day. He fixed it fast and left the bathroom tidy."],
    ],
  },
  "lucky-ojukwu": {
    about: [
      "I prune, fell and remove trees that threaten buildings, power lines and walkways. I have been doing tree work for about twelve years, starting with clearing plots for farms in my home area. Every tree is different, so I always look at the lean, the roots and the wind before I make a cut.",
      "Safety comes first. I work with a helper, use a proper harness and rope for climbing, and I keep the area clear before I cut. I can do a light prune to keep a tree healthy, or remove a tree safely in sections. I will tell you if a tree can be saved, and I will explain my reasons.",
    ],
    projects: [
      { title: "Tree removal", place: "Staff quarters, Delta Campus", year: "2026", detail: "Felled a dead tree that was leaning over a residence, sectioned it and cleared the debris safely." },
      { title: "Crown pruning", place: "Lecture block frontage, Delta Campus", year: "2026", detail: "Pruned branches away from the roof and a power line, leaving a balanced shape that will heal well." },
      { title: "Walkway clearance", place: "Hostel grounds, Delta Campus", year: "2025", detail: "Cut back overhanging branches along a walkway so students can walk safely in the rain." },
    ],
    reviews: [
      ["Mr. Festus D.", 5, "Tree removal", "The dead tree was removed without damage to the building. Careful and professional."],
      ["Mrs. Ijeoma P.", 4, "Crown pruning", "Good pruning. The branches are clear of the power line now. Clean-up was thorough."],
      ["Mr. Jude A.", 5, "Walkway clearance", "He explained why the tree had to come down and did it safely. Respect."],
    ],
  },
  "abel-dike": {
    about: [
      "I do small repairs across buildings: doors, sockets, taps, fittings and fixtures. I have been a general maintenance technician for about eight years, and I like the variety. One day I am fixing a door closer, the next I am replacing a broken tap or a socket cover.",
      "I keep a small kit of common parts so I can fix most jobs on the first visit. If a job is bigger than a small repair, I tell you and recommend the right person. I am the person to call for one-off jobs, and I always test the repair before I leave.",
    ],
    projects: [
      { title: "Door and closer repair", place: "Administrative block, Choba Campus", year: "2026", detail: "Replaced a worn door closer and adjusted the latch so the door closes quietly and securely." },
      { title: "Socket and switch replacement", place: "Lecture room, Choba Campus", year: "2026", detail: "Replaced six broken sockets and switch plates, and tested each circuit before handing back." },
      { title: "Tap and fittings", place: "Staff flat, Choba Campus", year: "2025", detail: "Replaced a leaking kitchen tap, washers and shower fittings, with a test run for leaks." },
    ],
    reviews: [
      ["Mrs. Ogechi B.", 5, "Multiple small repairs", "One visit and everything was fixed. He had the right parts in his bag."],
      ["Mr. Tochukwu N.", 4, "Door closer repair", "Good work on the door. Quick and tidy."],
      ["Mr. Sola E.", 5, "Taps and sockets", "Fixed three things in one visit. Honest and fast."],
    ],
  },
  "michael-ogar": {
    about: [
      "I service fire extinguishers, hose reels, smoke detectors and fire-safety equipment for offices and hostels. I have been doing fire safety work for about ten years, after training with a safety company in Port Harcourt. Equipment only protects people when it is checked, sealed and ready, and that is what I focus on.",
      "I inspect each unit, check the pressure gauge and seal, and record the date and condition. I give a simple written report, mark what needs replacing, and show staff how to use an extinguisher. I follow the guidance for each type of fire, and I am happy to run a short briefing for a department.",
    ],
    projects: [
      { title: "Extinguisher service", place: "Hostel blocks A to D, Choba Campus", year: "2026", detail: "Serviced and recharged 46 extinguishers, replaced four that failed inspection, and updated the service tags." },
      { title: "Hose reel inspection", place: "Administrative block, Choba Campus", year: "2026", detail: "Checked hose reels for leaks and pressure, replaced worn hoses and tested each reel." },
      { title: "Smoke detector installation", place: "Staff flats, Choba Campus", year: "2025", detail: "Installed interlinked smoke detectors in corridors and rooms, with a test button and a written log." },
    ],
    reviews: [
      ["Mr. Chukwudi O.", 5, "Extinguisher service", "Thorough inspection and a clear written report. The staff now know how to use the extinguishers."],
      ["Mrs. Jumoke F.", 4, "Hostel extinguishers", "Good service on the hostel extinguishers. The tags are up to date."],
      ["Mr. Akin B.", 5, "Fire safety briefing", "He did a fire safety briefing for our office. Very practical and easy to follow."],
    ],
  },
};
