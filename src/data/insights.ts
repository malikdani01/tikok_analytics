export type RangeId = "7" | "28" | "60" | "365" | "custom";

export const RANGES: { id: RangeId; label: string }[] = [
  { id: "7", label: "7 days" },
  { id: "28", label: "28 days" },
  { id: "60", label: "60 days" },
  { id: "365", label: "365 days" },
  { id: "custom", label: "Custom" },
];

export type Metric = { label: string; value: string; delta?: string; up?: boolean };

export type OverviewPack = {
  period: string;
  metrics: Metric[];
  series: number[];
  start: string;
  end: string;
  traffic: { label: string; pct: number }[];
  queries: { label: string; pct: number }[];
};

export const OVERVIEW: Record<RangeId, OverviewPack> = {
  "7": {
    period: "Nov 15 - Nov 21",
    start: "Nov 15",
    end: "Nov 21",
    metrics: [
      { label: "Post views", value: "44.6K", delta: "+12.1K (+37.3%)", up: true },
      { label: "Profile views", value: "49", delta: "+9 (+22.5%)", up: true },
      { label: "Likes", value: "376", delta: "-197 (-34.4%)", up: false },
      { label: "Comments", value: "5", delta: "-16 (-76.2%)", up: false },
      { label: "Shares", value: "9", delta: "-11 (-55%)", up: false },
      { label: "Est. rewards", value: "$0.00", delta: "+$0.00" },
    ],
    series: [4, 18, 6, 5, 7, 16, 3],
    traffic: [
      { label: "For You", pct: 80.7 },
      { label: "Search", pct: 17.2 },
      { label: "Personal profile", pct: 1.4 },
      { label: "Following", pct: 0.5 },
      { label: "Sound", pct: 0.2 },
    ],
    queries: [
      { label: "window light pastry", pct: 6.2 },
      { label: "goat ridge", pct: 1.2 },
      { label: "night noodles", pct: 0.9 },
    ],
  },
  "28": {
    period: "Oct 25 - Nov 21",
    start: "Oct 25",
    end: "Nov 21",
    metrics: [
      { label: "Post views", value: "159.2K", delta: "-391.7K (-71.1%)", up: false },
      { label: "Profile views", value: "212", delta: "-2.8K (-93%)", up: false },
      { label: "Likes", value: "1.5K", delta: "-255 (-14.4%)", up: false },
      { label: "Comments", value: "31", delta: "-32 (-50.8%)", up: false },
      { label: "Shares", value: "87", delta: "-248 (-74%)", up: false },
      { label: "Est. rewards", value: "$0.00", delta: "+$0.00" },
    ],
    series: [6, 8, 28, 10, 4, 3, 18, 7, 9, 22, 4, 2],
    traffic: [
      { label: "For You", pct: 80.7 },
      { label: "Search", pct: 17.2 },
      { label: "Personal profile", pct: 0.9 },
      { label: "Following", pct: 0.4 },
      { label: "Sound", pct: 0.1 },
    ],
    queries: [
      { label: "original sound", pct: 4.1 },
      { label: "kitten television", pct: 1.8 },
    ],
  },
  "60": {
    period: "Sep 23 - Nov 21",
    start: "Sep 23",
    end: "Nov 21",
    metrics: [
      { label: "Post views", value: "640K", delta: "+88.2K (+16%)", up: true },
      { label: "Profile views", value: "1,104", delta: "+240 (+27.8%)", up: true },
      { label: "Likes", value: "8.4K", delta: "+1.1K (+15%)", up: true },
      { label: "Comments", value: "210", delta: "-40 (-16%)", up: false },
      { label: "Shares", value: "1.2K", delta: "+90 (+8%)", up: true },
      { label: "Est. rewards", value: "$0.00", delta: "+$0.00" },
    ],
    series: [10, 22, 8, 30, 12, 9, 14, 40, 11, 7, 16, 6],
    traffic: [
      { label: "For You", pct: 86.6 },
      { label: "Search", pct: 12.3 },
      { label: "Personal profile", pct: 0.9 },
    ],
    queries: [{ label: "ridge golden hour", pct: 2.4 }],
  },
  "365": {
    period: "Nov 22, 2025 - Nov 21, 2026",
    start: "Nov 22, 2025",
    end: "Nov 21, 2026",
    metrics: [
      { label: "Post views", value: "12.8M", delta: "" },
      { label: "Profile views", value: "28.7K", delta: "" },
      { label: "Likes", value: "82.7K", delta: "" },
      { label: "Comments", value: "1.6K", delta: "" },
      { label: "Shares", value: "3.5K", delta: "" },
      { label: "Est. rewards", value: "-", delta: "" },
    ],
    series: [4, 8, 40, 6, 5, 22, 7, 6, 5, 8, 12, 9, 4, 3, 6],
    traffic: [
      { label: "For You", pct: 86.6 },
      { label: "Search", pct: 12.3 },
      { label: "Personal profile", pct: 0.9 },
      { label: "Following", pct: 0.2 },
    ],
    queries: [
      { label: "pastry swan", pct: 3.3 },
      { label: "market noodles", pct: 1.1 },
    ],
  },
  custom: {
    period: "Custom range",
    start: "Start",
    end: "End",
    metrics: [
      { label: "Post views", value: "44.6K", delta: "+12.1K (+37.3%)", up: true },
      { label: "Profile views", value: "49", delta: "+9 (+22.5%)", up: true },
      { label: "Likes", value: "376", delta: "-197 (-34.4%)", up: false },
      { label: "Comments", value: "5", delta: "-16 (-76.2%)", up: false },
      { label: "Shares", value: "9", delta: "-11 (-55%)", up: false },
      { label: "Est. rewards", value: "$0.00", delta: "+$0.00" },
    ],
    series: [4, 18, 6, 5, 7, 16, 3],
    traffic: [
      { label: "For You", pct: 80.7 },
      { label: "Search", pct: 17.2 },
    ],
    queries: [],
  },
};

