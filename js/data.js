/* ==========================================================================
   NADAFFA SAKHO — STRUCTURED PORTFOLIO DATA
   All verified works from assets/links.txt + 4 retained existing works
   + verified roles, metrics & honors from all 5 CVs.
   ========================================================================== */

window.STUDIO_DATA = {
  contact: {
    name: "Nadaffa Sakho Amalillah",
    email: "nadaffasakho@gmail.com",
    phoneDisplay: "+62 822-2505-8290",
    whatsappNumber: "6282225058290",
    location: "Yogyakarta / Jakarta, Indonesia",
    website: "https://www.nadaffasakho.page",
    linkedin: "https://www.linkedin.com/in/nadaffa-sakho-741773233/",
    github: "https://github.com/masakoww",
    instagram: "https://instagram.com/ndfskh",
    portraitUrl:
      "https://zrpqfsxhhrepaxjcbful.supabase.co/storage/v1/object/public/portofolio/images/full/myphoto.webp",
    cvPdfUrl: "assets/Nadaffa-Sakho-Creative-Commerce-CV.pdf",
    cvHtmlUrl: "cv.html",
  },

  proofMetrics: [
    {
      value: "+60%",
      label: "E-Commerce & Store Revenue Lift",
      source: "CV. Anugerah Jaya Mandiri · Secret Room · FAFVid",
    },
    {
      value: "80K+",
      label: "Social Interactions & 2,000+ Community",
      source: "Secret Room & Jambi Store",
    },
    {
      value: "10 Films",
      label: "Directed w/ 9-Camera Crew in 11 Days",
      source: "PIONIR SIMFONI FEB UGM",
    },
    {
      value: "-30%",
      label: "Marketing OpEx Saved & +15% Web Traffic",
      source: "Anugerah Jaya Mandiri & HIMIESPA",
    },
  ],

  caseStudies: [
    {
      id: "simfoni-aftermovie",
      index: "01",
      title: "PIONIR SIMFONI FEB UGM — Official After Movie",
      client: "PIONIR SIMFONI FEB UGM",
      year: "2026",
      category: "video",
      categoryLabel: "Videography & Direction",
      featured: true,
      mediaType: "instagram",
      slateCode: "REEL 01 // 9-CAM FLAGSHIP FILM",
      externalUrl:
        "https://www.instagram.com/reel/Dcdm6v8y-9Z/?cnvx=ZG14dWo4M3M0eWxt",
      embedUrl: "https://www.instagram.com/reel/Dcdm6v8y-9Z/embed/",
      headlineMetric: "9-Cam Crew · 10 Films · 11 Days",
      metrics: [
        { value: "9 Cams", label: "Multi-camera field crew directed" },
        { value: "10 Films", label: "Final videos delivered on schedule" },
        { value: "11 Days", label: "End-to-end production cycle" },
      ],
      role: "Head of Videography / Content Creator Division",
      summary:
        "Flagship orientation aftermovie distilling an 11-day faculty-wide student orientation into a high-energy, brand-aligned cinematic narrative.",
      challenge:
        "Coordinating simultaneous coverage across multiple campus venues while maintaining consistent framing, pacing, color language, and rapid turnaround across 10 separate video deliverables.",
      execution:
        "Designed the multi-day shot list, assigned 9 camera operators across dynamic coverage zones, led daily footage ingestion, and supervised post-production review so every cut honored event branding.",
      deliverables: [
        "Official Event After Movie",
        "9-Camera Field Shooting Schedule",
        "Color & Post-Production Direction",
      ],
      tools: ["Adobe Premiere Pro", "DaVinci Resolve", "Multi-Cam Production"],
    },
    {
      id: "himiespa-website",
      index: "02",
      title: "HIMIESPA FEB UGM — Official Website UI/UX & Growth",
      client: "HIMIESPA FEB UGM",
      year: "2026",
      category: "web",
      categoryLabel: "Web & UI/UX",
      featured: true,
      mediaType: "website",
      slateCode: "WEB 01 // LIVE PLATFORM · SEO",
      externalUrl: "https://himiespa.feb.ugm.ac.id",
      headlineMetric: "+15% Monthly Visitors",
      metrics: [
        { value: "+15%", label: "Monthly organic & social visitors" },
        { value: "10-Person", label: "Cross-functional media team" },
        { value: "Live", label: "himiespa.feb.ugm.ac.id" },
      ],
      role: "Staff of Media and Marketing",
      summary:
        "Editorial web experience, technical SEO optimization, and structured publishing workflow for the Economics Student Association at FEB UGM.",
      challenge:
        "Analytical research articles and organizational updates needed higher discoverability, cleaner reading hierarchy, and reliable uptime alongside active Instagram campaigns.",
      execution:
        "Refined site UI/UX formatting for long-form research publications, implemented technical SEO improvements, monitored uptime/performance, and paired releases with Instagram cross-promotion.",
      deliverables: [
        "Website UI/UX & Editorial Formatting",
        "Technical SEO & Performance Maintenance",
        "Cross-Platform Distribution Workflow",
      ],
      tools: ["UI/UX Design", "Technical SEO", "Web CMS & Analytics", "Figma"],
    },
    {
      id: "website-storefront",
      index: "03",
      title: "Digital Storefront & Commerce Web System",
      client: "Secret Room / Jambi Store & FAFVid",
      year: "2025–2026",
      category: "web",
      categoryLabel: "Web & UI/UX",
      featured: true,
      mediaType: "image",
      imageUrl:
        "https://zrpqfsxhhrepaxjcbful.supabase.co/storage/v1/object/public/portofolio/images/full/webs/website.webp",
      externalUrl:
        "https://zrpqfsxhhrepaxjcbful.supabase.co/storage/v1/object/public/portofolio/images/full/webs/website.webp",
      headlineMetric: "+60% Revenue · 100+ MAU",
      metrics: [
        { value: "+60%", label: "Revenue growth across digital shops" },
        { value: "2,000+", label: "Active community members" },
        { value: "3+ Cats", label: "Automated digital product lines" },
      ],
      role: "Store Manager & Fullstack Designer",
      summary:
        "Custom digital storefront and automated bot workflow engineered from the ground up to streamline catalog browsing, orders, and multi-platform commerce.",
      challenge:
        "Manual order handling across growing digital product categories slowed conversion and limited multi-platform expansion.",
      execution:
        "Designed a conversion-first storefront UI and paired it with automated bot fulfillment workflows, supporting 100+ monthly active users and expanding distribution onto global shop platforms.",
      deliverables: [
        "Storefront UI/UX Architecture",
        "Fullstack Web & Bot Integration",
        "Multi-Category Catalog System",
      ],
      tools: ["Next.js", "React", "Tailwind CSS", "Figma", "Automation"],
    },
    {
      id: "simfoni-day1",
      index: "04",
      title: "PIONIR SIMFONI — Day 1 Recap Film",
      client: "PIONIR SIMFONI FEB UGM",
      year: "2026",
      category: "video",
      categoryLabel: "Videography & Direction",
      featured: false,
      mediaType: "instagram",
      slateCode: "REEL 02 // SAME-DAY RECAP",
      externalUrl:
        "https://www.instagram.com/reel/DbqlR01yxnq/?jplx=MWVnaHF6N2RseHc5eg==",
      embedUrl: "https://www.instagram.com/reel/DbqlR01yxnq/embed/",
      headlineMetric: "Rapid-Turnaround Recap",
      metrics: [
        { value: "Day 1", label: "Opening momentum capture" },
        { value: "9 Cams", label: "Synchronized field unit" },
        { value: "9:16", label: "Social-native vertical cut" },
      ],
      role: "Head of Videography / Content Creator Division",
      summary:
        "Fast-paced Day 1 orientation recap built for peak same-day social engagement while attendees and campus audiences were still buzzing.",
      challenge:
        "Turning hours of multi-camera opening-day footage into a sharp, cohesive vertical edit under tight event deadlines.",
      execution:
        "Structured real-time runner handoffs from field camera teams to editors, locking rhythm, key crowd reactions, and opening highlights cleanly for Instagram Reels.",
      deliverables: [
        "Vertical Day 1 Recap Reel",
        "Rapid Ingest & Edit Pipeline",
        "Sound Design & Pacing Review",
      ],
      tools: ["Adobe Premiere Pro", "DaVinci Resolve", "Field Direction"],
    },
    {
      id: "simfoni-tour",
      index: "05",
      title: "PIONIR SIMFONI — Tour de Faculty",
      client: "PIONIR SIMFONI FEB UGM",
      year: "2026",
      category: "video",
      categoryLabel: "Videography & Direction",
      featured: false,
      mediaType: "instagram",
      slateCode: "REEL 03 // FACULTY FEATURE",
      externalUrl:
        "https://www.instagram.com/reel/DbanShNRj73/?avpt=ZWtwYnUzcW96aHE0",
      embedUrl: "https://www.instagram.com/reel/DbanShNRj73/embed/",
      headlineMetric: "Visual Campus Guide",
      metrics: [
        { value: "FEB UGM", label: "Multi-location campus shoot" },
        { value: "10 Films", label: "Part of official video suite" },
        { value: "On-Brand", label: "Unified visual identity" },
      ],
      role: "Head of Videography / Content Creator Division",
      summary:
        "Dynamic faculty tour film introducing incoming FEB UGM students to campus spaces through kinetic camera movement and crisp visual pacing.",
      challenge:
        "Making an informational campus walkthrough feel cinematic and engaging rather than a static list of buildings.",
      execution:
        "Planned continuous movement transitions across faculty landmarks, balancing architectural clarity with energetic pacing tailored for mobile-first viewers.",
      deliverables: [
        "Tour de Faculty Feature Reel",
        "Location Shot Plan",
        "Post-Production Polish",
      ],
      tools: ["Adobe Premiere Pro", "DaVinci Resolve", "Camera Direction"],
    },
    {
      id: "simfoni-teaser",
      index: "06",
      title: "PIONIR SIMFONI — Official Event Teaser",
      client: "PIONIR SIMFONI FEB UGM",
      year: "2026",
      category: "video",
      categoryLabel: "Videography & Direction",
      featured: false,
      mediaType: "instagram",
      slateCode: "REEL 04 // CAMPAIGN TEASER",
      externalUrl:
        "https://www.instagram.com/reel/DbQtGx7y5UJ/?lqvp=cXdvNGpwZHJob2Jt",
      embedUrl: "https://www.instagram.com/reel/DbQtGx7y5UJ/embed/",
      headlineMetric: "Campaign Launch Hook",
      metrics: [
        { value: "Launch", label: "Pre-event anticipation film" },
        { value: "9:16", label: "High-retention hook pacing" },
        { value: "Brand", label: "Sets visual tone for 10 films" },
      ],
      role: "Head of Videography / Content Creator Division",
      summary:
        "Pre-event teaser engineered to build anticipation and establish the visual atmosphere ahead of PIONIR SIMFONI FEB UGM.",
      challenge:
        "Capturing immediate scroll-stopping attention within the first 2 seconds while communicating the scale and energy of the upcoming event.",
      execution:
        "Directed tight rhythmic cuts, atmospheric visuals, and kinetic sound cues that anchored the wider 10-video campaign aesthetic.",
      deliverables: [
        "Official Campaign Teaser Reel",
        "Creative Treatment & Pacing",
        "Social Release Master",
      ],
      tools: ["Adobe Premiere Pro", "DaVinci Resolve", "Sound & Rhythm"],
    },
    {
      id: "himiespa-econ-figure",
      index: "07",
      title: "HIMIESPA — Economics Figure Editorial Series",
      client: "HIMIESPA FEB UGM",
      year: "2026",
      category: "design",
      categoryLabel: "Brand & Social Design",
      featured: false,
      mediaType: "instagram",
      slateCode: "POST 01 // EDITORIAL SERIES",
      externalUrl:
        "https://www.instagram.com/p/Dd_dyfTk5Gm/?hvrq=MXkwcXZzdnVkaXZ6Mw==",
      embedUrl: "https://www.instagram.com/p/Dd_dyfTk5Gm/embed/",
      headlineMetric: "Editorial Visual System",
      metrics: [
        { value: "+15%", label: "Contributed to cross-platform traffic" },
        { value: "10-Team", label: "Content marketing collaboration" },
        { value: "Series", label: "Repeatable publication layout" },
      ],
      role: "Staff of Media and Marketing",
      summary:
        "Editorial Instagram visual publication spotlighting key economic thinkers with structured typographic hierarchy and archival magazine pacing.",
      challenge:
        "Translating dense academic economic profiles into scannable, share-worthy Instagram visuals without sacrificing intellectual authority.",
      execution:
        "Built a clean editorial grid balancing portrait framing, typographic contrast, and concise visual callouts designed for swipe-through retention.",
      deliverables: [
        "Multi-Slide Editorial Carousel",
        "Typographic & Grid Layout",
        "Instagram Cross-Promo Asset",
      ],
      tools: ["Figma", "CorelDRAW", "Canva", "Editorial Typography"],
    },
    {
      id: "himiespa-mini-riset",
      index: "08",
      title: "HIMIESPA — Mini Riset Visual Publication",
      client: "HIMIESPA FEB UGM",
      year: "2026",
      category: "design",
      categoryLabel: "Brand & Social Design",
      featured: false,
      mediaType: "instagram",
      slateCode: "POST 02 // RESEARCH INFOGRAPHIC",
      externalUrl:
        "https://www.instagram.com/p/DgZxM6LAlaK/?fqnt=bjVobGkzeDJiYW1j",
      embedUrl: "https://www.instagram.com/p/DgZxM6LAlaK/embed/",
      headlineMetric: "Data-to-Visual Storytelling",
      metrics: [
        { value: "Research", label: "Analytical article visual companion" },
        { value: "+15%", label: "Part of IG → Web traffic funnel" },
        { value: "Clear UI", label: "Digestible data hierarchy" },
      ],
      role: "Staff of Media and Marketing",
      summary:
        "Research-backed visual storytelling turning HIMIESPA's analytical economic studies into clear, high-contrast social carousels that drive readers to the main site.",
      challenge:
        "Bridging quantitative economics findings and visual clarity so student and public audiences immediately grasp key takeaways.",
      execution:
        "Structured data points into bite-sized visual cards with crisp typographic contrast and direct funneling to the full article on himiespa.feb.ugm.ac.id.",
      deliverables: [
        "Mini Riset Carousel Design",
        "Data Visualization Cards",
        "Article Traffic Funnel Graphics",
      ],
      tools: ["Figma", "Canva", "Data Storytelling", "Editorial Layout"],
    },
    {
      id: "instagram-feed-system",
      index: "09",
      title: "Brand Social — Instagram Feed Architecture",
      client: "Commercial & Community Campaigns",
      year: "2025",
      category: "design",
      categoryLabel: "Brand & Social Design",
      featured: false,
      mediaType: "image",
      imageUrl:
        "https://zrpqfsxhhrepaxjcbful.supabase.co/storage/v1/object/public/portofolio/images/full/feeds/igfeed.webp",
      externalUrl:
        "https://zrpqfsxhhrepaxjcbful.supabase.co/storage/v1/object/public/portofolio/images/full/feeds/igfeed.webp",
      headlineMetric: "80K+ Interactions",
      metrics: [
        { value: "80K+", label: "Social interactions generated" },
        { value: "2,000+", label: "Community footprint" },
        { value: "Grid", label: "Cohesive multi-post feed system" },
      ],
      role: "Visual Designer & Growth Strategist",
      summary:
        "Cohesive Instagram feed architecture engineered to elevate first-impression brand trust and sustain engagement across commercial launches.",
      challenge:
        "Fragmented one-off posts weaken brand recall; the storefront and community needed a recognizable, repeatable visual grid.",
      execution:
        "Designed a unified visual language across promotional drops, educational carousels, and announcements to anchor social identity and drive conversions.",
      deliverables: [
        "Cohesive Instagram Grid System",
        "Reusable Campaign Templates",
        "Social Content Visual Direction",
      ],
      tools: ["Figma", "Canva", "CorelDRAW"],
    },
    {
      id: "campaign-poster",
      index: "10",
      title: "Event & Campaign Key Visual Poster",
      client: "Event & Brand Visuals",
      year: "2025–2026",
      category: "design",
      categoryLabel: "Brand & Social Design",
      featured: false,
      mediaType: "image",
      imageUrl:
        "https://zrpqfsxhhrepaxjcbful.supabase.co/storage/v1/object/public/portofolio/images/full/posters/poster.webp",
      externalUrl:
        "https://zrpqfsxhhrepaxjcbful.supabase.co/storage/v1/object/public/portofolio/images/full/posters/poster.webp",
      headlineMetric: "Print & Digital KV",
      metrics: [
        { value: "Print", label: "High-res poster composition" },
        { value: "KV", label: "Adaptable campaign anchor" },
        { value: "High-Con", label: "Clear visual focal hierarchy" },
      ],
      role: "Graphic & Visual Designer",
      summary:
        "High-impact promotional poster balancing bold display typography, layered visual depth, and instant scannability across print and digital placements.",
      challenge:
        "Communicating key campaign information at a glance while standing out in crowded physical and digital feeds.",
      execution:
        "Combined tight typographic hierarchy, controlled contrast, and clean focal composition adaptable across poster, story, and event collateral.",
      deliverables: [
        "Primary Key Visual Poster",
        "Print-Ready & Social Exports",
        "Typography & Art Direction",
      ],
      tools: ["CorelDRAW", "Figma", "Canva"],
    },
    {
      id: "editorial-motion-reel",
      index: "11",
      title: "Short-Form Motion & Editorial Reel",
      client: "Selected Video Production",
      year: "2025",
      category: "video",
      categoryLabel: "Videography & Direction",
      featured: false,
      mediaType: "instagram",
      slateCode: "REEL 05 // SHORT-FORM EDIT",
      externalUrl:
        "https://www.instagram.com/reel/DN51Pu5iYcF/?igsh=MWF1NHJwZzA0MGgyaQ==",
      embedUrl: "https://www.instagram.com/reel/DN51Pu5iYcF/embed/",
      headlineMetric: "Short-Form Direction",
      metrics: [
        { value: "9:16", label: "Platform-native vertical cut" },
        { value: "Motion", label: "Beat-synced edit & transitions" },
        { value: "Story", label: "Concept to final color render" },
      ],
      role: "Video Editor & Visual Storyteller",
      summary:
        "Rhythm-driven short-form reel crafted from concept to final color render, optimized for mobile retention and narrative flow.",
      challenge:
        "Sustaining viewer watch-time across a compact vertical runtime without relying on cluttered visual effects.",
      execution:
        "Focused on clean shot selection, beat-aligned pacing, and intentional color grading for a crisp, watchable final cut.",
      deliverables: [
        "Vertical Instagram Reel Master",
        "Color Grading & Audio Sync",
        "Retention-Focused Cut",
      ],
      tools: ["Adobe Premiere Pro", "CapCut", "DaVinci Resolve"],
    },
  ],

  capabilities: [
    {
      index: "01",
      title: "Visual Direction & Videography",
      description:
        "From multi-camera event production and campaign teasers to color-graded aftermovies engineered for retention and brand recall.",
      proof: "Directed 9-camera crew across 11 days → 10 final films (PIONIR SIMFONI FEB UGM)",
      deliverables: [
        "Event Aftermovies & Recaps",
        "Multi-Cam Crew Direction",
        "Short-Form Reels & Teasers",
        "Color Grading & Post-Production",
      ],
    },
    {
      index: "02",
      title: "Brand, Editorial & Social Design",
      description:
        "Cohesive visual systems, event key visuals, storefront rebrands, and research-grade Instagram editorial carousels that build instant credibility.",
      proof: "Lead visual execution for DIES IE 43rd · HIMIESPA editorial systems · Anugerah Jaya Mandiri rebrand",
      deliverables: [
        "Storefront & Brand Identity Refresh",
        "Event Key Visuals & Posters",
        "Instagram Editorial & Feed Systems",
        "Data-to-Visual Infographics",
      ],
    },
    {
      index: "03",
      title: "Commerce Growth & Interactive Web",
      description:
        "Conversion-focused web storefronts, UI/UX systems, technical SEO, and paid/organic growth backed by Economics & quantitative analytics.",
      proof: "+60% e-commerce sales · -30% marketing OpEx · +15% organic web traffic · 80,000+ interactions",
      deliverables: [
        "UI/UX & High-Converting Storefronts",
        "Next.js / React & Bot Automation",
        "TikTok Shop, Shopee & Meta Ads",
        "Technical SEO & Funnel Analytics",
      ],
    },
  ],

  toolkit: [
    { name: "Figma", group: "Design" },
    { name: "Adobe Premiere Pro", group: "Video" },
    { name: "DaVinci Resolve", group: "Color" },
    { name: "CorelDRAW", group: "Vector" },
    { name: "Canva", group: "Social" },
    { name: "CapCut", group: "Short-Form" },
    { name: "Next.js", group: "Web" },
    { name: "React", group: "Web" },
    { name: "Tailwind CSS", group: "UI" },
    { name: "Meta Ads Manager", group: "Growth" },
    { name: "TikTok Ads Manager", group: "Growth" },
    { name: "Technical SEO", group: "Growth" },
    { name: "SQL & Excel", group: "Data" },
    { name: "R / Stata / EViews", group: "Economics" },
    { name: "Notion", group: "Ops" },
  ],

  experience: [
    {
      org: "21st FSDE",
      role: "Co-Director of Documentation",
      period: "Jun 2026 – Nov 2026",
      track: "media",
      highlight: "Visual Production Lead",
      summary:
        "Led the visual production team in capturing and translating event atmosphere into publication-ready video documentation.",
    },
    {
      org: "PIONIR SIMFONI FEB UGM",
      role: "Head of Videography / Content Creator Division",
      period: "May 2026 – Aug 2026",
      track: "media",
      highlight: "9-Cam Crew · 10 Final Films",
      summary:
        "Directed faculty-wide orientation video production across an 11-day shoot cycle, guiding field shooting plans and post-production review aligned with event branding.",
    },
    {
      org: "HIMIESPA FEB UGM",
      role: "Staff of Media and Marketing",
      period: "Mar 2026 – Present",
      track: "media",
      highlight: "+15% Monthly Web Visitors",
      summary:
        "Lead official website maintenance, UI/UX formatting, and technical SEO (himiespa.feb.ugm.ac.id) alongside Instagram editorial campaigns within a 10-person team.",
    },
    {
      org: "DIES IE 43rd",
      role: "Staff of Marcomm",
      period: "Apr 2026 – May 2026",
      track: "media",
      highlight: "Event Visual Design Lead",
      summary:
        "Led visual design execution for nearly all promotional and event graphic deliverables throughout DIES IE 2026.",
    },
    {
      org: "Secret Room & Jambi Store",
      role: "Store Manager & Fullstack Developer",
      period: "Jun 2025 – May 2026",
      track: "commerce",
      highlight: "+60% Revenue · 80K+ Interactions",
      summary:
        "Built brand identity, custom web storefront, and automated bot workflows across 3+ categories (100+ monthly users), scaling community to 2,000+ members.",
    },
    {
      org: "Necovent Event",
      role: "Event Production & Stage Operations",
      period: "Oct 2025 – Nov 2025",
      track: "media",
      highlight: "Live Show Execution",
      summary:
        "Led backstage coordination, stage preparations, venue decoration, and live show hosting operations.",
    },
    {
      org: "CV. Anugerah Jaya Mandiri",
      role: "E-Commerce Specialist",
      period: "Sep 2024 – Jan 2025",
      track: "commerce",
      highlight: "+60% Sales · -30% OpEx",
      summary:
        "Revamped storefront branding and scaled TikTok Shop & Shopee performance—positioning a flagship SKU toward the Top 10 Indonesian Beauty leaderboard while cutting opex by 30%.",
    },
    {
      org: "FAFVid",
      role: "Product & Marketing Manager",
      period: "Feb 2021 – Jun 2025",
      track: "commerce",
      highlight: "+60% MoM Revenue · 5+ Categories",
      summary:
        "Owned development and multi-channel global shop expansion across 5+ digital product categories reaching 100+ monthly users.",
    },
    {
      org: "Lost Java Community",
      role: "Manager",
      period: "Jan 2020 – Sep 2023",
      track: "commerce",
      highlight: "+30% Membership Growth",
      summary:
        "Led data-backed engagement programs across related communities and initiated platform migration from Discord to a dedicated Website Forum.",
    },
  ],

  honors: [
    {
      title: "2nd Place — Agriculture Innovation Competition",
      org: "BEM FBIPK, Brawijaya University",
      date: "Jun 2026",
    },
    {
      title: "Finalist — EURECA Business Plan Competition 2026",
      org: "Prasetiya Mulya University",
      date: "Mar 2026",
    },
  ],

  education: {
    institution: "Universitas Gadjah Mada (UGM)",
    program: "Undergraduate Student in Economics, Faculty of Economics & Business",
    period: "Aug 2025 – Present",
  },
};
