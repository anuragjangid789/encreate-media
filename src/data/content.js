import filmProductionImg from '../assets/services-images/film-production.webp';
import socialMediaImg from '../assets/services-images/social-media.webp';
import websiteDevelopmentImg from '../assets/services-images/website-development.webp';
import mobileAppDevelopmentImg from '../assets/services-images/mobile-app-development.webp';
import uiUxDesignImg from '../assets/services-images/ui-ux-design.webp';
import creativeDirectorImg from '../assets/services-images/creative-director.webp';
import logoDesignImg from '../assets/services-images/logo-design.webp';
import packagingDesignImg from '../assets/services-images/packaging-design.webp';
import podcastProductionImg from '../assets/services-images/podcast-production.webp';
import photoshootImg from '../assets/services-images/photoshoot.webp';
import scriptWritingImg from '../assets/services-images/script-writing.webp';
import brandIdentityImg from '../assets/brand-identity.webp';

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
];

export const MARQUEE_WORDS = [
  'CREATE.',
  'INNOVATE.',
  'INSPIRE.',
  'CONNECT.',
  'GROW.',
];

export const HERO_CONTENT = {
  brandCategory: 'Creative Marketing Agency',
  headline: "WE DON'T JUST CREATE CONTENT. WE CRAFT BRAND EXPERIENCES.",
  subtitle:
    'We are a creative marketing agency driven by ideas, strategy and storytelling. We help brands build meaningful identities, create impactful content and connect with their audiences through innovative creative solutions.',
  primaryCta: 'Explore Our Work',
  secondaryCta: "Let's Collaborate",
  image:
    'https://images.unsplash.com/photo-1579566346927-c68383817a25?auto=format&fit=crop&w=1800&q=85',
  imageAlt: 'Camera operator filming in a moody dark studio',
};

export const ABOUT_CONTENT = {
  eyebrow: 'ABOUT ENCREATE MEDIA',
  heading: 'More Than an Agency. A Creative Mindset.',
  bio: 'Encreate Media is a creative marketing agency built on the belief that every brand has a story worth telling. We combine creative thinking, strategic planning, design and storytelling to transform ideas into meaningful brand experiences.',
  vision:
    'To become a leading creative marketing partner for businesses by delivering innovative ideas, impactful communication and meaningful brand experiences.',
  mission:
    'To empower businesses through creativity, strategic thinking and innovative marketing solutions that help brands communicate better, connect with their audiences and achieve sustainable growth.',
  weAre: [
    'Creative marketing agency',
    'Strategic creative partner',
    'Brand communication partner',
    'Creative production partner',
    'Digital solutions provider',
  ],
  weAreNot: [
    'Just a social media posting agency',
    'Just a graphic design studio',
    'Just a video production house',
    'A template-based agency',
  ],
  cta: 'Explore Our Services',
  image: brandIdentityImg,
  imageAlt: 'Encreate Media brand identity illustration',
};