export const TOP_POSTS = {
  views: [
    { title: "Window light, cold cream, one chance.", meta: "532K views in the last 60 days", when: "Posted on Aug 4", src: "/media/clip-swan.jpg" },
    { title: "Night market, one wok, too much fire.", meta: "14K views in the last 60 days", when: "3w ago", src: "/media/clip-noodles.jpg" },
    { title: "Tiny television, full commitment.", meta: "14K views in the last 60 days", when: "1w ago", src: "/media/clip-kitten.jpg" },
    { title: "Golden hour on the ridge.", meta: "14K views in the last 60 days", when: "5d ago", src: "/media/clip-goat.jpg" },
    { title: "The kid waited until I sat down.", meta: "13K views in the last 60 days", when: "5d ago", src: "/media/clip-goat.jpg" },
    { title: "He will not blink until the credits.", meta: "12K views in the last 60 days", when: "1w ago", src: "/media/clip-kitten.jpg" },
  ],
  viewers: [
    { title: "Night market, one wok, too much fire.", meta: "1.5M new viewers in the last 365 days", when: "Posted on Feb 8", src: "/media/clip-noodles.jpg" },
    { title: "Window light, cold cream, one chance.", meta: "1.3M new viewers in the last 365 days", when: "Posted on Dec 9, 2025", src: "/media/clip-swan.jpg" },
    { title: "Golden hour on the ridge.", meta: "1.2M new viewers in the last 365 days", when: "Posted on Dec 31, 2025", src: "/media/clip-goat.jpg" },
    { title: "Tiny television, full commitment.", meta: "1.2M new viewers in the last 365 days", when: "Posted on Aug 4", src: "/media/clip-kitten.jpg" },
  ],
  likes: [
    { title: "Night market, one wok, too much fire.", meta: "17K likes in the last 365 days", when: "Posted on Dec 9, 2025", src: "/media/clip-noodles.jpg" },
    { title: "Window light, cold cream, one chance.", meta: "11K likes in the last 365 days", when: "Posted on Aug 4", src: "/media/clip-swan.jpg" },
    { title: "Golden hour on the ridge.", meta: "6,737 likes in the last 365 days", when: "Posted on Feb 3", src: "/media/clip-goat.jpg" },
    { title: "Tiny television, full commitment.", meta: "5,176 likes in the last 365 days", when: "Posted on Aug 4", src: "/media/clip-kitten.jpg" },
  ],
  follows: [
    { title: "Window light, cold cream, one chance.", meta: "1 new follower in the last 7 days", when: "Posted on Aug 4", src: "/media/clip-swan.jpg" },
  ],
};

export const LOCATIONS = [
  { label: "United States", pct: 43.1 },
  { label: "Pakistan", pct: 6.3 },
  { label: "United Kingdom", pct: 4.8 },
  { label: "Egypt", pct: 3.7 },
  { label: "Nepal", pct: 3.5 },
];

export const AGES = [
  { label: "18 - 24", pct: 9.4 },
  { label: "25 - 34", pct: 21.8 },
  { label: "35 - 44", pct: 22.7 },
  { label: "45 - 54", pct: 21.3 },
  { label: "55+", pct: 24.8 },
];

