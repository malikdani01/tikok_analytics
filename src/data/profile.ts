import { CLIPS, FRIEND_CLIPS, type Clip } from "@/data/clips";

export type ProfilePost = {
  id: string;
  src: string;
  views: number;
  likes: number;
  comments: number;
  saves: number;
  shares: number;
  caption: string;
  sound: string;
  posted: string;
  pinned?: boolean;
  locked?: boolean;
  repost?: boolean;
  overlay?: string;
  handle: string;
  name: string;
  avatar: string;
};

function fromClip(clip: Clip, extra: Partial<ProfilePost> & Pick<ProfilePost, "views" | "posted">): ProfilePost {
  return {
    id: clip.id,
    src: clip.src,
    likes: clip.likes,
    comments: clip.comments,
    saves: clip.saves,
    shares: clip.shares,
    caption: clip.caption,
    sound: clip.sound,
    handle: clip.handle,
    name: clip.name,
    avatar: clip.avatar,
    ...extra,
  };
}

const ME = {
  name: "FOOTBALL FANS",
  handle: "footballfans0193",
  avatar: "/media/ava-marco.jpg",
};

export const COMEDY = {
  name: "Animals Comedy's",
  handle: "animalslol4",
  avatar: "/media/inbox-devil.jpg",
};

export const ACCOUNT_PRESETS = {
  football: {
    name: ME.name,
    handle: ME.handle,
    bio: "5777",
    note: "Spill the tea",
    avatar: ME.avatar,
    stats: { following: "13", followers: "5,237", likes: "83.6K" },
  },
  comedy: {
    name: COMEDY.name,
    handle: COMEDY.handle,
    bio: "9CwcfzCDWk",
    note: "What's good?",
    avatar: COMEDY.avatar,
    stats: { following: "0", followers: "93", likes: "1,125" },
  },
} as const;

export type AccountId = keyof typeof ACCOUNT_PRESETS;

export const MY_POSTS: ProfilePost[] = [
  fromClip(CLIPS[1]!, {
    ...ME,
    views: 74_900,
    posted: "Aug 4, 2026, 6:12 PM",
    pinned: true,
    id: "pin-hand",
    overlay: "IN MY HAND....",
    caption: "I didn't just fall in love with you; I fell in love with my life when you were here.",
    sound: "original sound - footballfans0193",
  }),
  fromClip(CLIPS[0]!, {
    ...ME,
    views: 1_400_000,
    likes: 11_600,
    comments: 65,
    saves: 736,
    shares: 1_212,
    posted: "Aug 4, 2026, 2:55 AM",
    pinned: true,
    id: "pin-water",
    overlay: "YOU ARE WATER, I CAN'T HOLD YOU,",
    caption: "In a sea of people, my eyes will always search for you. #couplegoals",
    sound: "I Can't Hold You - Eir.M",
  }),
  fromClip(CLIPS[2]!, {
    ...ME,
    views: 14_300,
    posted: "Nov 2, 2026, 9:40 PM",
    pinned: true,
    id: "pin-every",
    overlay: "EVERY SINGLE TIME",
    caption: "EVERY SINGLE TIME. WHY DOES THIS ALWAYS HAPPEN.",
    sound: "original sound - footballfans0193",
  }),
  fromClip(CLIPS[3]!, {
    ...ME,
    views: 13_600,
    posted: "Oct 18, 2026, 4:02 PM",
    id: "bro",
    overlay: "BRO WHAT?!",
    caption: "BRO WHAT?! Ain't no way that just happened.",
    sound: "original sound - footballfans0193",
  }),
  fromClip(CLIPS[2]!, {
    ...ME,
    views: 12_900,
    posted: "Sep 26, 2026, 1:15 PM",
    id: "repost-1",
    repost: true,
    overlay: "Silvana Estrada is a name every Latin music fan should know",
    caption: "A voice that deserves to be heard around the world.",
    sound: "original sound - footballfans0193",
  }),
  fromClip(CLIPS[0]!, {
    ...ME,
    views: 14_300,
    posted: "Oct 9, 2026, 8:20 AM",
    id: "grid-carpet",
    overlay: "A red-carpet moment",
    caption: "A red-carpet moment worth a second look.",
    sound: "original sound - footballfans0193",
  }),
  fromClip(CLIPS[1]!, {
    ...ME,
    views: 5_125,
    posted: "Feb 8, 2026, 11:02 AM",
    id: "lock-1",
    locked: true,
    caption: "Private clip",
    sound: "original sound",
  }),
  fromClip(CLIPS[3]!, {
    ...ME,
    views: 683_300,
    posted: "Dec 31, 2025, 7:44 PM",
    id: "lock-2",
    locked: true,
    caption: "Private clip",
    sound: "original sound",
  }),
  fromClip(CLIPS[2]!, {
    ...ME,
    views: 1_500_000,
    posted: "Feb 8, 2026, 3:11 PM",
    id: "lock-3",
    locked: true,
    caption: "Private clip",
    sound: "original sound",
  }),
];

function comedyPost(clip: Clip, extra: Partial<ProfilePost> & Pick<ProfilePost, "id" | "views" | "posted">): ProfilePost {
  return fromClip(clip, { ...COMEDY, ...extra });
}