export const SERVICES = [
  {
    id: 'ad-film-production',
    number: '01',
    icon: 'video',
    image: filmProductionImg,
    title: 'Ad Film Production',
    description:
      'Engaging, visually compelling advertising films that communicate brand messages and showcase products.',
    visualDirection:
      'Cinematic camera movement, film frames, lighting effects and production-related motion graphics.',
    approach: [
      'Understand brand identity and target audience',
      'Identify the advertisement objective',
      'Research competitors and market positioning',
      'Develop the creative concept and storyline',
      'Prepare moodboards and visual references',
      'Plan location, casting and production',
    ],
    process: [
      'Brand research and briefing',
      'Concept development',
      'Script and storyboarding',
      'Pre-production planning',
      'Shooting and production',
      'Editing and post-production',
      'Final delivery',
    ],
    deliverables: [
      'Commercial ad films',
      'Product advertisement films',
      'Corporate films',
      'Brand films',
      'Promotional videos',
      'Campaign films',
      'Short-form video ads',
    ],
  },
  {
    id: 'social-media-marketing',
    number: '02',
    icon: 'megaphone',
    image: socialMediaImg,
    title: 'Social Media Marketing',
    description:
      'Strategic content creation, creative communication, and consistent social growth across platforms.',
    visualDirection:
      'Animated social feeds, reel transitions, content grids and scrolling post animations.',
    approach: [
      'Analyse existing social media presence',
      'Understand target audiences and customer behaviour',
      'Conduct competitor analysis',
      'Define brand communication and visual identity',
      'Develop content pillars and monthly calendars',
      'Plan engagement and awareness campaigns',
    ],
    process: [
      'Brand audit',
      'Audience research',
      'Content strategy',
      'Creative planning',
      'Content production',
      'Publishing and execution',
      'Performance analysis',
    ],
    deliverables: [
      'Social media management',
      'Monthly content calendars',
      'Static posts and graphics',
      'Carousel posts',
      'Instagram stories',
      'Reels and short-form videos',
      'Social media campaigns',
      'Community management',
      'Performance reports',
    ],
  },
  {
    id: 'website-design-development',
    number: '03',
    icon: 'globe',
    image: websiteDevelopmentImg,
    title: 'Website Design & Development',
    description:
      'Visually engaging, responsive, and user-friendly websites built to reflect brand identity and convert.',
    visualDirection:
      'Browser window animations, website previews, scrolling interfaces and responsive desktop/mobile mockups.',
    approach: [
      'Understand business requirements',
      'Identify target users',
      'Research competitor websites',
      'Plan website sitemap and structure',
      'Map user journey and navigation',
      'Define visual direction and design system',
      'Plan responsive layouts',
    ],
    process: [
      'Discovery and research',
      'Sitemap planning',
      'Wireframing',
      'UI design',
      'Website development',
      'Testing and optimisation',
      'Launch and delivery',
    ],
    deliverables: [
      'Business websites',
      'Corporate websites',
      'Creative agency websites',
      'E-commerce websites',
      'Landing pages',
      'Portfolio websites',
      'Website redesign',
      'Responsive website development',
    ],
  },
  {
    id: 'mobile-app-development',
    number: '04',
    icon: 'smartphone',
    image: mobileAppDevelopmentImg,
    title: 'Mobile App Development',
    description:
      'Functional, user-friendly mobile applications that simplify experiences and connect businesses with customers.',
    visualDirection:
      'Floating smartphone mockups, animated app screens and interface transitions.',
    approach: [
      'Understand business requirements',
      'Identify app objectives and target users',
      'Plan features and functionality',
      'Map user journeys and navigation',
      'Plan wireframes and interface design',
      'Consider usability and functionality',
    ],
    process: [
      'Requirement analysis',
      'App strategy and planning',
      'UI/UX design',
      'App development',
      'Testing',
      'Deployment',
      'Maintenance',
    ],
    deliverables: [
      'Android applications',
      'iOS applications',
      'Custom mobile applications',
      'E-commerce applications',
      'Business applications',
      'App UI/UX design',
    ],
  },
  {
    id: 'ui-ux-design',
    number: '05',
    icon: 'layers',
    image: uiUxDesignImg,
    title: 'UI/UX Design',
    description:
      'Intuitive and visually engaging digital experiences combining user research, usability, and thoughtful design.',
    visualDirection:
      'Figma-style previews, wireframes, animated prototypes and floating UI elements.',
    approach: [
      'Conduct user research',
      'Understand user requirements',
      'Identify user pain points',
      'Plan information architecture',
      'Develop user flows and wireframes',
      'Create visual design systems',
      'Build interactive prototypes',
    ],
    process: [
      'User research',
      'Information architecture',
      'Wireframing',
      'Visual design',
      'Prototyping',
      'Usability testing',
      'Design handoff',
    ],
    deliverables: [
      'Website UI/UX design',
      'Mobile app UI/UX design',
      'Dashboard design',
      'Wireframes',
      'Interactive prototypes',
      'Design systems',
    ],
  },
  {
    id: 'branding-identity',
    number: '06',
    icon: 'compass',
    image: creativeDirectorImg,
    title: 'Branding & Brand Identity',
    description:
      'Distinctive brand identities communicating personality, values, and strategic market positioning.',
    visualDirection:
      'Animated brand identities, colour transitions, typography animations and branding mockups.',
    approach: [
      'Brand discovery and research',
      'Understand brand vision and values',
      'Analyse target audience',
      'Research market and competitors',
      'Define brand positioning',
      'Develop brand personality and tone of voice',
      'Create visual identity',
    ],
    process: [
      'Brand discovery',
      'Research and strategy',
      'Brand positioning',
      'Creative direction',
      'Visual identity development',
      'Brand guidelines',
      'Final delivery',
    ],
    deliverables: [
      'Brand strategy',
      'Brand identity',
      'Visual identity systems',
      'Brand guidelines',
      'Typography and colour systems',
      'Brand communication',
      'Rebranding',
    ],
  },
  {
    id: 'logo-designing',
    number: '07',
    icon: 'pen-tool',
    image: logoDesignImg,
    title: 'Logo Designing',
    description:
      'Memorable and meaningful logos that represent the essence of your brand with clarity and versatility.',
    visualDirection:
      'Logo reveal animations, typography transitions and sketch-to-logo sequences.',
    approach: [
      'Understand brand personality',
      'Research brand category and audience',
      'Explore visual references',
      'Develop concepts and sketches',
      'Select typography and symbols',
      'Ensure simplicity and versatility',
    ],
    process: [
      'Brand understanding',
      'Research and exploration',
      'Concept development',
      'Design refinement',
      'Presentation and feedback',
      'Final artwork delivery',
    ],
    deliverables: [
      'Primary logo',
      'Secondary logo',
      'Logo variations',
      'Icon or brand mark',
      'Colour variations',
      'Logo guidelines',
      'Final source files',
    ],
  },
  {
    id: 'packaging-design',
    number: '08',
    icon: 'package',
    image: packagingDesignImg,
    title: 'Packaging Design',
    description:
      'Attractive, purposeful packaging that elevates product presentation and creates memorable shelf impact.',
    visualDirection:
      '3D product mockups, packaging rotations, label animations and product presentation visuals.',
    approach: [
      'Research product and audience',
      'Analyse competitor packaging',
      'Develop packaging concepts',
      'Consider material and format',
      'Plan typography and visual hierarchy',
      'Maintain brand consistency',
      'Consider print and production requirements',
    ],
    process: [
      'Product research',
      'Concept development',
      'Structural and visual planning',
      'Design development',
      'Mockup presentation',
      'Print-ready artwork',
    ],
    deliverables: [
      'Product packaging',
      'Box and label design',
      'Bottle and jar packaging',
      'Food packaging',
      'Retail packaging',
      'Packaging mockups',
      'Print-ready artwork',
    ],
  },
  {
    id: 'podcast-production',
    number: '09',
    icon: 'mic',
    image: podcastProductionImg,
    title: 'Podcast Production',
    description:
      'End-to-end audio & multi-camera video podcast production with viral short-form clip repurposing.',
    visualDirection:
      'Microphone visuals, audio waveforms, sound equalizers, subtitles and podcast studio previews.',
    approach: [
      'Understand podcast objective and audience',
      'Develop concept and format',
      'Plan episode themes and topics',
      'Research and prepare guests',
      'Plan studio setup and visual direction',
      'Plan audio and video production',
      'Develop content repurposing strategy',
    ],
    process: [
      'Concept planning',
      'Episode planning',
      'Studio preparation',
      'Recording',
      'Editing and post-production',
      'Content repurposing',
      'Final delivery',
    ],
    deliverables: [
      'Podcast concept development',
      'Podcast branding',
      'Studio setup',
      'Video podcast recording',
      'Audio recording',
      'Multi-camera production',
      'Podcast editing',
      'Podcast reels and short clips',
      'Episode graphics and thumbnails',
    ],
  },
  {
    id: 'photoshoot-campaign',
    number: '10',
    icon: 'camera',
    image: photoshootImg,
    title: 'Photoshoot & Campaign Production',
    description:
      'Visually compelling product, lifestyle, fashion, and brand campaign photography that strengthens storytelling.',
    visualDirection:
      'Camera shutter effects, photography contact sheets, image collages and cinematic photo transitions.',
    approach: [
      'Understand campaign objectives',
      'Research product and brand',
      'Develop creative concepts',
      'Prepare moodboards and references',
      'Plan location and lighting',
      'Plan styling and composition',
      'Prepare shot lists',
    ],
    process: [
      'Campaign briefing',
      'Creative concept',
      'Pre-production planning',
      'Photoshoot execution',
      'Editing and retouching',
      'Final asset delivery',
    ],
    deliverables: [
      'Product photography',
      'Lifestyle photography',
      'Fashion photography',
      'Corporate photography',
      'Brand campaign shoots',
      'Model photoshoots',
      'Food photography',
      'Social media campaign shoots',
    ],
  },
  {
    id: 'script-writing',
    number: '11',
    icon: 'file-text',
    image: scriptWritingImg,
    title: 'Script Writing & Creative Storytelling',
    description:
      'Compelling ad scripts, brand narratives, and storyboards that turn brand messages into engaging stories.',
    visualDirection:
      'Typewriter animations, moving script text, storyboard frames and cinematic text transitions.',
    approach: [
      'Understand brand objectives',
      'Research target audience',
      'Define the core message',
      'Develop creative concepts',
      'Create storytelling direction',
      'Develop opening hooks',
      'Plan script structure and narrative flow',
      'Prepare visual references and scene breakdowns',
    ],
    process: [
      'Brief and research',
      'Concept development',
      'Storyline and structure',
      'Script drafting',
      'Review and refinement',
      'Final script and storyboard',
    ],
    deliverables: [
      'Advertisement scripts',
      'Brand film scripts',
      'Reel scripts',
      'Promotional video scripts',
      'Corporate video scripts',
      'Podcast scripts',
      'Storyboards',
      'Campaign concepts',
    ],
  },
];