export const HOURS = [8, 12, 18, 22, 28, 36, 48, 70, 90, 110, 130, 150, 170, 190, 210, 240, 180, 120, 80, 40, 24, 16, 12, 10];

export const TOPICS = [
  { title: "Ridge light premieres at dusk", views: "218.5M" },
  { title: "Night market sunrise service", views: "207M" },
  { title: "Pastry case, one swan left", views: "200.2M" },
  { title: "Harbor honors a long season", views: "177.7M" },
  { title: "A quiet lead, a louder chorus", views: "168.7M" },
  { title: "Derby night, two cities", views: "144.4M" },
  { title: "Screen test in a cold room", views: "135.3M" },
  { title: "Street dance, one pink light", views: "129.4M" },
  { title: "Tour bus, best street yet", views: "126.1M" },
  { title: "Dawn launch over the water", views: "119.2M" },
];

/** Video-analysis ages (per-post), not the account analytics ages. */
export const VIDEO_AGES = [
  { label: "18 - 24", pct: 10 },
  { label: "25 - 34", pct: 23 },
  { label: "35 - 44", pct: 24 },
  { label: "45 - 54", pct: 25 },
  { label: "55+", pct: 18 },
];

export const COMEDY_VIDEO_LOCATIONS = [
  { label: "United States", pct: 60.1 },
  { label: "Russia", pct: 6.8 },
  { label: "Myanmar (Burma)", pct: 2.3 },
  { label: "Pakistan", pct: 2.2 },
];

export const COMEDY_LOCATIONS = [
  { label: "United States", pct: 74.8 },
  { label: "Pakistan", pct: 3.2 },
  { label: "Mexico", pct: 2.3 },
  { label: "Russia", pct: 2.2 },
  { label: "Guatemala", pct: 2.1 },
];

export const COMEDY_AGES = [
  { label: "18 - 24", pct: 5.9 },
  { label: "25 - 34", pct: 20.2 },
  { label: "35 - 44", pct: 22.9 },
  { label: "45 - 54", pct: 25.8 },
  { label: "55+", pct: 25.2 },
];

/** Friday 3pm is the highlighted bar. */
export const COMEDY_HOURS = [12, 18, 28, 40, 55, 70, 88, 110, 130, 150, 168, 190, 210, 230, 248, 296, 180, 120, 70, 40, 28, 18, 14, 10];

export const COMEDY_OVERVIEW: Record<RangeId, OverviewPack> = {
  "7": {
    period: "Nov 14 - Nov 20",
    start: "Nov 14",
    end: "Nov 20",
    metrics: [
      { label: "Post views", value: "24.8K", delta: "+2.47K (+49462%)", up: true },
      { label: "Profile views", value: "14", delta: "+12 (+600%)", up: true },
      { label: "Likes", value: "29", delta: "+25 (+625%)", up: true },
      { label: "Comments", value: "5", delta: "+5", up: true },
      { label: "Shares", value: "9", delta: "+9", up: true },
      { label: "Est. rewards", value: "$0.00", delta: "+$0.00" },
    ],
    series: [1, 1.2, 1.4, 2.2, 16, 10.5, 2],
    traffic: [
      { label: "For You", pct: 99.8 },
      { label: "Personal profile", pct: 0.2 },
    ],
    queries: [],
  },
  "28": {
    period: "Oct 25 - Nov 21",
    start: "Oct 25",
    end: "Nov 21",
    metrics: [
      { label: "Post views", value: "25.5K", delta: "-110.4K (-81.2%)", up: false },
      { label: "Profile views", value: "20", delta: "-85 (-81%)", up: false },
      { label: "Likes", value: "37", delta: "-709 (-95%)", up: false },
      { label: "Comments", value: "5", delta: "-47 (-90.4%)", up: false },
      { label: "Shares", value: "9", delta: "-35 (-79.5%)", up: false },
      { label: "Est. rewards", value: "$0.00", delta: "+$0.00" },
    ],
    series: [1, 1, 1, 1, 1, 1, 1.2, 1, 1, 1.4, 16, 2],
    traffic: [
      { label: "For You", pct: 99.3 },
      { label: "Following", pct: 0.5 },
    ],
    queries: [],
  },
  "60": {
    period: "Sep 23 - Nov 21",
    start: "Sep 23",
    end: "Nov 21",
    metrics: [
      { label: "Post views", value: "—", delta: "" },
      { label: "Profile views", value: "—", delta: "" },
      { label: "Likes", value: "874", delta: "+697 (+393.8%)", up: true },
      { label: "Comments", value: "70", delta: "+55 (+366.7%)", up: true },
      { label: "Shares", value: "53", delta: "+8 (+17.8%)", up: true },
      { label: "Est. rewards", value: "$0.00", delta: "+$0.00" },
    ],
    series: [6, 14, 3, 16, 2, 9, 15, 4, 2, 1, 1, 14],
    traffic: [
      { label: "For You", pct: 99.5 },
      { label: "Personal profile", pct: 0.4 },
      { label: "Following", pct: 0.1 },
      { label: "Search", pct: 0 },
      { label: "Sound", pct: 0 },
    ],
    queries: [],
  },
  "365": {
    period: "Nov 22, 2025 - Nov 21, 2026",
    start: "Nov 22, 2025",
    end: "Nov 21, 2026",
    metrics: [
      { label: "Post views", value: "—", delta: "" },
      { label: "Profile views", value: "—", delta: "" },
      { label: "Likes", value: "—", delta: "" },
      { label: "Comments", value: "—", delta: "" },
      { label: "Shares", value: "—", delta: "" },
      { label: "Est. rewards", value: "$0.00", delta: "+$0.00" },
    ],
    series: [1, 1, 1, 1, 2, 1, 1, 3, 8, 14, 6, 2],
    traffic: [
      { label: "For You", pct: 99.5 },
      { label: "Personal profile", pct: 0.4 },
    ],
    queries: [],
  },
  custom: {
    period: "Nov 14 - Nov 20",
    start: "Nov 14",
    end: "Nov 20",
    metrics: [
      { label: "Post views", value: "24.8K", delta: "+2.47K (+49462%)", up: true },
      { label: "Profile views", value: "14", delta: "+12 (+600%)", up: true },
      { label: "Likes", value: "29", delta: "+25 (+625%)", up: true },
      { label: "Comments", value: "5", delta: "+5", up: true },
      { label: "Shares", value: "9", delta: "+9", up: true },
      { label: "Est. rewards", value: "$0.00", delta: "+$0.00" },
    ],
    series: [1, 1.2, 1.4, 2.2, 16, 10.5, 2],
    traffic: [
      { label: "For You", pct: 99.8 },
      { label: "Personal profile", pct: 0.2 },
    ],
    queries: [],
  },
};

