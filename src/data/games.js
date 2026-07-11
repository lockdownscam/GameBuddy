import apexLegendsImage from "../assets/ApexLegends.jpg";
import fortniteImage from "../assets/Fortnite.jpg";
import leagueOfLegendsImage from "../assets/league-of-legends.jpg";
import overwatchImage from "../assets/Overwatch2.jpg";
import rocketLeagueImage from "../assets/RocketLeague.jpg";
import valorantImage from "../assets/Valorant.jpg";

export const games = [
  {
    name: "Valorant",
    genre: "Tactical shooter",
    players: "3.2k",
    image: valorantImage,
    tag: "Competitive",
  },
  {
    name: "Apex Legends",
    genre: "Battle royale",
    players: "2.8k",
    image: apexLegendsImage,
    tag: "Ranked",
  },
  {
    name: "League of Legends",
    genre: "MOBA",
    players: "4.6k",
    image: leagueOfLegendsImage,
    tag: "5v5",
  },
  {
    name: "Fortnite",
    genre: "Battle royale",
    players: "3.8k",
    image: fortniteImage,
    tag: "Casual + ranked",
  },
  {
    name: "Overwatch 2",
    genre: "Hero shooter",
    players: "1.9k",
    image: overwatchImage,
    tag: "Team play",
  },
  {
    name: "Rocket League",
    genre: "Sports",
    players: "2.1k",
    image: rocketLeagueImage,
    tag: "Fast queue",
  },
];
