export type ThreadComment = {
  id: string;
  user: string;
  text: string;
  likes: number;
};

export type Clip = {
  id: string;
  src: string;
  avatar: string;
  name: string;
  handle: string;
  verified: boolean;
  ago: string;
  region: string;
  ai?: boolean;
  caption: string;
  sticker?: string;
  sound: string;
  likes: number;
  comments: number;
  saves: number;
  shares: number;
  thread: ThreadComment[];
};

export const CLIPS: Clip[] = [
  {
    id: "swan",
    src: "/media/clip-swan.jpg",
    avatar: "/media/ava-marco.jpg",
    name: "Marco Ellison",
    handle: "marcoellison",
    verified: true,
    ago: "3d ago",
    region: "US",
    sticker: "Hold still — the swan only lasts until the first bite",
    caption: "Window light, cold cream, one chance. The little swan for the pastry case…more",
    sound: "original sound - marcoellison",
    likes: 497700,
    comments: 2187,
    saves: 23600,
    shares: 33100,
    thread: [
      { id: "c1", user: "lina.bakes", text: "The neck is unreal. How long does the cream hold?", likes: 842 },
      { id: "c2", user: "noah", text: "I would be too scared to cut it.", likes: 310 },
      { id: "c3", user: "mira", text: "That window light is doing all the work.", likes: 128 },
    ],
  },
  {
    id: "kitten",
    src: "/media/clip-kitten.jpg",
    avatar: "/media/ava-lina.jpg",
    name: "Lina Brooks",
    handle: "linabrooks",
    verified: false,
    ago: "5h ago",
    region: "UK",
    sticker: "He will not blink until the credits",
    caption: "Tiny television, full commitment. He has opinions about the weather report.",
    sound: "original sound - linabrooks",
    likes: 88200,
    comments: 640,
    saves: 4100,
    shares: 1900,
    thread: [
      { id: "c4", user: "marcoellison", text: "The stare is professional.", likes: 90 },
      { id: "c5", user: "noah", text: "What is even on that screen", likes: 44 },
    ],
  },
  {
    id: "noodles",
    src: "/media/clip-noodles.jpg",
    avatar: "/media/ava-noah.jpg",
    name: "Noah Park",
    handle: "noahpark",
    verified: true,
    ago: "1d ago",
    region: "KR",
    caption: "Night market, one wok, too much fire. Noodles up, then straight into the bowl.",
    sound: "original sound - noahpark",
    likes: 1204000,
    comments: 9800,
    saves: 54000,
    shares: 27000,
    thread: [
      { id: "c6", user: "mira", text: "I can hear this video.", likes: 1202 },
      { id: "c7", user: "lina.bakes", text: "The spark on the left is perfect.", likes: 388 },
    ],
  },
  {
    id: "goat",
    src: "/media/clip-goat.jpg",
    avatar: "/media/ava-mira.jpg",
    name: "Mira Solano",
    handle: "mirasolano",
    verified: false,
    ago: "12h ago",
    region: "ES",
    sticker: "He picked the cliff. I just followed.",
    caption: "Golden hour on the ridge. The kid waited until I sat down.",
    sound: "original sound - mirasolano",
    likes: 256000,
    comments: 1430,
    saves: 18200,
    shares: 6400,
    thread: [
      { id: "c8", user: "noah", text: "Those eyes. Frame this.", likes: 210 },
    ],
  },
];

export const FRIEND_CLIPS: Clip[] = [
  {
    id: "friend-gaming",
    src: "/media/clip-goat.jpg",
    avatar: "/media/ava-noah.jpg",
    name: "GAMING WORLD",
    handle: "gamingworld",
    verified: false,
    ago: "1d ago",
    region: "",
    ai: true,
    caption: "Contains AI-generated media",
    sound: "original sound - gamingworld",
    likes: 0,
    comments: 0,
    saves: 0,
    shares: 0,
    thread: [],
  },
  {
    id: "friend-tiny",
    src: "/media/clip-kitten.jpg",
    avatar: "/media/ava-lina.jpg",
    name: "TINY TALK USA",
    handle: "tinytalkus",
    verified: false,
    ago: "11-13",
    region: "",
    caption: "When music, movement, and emotion come together, something beautiful happens.…more",
    sound: "original sound - tinytalkus",
    likes: 122,
    comments: 1,
    saves: 6,
    shares: 35,
    thread: [{ id: "f1", user: "mira", text: "This one.", likes: 2 }],
  },
  {
    id: "friend-comedy",
    src: "/media/clip-noodles.jpg",
    avatar: "/media/ava-mira.jpg",
    name: "Animals Comedy's",
    handle: "animalslol4",
    verified: false,
    ago: "10-01",
    region: "",
    ai: true,
    caption: "this is AI generated Just for entertainment Just for Fun",
    sound: "original sound - animalslol4",
    likes: 5,
    comments: 1,
    saves: 1,
    shares: 0,
    thread: [],
  },
  {
    id: "friend-marco",
    src: "/media/clip-swan.jpg",
    avatar: "/media/ava-marco.jpg",
    name: "Animals Comedy's",
    handle: "animalscomedy",
    verified: false,
    ago: "4d ago",
    region: "",
    caption: "I NEED AN EXPLANATION BECAUSE THERE'S NO WAY THAT JUST HAPPENS…more",
    sound: "original sound",
    likes: 56,
    comments: 0,
    saves: 9,
    shares: 2,
    thread: [],
  },
];

export function formatCount(n: number): string {
  if (n >= 1_000_000) {
    const v = n / 1_000_000;
    return `${v >= 10 ? Math.round(v) : v.toFixed(1).replace(/\.0$/, "")}M`;
  }
  if (n >= 10_000) {
    return `${(n / 1000).toFixed(1).replace(/\.0$/, "")}K`;
  }
  return n.toLocaleString("en-US");
}