export const CREATIVE_PROCESS = {
  eyebrow: 'OUR CREATIVE PROCESS',
  heading: 'Every Great Creation Starts With a Thought.',
  subtitle:
    "We believe great creative work doesn't happen by chance. It begins with understanding, grows through strategy and comes to life through thoughtful execution.",
  steps: [
    {
      number: '01',
      title: 'Discover',
      subtitle: 'Understanding the Brand',
      description:
        "Understand the client's requirements, business goals, brand identity and expectations.",
    },
    {
      number: '02',
      title: 'Research',
      subtitle: 'Understanding the Market',
      description:
        'Analyse target audiences, competitors, market trends and customer behaviour.',
    },
    {
      number: '03',
      title: 'Strategise',
      subtitle: 'Finding the Direction',
      description:
        'Develop the creative direction, communication strategy and project objectives.',
    },
    {
      number: '04',
      title: 'Conceptualise',
      subtitle: 'Turning Thoughts Into Ideas',
      description:
        'Develop concepts, moodboards, scripts, storyboards and visual references.',
    },
    {
      number: '05',
      title: 'Execute',
      subtitle: 'Bringing Ideas to Life',
      description:
        'Execute through design, production, development and marketing.',
    },
    {
      number: '06',
      title: 'Refine & Deliver',
      subtitle: 'Perfecting the Final Output',
      description:
        'Complete quality checks, client feedback, agreed revisions and final delivery.',
    },
  ],
};

