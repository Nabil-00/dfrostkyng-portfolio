export const siteConfig = {
  client: {
    name: "David Damasus",
    alias: "Dfrostkyng",
    roles: ["Filmmaker", "Video Editor", "Creative Director", "Cinematographer"],
    // Agency-style headline + subheadline (used by the hero)
    headline:
      "Visual stories built for brands, creators, and audiences that do not scroll past ordinary.",
    subheadline:
      "David Damasus blends filmmaking, editing, creative direction, and cinematography to turn brand goals into high-impact moving pictures.",
    tagline:
      "Crafting cinematic visuals, brand stories, and motion-led experiences for audiences that do not scroll past ordinary.",
    bio: {
      short:
        "Multi-disciplinary Creative Director and Filmmaker with over a decade of collective experience in Film and Design.",
      full: "Dynamic, multi-disciplinary Creative Director and Filmmaker with over a decade of collective experience in Film and Design Industry. Seamlessly blends design psychology and visual identity architecture with high-end cinematic execution. Proven track record of leading distributed media teams, directing commercial brand campaigns, and steering full-cycle video pipelines from concept and storyboarding to advanced editing, color grading, and sound design. A strategic visual storyteller adept at operating in remote, agile environments to translate complex brand goals into high-impact moving pictures that drive global audience engagement.",
      refined:
        "David Damasus is a multi-disciplinary filmmaker, video editor, creative director, and cinematographer with over a decade of collective experience across film and design. His work blends design psychology, visual identity architecture, and cinematic execution to help brands, creators, and organizations turn ideas into moving pictures with emotional weight, clarity, and audience impact.",
    },
    // Scannable, defensible facts (drawn directly from the bio). No unconfirmed numbers.
    facts: [
      { value: "10+ Years", label: "Collective experience in film & design" },
      { value: "Full-Cycle", label: "Concept, shoot, edit, grade & sound" },
      { value: "Commercial", label: "Brand campaigns & creative direction" },
      { value: "Remote-Ready", label: "Leading distributed media teams" },
    ],
  },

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
        "End-to-end creative direction for narrative, commercial, and brand films. From concept to final cut, every frame serves the story.",
      icon: "Clapperboard",
    },
    {
      title: "Video Editing",
      description:
        "Precision post-production editing with advanced pacing, transitions, and narrative structure that holds attention from first frame to last.",
      icon: "Film",
    },
    {
      title: "Cinematography",
      description:
        "Visual storytelling through intentional composition, lighting design, and camera movement that elevates every project.",
      icon: "Camera",
    },
    {
      title: "Creative Direction",
      description:
        "Strategic creative oversight that aligns visual identity with brand goals — ensuring every output feels cohesive and intentional.",
      icon: "Palette",
    },
    {
      title: "Commercial Campaigns",
      description:
        "Full-cycle campaign production for brands — concept development, shooting, editing, and delivery of high-conversion ad creative.",
      icon: "Megaphone",
    },
    {
      title: "Post-Production",
      description:
        "Advanced color grading, sound design, VFX integration, and mastering for broadcast, digital, and cinema.",
      icon: "Sliders",
    },
  ],

  process: [
    {
      step: "01",
      title: "Discovery",
      description:
        "Deep-dive consultation to understand your brand, audience, goals, and the emotional response you want to evoke.",
    },
    {
      step: "02",
      title: "Concept & Storyboard",
      description:
        "Translating ideas into visual narratives with detailed storyboards, mood boards, and creative treatment decks.",
    },
    {
      step: "03",
      title: "Shoot / Direction",
      description:
        "On-set or remote direction with full cinematography, lighting, and production management for flawless capture.",
    },
    {
      step: "04",
      title: "Edit & Polish",
      description:
        "Iterative editing with color grading, sound design, motion graphics, and client feedback loops until every frame is intentional.",
    },
    {
      step: "05",
      title: "Delivery",
      description:
        "Final mastering in all required formats — broadcast-ready, social-optimized, or cinema-grade — delivered on time.",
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

  // "Start with a brief" lead-magnet section.
  brief: {
    heading: "Start with a brief",
    subtext:
      "The fastest way to a quote is a short brief. Send these five things on Instagram and you'll get a clear, honest scope back.",
    checklist: [
      "What you're making and who it's for",
      "The goal or the reaction you want",
      "Rough timeline and any hard deadlines",
      "Deliverables and formats you need",
      "A ballpark budget range, if you have one",
    ],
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

  cta: {
    heading: "Ready to make something that moves people?",
    subtext:
      "Let's build a visual story that your audience won't scroll past. Share your vision and I'll help you bring it to life.",
    buttonText: "Message on Instagram",
  },
};

export type SiteConfig = typeof siteConfig;
