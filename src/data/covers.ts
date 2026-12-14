/** Curated Unsplash photography used as trip covers. */
const unsplash = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=75`;

export const covers = {
  kyoto: unsplash("1493976040374-85c8e12f0c0e"),
  parisBridge: unsplash("1499856871958-5b9627545d1a"),
  rome: unsplash("1552832230-c0197dd311b5"),
  iceland: unsplash("1531366936337-7c912a4589a7"),
  morocco: unsplash("1539020140153-e479b8c22e70"),
  alps: unsplash("1464822759023-fed622ff2c3b"),
  sunrisePeaks: unsplash("1506905925346-21bda4d32df4"),
  santorini: unsplash("1530841377377-3ff06c0ca713"),
  london: unsplash("1513635269975-59663e0ac1ad"),
  bali: unsplash("1537996194471-e657df975ab4"),
  paris: unsplash("1502602898657-3e91760cbb34"),
  dolomites: unsplash("1476514525535-07fb3b4ae5f1"),
  halong: unsplash("1528127269322-539801943592"),
  positano: unsplash("1533105079780-92b9be482077"),
  lake: unsplash("1501785888041-af3ef285b470"),
} as const;

/** Covers offered when creating a trip, in picker order. */
export const coverChoices: string[] = [
  covers.kyoto,
  covers.santorini,
  covers.rome,
  covers.iceland,
  covers.bali,
  covers.paris,
  covers.alps,
  covers.morocco,
  covers.halong,
  covers.london,
  covers.positano,
  covers.dolomites,
];

export const welcomeImage = covers.sunrisePeaks;
