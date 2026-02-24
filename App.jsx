import { useState } from "react";

const PHOTOS = {
  exterior: {
    src: "https://commons.wikimedia.org/wiki/Special:FilePath/Boston_Public_Library,_McKim_Building_(2019).jpg",
    caption: "The McKim Building, Copley Square. Designed by McKim, Mead & White, opened 1895.",
    credit: "Wikimedia Commons / CC BY-SA"
  },
  batesHall: {
    src: "https://commons.wikimedia.org/wiki/Special:FilePath/Boston_Public_Library_-_Bates_Hall.jpg",
    caption: "Bates Hall, second floor of the McKim Building. Named for Joshua Bates, the library's first major benefactor.",
    credit: "Rhododendrites / CC BY-SA 4.0"
  },
  courtyard: {
    src: "https://commons.wikimedia.org/wiki/Special:FilePath/Courtyard_-_Boston_Public_Library,_McKim_Building_-_DSC09277.JPG",
    caption: "The interior courtyard of the McKim Building — open to the public April through October.",
    credit: "Wikimedia Commons"
  },
  historicalCopley: {
    src: "https://commons.wikimedia.org/wiki/Special:FilePath/Copley_Square_and_Boston_Public_Library_-_DPLA_-_83963f12cf553103f5bc430303d5de9d.jpg",
    caption: "Copley Square and the Boston Public Library, early 20th century.",
    credit: "Boston Public Library / Public Domain"
  },
  staircase: {
    src: "https://commons.wikimedia.org/wiki/Special:FilePath/Boston_Public_Library_vestibule_and_stairway.jpg",
    caption: "The grand staircase and Puvis de Chavannes murals. Each panel represents a discipline of knowledge.",
    credit: "Wikimedia Commons"
  }
};

