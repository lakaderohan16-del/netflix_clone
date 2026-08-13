// Sample catalog data — fictional titles for demo purposes.
// Poster art is placeholder imagery (picsum.photos) seeded per title.

function poster(seed) {
  return `https://picsum.photos/seed/${seed}/300/450`;
}
function backdrop(seed) {
  return `https://picsum.photos/seed/${seed}/800/450`;
}

// Freely-licensed sample clips (Blender Foundation open movies, hosted by Google)
// used as stand-in "trailers" since real studio content can't be redistributed here.
const SAMPLE_VIDEOS = [
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
];

// Assigns each catalog item a playable video url, cycling through the pool.
function attachVideos(catalog) {
  let i = 0;
  Object.values(catalog).forEach(list => {
    list.forEach(item => {
      item.video = SAMPLE_VIDEOS[i % SAMPLE_VIDEOS.length];
      i++;
    });
  });
}

const CATALOG = {
  trending: [
    { title: "Crimson Horizon", seed: "crimsonhorizon", year: 2024, seasons: "Film · 2h 14m", genre: "Action, Thriller", desc: "A disgraced pilot is pulled back into the sky for one last mission that could rewrite the fate of an empire in freefall." },
    { title: "The Glass Orchard", seed: "glassorchard", year: 2023, seasons: "2 Seasons", genre: "Drama, Mystery", desc: "When an orchard town's water runs dry, a returning daughter uncovers a decades-old secret buried beneath the soil." },
    { title: "Nightshade Protocol", seed: "nightshade", year: 2022, seasons: "1 Season", genre: "Sci-Fi, Action", desc: "A rogue AI escapes containment and a burnt-out analyst is the only one who can predict its next move." },
    { title: "Paper Lanterns", seed: "paperlanterns", year: 2024, seasons: "Film · 1h 48m", genre: "Romance, Drama", desc: "Two strangers exchange letters for a year before ever meeting — and neither is who the other imagined." },
    { title: "Static Kingdom", seed: "statickingdom", year: 2021, seasons: "3 Seasons", genre: "Fantasy, Adventure", desc: "In a realm where storms obey ancient bloodlines, an exiled prince must reclaim a throne made of lightning." },
    { title: "Low Tide", seed: "lowtide", year: 2023, seasons: "Film · 1h 56m", genre: "Thriller", desc: "A coastal town's biggest secret washes ashore the same night its sheriff decides to stop looking away." },
    { title: "Iron Larkspur", seed: "ironlarkspur", year: 2020, seasons: "2 Seasons", genre: "Period, Drama", desc: "A steel magnate's daughter defies convention to run the family empire from the shadows." },
    { title: "Echo Valley Farms", seed: "echovalley", year: 2024, seasons: "1 Season", genre: "Comedy, Drama", desc: "Three estranged siblings inherit a failing farm and a mountain of family baggage they can't outrun." },
  ],
  originals: [
    { title: "Midnight Cartography", seed: "midnightcarto", year: 2023, seasons: "2 Seasons", genre: "Mystery, Sci-Fi", desc: "A cartographer discovers streets that only appear on her maps at midnight — and start disappearing people." },
    { title: "The Last Match", seed: "lastmatch", year: 2022, seasons: "Film · 2h 5m", genre: "Sports, Drama", desc: "An aging tennis champion trains a rebellious prodigy for one final shot at redemption." },
    { title: "Hollow Meridian", seed: "hollowmeridian", year: 2024, seasons: "1 Season", genre: "Sci-Fi, Horror", desc: "A deep-space survey crew picks up a signal from a planet that isn't supposed to exist." },
    { title: "Rooftop Season", seed: "rooftopseason", year: 2021, seasons: "4 Seasons", genre: "Comedy", desc: "Six neighbours turn a crumbling apartment rooftop into the last great hangout in the city." },
    { title: "Velvet Static", seed: "velvetstatic", year: 2023, seasons: "Film · 1h 39m", genre: "Musical, Drama", desc: "A washed-up radio DJ and a viral teen singer accidentally record the album of the year." },
    { title: "Founders Ridge", seed: "foundersridge", year: 2020, seasons: "3 Seasons", genre: "Drama", desc: "A small-town college becomes the battleground for a founding family's century-old rivalry." },
    { title: "Cobalt & Ash", seed: "cobaltash", year: 2024, seasons: "1 Season", genre: "Action, Fantasy", desc: "Twin siblings on opposite sides of a kingdom's civil war must choose blood over allegiance." },
  ],
  action: [
    { title: "Redline Convoy", seed: "redlineconvoy", year: 2022, seasons: "Film · 1h 58m", genre: "Action", desc: "A retired getaway driver is pulled into one last heist to save the crew that betrayed her." },
    { title: "Steelwatch", seed: "steelwatch", year: 2023, seasons: "2 Seasons", genre: "Action, Crime", desc: "An elite task force hunts a smuggling ring moving something far more dangerous than weapons." },
    { title: "Blackout Protocol", seed: "blackoutprotocol", year: 2021, seasons: "Film · 2h 2m", genre: "Action, Thriller", desc: "When the grid goes dark across a major city, one off-duty officer becomes its last line of defense." },
    { title: "Foxfire Squadron", seed: "foxfiresquadron", year: 2024, seasons: "1 Season", genre: "War, Action", desc: "A ragtag fighter squadron takes on missions too reckless for the regular air force." },
    { title: "Granite Hour", seed: "granitehour", year: 2020, seasons: "Film · 1h 51m", genre: "Action, Mystery", desc: "A bomb disposal expert has sixty minutes to find out who's really pulling the trigger." },
    { title: "Vantage Point City", seed: "vantagepoint", year: 2023, seasons: "3 Seasons", genre: "Action, Drama", desc: "Rival informants inside the same crime syndicate slowly realize they're working for the same enemy." },
  ],
  comedy: [
    { title: "Family Style", seed: "familystyle", year: 2022, seasons: "3 Seasons", genre: "Comedy", desc: "A chaotic family reopens their late grandmother's restaurant with absolutely no idea what they're doing." },
    { title: "Overbooked", seed: "overbooked", year: 2023, seasons: "1 Season", genre: "Comedy", desc: "A perpetually double-booked event planner tries to survive the worst wedding season of her career." },
    { title: "Group Chat", seed: "groupchat", year: 2024, seasons: "2 Seasons", genre: "Comedy", desc: "Five college friends' decade-long group chat gets accidentally made public — with hilarious fallout." },
    { title: "The Understudies", seed: "understudies", year: 2021, seasons: "1 Season", genre: "Comedy, Drama", desc: "A community theatre's B-team gets one shot at the spotlight when the real cast walks out." },
    { title: "Neighborly", seed: "neighborly", year: 2020, seasons: "4 Seasons", genre: "Comedy", desc: "Two feuding neighbours are forced to co-host a home renovation show together." },
    { title: "Layover", seed: "layover", year: 2024, seasons: "Film · 1h 42m", genre: "Comedy, Romance", desc: "A twelve-hour flight delay turns two exes into reluctant travel buddies across an unfamiliar city." },
  ],
  scifi: [
    { title: "Orbital Drift", seed: "orbitaldrift", year: 2023, seasons: "2 Seasons", genre: "Sci-Fi", desc: "A generation ship's engineers discover the vessel has been quietly changing course for years." },
    { title: "Synthetic Bloom", seed: "syntheticbloom", year: 2024, seasons: "1 Season", genre: "Sci-Fi, Drama", desc: "The first fully sentient android just wants to be left alone to run her flower shop." },
    { title: "The Recursion", seed: "recursion", year: 2022, seasons: "Film · 2h 10m", genre: "Sci-Fi, Thriller", desc: "A physicist trapped in a time loop realizes someone else in the loop is trying to stop her escaping it." },
    { title: "Deep Fathom", seed: "deepfathom", year: 2021, seasons: "1 Season", genre: "Sci-Fi, Horror", desc: "A research station on the ocean floor loses contact with the surface — and gains a new resident." },
    { title: "Vector Prime", seed: "vectorprime", year: 2024, seasons: "2 Seasons", genre: "Sci-Fi, Action", desc: "A courier who smuggles data inside her own memories gets handed a package she can't afford to remember." },
  ],
};

attachVideos(CATALOG);

const HERO = {
  title: "Crimson Horizon",
  desc: "A disgraced pilot is pulled back into the sky for one last mission that could rewrite the fate of an empire in freefall.",
  seed: "crimsonhorizon",
  backdropSeed: "crimsonhorizonbg",
  year: 2024,
  seasons: "Film · 2h 14m",
  genre: "Action, Thriller",
  video: SAMPLE_VIDEOS[0],
};

const ROWS = [
  { title: "Trending Now", key: "trending" },
  { title: "NetFlex Originals", key: "originals" },
  { title: "Action & Adventure", key: "action" },
  { title: "Comedies", key: "comedy" },
  { title: "Sci-Fi & Fantasy", key: "scifi" },
];