export const WHY_CHOOSE_US = {
  eyebrow: 'WHY ENCREATE MEDIA?',
  heading: 'We Think Beyond the Brief.',
  subtitle:
    'We combine creative thinking, strategic planning and thoughtful execution to help brands communicate better, stand out and create meaningful connections with their audiences.',
  items: [
    {
      id: 'creativity-direction',
      icon: 'compass',
      title: 'Creativity With Direction',
      description: 'Every creative concept has a purpose and a clear direction.',
    },
    {
      id: 'strategy-first',
      icon: 'target',
      title: 'Strategy Before Execution',
      description:
        'We prioritise research, planning and understanding before starting any project.',
    },
    {
      id: 'one-partner',
      icon: 'layers',
      title: 'One Creative Partner, Multiple Solutions',
      description:
        'From branding and advertising to digital marketing, production and development.',
    },
    {
      id: 'storytelling',
      icon: 'message',
      title: 'Storytelling That Connects',
      description:
        'We create meaningful stories and content that help brands connect with their audiences.',
    },
    {
      id: 'attention-detail',
      icon: 'gem',
      title: 'Attention to Every Detail',
      description:
        'We focus on quality, consistency and thoughtful execution at every stage.',
    },
    {
      id: 'ideas-execution',
      icon: 'zap',
      title: 'Ideas Into Execution',
      description:
        'We work towards turning ideas into meaningful final outputs.',
    },
  ],
};