const SECTIONS = {
  front: {
    label: "Front Page",
    tag: "A Multimodal Report on the Boston Public Library",
    headline: "Free to All (Plus Taxes & Fees)",
    deck: "A report on the literacies of the BPL, for new college students who don't know where to go in the city.",
    photo: PHOTOS.exterior,
    body: [
      { id: "f1", text: `There's a man sleeping in one of the green chairs near the periodicals. Not the catnap you might take in your 300-person lecture — he's completely out. His coat is fully buttoned and he has a plastic cart wedged under the chair leg so nobody can take it without waking him. Across the way, two undergrads have brand new MacBooks open. Near the window, someone's sketching a sculpture in their notebook. A BPD officer walks past all of them and doesn't bat an eye.` },
      { id: "f2", text: `I've been here for around 90 minutes and no one has asked me to buy anything since I walked in. There are a few vending machines scattered about and a small coffee shop across from the GBH recording studio, but very few places to transact around the BPL. This fairly surface-level observation is more important than it sounds. Boston is a city that charges visitors up to nine different taxes to stay at a hotel, has nearly eliminated affordable eateries, and runs a transit system where a single fare costs more than almost any comparable city in the country. The Boston Public Library is one of the few spaces left where presence requires no transaction. You don't need an ID. You don't need money. You can just be there.` },
      { id: "f3", text: `A notable part of the library and its philosophy is the "Free to All" statement carved into the stone arch above the Dartmouth Street entrance. The library has been saying this since 1895. The key question is whether that's actually true, and true for whom.` },
      { id: "f4", text: `This editorial is an attempt to read the BPL the way you'd read any complicated text: slowly, through different lenses, and open to many different interpretations and right answers. What follows covers four distinct literacies operating inside the building — architectural, social, historical, and informational — each describing a different way of knowing the space, and a different kind of knowledge the space produces.` }
    ],
    pullQuote: `"In Boston, a city that has all but eliminated affordable eateries, the BPL is one of the few spaces left where presence requires no transaction."`,
    soWhat: `The BPL is an institution not only because of its history, but because it's one of the few places in Boston that doesn't immediately sort people by what they can afford. That's a small thing, but given the rising cost of an education and living here, it's also rare.`
  },

  arch: {
    label: "I · Architectural",
    tag: "Literacy I · Architectural",
    headline: "A Building That Thinks It's Saying Something",
    deck: "Every room in the BPL does different work, for different people, with different expectations about who belongs there.",
    photo: PHOTOS.batesHall,
    body: [
      { id: "a1", text: `Charles Follen McKim designed the Copley building to look like a Renaissance palazzo — a deliberate argument about the dignity of public learning, or a predictable thing for a Boston institution to do in 1895. Probably both. The names carved across the facade are a canon: Galileo, Milton, Plato, Michelangelo, Copernicus, Bacon. The building is making an argument before you get to the door. This is the kind of knowledge that counts. These are the shoulders worth standing on.` },
      { id: "a2", text: `Bates Hall — the main reading room on the second floor — has a 50-foot barrel-vaulted ceiling and long oak tables with green-shaded lamps. The room feels like it was designed to make everyone inside look like they're doing something important. On a Tuesday afternoon I counted around sixty people. Some clearly students. Some retirees. A few who seemed there as much for the warmth as the books. The room doesn't sort them. It just holds them.` },
      { id: "a3", text: `Move one floor down and the character shifts entirely. The Johnson Building — added in 1972, designed by Philip Johnson — is modern, functional, and considerably less ceremonial. It's where the circulating stacks live, where the children's library is, where the WGBH studio broadcasts from a glass-walled room you can see as you walk past. The two buildings share granite and a courtyard but almost nothing else. The McKim side is a palace. The Johnson side is a library. Both claims are legitimate.` },
      { id: "a4", text: `Teen Central occupies the lower level of the Johnson Building and looks nothing like the rest of the library: low furniture, bright colors, dedicated space for programming and gaming. It was intentionally designed to be non-intimidating. That design choice is itself a form of literacy — an acknowledgment that Bates Hall's grandeur, which communicates authority to some people, communicates exclusion to others.` },
      { id: "a5", text: `Architectural literacy means reading these distinctions as intentional. The BPL isn't one building communicating one thing — it's several buildings communicating several different things to several different people, some of whom will never set foot in the same rooms. Which rooms you end up in says something about who the space expects you to be.` }
    ],
    pullQuote: `"The McKim side is a palace. The Johnson side is a library. Both claims are legitimate."`,
    soWhat: `The architecture of the BPL distributes its spaces unevenly. Knowing which rooms exist — and what each one is designed to do — is a form of access in itself. Most first-time visitors see Bates Hall and the grand staircase. Fewer find the courtyard, the map room, or Teen Central. The building rewards people who already know what they're looking for.`
  },

  social: {
    label: "II · Social",
    tag: "Literacy II · Social",
    headline: "Who Actually Shows Up",
    deck: "The BPL is technically for everyone. So is the city. Neither of those statements is as simple as it looks.",
    photo: PHOTOS.courtyard,
    body: [
      { id: "s1", text: `Boston concentrates its unhoused population in specific parts of the city. The area around Mass & Cass — the intersection of Massachusetts Avenue and Melnea Cass Boulevard — has become, through shelter placement decisions and active displacement from wealthier neighborhoods, the corridor where people experiencing homelessness are expected to exist. The deal is unstated but not subtle: you can be there. Anywhere else is more complicated.` },
      { id: "s2", text: `The Back Bay is about as far from this arrangement as you can get while still being in Boston. Median household income above $130,000. The Fairmont Copley Plaza across the street. Trinity Church, the Hancock tower. And then the BPL, which is warm and free and doesn't require a purchase or a reason. If you need somewhere to be in the Back Bay on a Tuesday afternoon and don't have $8 for a coffee, the BPL is one of your only real options. This isn't a bug in the system. It's one of the things the building is for.` },
      { id: "s3", text: `Social literacy is the knowledge of how to move through social spaces — what behavior is expected, what signals you're sending, what the unwritten rules are and who enforces them. It's distributed unevenly. People who grew up going to libraries already have it. People who didn't are learning it in real time, sometimes in front of an audience.` },
      { id: "s4", text: `I watched a guard approach the man sleeping in the chair. The conversation was quiet — I couldn't hear it. The man gathered his things and moved to a different seat. The guard left. On a separate visit, a different guard asked a woman to lower her voice while she was on the phone navigating a government benefits application — a task that seemed considerably more urgent than the ambient quiet of the room. She lowered her voice. She looked embarrassed. The people around her went back to their laptops.` },
      { id: "s5", text: `The BPL is not a bad institution. The staff I observed were more patient and more careful than most institutional employees I've watched deal with similar situations. The library runs social work programs and has trained staff in trauma-informed approaches to patron interaction. But programs and training don't change which neighborhood the building is in, or what it means to be a person who knows they don't quite belong in the Back Bay.` }
    ],
    pullQuote: `"If you need somewhere to be in the Back Bay on a Tuesday and don't have $8 for a coffee, the BPL is one of your only real options."`,
    soWhat: `The social literacy of the BPL means learning to see who the building is actually serving — not just who it's officially for. Boston arranged its geography so that some of its most vulnerable residents end up at Copley, and the library is absorbing the consequences of that arrangement. Understanding this doesn't make the library less worth using. It makes it more worth understanding.`
  },

  historical: {
    label: "III · Historical",
    tag: "Literacy III · Historical",
    headline: "What the Archive Doesn't Say",
    deck: "The BPL has been here since 1854. What it's been, and for whom, has changed — and some of that change is easier to find than others.",
    photo: PHOTOS.historicalCopley,
    body: [
      { id: "h1", text: `The "Free to All" motto didn't originate with the architects or the city. It came from Joshua Bates, a London merchant banker born in Weymouth, Massachusetts, who in 1852 donated $50,000 to establish the library. His conditions: the building should be warm, well-lit, provide space for at least 150 patrons, and remain free to all. The phrase became the BPL's motto. It's carved above the central entrance, embossed on the seal, repeated in every institutional document. It is, by any measure, the library's most important claim.` },
      { id: "h2", text: `Historical literacy means asking what that claim looked like in practice across different periods. The BPL was technically open to all from the beginning — unlike many institutions of its era, it did not formally segregate by race. But "technically open" and "practically accessible" are different things. In 1854, the Back Bay didn't yet exist. The library sat downtown, reachable by the people downtown was designed for. As the city grew and stratified, the question of who made it to the library became more complicated.` },
      { id: "h3", text: `The library's archive holds some of this history, if obliquely. Annual reports from the early twentieth century log circulation numbers with meticulous precision. They don't track the demographics of borrowers. The photographic archive shows reading rooms that look almost identical to today — the same oak tables, the same lamps, the same vaulted ceiling. Whether that continuity represents stability or erasure depends on what question you're asking when you look at the photographs.` },
      { id: "h4", text: `The Sargent murals on the third floor add a different complication. John Singer Sargent painted the sequence between 1895 and 1919 — a grand allegorical history of religion commissioned alongside the building itself. The panels dealing with Judaism have drawn organized protest since at least the 1990s, with critics identifying antisemitic imagery embedded in the allegory. The BPL has responded with contextual placards. The murals remain. The building's confident facade gives no indication any of this is happening three floors above the entrance.` },
      { id: "h5", text: `None of this makes the BPL an unusual institution — most public buildings of this age carry contradictions of this kind. What's unusual is how much of the evidence is still accessible. You can walk through the rooms. You can read the archive. You can look at the murals and read the placard next to them. The BPL is one of the few places in Boston that leaves its own receipts.` }
    ],
    pullQuote: `"The BPL is one of the few places in Boston that leaves its own receipts."`,
    soWhat: `Historical literacy at the BPL means treating the building's past as an open text, not a settled one. The gap between the motto carved above the door and the realities of access across 170 years is real and documented. Most cities don't leave that evidence this visible — that it's still here, in the archive and on the walls, is itself a form of accountability.`
  },

  info: {
    label: "IV · Informational",
    tag: "Literacy IV · Informational",
    headline: "What Your Orientation Didn't Tell You",
    deck: "A practical guide to the BPL's actual resources — everything free, everything hidden, and why the branches might matter more than the flagship.",
    photo: PHOTOS.staircase,
    body: [
      { id: "g1", text: `Most of what follows isn't in your college's orientation materials. This is frustrating because it's all free.` },
      { id: "g2", text: `A BPL card costs nothing. Apply online with a Massachusetts address or get one at any branch with a piece of ID. That card unlocks: Kanopy (streaming, with a large academic and documentary catalog), the Boston Globe digital archive back to the 1870s, LinkedIn Learning, Mango Languages for about seventy languages, ProQuest Historical Newspapers, and a research database suite that overlaps significantly with what your college library provides through its own subscriptions. Physical inter-library loan is also available — meaning you effectively have access to most of the state library system.` },
      { id: "g3", text: `Special Collections operates on the third floor of the Johnson Building and functions differently from the rest of the library. You register in advance online, leave your bag in a locker, and sit at a long table while the librarians bring you things. Original maps of Boston from the 1600s. City records. Photographs. Bound newspapers from before the Civil War. You handle the materials yourself. The staff know the collection the way you know a place you've been going to for twenty years — they'll make connections you won't think to ask about. It's worth registering even without a specific project. It's one of the weirder and more genuine experiences the city offers.` },
      { id: "g4", text: `The branch libraries get less attention than Copley but are often more useful depending on what you need. Twenty-five branches across the city — Chinatown, East Boston, Roxbury, Jamaica Plain, Dorchester, and on. Each is smaller, quieter, and more directly connected to its neighborhood. If you want to understand Boston as an actual collection of places rather than a skyline and a college, the branches are a faster route in than most things I can recommend.` },
      { id: "g5", text: `One more thing: the interior courtyard of the McKim Building is open to the public from roughly April through October. It's free. It's one of the quieter places in the Back Bay. Almost nobody who isn't a regular knows it's there.` }
    ],
    pullQuote: `"The staff know the collection the way you know a place you've been going to for twenty years — they'll make connections you won't think to ask about."`,
    soWhat: `Informational literacy is what turns a beautiful institution into a tool. The BPL has more to offer than most Boston students know, and the gap between what it provides and what gets communicated to incoming students is real. The building is free. The card is free. The archive, the databases, the courtyard — all free. Knowing that is the first step to actually using it.`,
    floorMap: [
      ["Entrance", "Johnson Building, Boylston St. Circulation, computers, WGBH studio, café. Start here."],
      ["Lower Level", "Teen Central. Intentionally non-intimidating. Programming, gaming, low furniture."],
      ["Floor 2", "Bates Hall (McKim). The serious-work room. 50-foot vaulted ceiling, oak tables, green lamps."],
      ["Floor 3", "Special Collections. Maps, rare books, photographs, city archive. Register in advance online."],
      ["Courtyard", "Interior courtyard (McKim). Open April–October. Free. Almost no one knows it's there."],
      ["Branches", "25 locations citywide. Smaller, neighborhood-specific, often less crowded than Copley."]
    ]
  },

  cited: {
    label: "Works Cited",
    primary: [
      `Site visits to Boston Public Library, Copley Square (McKim and Johnson Buildings). January 28, February 11, and February 20, 2026. Personal field notes.`,
      `Registration and use of BPL Special Collections, Johnson Building, Third Floor. February 11, 2026. Materials examined: BPL Annual Reports (selected years, 1905–1965); photographic archive, "Library Interiors 1920–1970."`,
      `Informal conversation with BPL reference librarian, Johnson Building. February 11, 2026.`
    ],
    secondary: [
      `American Library Association. "Libraries Serving People Experiencing Homelessness." ALA Office for Diversity, Literacy and Outreach Services, 2019. ala.org.`,
      `Boston Public Library. "About the BPL: History." bpl.org/about. Accessed February 2026.`,
      `Boston Public Library. "Central Library Points of Interest." bpl.org/central-library-points-of-interest. Accessed February 2026.`,
      `Boston Public Library. "Special Collections: Plan Your Visit." bpl.org/special-collections. Accessed February 2026.`,
      `Ely, Christopher. "The Controversy Over the Sargent Murals at the Boston Public Library." The Boston Globe, March 8, 2020. Accessed February 2026.`,
      `Mattern, Shannon. "Public In/Formation." Places Journal, November 2016. placesjournal.org. Accessed February 2026.`,
      `Promey, Sally M. Painting Religion in Public: John Singer Sargent's Triumph of Religion at the Boston Public Library. Princeton University Press, 1999.`,
      `Van Slyck, Abigail A. Free to All: Carnegie Libraries and American Culture, 1890–1920. University of Chicago Press, 1995.`
    ]
  }
};

