const rawMediaModules = import.meta.glob(
  '../assets/our work/**/*.{webp,webm}',
  { eager: true, import: 'default' }
);

const VIDEO_METADATA = {
  'Air-2.webm': {
    title: 'AIR — Logo Motion',
    description: 'Dynamic animated brand mark and motion identity reveal.',
  },
  'Client Melbourne Clip 3.webm': {
    title: 'Melbourne Brand Story',
    description: 'Cinematic lifestyle and location storytelling crafted for social reach.',
  },
  'Neha and I disagree on- What to watch, where to eat, whos right (always me, obviously 😉). But (1).webm': {
    title: 'Storytelling Ad Film',
    description: 'Scripted conversational narrative built for high audience retention.',
  },
  'VIKAPR-3T FR.webm': {
    title: 'VIKAPR — Social Campaign',
    description: 'Precision product cinematography highlighting form, texture, and motion.',
  },
  'video 1.webm': {
    title: 'Featured Brand Showcase',
    description: 'Flagship creative production and visual storytelling by Encreate Media.',
  },
};

function buildPortfolioMedia() {
  const adFilm = [];
  const logoDesign = [];
  const productShoot = [];
  const socialMedia = [];
  let featuredVideo = null;

  const entries = Object.entries(rawMediaModules).sort(([a], [b]) =>
    a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' })
  );

  for (const [path, src] of entries) {
    const normalized = path.replace(/\\/g, '/');
    const lower = normalized.toLowerCase();
    const fileName = normalized.split('/').pop();

    // Exclude social 7 & social 8 as previously requested
    if (fileName === 'social 7.webm' || fileName === 'social 8.webm') {
      continue;
    }

    const isVideo = fileName.toLowerCase().endsWith('.webm');
    const type = isVideo ? 'video' : 'image';

    if (fileName === 'video 1.webm') {
      const meta = VIDEO_METADATA[fileName];
      featuredVideo = {
        id: 'featured-video-1',
        type,
        src,
        category: 'Featured Work',
        ...meta,
      };
    } else if (lower.includes('/logo disign/')) {
      const meta = VIDEO_METADATA[fileName] || {
        title: `Logo Design #${logoDesign.length + 1}`,
        description: 'Custom brand mark, identity system, and visual exploration.',
      };
      logoDesign.push({
        id: `logo-design-${logoDesign.length + 1}`,
        type,
        src,
        category: 'Logo Design',
        ...meta,
      });
    } else if (lower.includes('/product shoot and campaign/')) {
      productShoot.push({
        id: `product-shoot-${productShoot.length + 1}`,
        type,
        src,
        title: `Campaign Shoot #${productShoot.length + 1}`,
        category: 'Product Shoot & Campaign',
        description: 'Studio product photography and commercial campaign visual.',
      });
    } else if (lower.includes('/social media/') || fileName === 'VIKAPR-3T FR.webm') {
      const match = fileName.match(/(\d+)/);
      const num = match ? match[1] : socialMedia.length + 1;
      const meta = VIDEO_METADATA[fileName] || {
        title: `Social Reel #${String(num).padStart(2, '0')}`,
        description: 'Vertical short-form reel engineered for hooks and organic reach.',
      };
      socialMedia.push({
        id: `social-${socialMedia.length + 1}`,
        type,
        src,
        category: 'Social Media',
        ...meta,
      });
    } else if (lower.includes('/ad film/') || isVideo) {
      const meta = VIDEO_METADATA[fileName] || {
        title: fileName.replace(/\.[^.]+$/, ''),
        description: 'Cinematic advertising film and brand storytelling.',
      };
      adFilm.push({
        id: `ad-film-${adFilm.length + 1}`,
        type,
        src,
        category: 'Ad Film',
        ...meta,
      });
    }
  }

  // Order "All Videos" (6 videos) for a 100% flush 4x3 Bento grid:
  // Row 1-2: 4 portraits | Row 3: 2 landscapes side-by-side
  const nehaAd = adFilm.find((i) => i.title === 'Storytelling Ad Film');
  const vikaprAd = socialMedia.find((i) => i.title === 'VIKAPR — Social Campaign');
  const airLogo = logoDesign.find((i) => i.type === 'video');
  const melbourneSocial = socialMedia.find((i) => i.title === 'Melbourne Brand Story');
  const socialReels = socialMedia.filter(
    (i) => i !== melbourneSocial && i !== vikaprAd
  );

  const vikaprSquare = vikaprAd ? { ...vikaprAd, spanLarge: true } : null;

  const all = [
    featuredVideo,
    nehaAd,
    melbourneSocial,
    airLogo,
    vikaprSquare,
    socialReels[2],
    socialReels[3],
  ].filter(Boolean);

  return {
    all,
    'ad-film': adFilm,
    'logo-design': logoDesign,
    'product-shoot': productShoot,
    'social-media': socialMedia,
  };
}

export const PORTFOLIO_SETS = buildPortfolioMedia();

export const PORTFOLIO_TABS = [
  { id: 'all', label: 'All Videos' },
  { id: 'ad-film', label: 'Ad Film' },
  { id: 'logo-design', label: 'Logo Design' },
  { id: 'product-shoot', label: 'Product Shoot & Campaign' },
  { id: 'social-media', label: 'Social Media' },
];