export const INDUSTRIES = {
  eyebrow: 'INDUSTRIES WE SERVE',
  heading: 'Creative Thinking Across Every Industry.',
  items: [
    { id: 'fashion', label: 'Fashion & Lifestyle', icon: 'shirt' },
    { id: 'food', label: 'Food & Hospitality', icon: 'utensils' },
    { id: 'real-estate', label: 'Real Estate', icon: 'building' },
    { id: 'healthcare', label: 'Healthcare', icon: 'heart-pulse' },
    { id: 'education', label: 'Education', icon: 'graduation-cap' },
    { id: 'technology', label: 'Technology', icon: 'cpu' },
    { id: 'retail', label: 'Retail & E-commerce', icon: 'shopping-bag' },
    { id: 'startups', label: 'Startups & Enterprises', icon: 'rocket' },
  ],
};

export const PORTFOLIO_CATEGORIES = [
  'All Projects',
  'Ad Films',
  'Branding & Design',
  'Social Media Campaigns',
  'Photography',
  'Packaging',
  'Website & UI/UX',
  'Podcast Production',
];

export const PORTFOLIO_ITEMS = [
  {
    id: 'brand-story-film',
    title: 'AURELIA BRAND FILM',
    category: 'Ad Films',
    client: 'Aurelia Botanics',
    description:
      'A cinematic launch ad film blending natural-light studio cinematography with crisp product storytelling.',
    concept:
      'Sensory macro framing paired with minimalist sound design to elevate everyday rituals.',
    image:
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Brand story film production camera rig',
  },
  {
    id: 'digital-campaign-suite',
    title: 'NOVA LAUNCH CAMPAIGN',
    category: 'Website & UI/UX',
    client: 'Nova Tech',
    description:
      'Interactive product launch website, motion system, and conversion-focused campaign architecture.',
    concept:
      'Editorial grid choreography with real-time scroll storytelling for high-intent product discovery.',
    image:
      'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Digital campaign video editing suite on laptop',
  },
  {
    id: 'social-content-reels',
    title: 'KINETIC SOCIAL SERIES',
    category: 'Social Media Campaigns',
    client: 'Verve Athletics',
    description:
      'High-retention vertical reel series and monthly content calendar built for organic community growth.',
    concept:
      'Hook-first 3-second visual storytelling with rapid rhythmic cuts and native typography.',
    image:
      'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Social media vertical video content on smartphone',
  },
  {
    id: 'roast-packaging',
    title: 'SOLSTICE PACKAGING',
    category: 'Packaging',
    client: 'Solstice Roasters',
    description:
      'Tactile box, label, and retail packaging system with warm earth tones and custom typography.',
    concept:
      'Editorial minimalism meets sustainable uncoated paper textures for unmistakable shelf presence.',
    image:
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Minimalist product packaging design',
  },
  {
    id: 'studio-lookbook',
    title: 'MONOLITH LOOKBOOK',
    category: 'Photography',
    client: 'Monolith Studio',
    description:
      'Full-day studio and lifestyle campaign shoot delivering editorial stills and social cutdowns.',
    concept:
      'Warm directional key lighting and architectural framing to highlight fabric and silhouette.',
    image:
      'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Studio campaign photography setup',
  },
  {
    id: 'founders-podcast',
    title: 'THE CREATOR TABLE',
    category: 'Podcast Production',
    client: 'Encreate Originals',
    description:
      'Multi-camera 4K video podcast production, studio acoustics, episode branding, and short-form clips.',
    concept:
      'Intimate conversational framing with warm studio set design and dynamic subtitle reels.',
    image:
      'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Podcast studio microphone and recording setup',
  },
];