const SECTION_KEYS = ["front", "arch", "social", "historical", "info", "cited"];

const css = `
@import url('https://fonts.googleapis.com/css2?family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&family=UnifrakturMaguntia&display=swap');
:root { --ink:#1a1208;--paper:#f7f2e7;--paper-dark:#ede6d3;--rule:#b8a888;--accent:#8b2500;--gold:#b88a00;--ghost:rgba(26,18,8,0.06); }
*{box-sizing:border-box;margin:0;padding:0;}
.np-root{background:var(--paper);min-height:100vh;font-family:'Libre Baskerville',Georgia,serif;color:var(--ink);padding-bottom:60px;}
.masthead{padding:20px 40px 0;border-bottom:4px double var(--ink);}
.mast-eyebrow{display:flex;justify-content:space-between;font-size:9.5px;letter-spacing:2.5px;text-transform:uppercase;color:var(--accent);border-bottom:1px solid var(--rule);padding-bottom:5px;margin-bottom:8px;}
.mast-title{font-family:'UnifrakturMaguntia',cursive;font-size:72px;line-height:0.95;text-align:center;color:var(--ink);}
.mast-rule-row{display:flex;align-items:center;gap:10px;margin-top:8px;padding-bottom:6px;}
.mast-rule-line{flex:1;height:1px;background:var(--ink);}
.mast-rule-text{font-size:9px;letter-spacing:2px;text-transform:uppercase;white-space:nowrap;}
.nav-tabs{display:flex;border-bottom:2px solid var(--ink);margin:0 40px;overflow-x:auto;}
.nav-tab{font-family:'Libre Baskerville',serif;font-size:10px;letter-spacing:2px;text-transform:uppercase;padding:8px 16px;cursor:pointer;background:transparent;border:none;border-top:3px solid transparent;color:#7a6a50;transition:all 0.15s;white-space:nowrap;}
.nav-tab:hover{color:var(--ink);background:var(--ghost);}
.nav-tab.active{color:var(--paper);background:var(--ink);border-top-color:var(--accent);}
.page-body{padding:0 40px;margin-top:22px;}
.sec-tag{display:inline-block;font-size:9px;letter-spacing:3px;text-transform:uppercase;background:var(--accent);color:var(--paper);padding:2px 10px;margin-bottom:12px;}
.art-headline{font-family:'Playfair Display',serif;font-size:40px;font-weight:900;line-height:1.07;margin-bottom:8px;}
.art-deck{font-family:'Playfair Display',serif;font-style:italic;font-size:15px;line-height:1.45;color:#4a3820;border-top:1px solid var(--rule);border-bottom:1px solid var(--rule);padding:8px 0;margin-bottom:18px;}
.lead-grid{display:grid;grid-template-columns:3fr 1px 2fr;gap:0;margin-bottom:24px;}
.lead-col-left{padding-right:24px;}
.lead-col-right{padding-left:24px;}
.col-rule{background:var(--rule);}
.two-col{column-count:2;column-gap:40px;column-rule:1px solid var(--rule);}
.body-para{font-size:14px;line-height:1.72;text-align:justify;hyphens:auto;margin-bottom:1em;break-inside:avoid;cursor:pointer;border-radius:2px;transition:background 0.1s;padding:2px 4px;margin-left:-4px;}
.body-para:hover{background:rgba(139,37,0,0.04);}
.body-para.flagged{background:rgba(184,138,0,0.15);border-left:3px solid var(--gold);padding-left:8px;margin-left:-8px;}
.drop-cap::first-letter{font-family:'Playfair Display',serif;font-size:70px;font-weight:900;float:left;line-height:0.73;margin:5px 6px 0 0;color:var(--accent);}
.pull-quote{border-top:3px solid var(--ink);border-bottom:3px solid var(--ink);padding:14px 0;margin:20px 0;font-family:'Playfair Display',serif;font-size:16px;font-style:italic;font-weight:700;line-height:1.35;text-align:center;color:var(--accent);break-inside:avoid;}
.so-what{background:var(--ink);color:var(--paper);padding:14px 18px;margin-top:20px;break-inside:avoid;column-span:all;}
.so-what-label{font-size:8.5px;letter-spacing:3px;text-transform:uppercase;color:var(--gold);margin-bottom:6px;}
.so-what p{font-size:13px;line-height:1.6;font-style:italic;}
.photo-block{break-inside:avoid;margin-bottom:16px;}
.photo-img{width:100%;display:block;border:1px solid var(--rule);filter:sepia(15%) contrast(95%);}
.photo-caption{font-size:10.5px;font-style:italic;color:#6b4c1e;line-height:1.4;margin-top:5px;}
.photo-credit{font-size:9px;letter-spacing:1px;text-transform:uppercase;color:var(--rule);margin-top:2px;}
.ornament{text-align:center;color:var(--rule);font-size:22px;letter-spacing:10px;margin:18px 0 4px;column-span:all;}
.floor-map{background:var(--paper-dark);border:1px solid var(--rule);padding:14px;margin-top:16px;break-inside:avoid;}
.floor-map-title{font-family:'Playfair Display',serif;font-size:12px;font-weight:700;font-style:italic;border-bottom:1px solid var(--rule);padding-bottom:5px;margin-bottom:10px;}
.floor-row{display:flex;gap:10px;font-size:11.5px;line-height:1.55;margin-bottom:7px;}
.floor-key{font-weight:700;font-size:9.5px;letter-spacing:1.5px;text-transform:uppercase;color:var(--accent);min-width:72px;padding-top:1px;}
.wc-section-head{font-family:'Playfair Display',serif;font-size:13px;font-weight:700;font-style:italic;border-bottom:1px solid var(--rule);padding-bottom:5px;margin:18px 0 10px;}
.wc-entry{font-size:12.5px;line-height:1.65;margin-bottom:8px;padding-left:28px;text-indent:-28px;}
.feedback-panel{position:fixed;right:0;top:0;height:100vh;width:280px;background:#fff;border-left:2px solid var(--ink);display:flex;flex-direction:column;box-shadow:-4px 0 20px rgba(0,0,0,0.12);z-index:100;transform:translateX(100%);transition:transform 0.2s ease;}
.feedback-panel.open{transform:translateX(0);}
.fb-header{background:var(--ink);color:var(--paper);padding:14px 16px;font-size:10px;letter-spacing:2px;text-transform:uppercase;display:flex;justify-content:space-between;align-items:center;}
.fb-close{background:none;border:none;color:var(--paper);font-size:18px;cursor:pointer;line-height:1;}
.fb-body{flex:1;overflow-y:auto;padding:14px;}
.fb-note{background:#fffde7;border:1px solid #e8d44d;border-radius:2px;padding:10px;margin-bottom:10px;font-size:12px;line-height:1.5;}
.fb-note-para{font-size:10px;color:#666;margin-bottom:4px;font-style:italic;}
.fb-input-area{border-top:1px solid var(--rule);padding:12px;}
.fb-textarea{width:100%;border:1px solid var(--rule);padding:8px;font-family:'Libre Baskerville',serif;font-size:12px;resize:vertical;background:var(--paper);min-height:80px;}
.fb-submit{width:100%;margin-top:8px;background:var(--ink);color:var(--paper);border:none;padding:8px;font-size:10px;letter-spacing:2px;text-transform:uppercase;cursor:pointer;}
.fb-submit:hover{background:var(--accent);}
.fb-pending-para{font-size:10.5px;color:var(--accent);font-style:italic;margin-top:6px;padding:4px 0;border-bottom:1px dashed var(--rule);}
.feedback-toggle{position:fixed;bottom:28px;right:28px;background:var(--accent);color:var(--paper);border:none;padding:10px 18px;font-family:'Libre Baskerville',serif;font-size:10px;letter-spacing:2px;text-transform:uppercase;cursor:pointer;box-shadow:2px 3px 12px rgba(0,0,0,0.25);z-index:99;}
.feedback-toggle:hover{background:var(--ink);}
@media(max-width:700px){.masthead{padding:14px 18px 0;}.mast-title{font-size:46px;}.page-body{padding:0 18px;}.two-col{column-count:1;}.nav-tabs{margin:0 18px;}.art-headline{font-size:28px;}.lead-grid{grid-template-columns:1fr;}.col-rule{display:none;}.lead-col-right{padding-left:0;margin-top:18px;}}
`;