export const COMEDY_POSTS: ProfilePost[] = [
  comedyPost(CLIPS[2]!, { id: "c-pin-1", views: 6681, posted: "Oct 9, 2026", pinned: true }),
  comedyPost(CLIPS[0]!, { id: "c-pin-2", views: 8574, likes: 24, comments: 0, saves: 2, shares: 0, posted: "Oct 13, 2026, 9:40 PM", pinned: true, caption: "Contains AI-generated media", sound: "original sound" }),
  comedyPost(CLIPS[1]!, { id: "c-pin-3", views: 8380, posted: "Sep 26, 2026", pinned: true }),
  comedyPost(CLIPS[3]!, { id: "c-4", views: 6642, posted: "Oct 1", overlay: "I NEED AN EXPLANATION" }),
  comedyPost(FRIEND_CLIPS[1] ?? CLIPS[1]!, {
    id: "c-regret",
    views: 21_800,
    posted: "4d ago",
    overlay: "DID THAT REALLY JUST HAPPEN?",
    caption: "DID THAT REALLY JUST HAPPEN? I'm going to need a replay.",
    likes: 52,
    comments: 3,
    saves: 8,
    shares: 1,
  }),
  comedyPost(CLIPS[2]!, { id: "c-6", views: 489, posted: "Sep 2" }),
  comedyPost(FRIEND_CLIPS[0] ?? CLIPS[0]!, { id: "c-7", views: 1105, posted: "Aug 18" }),
  comedyPost(CLIPS[1]!, { id: "c-8", views: 655, posted: "Aug 4" }),
  comedyPost(CLIPS[3]!, { id: "c-9", views: 657, posted: "Jul 22" }),
  comedyPost(FRIEND_CLIPS[2] ?? CLIPS[2]!, {
    id: "c-10",
    views: 7331,
    posted: "Oct 14",
    caption: "this is AI generated Just for entertainment Just for Fun",
  }),
  comedyPost(CLIPS[0]!, { id: "c-11", views: 300, posted: "Jun 3" }),
  comedyPost(CLIPS[2]!, { id: "c-12", views: 227, posted: "May 19" }),
];

export type Creator = {
  name: string;
  handle: string;
  avatar: string;
  bio: string;
  following: string;
  followers: string;
  likes: string;
  posts: ProfilePost[];
};

const CREATORS: Creator[] = [
  {
    name: "please follow account",
    handle: "asim.yt1",
    avatar: "/media/ava-mira.jpg",
    bio: "112k",
    following: "11",
    followers: "161K",
    likes: "1.9M",
    posts: [
      fromClip(CLIPS[3]!, { views: 10_600, posted: "Oct 2", id: "a1" }),
      fromClip(CLIPS[0]!, { views: 57_100, posted: "Sep 12", id: "a2" }),
      fromClip(CLIPS[2]!, { views: 11_800, posted: "Aug 30", id: "a3" }),
      fromClip(CLIPS[1]!, { views: 47_700, posted: "Aug 2", id: "a4" }),
      fromClip(CLIPS[2]!, { views: 60_200, posted: "Jul 19", id: "a5" }),
      fromClip(CLIPS[3]!, { views: 20_600, posted: "Jul 1", id: "a6" }),
    ],
  },
];

export function creatorFor(handle: string, me: { name: string; handle: string; avatar: string; bio: string }): Creator {
  if (handle === "animalslol4") {
    const preset = ACCOUNT_PRESETS.comedy;
    return {
      name: preset.name,
      handle: preset.handle,
      avatar: preset.avatar,
      bio: preset.bio,
      following: preset.stats.following,
      followers: preset.stats.followers,
      likes: preset.stats.likes,
      posts: COMEDY_POSTS,
    };
  }
  if (handle === me.handle || handle === "you" || handle === "footballfans0193") {
    const preset = ACCOUNT_PRESETS.football;
    const mine = handle === me.handle || handle === "you";
    return {
      name: mine ? me.name : preset.name,
      handle: mine ? me.handle : preset.handle,
      avatar: mine ? me.avatar : preset.avatar,
      bio: mine ? me.bio : preset.bio,
      following: preset.stats.following,
      followers: preset.stats.followers,
      likes: preset.stats.likes,
      posts: MY_POSTS,
    };
  }
  const known = CREATORS.find((c) => c.handle === handle);
  if (known) return known;
  const clip = [...CLIPS, ...FRIEND_CLIPS].find((c) => c.handle === handle);
  const posts = (clip ? [clip, ...CLIPS.filter((c) => c.id !== clip.id)] : CLIPS).slice(0, 6).map((c, i) =>
    fromClip(c, { views: [10600, 57100, 11800, 47700, 60200, 20600][i] ?? 1000, posted: c.ago, id: `${handle}-${c.id}` }),
  );
  return {
    name: clip?.name ?? handle,
    handle,
    avatar: clip?.avatar ?? "/media/ava-lina.jpg",
    bio: clip?.region ? clip.region : "New here",
    following: "48",
    followers: "12.4K",
    likes: "860K",
    posts,
  };
}

export function postById(id: string): ProfilePost | undefined {
  return (
    MY_POSTS.find((p) => p.id === id) ??
    COMEDY_POSTS.find((p) => p.id === id) ??
    CREATORS.flatMap((c) => c.posts).find((p) => p.id === id) ??
    [...CLIPS, ...FRIEND_CLIPS]
      .filter((c) => c.id === id)
      .map((c) => fromClip(c, { views: c.likes * 3, posted: c.ago }))[0]
  );
}

export const SOUNDS = [
  { id: "s1", title: "original sound - marcoellison", uses: "18.2K" },
  { id: "s2", title: "original sound - linabrooks", uses: "4,102" },
  { id: "s3", title: "Night market wok", uses: "220K" },
  { id: "s4", title: "Ridge line", uses: "9,440" },
];

export const PLACES = [
  { id: "p-us", name: "United States", posts: "2.1B" },
  { id: "p-pk", name: "Multan", posts: "1.4M" },
  { id: "p-uk", name: "United Kingdom", posts: "640M" },
];

export const SUGGESTED_SEARCHES = ["swan pastry", "cliff goat", "night noodles", "kitten tv", "football fans"];