const comedyThumb = ["/media/clip-noodles.jpg", "/media/clip-goat.jpg", "/media/clip-kitten.jpg", "/media/clip-swan.jpg", "/media/inbox-dog.jpg"];

export const COMEDY_TOP_POSTS = {
  views: [
    { title: "DID THAT REALLY JUST HAPPEN?", meta: "21K views in the last 365 days", when: "5d ago", src: comedyThumb[0]! },
    { title: "Morning on the ridge, nobody blinking", meta: "9,666 views in the last 365 days", when: "Posted on Oct 9", src: comedyThumb[1]! },
    { title: "The stare outlasted the credits", meta: "8,735 views in the last 365 days", when: "Posted on Sep 26", src: comedyThumb[2]! },
    { title: "Contains AI-generated media", meta: "8,574 views in the last 365 days", when: "Posted on Oct 13", src: comedyThumb[3]! },
    { title: "One more lap around the yard", meta: "8,380 views in the last 365 days", when: "Posted on Sep 26", src: comedyThumb[4]! },
  ],
  viewers: [
    { title: "DID THAT REALLY JUST HAPPEN?", meta: "Ranked from posts on this account", when: "5d ago", src: comedyThumb[0]! },
    { title: "Morning on the ridge, nobody blinking", meta: "Ranked from posts on this account", when: "Posted on Oct 9", src: comedyThumb[1]! },
  ],
  likes: [
    { title: "DID THAT REALLY JUST HAPPEN?", meta: "52 likes on this post", when: "5d ago", src: comedyThumb[0]! },
    { title: "Contains AI-generated media", meta: "Ranked from posts on this account", when: "Posted on Oct 13", src: comedyThumb[3]! },
  ],
  follows: [
    { title: "DID THAT REALLY JUST HAPPEN?", meta: "3 new followers from this post", when: "5d ago", src: comedyThumb[0]! },
  ],
};

export const COMEDY_VIEWERS: Partial<Record<RangeId, { total: string; fresh: string; totalDelta?: string; freshDelta?: string; up?: boolean; male: number; female: number; other: number }>> = {
  "7": { total: "17.6K", fresh: "16.9K", totalDelta: "+17.6K (+92489.5%)", freshDelta: "+16.9K (>999%)", up: true, male: 89, female: 9, other: 2 },
  "365": { total: "165K", fresh: "132.2K", male: 85, female: 12, other: 3 },
};
