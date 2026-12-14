import { covers } from "./covers";

/** Curated trip ideas for the Explore tab. Planning one pre-fills a new trip. */
export type TripIdea = {
  id: string;
  destination: string;
  country: string;
  cover: string;
  tagline: string;
  days: number;
  mood: string;
  highlights: string[];
};

export const ideas: TripIdea[] = [
  {
    id: "kyoto",
    destination: "Kyoto",
    country: "Japan",
    cover: covers.kyoto,
    tagline: "Temples, tea houses and lantern-lit lanes",
    days: 6,
    mood: "Culture",
    highlights: ["Fushimi Inari at sunrise", "Arashiyama bamboo grove", "Tea ceremony in Gion", "Nishiki Market tasting"],
  },
  {
    id: "santorini",
    destination: "Santorini",
    country: "Greece",
    cover: covers.santorini,
    tagline: "Whitewashed cliffs above an endless blue",
    days: 5,
    mood: "Coast",
    highlights: ["Sunset in Oia", "Catamaran to the hot springs", "Fira to Oia caldera hike", "Wine tasting in Pyrgos"],
  },
  {
    id: "iceland",
    destination: "Reykjavík",
    country: "Iceland",
    cover: covers.iceland,
    tagline: "Northern lights, glaciers and black sand",
    days: 7,
    mood: "Wild",
    highlights: ["Golden Circle drive", "Northern lights hunt", "Blue Lagoon soak", "Reynisfjara black beach"],
  },
  {
    id: "bali",
    destination: "Ubud",
    country: "Indonesia",
    cover: covers.bali,
    tagline: "Rice terraces, lake temples and slow mornings",
    days: 8,
    mood: "Retreat",
    highlights: ["Tegallalang rice terraces", "Ulun Danu Beratan temple", "Sunrise trek up Mount Batur", "Balinese cooking class"],
  },
  {
    id: "dolomites",
    destination: "Dolomites",
    country: "Italy",
    cover: covers.dolomites,
    tagline: "Alpine lakes and jagged pink peaks",
    days: 5,
    mood: "Mountains",
    highlights: ["Row on Lago di Braies", "Tre Cime loop hike", "Seceda ridgeline", "Rifugio lunch with a view"],
  },
  {
    id: "halong",
    destination: "Ha Long Bay",
    country: "Vietnam",
    cover: covers.halong,
    tagline: "Limestone islands rising from emerald water",
    days: 4,
    mood: "Coast",
    highlights: ["Overnight junk cruise", "Kayak through sea caves", "Sunrise tai chi on deck", "Ti Top Island viewpoint"],
  },
  {
    id: "marrakech",
    destination: "Fes",
    country: "Morocco",
    cover: covers.morocco,
    tagline: "Mosaic courtyards and the oldest medina alive",
    days: 5,
    mood: "Culture",
    highlights: ["Get lost in the medina", "Chouara tannery terrace", "Riad hammam evening", "Cooking class with mint tea"],
  },
  {
    id: "positano",
    destination: "Positano",
    country: "Italy",
    cover: covers.positano,
    tagline: "Pastel villages tumbling to the sea",
    days: 4,
    mood: "Coast",
    highlights: ["Path of the Gods hike", "Boat day to Capri", "Limoncello tasting", "Dinner on a cliff terrace"],
  },
];

export function findIdea(id: string | undefined): TripIdea | undefined {
  return ideas.find((i) => i.id === id);
}
