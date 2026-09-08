export type Testimonial = {
  /** Brand or organization line (mono, top of card). No logos. */
  brand: string;
  /** Mono initials block used in place of an avatar (we don't have photos). */
  initials: string;
  quote: string;
  author: string;
  role: string;
};

export const siteConfig = {
  client: {
    name: "David Damasus",
    alias: "Dfrostkyng",
    roles: ["Filmmaker", "Video Editor", "Creative Director", "Cinematographer"],
    // Agency-style headline + subheadline (used by the hero)
    headline:
      "Scroll-stopping Videos For Bold Brands",
    subheadline:
      "From creative direction, cinematography, to editing and delivery, I turn your brand story into memorable, high-impact videos for your audience.",
    tagline:
      "Filmmaker and cinematographer directing brand films and commercial video from Lagos, Nigeria.",
    bio: {
      short:
        "Multi-disciplinary Creative Director and Filmmaker with over a decade of collective experience in Film and Design.",
      full: "Dynamic, multi-disciplinary Creative Director and Filmmaker with over a decade of collective experience in Film and Design Industry. Seamlessly blends design psychology and visual identity architecture with high-end cinematic execution. Proven track record of leading distributed media teams, directing commercial brand campaigns, and steering full-cycle video pipelines from concept and storyboarding to advanced editing, color grading, and sound design. A strategic visual storyteller adept at operating in remote, agile environments to translate complex brand goals into high-impact moving pictures that drive global audience engagement.",
      refined:
        "David Damasus is a multi-disciplinary filmmaker, video editor, creative director, and cinematographer with over a decade of collective experience across film and design. His work blends design psychology, visual identity architecture, and cinematic execution to help brands, creators, and organizations turn ideas into moving pictures with emotional weight, clarity, and audience impact.",
      paragraphs: [
        "A decade behind the camera and inside the timeline: directing, shooting, editing, grading, mixing. Based in Lagos, working with brands and creators across Nigeria and remotely worldwide.",
        "Every project starts the same way: understand the story, then find the visual language that tells it. That approach has carried the work from single-camera shoots to full commercial campaigns, directing distributed crews, running the edit, and delivering a finished piece that holds attention and says something clear.",
        "Working remotely, in agile teams, on tight timelines is the norm, not the exception. The work still has to look like nothing else in the feed.",
      ],
      teamCta: {
        text: "Some projects need more than one person.",
        buttonText: "Meet My Team",
        href: "/team",
      },
    },
    // Scannable, defensible facts (drawn directly from the bio). No unconfirmed numbers.
    facts: [
      { value: "10+ Years", label: "Collective experience in film & design" },
      { value: "Full-Cycle", label: "Concept, shoot, edit, grade & sound" },
      { value: "Commercial", label: "Brand campaigns & creative direction" },
      { value: "Remote-Ready", label: "Leading distributed media teams" },
    ],
  },

  // Disciplines — powers the marquee ticker under the hero. Our own craft list,
  // rendered in the display face with mono separators. Not a slogan.
  disciplines: [
    "Film",
    "Creative Direction",
    "Cinematography",
    "Edit",
    "Color",
    "Sound",
  ],

  // Mono metadata captions baked into the hero media plates + the showcase monitor.
  // Frame-slug style, drawn from our own craft vocabulary — no reference text.
  plateCaptions: [
    "SC 01 · 2.39:1",
    "24 FPS · A-CAM",
    "CONCEPT",
    "GRADE · LOG",
    "SC 04 · TAKE 02",
    "COLOR PASS",
    "SOUND · MIX",
    "EDIT · V2",
    "48 FPS · B-CAM",
    "DELIVERY · MASTER",
  ],

  // Dormant trust ticker feed. Intentionally empty — <LogoTicker> renders null
  // until real, authorized marks are supplied. Do not populate with placeholders.
  trustLogos: [] as { name: string; src: string }[],

  socials: {
    tiktok: "https://www.tiktok.com/@dfrostkyng?_r=1&_t=ZS-97j0yFIuFkq",
    instagram: "https://www.instagram.com/dfrostkyng?igsh=MXZ6dzVwemF6NTJsdA==",
    facebook: "https://www.facebook.com/share/1JjNd95MPm/",
    youtube: "https://youtube.com/@dfrostkyng?si=UBGsnJBnP5kFKuEC",
  },

  services: [
    {
      title: "Film Direction",
      description:
        "Direction for narrative, commercial, and brand films. From concept to final cut, every frame serves the story.",
      icon: "Clapper",
    },
    {
      title: "Video Editing",
      description:
        "Post-production editing with pacing, transitions, and structure built to hold attention from first frame to last.",
      icon: "Timeline",
    },
    {
      title: "Cinematography",
      description:
        "Composition, lighting, and camera movement: the visual foundation every other decision builds on.",
      icon: "Lens",
    },
    {
      title: "Creative Direction",
      description:
        "Oversight that keeps visual identity and brand goals aligned, so the output feels cohesive and intentional.",
      icon: "Scope",
    },
    {
      title: "Commercial Campaigns",
      description:
        "Full-cycle production for brands: concept, shoot, edit, and delivery of ad creative built to convert.",
      icon: "Delivery",
    },
    {
      title: "Post-Production",
      description:
        "Color grading, sound design, VFX integration, and mastering for broadcast, digital, and cinema delivery.",
      icon: "Waveform",
    },
  ],

  process: [
    {
      step: "01",
      title: "Discovery",
      description:
        "Understanding the brand, audience, goals, and the reaction the video needs to land.",
    },
    {
      step: "02",
      title: "Concept & Storyboard",
      description:
        "Visual narrative, mood boards, and a creative treatment before a single frame is shot.",
    },
    {
      step: "03",
      title: "Shoot / Direction",
      description:
        "On-set or remote direction, full cinematography and lighting, flawless capture.",
    },
    {
      step: "04",
      title: "Edit & Polish",
      description:
        "Iterative editing, color grading, sound design, feedback loops until every frame is intentional.",
    },
    {
      step: "05",
      title: "Delivery",
      description:
        "Final mastering in every required format: broadcast-ready, social-optimized, or cinema-grade.",
    },
  ],

  // Representative of the work David delivers. Framed as capability samples —
  // no named/implied clients, no fabricated metrics or awards. Thumbnails are
  // honest placeholders, ready to be swapped for real stills as work publishes.
  projects: [
    {
      title: "Brand Origin Story",
      category: "Brand Film",
      role: "Director · Editor",
      description:
        "Concept-to-delivery brand narrative — treatment, on-set direction, edit, and color graded into one cohesive story.",
      thumbnail: null,
    },
    {
      title: "Multi-Platform Ad Set",
      category: "Commercial Campaign",
      role: "Creative Director",
      description:
        "A single production cut into platform-native edits for social, web, and broadcast from one hero shoot.",
      thumbnail: null,
    },
    {
      title: "Performance Music Video",
      category: "Cinematography",
      role: "Director of Photography",
      description:
        "Lighting design, composition, and camera movement built around performance, rhythm, and mood.",
      thumbnail: null,
    },
    {
      title: "Short Documentary",
      category: "Post-Production",
      role: "Editor · Colorist",
      description:
        "Long-form assembly, pacing, archival integration, and grade shaped around a real narrative arc.",
      thumbnail: null,
    },
    {
      title: "Product Launch Film",
      category: "Creative Direction",
      role: "Creative Director",
      description:
        "Visual identity translated into a moving-image launch — mood, treatment, and direction end to end.",
      thumbnail: null,
    },
    {
      title: "Short-Form Series",
      category: "Video Editing",
      role: "Editor",
      description:
        "Episodic short-form built for retention with platform-native pacing and motion graphics.",
      thumbnail: null,
    },
  ],

  // Complementary capabilities that support the core services (drawn from the bio).
  capabilities: [
    { title: "Color Grading", description: "Cinematic look development and shot matching." },
    { title: "Sound Design", description: "Mix, foley, and score integration." },
    { title: "Motion Graphics", description: "Titles, lower-thirds, and animated brand elements." },
    { title: "Storyboarding", description: "Treatments, shot lists, and visual planning." },
    { title: "Retouching & Finishing", description: "Clean-up, conform, and master delivery." },
    { title: "Remote Direction", description: "Directing distributed crews across time zones." },
  ],

  // "Start Here" lead-magnet section (replaces "Start with a brief").
  brief: {
    eyebrow: "Start Here",
    heading: "Ready to take your videos from boring to “crazy good”?",
    subtext:
      "Book a 20-minute discovery call, or send an email and get a scope back, from a single edit to a full-cycle brand film.",
    primaryCtaText: "Book a Discovery Call",
    secondaryCtaText: "Send a Brief",
    checklist: [
      "What you're making and who it's for",
      "The goal or the reaction you want",
      "Rough timeline and any hard deadlines",
      "Deliverables and formats you need",
      "A ballpark budget range, if you have one",
    ],
  },

  midPageCta: {
    heading: "Your brand has a story. Let's make it memorable.",
    subtext:
      "Book a 20-minute discovery call, or send a brief through the form below. Both land straight in David's inbox.",
    primaryCtaText: "Book a Discovery Call",
    secondaryCtaText: "View Selected Work",
  },

  selectedWorks: {
    eyebrow: "Selected Works",
    heading: "Projects that tell stories",
    subtext:
      "Real work across film, commercial, and digital. Case studies added as projects publish.",
  },

  faq: [
    {
      question: "What types of projects do you take on?",
      answer:
        "I work across narrative film, commercial campaigns, music videos, brand films, documentaries, and social-first content. If it involves moving pictures and a story worth telling, I'm interested.",
    },
    {
      question: "What does your typical process look like?",
      answer:
        "Every project starts with discovery — understanding your goals, audience, and the emotional response you want. From there we move through concept, storyboard, production, post-production, and final delivery. You'll have visibility at every stage.",
    },
    {
      question: "Do you work with remote teams?",
      answer:
        "Yes. I have over a decade of experience leading distributed creative teams. I use collaborative tools for real-time review and async feedback so geography is never a barrier.",
    },
    {
      question: "What are your rates?",
      answer:
        "Every project is unique. Rates depend on scope, complexity, timeline, and deliverables. Send a short brief describing your project and I'll come back with a transparent scope and quote.",
    },
    {
      question: "How long does a typical project take?",
      answer:
        "Short-form social content can turn around in 1-2 weeks. Brand films and commercials typically run 4-8 weeks. Feature-length projects are scoped individually. I'll give you a realistic timeline during discovery.",
    },
    {
      question: "Do you handle both shooting and editing?",
      answer:
        "Yes. I offer end-to-end production — direction, cinematography, and post-production — as well as standalone editing and color grading for projects that are already shot.",
    },
  ],

  // Collaborators / testimonials. Section copy is final; the data feed is
  // intentionally EMPTY — <TestimonialCarousel> renders null until real,
  // authorized quotes exist. Do not add sample or mock entries.
  testimonialsSection: {
    eyebrow: "SC 07 / COLLABORATORS",
    heading: "What partners say",
  },
  testimonials: [] as Testimonial[],

  cta: {
    heading: "Ready to make scroll-stopping and memorable videos?",
    subtext:
      "Book a call and let's turn your brand's story into video that gets seen, watched, and remembered.",
    buttonText: "Book a Discovery Call",
  },
};

export type SiteConfig = typeof siteConfig;
