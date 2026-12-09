// Every game I've played, grouped by series or genre, for /games.
//
// poster: a portrait (2:3) cover. `steam(id)` uses the Steam store's library
// poster for that app id; a "/games/..." path is a file in public/games/.
// icon: for mobile-only games with no box art, a square app icon that the
// page turns into a poster (blurred icon backdrop, icon and title on top).
// With neither, the card shows the title on a coloured card (`color`).
// To add a cover later, drop a portrait image into public/games/ and set poster.

const steam = (id) =>
  `https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/${id}/library_600x900.jpg`;

export const gameSections = [
  {
    title: "Grand Theft Auto",
    games: [
      { title: "GTA III", poster: steam(12100) },
      { title: "GTA Vice City", poster: steam(12110) },
      { title: "GTA Vice City Stories", poster: "/games/gta-vice-city-stories.jpg" },
      { title: "GTA San Andreas", poster: steam(12120) },
      { title: "GTA IV", poster: steam(12210) },
      { title: "GTA V", poster: steam(271590) },
      { title: "GTA V Enhanced", poster: steam(3240220) },
      { title: "GTA Trilogy Definitive Edition", poster: "/games/gta-trilogy-de.jpg" },
    ],
  },
  {
    title: "Assassin's Creed",
    games: [
      { title: "Assassin's Creed", poster: "/games/assassins-creed.jpg" },
      { title: "Assassin's Creed II", poster: steam(33230) },
      { title: "Assassin's Creed Brotherhood", poster: steam(48190) },
      { title: "Assassin's Creed Revelations", poster: "/games/assassins-creed-revelations.jpg" },
      { title: "Assassin's Creed III", poster: steam(208480) },
      { title: "Assassin's Creed IV: Black Flag", poster: steam(242050) },
      { title: "Assassin's Creed Rogue", poster: steam(311560) },
      { title: "Assassin's Creed Unity", poster: steam(289650) },
      { title: "Assassin's Creed Origins", poster: steam(582160) },
      { title: "Assassin's Creed Mirage", poster: steam(3035570) },
    ],
  },
  {
    title: "Hitman",
    games: [
      { title: "Hitman: Codename 47", poster: steam(6900) },
      { title: "Hitman: Absolution", poster: steam(203140) },
      { title: "Hitman 3", poster: steam(1659040) },
    ],
  },
  {
    title: "Tomb Raider",
    games: [
      { title: "Tomb Raider (2013)", poster: steam(203160) },
      { title: "Rise of the Tomb Raider", poster: steam(391220) },
    ],
  },
  {
    title: "Action, Adventure & Open World",
    games: [
      { title: "Watch Dogs", poster: "/games/watch-dogs.jpg" },
      { title: "Watch Dogs 2", poster: steam(447040) },
      { title: "Red Dead Redemption", poster: steam(2668510) },
      { title: "Red Dead Redemption 2", poster: steam(1174180) },
      { title: "Ghost of Tsushima", poster: steam(2215430) },
      { title: "Sleeping Dogs", poster: steam(307690) },
      { title: "Just Cause 2", poster: steam(8190) },
      { title: "Mad Max", poster: steam(234140) },
      { title: "Bully: Scholarship Edition", poster: steam(12200) },
      { title: "Cyberpunk 2077", poster: steam(1091500) },
      { title: "Days Gone", poster: steam(1259420) },
      { title: "Mafia", poster: steam(40990) },
      { title: "Mafia: Definitive Edition", poster: steam(1030840) },
      { title: "Mafia II", poster: steam(50130) },
      { title: "The Witcher 3: Wild Hunt", poster: steam(292030) },
      { title: "Stray", poster: steam(1332010) },
      { title: "Life is Strange", poster: steam(319630) },
    ],
  },
  {
    title: "Far Cry",
    games: [
      { title: "Far Cry", poster: "/games/far-cry.jpg" },
      { title: "Far Cry 2", poster: steam(19900) },
      { title: "Far Cry 3", poster: steam(220240) },
      { title: "Far Cry 4", poster: steam(298110) },
      { title: "Far Cry 5", poster: steam(552520) },
    ],
  },
  {
    title: "Other Action & Adventure",
    games: [
      { title: "Call of Duty: Modern Warfare Remastered", poster: "/games/cod-modern-warfare.jpg" },
      { title: "God of War (2018)", poster: steam(1593500) },
      { title: "Marvel's Spider-Man Remastered", poster: steam(1817070) },
      { title: "Resident Evil Village", poster: steam(1196590) },
      { title: "INSIDE", poster: steam(304430) },
    ],
  },
  {
    title: "Survival & Horror",
    games: [
      { title: "The Forest", poster: steam(242760) },
      { title: "Sons of the Forest", poster: steam(1326470) },
      { title: "Green Hell", poster: steam(815370) },
      { title: "Raft", poster: steam(648800) },
      { title: "Ranch Simulator", poster: steam(1119730) },
      { title: "Hello Neighbor", poster: steam(521890) },
    ],
  },
  {
    title: "OG Classics",
    games: [
      { title: "Max Payne", poster: steam(12140) },
      { title: "Max Payne 2: The Fall of Max Payne", poster: steam(12150) },
      { title: "Max Payne 3", poster: steam(204100) },
      { title: "Total Overdose", poster: "/games/total-overdose.png" },
      { title: "Project IGI", poster: "/games/project-igi.jpg" },
      { title: "Project IGI 2: Covert Strike", poster: "/games/igi-2.jpg" },
    ],
  },
  {
    title: "Shooting & Multiplayer",
    games: [
      { title: "PUBG PC", poster: steam(578080) },
      { title: "Garena Free Fire", icon: "/games/free-fire-icon.jpg" },
      { title: "Counter-Strike 2", poster: steam(730) },
      { title: "Valorant", poster: "/games/valorant.jpg" },
      { title: "PUBG Mobile", icon: "/games/pubg-mobile-icon.jpg" },
    ],
  },
  {
    title: "Racing & Simulation",
    games: [
      { title: "Forza Horizon 4", poster: steam(1293830) },
      { title: "CarX Street", poster: steam(1114150) },
      { title: "Euro Truck Simulator 2", poster: steam(227300) },
      { title: "Need for Speed Unbound", poster: steam(1846380) },
      { title: "Asphalt Legends", poster: steam(1815780) },
      { title: "Gas Station Simulator", poster: steam(1149620) },
      { title: "Internet Cafe Simulator", poster: steam(1136160) },
      { title: "Internet Cafe Simulator 2", poster: steam(1563180) },
    ],
  },
  {
    title: "Sports & Mobile",
    games: [
      { title: "Clash of Clans", icon: "/games/clash-of-clans-icon.jpg" },
      { title: "eFootball", poster: steam(1665460) },
      { title: "EA SPORTS FC Mobile", icon: "/games/fc-mobile-icon.jpg" },
    ],
  },
  {
    title: "Other Games",
    games: [
      { title: "Minecraft", poster: "/games/minecraft.jpg" },
      { title: "Roblox", poster: "/games/roblox.jpg" },
      { title: "Among Us", poster: steam(945360) },
      { title: "Terraria", poster: steam(105600) },
      { title: "Genshin Impact", poster: "/games/genshin-impact.jpg" },
      { title: "Neverness to Everness", icon: "/games/neverness-to-everness-icon.jpg" },
    ],
  },
];

export const totalGames = gameSections.reduce((sum, s) => sum + s.games.length, 0);

/** "Far Cry" → "far-cry", for the section jump links. */
export const sectionId = (title) =>
  title
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
