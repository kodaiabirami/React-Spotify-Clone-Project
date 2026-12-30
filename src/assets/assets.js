import bell_icon from "./bell.png";
import home_icon from "./home.png";
import like_icon from "./like.png";
import loop_icon from "./loop.png";
import mic_icon from "./mic.png";
import next_icon from "./next.png";
import play_icon from "./play.png";
import pause_icon from "./pause.png";
import plays_icon from "./plays.png";
import prev_icon from "./prev.png";
import search_icon from "./search.png";
import shuffle_icon from "./shuffle.png";
import speaker_icon from "./speaker.png";
import stack_icon from "./stack.png";
import zoom_icon from "./zoom.png";
import plus_icon from "./plus.png";
import arrow_icon from "./arrow.png";
import mini_player_icon from "./mini-player.png";
import queue_icon from "./queue.png";
import volume_icon from "./volume.png";
import arrow_right from "./right_arrow.png";
import arrow_left from "./left_arrow.png";
import spotify_logo from "./spotify_logo.png";
import clock_icon from "./clock_icon.png";


import Aadhavan from "./img/song-thumb/Damakku Damakku.jpeg";
import Karuppu from "./img/song-thumb/God Mode.jpeg";
import Golden from "./img/song-thumb/Golden Sparrow.jpeg";
import Aavesham from "./img/song-thumb/Illuminati.jpeg";
import Album from "./img/song-thumb/Kannukulla nikkira.jpeg";
import Chennai from "./img/song-thumb/Lungi Dance.jpeg";
import Youth from "./img/song-thumb/Mutta Kalaki.jpeg";
import RRR from "./img/song-thumb/Nattu Koothu.jpeg";
import Jana_Nayagan from "./img/song-thumb/Raavana Mavandaa.jpeg";
import Bigil from "./img/song-thumb/Singappenney.jpeg";
import Velayutham from "./img/song-thumb/Sonna Puriyathu.jpeg";
import Vaarisu_Thee from "./img/song-thumb/Thee.jpeg";
import Vaarisu_Vaa from "./img/song-thumb/Vaa Thalaiva.jpeg";

import tensromance from "./img/10s-romance-tamil.jpg";
import arrmix from "./img/arr-mix.jpg";
import hiphopradio from "./img/hip-hop-radio.jpg";
import kollychill from "./img/kolly-chill-out.jpg";
import munpanikaadhal from "./img/munpani-kaadhal.jpg";
import purelykaadhal from "./img/purely-kaadhal.jpg";
import romanticanirudh from "./img/romantic-anirudh.jpg";
import yuvan from "./img/yuvan.jpg";

import  DamakkuDamakku from "./songs/Aadhavan.mp3";
import GodMode from "./songs/God.mp3";
import GoldenSparrow from "./songs/Golden.mp3";
import Illuminati from "./songs/Illuminati Aavesham.mp3";
import KannukullaNikkira from "./songs/Kannukulla.mp3";
import LungiDance from "./songs/Lungi Dance Chennai Express.mp3";
import MuttaKalaki from "./songs/Mutta.mp3";
import nattukoothu from "./songs/Nattu Koothu.mp3";
import RaavanaMavanda from "./songs/Jana.mp3";
import Singappenney from "./songs/Bigil.mp3";
import SonnaPuriyathu from "./songs/Sonna.mp3";
import Thee from "./songs/Thee Thalapathy.mp3";
import VaaThalaiva from "./songs/Vaa.mp3";

export const assets = {
  bell_icon,
  home_icon,
  like_icon,
  loop_icon,
  mic_icon,
  next_icon,
  play_icon,
  plays_icon,
  prev_icon,
  search_icon,
  shuffle_icon,
  speaker_icon,
  stack_icon,
  zoom_icon,
  plus_icon,
  arrow_icon,
  mini_player_icon,
  volume_icon,
  queue_icon,
  pause_icon,
  arrow_left,
  arrow_right,
  spotify_logo,
  clock_icon,
};