export default function ShelfStories() {
  const [tab, setTab] = useState("front");
  const [flagged, setFlagged] = useState({});
  const [notes, setNotes] = useState([]);
  const [pendingPara, setPendingPara] = useState(null);
  const [draft, setDraft] = useState("");
  const [panelOpen, setPanelOpen] = useState(false);

  const handleParaClick = (id, preview) => {
    if (!panelOpen) setPanelOpen(true);
    setPendingPara({ id, preview });
    setDraft("");
  };

  const submitNote = () => {
    if (!draft.trim() || !pendingPara) return;
    setNotes(n => [...n, { paraId: pendingPara.id, preview: pendingPara.preview, text: draft.trim() }]);
    setFlagged(f => ({ ...f, [pendingPara.id]: true }));
    setPendingPara(null);
    setDraft("");
  };

  const sec = SECTIONS[tab];

  const Para = ({ id, children, first }) => (
    <p className={`body-para${first?" drop-cap":""}${flagged[id]?" flagged":""}`}
      onClick={() => handleParaClick(id, String(children).slice(0,65)+"…")}
      title="Click to leave a note">
      {children}
    </p>
  );

  const PhotoBlock = ({ photo }) => (
    <div className="photo-block">
      <img src={photo.src} alt={photo.caption} className="photo-img" onError={e=>{e.target.style.display='none';}}/>
      <div className="photo-caption">{photo.caption}</div>
      <div className="photo-credit">{photo.credit}</div>
    </div>
  );

  return (
    <>
      <style>{css}</style>
      <div className="np-root">
        <div className="masthead">
          <div className="mast-eyebrow">
            <span>Boston, Massachusetts · Vol. 1, No. 1 · Spring 2026</span>
            <span>Assignment 2 · Literacies of Space and Place</span>
          </div>
          <div className="mast-title">Shelf Stories</div>
          <div className="mast-rule-row">
            <div className="mast-rule-line"/>
            <div className="mast-rule-text">A Multimodal Report on the Boston Public Library</div>
            <div className="mast-rule-line"/>
          </div>
        </div>

        <div className="nav-tabs">
          {SECTION_KEYS.map(k=>(
            <button key={k} className={`nav-tab${tab===k?" active":""}`} onClick={()=>setTab(k)}>
              {SECTIONS[k].label}
            </button>
          ))}
        </div>

        <div className="page-body">
          {tab==="front" && (
            <>
              <div className="sec-tag">{sec.tag}</div>
              <div className="art-headline">{sec.headline}</div>
              <div className="art-deck">{sec.deck}</div>
              <div className="lead-grid">
                <div className="lead-col-left">
                  {sec.body.map((p,i)=><Para key={p.id} id={p.id} first={i===0}>{p.text}</Para>)}
                  <div className="pull-quote">{sec.pullQuote}</div>
                </div>
                <div className="col-rule"/>
                <div className="lead-col-right">
                  <PhotoBlock photo={sec.photo}/>
                  <div className="so-what">
                    <div className="so-what-label">So What</div>
                    <p>{sec.soWhat}</p>
                  </div>
                </div>
              </div>
            </>
          )}

          {["arch","social","historical","info"].includes(tab) && sec && (
            <>
              <div className="sec-tag">{sec.tag}</div>
              <div className="art-headline">{sec.headline}</div>
              <div className="art-deck">{sec.deck}</div>
              <div className="two-col">
                {sec.body.map((p,i)=><Para key={p.id} id={p.id} first={i===0}>{p.text}</Para>)}
                <PhotoBlock photo={sec.photo}/>
                <div className="pull-quote">{sec.pullQuote}</div>
                {sec.floorMap && (
                  <div className="floor-map">
                    <div className="floor-map-title">What's Where: A Loose Map by Floor</div>
                    {sec.floorMap.map(([k,v])=>(
                      <div className="floor-row" key={k}>
                        <span className="floor-key">{k}</span><span>{v}</span>
                      </div>
                    ))}
                  </div>
                )}
                <div className="ornament">✦ ✦ ✦</div>
                <div className="so-what">
                  <div className="so-what-label">So What</div>
                  <p>{sec.soWhat}</p>
                </div>
              </div>
            </>
          )}

          {tab==="cited" && (
            <>
              <div className="art-headline">Works Cited</div>
              <div className="two-col">
                <div className="wc-section-head">Primary Sources</div>
                {SECTIONS.cited.primary.map((e,i)=><p key={i} className="wc-entry">{e}</p>)}
                <div className="wc-section-head">Secondary Sources</div>
                {SECTIONS.cited.secondary.map((e,i)=><p key={i} className="wc-entry">{e}</p>)}
                <div className="ornament" style={{marginTop:28}}>✦</div>
                <p style={{textAlign:"center",fontSize:11,fontStyle:"italic",color:"#7a6a50",marginTop:8}}>
                  Shelf Stories · Assignment 2: Literacies of Space and Place · Spring 2026
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      <div className={`feedback-panel${panelOpen?" open":""}`}>
        <div className="fb-header">
          <span>Your Notes</span>
          <button className="fb-close" onClick={()=>setPanelOpen(false)}>×</button>
        </div>
        <div className="fb-body">
          {notes.length===0 && <p style={{fontSize:12,color:"#888",fontStyle:"italic",lineHeight:1.6}}>Click any paragraph to flag it and leave a revision note.</p>}
          {notes.map((n,i)=>(
            <div className="fb-note" key={i}>
              <div className="fb-note-para">¶ "{n.preview}"</div>
              {n.text}
            </div>
          ))}
        </div>
        <div className="fb-input-area">
          {pendingPara && <div className="fb-pending-para">"{pendingPara.preview}"</div>}
          <textarea className="fb-textarea" placeholder={pendingPara?"What should change here?":"Click a paragraph first…"} value={draft} onChange={e=>setDraft(e.target.value)} disabled={!pendingPara}/>
          <button className="fb-submit" onClick={submitNote} disabled={!pendingPara||!draft.trim()}>Save Note</button>
        </div>
      </div>

      <button className="feedback-toggle" onClick={()=>setPanelOpen(o=>!o)}>
        {notes.length>0?`✎ ${notes.length} note${notes.length!==1?"s":""}` :"✎ Leave Feedback"}
      </button>
    </>
  );
}