export const PHILOSOPHY_CONTENT = {
  eyebrow: 'OUR PHILOSOPHY',
  heading: 'We Believe Every Brand Has a Story Worth Creating.',
  words: ['CREATE.', 'THINK.', 'INSPIRE.', 'EXECUTE.'],
  beliefs: [
    {
      id: 'creativity-no-limits',
      title: 'Creativity Has No Limits',
      description:
        'Explore fresh perspectives, new ideas and innovative approaches that help your brand stand apart.',
    },
    {
      id: 'purpose-behind-idea',
      title: 'Purpose Behind Every Idea',
      description:
        'Every creative decision should have an objective and a clear strategic direction.',
    },
    {
      id: 'stories-create-impact',
      title: 'Stories Create Impact',
      description:
        'Meaningful storytelling helps brands connect deeply with audiences and stay memorable.',
    },
    {
      id: 'details-define-quality',
      title: 'Details Define Quality',
      description:
        'Every detail matters, from the first concept and script to final colour grade and delivery.',
    },
    {
      id: 'better-ideas-collaboration',
      title: 'Better Ideas Through Collaboration',
      description:
        'Working closely with our clients creates stronger insights and better creative solutions.',
    },
  ],
};

export const FAQ_ITEMS = [
  {
    question: 'What services does Encreate Media offer?',
    answer:
      'We offer 11 integrated creative and digital services under one roof: Ad Film Production, Social Media Marketing, Website Design & Development, Mobile App Development, UI/UX Design, Branding & Brand Identity, Logo Designing, Packaging Design, Podcast Production, Photoshoot & Campaign Production, and Script Writing & Creative Storytelling.',
  },
  {
    question: 'Do you work with startups and established businesses?',
    answer:
      'Yes. We partner with ambitious early-stage startups building their identity from scratch as well as established enterprises looking to refresh their brand, launch campaigns, or scale their digital presence.',
  },
  {
    question: 'Can I hire Encreate Media for individual services?',
    answer:
      'Absolutely. While many clients partner with us for end-to-end 360° creative campaigns, you can engage us for any standalone service—whether it is an ad film, website, packaging system, or social media retainers.',
  },
  {
    question: 'How does the project process work?',
    answer:
      'Every project follows our 6-stage Creative Process: Discover (understanding your brand), Research (audience & market), Strategise (direction), Conceptualise (moodboards & scripts), Execute (design, production & dev), and Refine & Deliver.',
  },
  {
    question: 'How can I start a project?',
    answer:
      'Simply fill out the enquiry form below or message us directly on WhatsApp. Our team will schedule a discovery call within 24 hours to understand your goals and share a tailored proposal.',
  },
  {
    question: 'Do you offer customised marketing solutions?',
    answer:
      'Yes. We do not use one-size-fits-all templates. Every strategy, production scope, and retainer is custom-built around your brand stage, audience, and business objectives.',
  },
];

export const CONTACT_CONTENT = {
  heading: "Have an Idea?\nLet's Make It Happen.",
  subtitle:
    "Whether you're building a new brand or looking to take your existing business to the next level, we're here to help turn your vision into reality.",
  infoLabel: 'Contact Information',
  phone: '+91 98765 43210',
  whatsappNumber: '919876543210',
  email: 'hello@encreatemedia.com',
  location: 'Mumbai & Remote Worldwide',
  servicesOptions: SERVICES.map((s) => s.title),
};

export const FOOTER_CONTENT = {
  intro:
    'Encreate Media is a creative marketing agency combining creativity, strategy, production, and digital solutions.',
  tagline: 'Creative Ideas. Powerful Stories. Meaningful Impact.',
  copyright: 'Copyright © 2026 Encreate Media. All Rights Reserved.',
};
