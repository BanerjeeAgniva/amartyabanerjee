/* =========================================================================
   data.js — single source of truth for the whole site.
   Every page reads window.SITE; app.js renders from it. Edit here, once.
   PLACEHOLDER markers below = copy to replace with real content (see
   assets/README.md). Fonts/structure are final; words/images where noted.
   ========================================================================= */
(function () {
  const work = (n) => `assets/work/${n}.jpg`;                   // Figma frames (root-relative)
  const fr = (p) => `assets/framer/${p}`;                       // harvested (root-relative)

  // Figma frame ranges (reused as galleries for the non-Framer projects)
  const ASTRAL  = [18,19,20,21,22,"22b",23,24,25,26].map(work);
  const PONO    = [28,29,30,31,32,33,34,35,36].map(work);
  const AEREO   = [38,39,40,41,42].map(work);
  const BOSCO   = [44,45,46,47,48,49].map(work);
  const TYPO    = [51,52,53,54,55].map(work);
  const USG     = [57,58,59,60,61].map(work);
  const POSTERS = [63,64,65,66,67,68].map(work);
  const ANIM3D  = [70,71,72,73,74].map(work);
  const LOGO    = [75,76,77,78,79].map(work);
  const POLARIX = [5,6,7,8,9,10,11,12,13,14,15,16].map((n)=>work(String(n).padStart(2,"0")));

  // ---- the real Polarix copy (captured from the live project page) ----
  const POLARIX_INFO = [
    "This branding project set out to create a cohesive visual and verbal identity that feels confident, clear, and distinctly human. Through thoughtful strategy and creative exploration, we developed a brand system that captures the essence of the company—from its core values to its tone of voice.",
    "Every detail, from logo design and color palette to typography and messaging, was crafted to build recognition, build trust, and leave a meaningful impression across every touchpoint.",
  ];
  const POLARIX_CREDIT = [
    { role: "Brand Strategist", name: "Lena Torres" },
    { role: "Senior Designer", name: "David Cho" },
    { role: "Lead Designer", name: "Amartya Banerjee" },
  ];

  // generic placeholder blocks for projects whose copy isn't written yet
  const PH_INFO = [
    "[PLACEHOLDER] A short write-up of this project goes here — the brief, the thinking, and what the final brand system set out to achieve. Replace this in js/data.js (the project's `info` field).",
    "[PLACEHOLDER] A second paragraph on execution: identity, typography, colour and the touchpoints it rolled out across.",
  ];
  const PH_CREDIT = [
    { role: "Lead Designer", name: "Amartya Banerjee" },
    { role: "Role", name: "[Collaborator]" },
  ];

  // ---------------------------------------------------------------- projects
  // order = the all-projects grid. featured:true = shown on the home page.
  const projects = [
    { slug:"polarix", title:"Polarix", year:"2024",
      category:"Brand Identity, Strategy, Product Design", featured:true,
      cover:fr("polarix/cover.jpg"), gallery:POLARIX,
      info:POLARIX_INFO, credit:POLARIX_CREDIT, placeholder:false },

    { slug:"tatkaa", title:"Tatkaa", year:"2024",
      category:"Brand Identity, Visual Strategy", featured:true,
      cover:fr("tatkaa/cover.jpg"),
      gallery:[fr("tatkaa/cover.jpg"),fr("tatkaa/1.jpg"),fr("tatkaa/2.jpg"),fr("tatkaa/3.jpg"),fr("tatkaa/4.jpg")],
      info:PH_INFO, credit:PH_CREDIT, placeholder:true },

    { slug:"oeno", title:"Oeno", year:"2024",
      category:"Brand Identity, 3D Visualisation", featured:true,
      cover:fr("oeno/cover.jpg"),
      gallery:[fr("oeno/cover.jpg"),fr("oeno/1.jpg"),fr("oeno/2.jpg"),fr("oeno/3.jpg"),fr("oeno/4.jpg")],
      info:PH_INFO, credit:PH_CREDIT, placeholder:true },

    { slug:"ulte-seedhe-gaane", title:"Ulte Seedhe Gaane", year:"2023",
      category:"Art Direction, Illustration", featured:true,
      cover:fr("ulte/cover.jpg"),
      gallery:[fr("ulte/cover.jpg"),fr("ulte/1.jpg"),fr("ulte/2.jpg"),fr("ulte/3.jpg"),fr("ulte/4.jpg")],
      info:PH_INFO, credit:PH_CREDIT, placeholder:true },

    { slug:"vedvedanta", title:"VedVedanta", year:"2023",
      category:"Brand Identity, Packaging", featured:false,
      cover:fr("vedvedanta/cover.jpg"),
      gallery:[fr("vedvedanta/cover.jpg")],
      info:PH_INFO, credit:PH_CREDIT, placeholder:true },

    { slug:"pono-poke", title:"Pono Poke", year:"2023",
      category:"Brand Identity, Visual Strategy", featured:false,
      cover:fr("ponopoke/cover.jpg"), gallery:PONO,
      info:PH_INFO, credit:PH_CREDIT, placeholder:true },

    // --- the rest of the Figma set (galleries real, copy to be written) ---
    { slug:"astral", title:"Astral", year:"2023", category:"Branding",
      featured:false, cover:ASTRAL[0], gallery:ASTRAL, info:PH_INFO, credit:PH_CREDIT, placeholder:true },
    { slug:"aereo", title:"Aereo", year:"2022", category:"Branding Assets, Website",
      featured:false, cover:AEREO[0], gallery:AEREO, info:PH_INFO, credit:PH_CREDIT, placeholder:true },
    { slug:"bosco", title:"Bosco", year:"2022", category:"Branding, Social Media",
      featured:false, cover:BOSCO[0], gallery:BOSCO, info:PH_INFO, credit:PH_CREDIT, placeholder:true },
    { slug:"typo", title:"Typo", year:"2022", category:"Motion Design, Website",
      featured:false, cover:TYPO[0], gallery:TYPO, info:PH_INFO, credit:PH_CREDIT, placeholder:true },
    { slug:"usg", title:"USG", year:"2021", category:"Illustration, Album Art",
      featured:false, cover:USG[0], gallery:USG, info:PH_INFO, credit:PH_CREDIT, placeholder:true },
    { slug:"posters", title:"Posters", year:"2021", category:"Poster Design",
      featured:false, cover:POSTERS[0], gallery:POSTERS, info:PH_INFO, credit:PH_CREDIT, placeholder:true },
    { slug:"3d-animation", title:"3D Animation", year:"2021", category:"3D, Motion",
      featured:false, cover:ANIM3D[0], gallery:ANIM3D, info:PH_INFO, credit:PH_CREDIT, placeholder:true },
    { slug:"logofolio", title:"Logofolio", year:"2020", category:"Logo Design",
      featured:false, cover:LOGO[0], gallery:LOGO, info:PH_INFO, credit:PH_CREDIT, placeholder:true },
  ];

  // ---------------------------------------------------------------- services
  const services = [
    { no:"01", title:"Strategy",
      body:"Every strong brand starts with clarity. Through brand positioning, naming, competitive analysis, and audience research, I build the strategic foundation your brand needs to stand out and connect with the right people. Clear direction. Confident growth.",
      tags:["Audience Analysis","Brand Architecture","Brand Positioning","Competitive Analysis","Research and Insights"],
      placeholder:false },
    { no:"02", title:"Visual Identity",
      body:"[PLACEHOLDER] Logos, colour, typography and a system that holds together everywhere the brand shows up. Replace this copy in js/data.js.",
      tags:["Logo Design","Colour & Type","Brand Guidelines","Art Direction"], placeholder:true },
    { no:"03", title:"Web Design",
      body:"[PLACEHOLDER] High-converting, user-first websites — from wireframe to launch. Replace this copy in js/data.js.",
      tags:["UX / UI","Responsive Design","Webflow / Framer","Conversion"], placeholder:true },
    { no:"04", title:"Graphic Design",
      body:"[PLACEHOLDER] Campaigns, social, print and the everyday collateral that keeps a brand consistent. Replace this copy in js/data.js.",
      tags:["Social Media","Print","Packaging","Illustration"], placeholder:true },
  ];

  const stats = [
    { value:7,   suffix:"+", label:"Years of experience" },
    { value:100, suffix:"+", label:"Happy Clients" },
    { value:2,   suffix:"",  label:"Awards" },
  ];

  // PLACEHOLDER client logos — do NOT present unverified brands as real clients.
  const clients = ["Your Client","Your Client","Your Client","Your Client","Your Client"];

  // PLACEHOLDER testimonials — replace with real, attributable quotes.
  const testimonials = [
    { quote:"[Placeholder testimonial] Working with Amar transformed our brand — strategy, identity and packaging all aligned to one clear vision.", name:"[Client name]", role:"CEO / Co-founder" },
    { quote:"[Placeholder testimonial] They didn't just design a logo; they built the visual language for the entire brand, and a site that finally sounds like us.", name:"[Client name]", role:"Founder" },
    { quote:"[Placeholder testimonial] Cleaner, more professional, and our inquiry rate doubled after the rebrand and redesign.", name:"[Client name]", role:"Director" },
  ];

  const faq = [
    { q:"What services do I offer?",
      a:"Strategic brand identity (logos, colour palettes, guidelines) and custom web design focused on user experience and conversion. I also offer ongoing support to keep your brand consistent." },
    { q:"What makes you different?",
      a:"[PLACEHOLDER] Replace with your answer in js/data.js." },
    { q:"Do you work with startups or only big brands?",
      a:"[PLACEHOLDER] Replace with your answer in js/data.js." },
    { q:"How long does a project take?",
      a:"[PLACEHOLDER] Replace with your answer in js/data.js." },
    { q:"What's your process like?",
      a:"[PLACEHOLDER] Replace with your answer in js/data.js." },
    { q:"Can you work with internal marketing teams?",
      a:"[PLACEHOLDER] Replace with your answer in js/data.js." },
  ];

  const playground = Array.from({length:9}, (_,i)=>({
    src: fr(`playground/${i+1}.jpg`),
    caption: "A collection of short projects and photography",
  }));

  window.SITE = {
    owner: "Amartya Banerjee",
    monogram: "A",
    tagline: "Crafting unforgettable brand experiences for startups and businesses",
    heroLine: "Crafting Brands with Purpose",
    heroImg: fr("hero.jpg"),
    serviceImg: fr("service.jpg"),
    footerImg: fr("footer.jpg"),
    email: "hello@example.com",                 // TODO: real email
    socials: [
      { name:"Instagram", url:"#" },            // TODO: real URLs
      { name:"Linkedin",  url:"#" },
      { name:"Behance",   url:"#" },
    ],
    nav: [
      { label:"About",      href:"about-me/" },
      { label:"Work",       href:"all-projects/" },
      { label:"Playground", href:"playground/" },
    ],
    projects, services, stats, clients, testimonials, faq, playground,
    byProject(slug){ return projects.find(p=>p.slug===slug); },
    featured(){ return projects.filter(p=>p.featured); },
  };
})();
