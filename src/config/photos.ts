/**
 * Genuine Highland Marquee photography, taken from the venue's Facebook
 * profile, YouTube channel and public Google Maps listing. Several are video
 * stills from social media, so the owner's original high-resolution files
 * should replace them when available (keep the same file names).
 */
export type Photo = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

const p = (src: string, width: number, height: number, alt: string, caption: string): Photo => ({
  src: `/images/${src}`,
  width,
  height,
  alt,
  caption,
});

export const photos = {
  entranceNight: p("entrance-night.jpg", 946, 960, "The illuminated gold Moroccan entrance gate of Highland Marquee at dusk, framed with white flowers", "The main entrance at dusk"),
  facadeDay: p("facade-day.jpg", 1280, 960, "Full Moroccan-style facade of Highland Marquee with arched lattice windows and the HIGH LAND sign", "The Moroccan facade"),
  entranceDay: p("entrance-day.jpg", 516, 960, "Ornate gold arched doorway of Highland Marquee with a groom arriving", "A baraat arrival at the gold doors"),
  stageCrystal: p("stage-crystal.jpg", 633, 750, "Bridal stage with a gold tufted sofa, floral border and hanging crystal strands", "Crystal and floral bridal stage"),
  hallSetup: p("hall-wedding-setup.jpg", 720, 1280, "Main hall set for a wedding with navy velvet sofas, floral stands and a central aisle to the stage", "The main hall dressed for a wedding"),
  floralHallRed: p("floral-hall-red.jpg", 405, 720, "Hall ceiling hung with red and white flowers and chandeliers above a mirror-polished floor", "Red and white floral ceiling"),
  floralWall: p("floral-wall.jpg", 405, 720, "Cascading wall of red and white flowers with fairy lights", "A cascading floral wall"),
  stageFloralNight: p("stage-floral-night.jpg", 405, 720, "Evening bridal stage with floral backdrop and chandeliers reflected in the marble floor", "Evening stage and marble floor"),
  floralArch: p("floral-arch.jpg", 405, 470, "Moroccan arch photo corner with lilac lighting, white floral frame and two gold chairs", "The Moroccan arch photo corner"),
  lobbyFloral: p("lobby-floral.jpg", 405, 360, "Lobby with floral columns and crystal chandeliers over a glossy floor", "Floral columns in the lobby"),
  candlesTable: p("candles-table.jpg", 405, 560, "Glass candle holders and white roses on a guest table", "Candlelit table styling"),
  centerpiece: p("centerpiece.jpg", 405, 413, "Pink lilies and a crystal lamp on a mirrored pedestal", "Lily and crystal centrepiece"),
  floralCeilingRed: p("floral-ceiling-red.jpg", 405, 600, "Hanging red, white and green floral installation over the hall", "Hanging floral installation"),
  stageSofa: p("stage-sofa-landscape.jpg", 640, 359, "Wide view of a bridal stage with gold sofa, floral border and crystal strands", "Bridal stage, wide view"),
  lobbyLandscape: p("lobby-landscape.jpg", 640, 361, "Chandelier and pink floral arrangements at the hall entrance", "Florals at the hall entrance"),
} satisfies Record<string, Photo>;

export const galleryPhotos: Photo[] = [
  photos.stageCrystal,
  photos.hallSetup,
  photos.floralArch,
  photos.entranceNight,
  photos.floralHallRed,
  photos.candlesTable,
  photos.stageSofa,
  photos.facadeDay,
  photos.centerpiece,
  photos.floralWall,
  photos.lobbyFloral,
  photos.stageFloralNight,
  photos.entranceDay,
  photos.floralCeilingRed,
  photos.lobbyLandscape,
];