export const albumsData = [
  {
    id: 0,
    name: "Munpani Kaadhal",
    image: munpanikaadhal,
    desc: "Your weekly update of the most played tracks",
    bgColor: "#D10000",
  },
  {
    id: 1,
    name: "10s Romance Tamil",
    image: tensromance,
    desc: "Best Love Songs of 2010s from kollywood",
    bgColor: "#bcc45e",
  },
  {
    id: 2,
    name: "A.R. Rahman",
    image: arrmix,
    desc: "Hits of A.R. Rahman that will kill you",
    bgColor: "#029ed6",
  },
  {
    id: 3,
    name: "Kollywood Chill",
    image: kollychill,
    desc: "Cool tracks from Kollywood music industry",
    bgColor: "#44337a",
  },
  {
    id: 4,
    name: "Purely Kadhal",
    image: purelykaadhal,
    desc: "All the mushy feels from top romantic hits",
    bgColor: "#D10000",
  },
  {
    id: 5,
    name: "Romantic Anirudh",
    image: romanticanirudh,
    desc: "Enjoy the Romantic side of Ani",
    bgColor: "#744210",
  },
  {
    id: 6,
    name: "Hip Hop Tamizha",
    image: hiphopradio,
    desc: "Love and more love from Aadhi",
    bgColor: "#F7567C",
  },
  {
    id: 7,
    name: "Yuvan Hits",
    image: yuvan,
    desc: "Love and more love from Aadhi",
    bgColor: "#4E3822",
  },
];

export const songsData = [
  {
    id: 0,
    name: "Damakku Damakku",
    image: Aadhavan,
    file: DamakkuDamakku,
    desc: "Happy tunes from Suryaa na!!",
    duration: "4:44",
  },
  {
    id: 1,
    name: "God Mode",
    image: Karuppu,
    file: GodMode,
    desc: "Energy Boosting Songs",
    duration: "4:12",
  },
  {
    id: 2,
    name: "Golden Sparrow",
    image: Golden,
    file: GoldenSparrow,
    desc: "Crazy Love from Dhanush",
    duration: "4:17",
  },
  {
    id: 3,
    name: "Illuminati",
    image: Aavesham,
    file: Illuminati,
    desc: "Malayalam Songs are the best",
    duration: "2:28",
  },
  {
    id: 4,
    name: "Kannukulla Nikkira",
    image: Album,
    file: KannukullaNikkira,
    desc: "Sad Love Song",
    duration: "5:04",
  },
  {
    id: 5,
    name: "Lungi Dance",
    image: Chennai,
    file: LungiDance,
    desc: "Dont ever feel down listen this",
    duration: "3:31",
  },
  {
    id: 6,
    name: "Mutta Kalaki",
    image: Youth,
    file: MuttaKalaki,
    desc: "Put a smile on your face with these happy tunes",
    duration: "2:59",
  },
  {
    id: 7,
    name: "Nattu Koothu",
    image: RRR,
    file: nattukoothu,
    desc: "Dance Toones",
    duration: "5:18",
  },
  {
    id: 8,
    name: "Raavana Mavanda",
    image: Jana_Nayagan,
    file: RaavanaMavanda,
    desc: "Pure Goosbumps",
    duration: "1:52",
  },
  {
    id: 9,
    name: "Singappenney",
    image: Bigil,
    file: Singappenney,
    desc: "Women Motivation",
    duration: "5:17",
  },
  {
    id: 10,
    name: "Sonna Puriyathu",
    image: Velayutham,
    file: SonnaPuriyathu,
    desc: "Dance Toones",
    duration: "5:00",
  },
  {
    id: 11,
    name: "Thee",
    image: Vaarisu_Thee,
    file: Thee,
    desc: "Swag Toones",
    duration: "2:55",
  },
  {
    id: 12,
    name: "Vaa Thalaiva",
    image: Vaarisu_Vaa,
    file: VaaThalaiva,
    desc: "Put a smile on your face with these happy tunes",
    duration: "4:47",
  },
];
