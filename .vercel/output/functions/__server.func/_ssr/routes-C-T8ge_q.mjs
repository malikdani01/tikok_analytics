import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as Send, t as X } from "../_libs/lucide-react.mjs";
import { n as create, t as useShallow } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-C-T8ge_q.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var CLIPS = [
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
			{
				id: "c1",
				user: "lina.bakes",
				text: "The neck is unreal. How long does the cream hold?",
				likes: 842
			},
			{
				id: "c2",
				user: "noah",
				text: "I would be too scared to cut it.",
				likes: 310
			},
			{
				id: "c3",
				user: "mira",
				text: "That window light is doing all the work.",
				likes: 128
			}
		]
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
		thread: [{
			id: "c4",
			user: "marcoellison",
			text: "The stare is professional.",
			likes: 90
		}, {
			id: "c5",
			user: "noah",
			text: "What is even on that screen",
			likes: 44
		}]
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
		likes: 1204e3,
		comments: 9800,
		saves: 54e3,
		shares: 27e3,
		thread: [{
			id: "c6",
			user: "mira",
			text: "I can hear this video.",
			likes: 1202
		}, {
			id: "c7",
			user: "lina.bakes",
			text: "The spark on the left is perfect.",
			likes: 388
		}]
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
		likes: 256e3,
		comments: 1430,
		saves: 18200,
		shares: 6400,
		thread: [{
			id: "c8",
			user: "noah",
			text: "Those eyes. Frame this.",
			likes: 210
		}]
	}
];
var FRIEND_CLIPS = [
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
		thread: []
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
		thread: [{
			id: "f1",
			user: "mira",
			text: "This one.",
			likes: 2
		}]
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
		thread: []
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
		thread: []
	}
];
function formatCount(n) {
	if (n >= 1e6) {
		const v = n / 1e6;
		return `${v >= 10 ? Math.round(v) : v.toFixed(1).replace(/\.0$/, "")}M`;
	}
	if (n >= 1e4) return `${(n / 1e3).toFixed(1).replace(/\.0$/, "")}K`;
	return n.toLocaleString("en-US");
}
function fromClip(clip, extra) {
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
		...extra
	};
}
var ME = {
	name: "FOOTBALL FANS",
	handle: "footballfans0193",
	avatar: "/media/ava-marco.jpg"
};
var COMEDY = {
	name: "Animals Comedy's",
	handle: "animalslol4",
	avatar: "/media/inbox-devil.jpg"
};
var ACCOUNT_PRESETS = {
	football: {
		name: ME.name,
		handle: ME.handle,
		bio: "5777",
		note: "Spill the tea",
		avatar: ME.avatar,
		stats: {
			following: "13",
			followers: "5,237",
			likes: "83.6K"
		}
	},
	comedy: {
		name: COMEDY.name,
		handle: COMEDY.handle,
		bio: "9CwcfzCDWk",
		note: "What's good?",
		avatar: COMEDY.avatar,
		stats: {
			following: "0",
			followers: "93",
			likes: "1,125"
		}
	}
};
var MY_POSTS = [
	fromClip(CLIPS[1], {
		...ME,
		views: 74900,
		posted: "Aug 4, 2026, 6:12 PM",
		pinned: true,
		id: "pin-hand",
		overlay: "IN MY HAND....",
		caption: "I didn't just fall in love with you; I fell in love with my life when you were here.",
		sound: "original sound - footballfans0193"
	}),
	fromClip(CLIPS[0], {
		...ME,
		views: 14e5,
		likes: 11600,
		comments: 65,
		saves: 736,
		shares: 1212,
		posted: "Aug 4, 2026, 2:55 AM",
		pinned: true,
		id: "pin-water",
		overlay: "YOU ARE WATER, I CAN'T HOLD YOU,",
		caption: "In a sea of people, my eyes will always search for you. #couplegoals",
		sound: "I Can't Hold You - Eir.M"
	}),
	fromClip(CLIPS[2], {
		...ME,
		views: 14300,
		posted: "Nov 2, 2026, 9:40 PM",
		pinned: true,
		id: "pin-every",
		overlay: "EVERY SINGLE TIME",
		caption: "EVERY SINGLE TIME. WHY DOES THIS ALWAYS HAPPEN.",
		sound: "original sound - footballfans0193"
	}),
	fromClip(CLIPS[3], {
		...ME,
		views: 13600,
		posted: "Oct 18, 2026, 4:02 PM",
		id: "bro",
		overlay: "BRO WHAT?!",
		caption: "BRO WHAT?! Ain't no way that just happened.",
		sound: "original sound - footballfans0193"
	}),
	fromClip(CLIPS[2], {
		...ME,
		views: 12900,
		posted: "Sep 26, 2026, 1:15 PM",
		id: "repost-1",
		repost: true,
		overlay: "Silvana Estrada is a name every Latin music fan should know",
		caption: "A voice that deserves to be heard around the world.",
		sound: "original sound - footballfans0193"
	}),
	fromClip(CLIPS[0], {
		...ME,
		views: 14300,
		posted: "Oct 9, 2026, 8:20 AM",
		id: "grid-carpet",
		overlay: "A red-carpet moment",
		caption: "A red-carpet moment worth a second look.",
		sound: "original sound - footballfans0193"
	}),
	fromClip(CLIPS[1], {
		...ME,
		views: 5125,
		posted: "Feb 8, 2026, 11:02 AM",
		id: "lock-1",
		locked: true,
		caption: "Private clip",
		sound: "original sound"
	}),
	fromClip(CLIPS[3], {
		...ME,
		views: 683300,
		posted: "Dec 31, 2025, 7:44 PM",
		id: "lock-2",
		locked: true,
		caption: "Private clip",
		sound: "original sound"
	}),
	fromClip(CLIPS[2], {
		...ME,
		views: 15e5,
		posted: "Feb 8, 2026, 3:11 PM",
		id: "lock-3",
		locked: true,
		caption: "Private clip",
		sound: "original sound"
	})
];
function comedyPost(clip, extra) {
	return fromClip(clip, {
		...COMEDY,
		...extra
	});
}
var COMEDY_POSTS = [
	comedyPost(CLIPS[2], {
		id: "c-pin-1",
		views: 6681,
		posted: "Oct 9, 2026",
		pinned: true
	}),
	comedyPost(CLIPS[0], {
		id: "c-pin-2",
		views: 8574,
		likes: 24,
		comments: 0,
		saves: 2,
		shares: 0,
		posted: "Oct 13, 2026, 9:40 PM",
		pinned: true,
		caption: "Contains AI-generated media",
		sound: "original sound"
	}),
	comedyPost(CLIPS[1], {
		id: "c-pin-3",
		views: 8380,
		posted: "Sep 26, 2026",
		pinned: true
	}),
	comedyPost(CLIPS[3], {
		id: "c-4",
		views: 6642,
		posted: "Oct 1",
		overlay: "I NEED AN EXPLANATION"
	}),
	comedyPost(FRIEND_CLIPS[1] ?? CLIPS[1], {
		id: "c-regret",
		views: 21800,
		posted: "4d ago",
		overlay: "DID THAT REALLY JUST HAPPEN?",
		caption: "DID THAT REALLY JUST HAPPEN? I'm going to need a replay.",
		likes: 52,
		comments: 3,
		saves: 8,
		shares: 1
	}),
	comedyPost(CLIPS[2], {
		id: "c-6",
		views: 489,
		posted: "Sep 2"
	}),
	comedyPost(FRIEND_CLIPS[0] ?? CLIPS[0], {
		id: "c-7",
		views: 1105,
		posted: "Aug 18"
	}),
	comedyPost(CLIPS[1], {
		id: "c-8",
		views: 655,
		posted: "Aug 4"
	}),
	comedyPost(CLIPS[3], {
		id: "c-9",
		views: 657,
		posted: "Jul 22"
	}),
	comedyPost(FRIEND_CLIPS[2] ?? CLIPS[2], {
		id: "c-10",
		views: 7331,
		posted: "Oct 14",
		caption: "this is AI generated Just for entertainment Just for Fun"
	}),
	comedyPost(CLIPS[0], {
		id: "c-11",
		views: 300,
		posted: "Jun 3"
	}),
	comedyPost(CLIPS[2], {
		id: "c-12",
		views: 227,
		posted: "May 19"
	})
];
var CREATORS = [{
	name: "please follow account",
	handle: "asim.yt1",
	avatar: "/media/ava-mira.jpg",
	bio: "112k",
	following: "11",
	followers: "161K",
	likes: "1.9M",
	posts: [
		fromClip(CLIPS[3], {
			views: 10600,
			posted: "Oct 2",
			id: "a1"
		}),
		fromClip(CLIPS[0], {
			views: 57100,
			posted: "Sep 12",
			id: "a2"
		}),
		fromClip(CLIPS[2], {
			views: 11800,
			posted: "Aug 30",
			id: "a3"
		}),
		fromClip(CLIPS[1], {
			views: 47700,
			posted: "Aug 2",
			id: "a4"
		}),
		fromClip(CLIPS[2], {
			views: 60200,
			posted: "Jul 19",
			id: "a5"
		}),
		fromClip(CLIPS[3], {
			views: 20600,
			posted: "Jul 1",
			id: "a6"
		})
	]
}];
function creatorFor(handle, me) {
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
			posts: COMEDY_POSTS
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
			posts: MY_POSTS
		};
	}
	const known = CREATORS.find((c) => c.handle === handle);
	if (known) return known;
	const clip = [...CLIPS, ...FRIEND_CLIPS].find((c) => c.handle === handle);
	const posts = (clip ? [clip, ...CLIPS.filter((c) => c.id !== clip.id)] : CLIPS).slice(0, 6).map((c, i) => fromClip(c, {
		views: [
			10600,
			57100,
			11800,
			47700,
			60200,
			20600
		][i] ?? 1e3,
		posted: c.ago,
		id: `${handle}-${c.id}`
	}));
	return {
		name: clip?.name ?? handle,
		handle,
		avatar: clip?.avatar ?? "/media/ava-lina.jpg",
		bio: clip?.region ? clip.region : "New here",
		following: "48",
		followers: "12.4K",
		likes: "860K",
		posts
	};
}
function postById(id) {
	return MY_POSTS.find((p) => p.id === id) ?? COMEDY_POSTS.find((p) => p.id === id) ?? CREATORS.flatMap((c) => c.posts).find((p) => p.id === id) ?? [...CLIPS, ...FRIEND_CLIPS].filter((c) => c.id === id).map((c) => fromClip(c, {
		views: c.likes * 3,
		posted: c.ago
	}))[0];
}
var SOUNDS = [
	{
		id: "s1",
		title: "original sound - marcoellison",
		uses: "18.2K"
	},
	{
		id: "s2",
		title: "original sound - linabrooks",
		uses: "4,102"
	},
	{
		id: "s3",
		title: "Night market wok",
		uses: "220K"
	},
	{
		id: "s4",
		title: "Ridge line",
		uses: "9,440"
	}
];
var PLACES = [
	{
		id: "p-us",
		name: "United States",
		posts: "2.1B"
	},
	{
		id: "p-pk",
		name: "Multan",
		posts: "1.4M"
	},
	{
		id: "p-uk",
		name: "United Kingdom",
		posts: "640M"
	}
];
var SUGGESTED_SEARCHES = [
	"swan pastry",
	"cliff goat",
	"night noodles",
	"kitten tv",
	"football fans"
];
var useFeed = create((set) => ({
	likes: {},
	saves: {},
	follows: {},
	blocked: {},
	likeCounts: {},
	saveCounts: {},
	commentCounts: {},
	uploads: [],
	muted: false,
	privateAccount: false,
	name: ACCOUNT_PRESETS.football.name,
	handle: ACCOUNT_PRESETS.football.handle,
	bio: ACCOUNT_PRESETS.football.bio,
	note: ACCOUNT_PRESETS.football.note,
	avatar: ACCOUNT_PRESETS.football.avatar,
	link: "",
	stats: { ...ACCOUNT_PRESETS.football.stats },
	toggleLike: (id, base) => set((s) => {
		const on = !s.likes[id];
		const current = s.likeCounts[id] ?? base;
		return {
			likes: {
				...s.likes,
				[id]: on
			},
			likeCounts: {
				...s.likeCounts,
				[id]: Math.max(0, current + (on ? 1 : -1))
			}
		};
	}),
	toggleSave: (id, base) => set((s) => {
		const on = !s.saves[id];
		const current = s.saveCounts[id] ?? base;
		return {
			saves: {
				...s.saves,
				[id]: on
			},
			saveCounts: {
				...s.saveCounts,
				[id]: Math.max(0, current + (on ? 1 : -1))
			}
		};
	}),
	toggleFollow: (handle) => set((s) => ({ follows: {
		...s.follows,
		[handle]: !s.follows[handle]
	} })),
	bumpComments: (id, base) => set((s) => ({ commentCounts: {
		...s.commentCounts,
		[id]: (s.commentCounts[id] ?? base) + 1
	} })),
	block: (handle) => set((s) => ({ blocked: {
		...s.blocked,
		[handle]: true
	} })),
	addUpload: (clip) => set((s) => ({ uploads: [clip, ...s.uploads] })),
	toggleMuted: () => set((s) => ({ muted: !s.muted })),
	togglePrivate: () => set((s) => ({ privateAccount: !s.privateAccount })),
	updateProfile: (patch) => set(patch),
	switchAccount: (id) => {
		const preset = ACCOUNT_PRESETS[id];
		set({
			name: preset.name,
			handle: preset.handle,
			bio: preset.bio,
			note: preset.note,
			avatar: preset.avatar,
			link: "",
			stats: { ...preset.stats }
		});
	}
}));
var comment_icon_default = "/assets/comment-icon-C0MhvFZW.png";
function Svg({ className, children, viewBox = "0 0 24 24" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		viewBox,
		className,
		"aria-hidden": "true",
		children
	});
}
function HomeIcon({ className, filled = true }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Svg, {
		className,
		viewBox: "0 0 48 48",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: filled ? "currentColor" : "none",
			stroke: filled ? "none" : "currentColor",
			strokeWidth: filled ? 0 : 3,
			strokeLinejoin: "round",
			fillRule: "evenodd",
			d: "M24 4.2c-.7 0-1.35.28-1.82.78L6.2 19.2c-.75.7-1.2 1.7-1.2 2.72V38.6c0 3.4 2.75 6.15 6.15 6.15h25.7c3.4 0 6.15-2.75 6.15-6.15V21.92c0-1.02-.45-2.02-1.2-2.72L25.82 5c-.47-.5-1.12-.78-1.82-.78ZM20.4 28.8c0-1.05.85-1.9 1.9-1.9h3.4c1.05 0 1.9.85 1.9 1.9V44.75h-7.2V28.8Z"
		})
	});
}
function FriendsIcon({ className, filled = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Svg, {
		className,
		viewBox: "4 10 82 68",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
			fill: filled ? "currentColor" : "none",
			stroke: filled ? "none" : "currentColor",
			strokeLinecap: "round",
			strokeLinejoin: "round",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "34.5",
					cy: "25.5",
					r: "10.2",
					strokeWidth: "5.1"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M9.8 66.8C10.7 53.1 18.9 44.5 34.5 44.5 50.2 44.5 58.1 53.1 59.2 66.8 59.4 70.2 57.1 72.2 53.7 72.5 42.2 73.7 26.4 73.7 15.1 72.5 11.8 72.2 9.5 70.2 9.8 66.8Z",
					strokeWidth: "5.1"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "62.2",
					cy: "29.1",
					r: "8.3",
					strokeWidth: "5.1"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M62.3 47.5C73.2 47.7 80.1 55.3 81.1 66.4 81.4 69.7 79.4 71.8 76.1 72.2 72.8 72.6 69.2 72.7 66.1 72.5",
					strokeWidth: "5.1"
				})
			]
		})
	});
}
function InboxIcon({ className, filled = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Svg, {
		className,
		viewBox: "0 0 48 48",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M14.2 6.2H34.1C39.1 6.2 42.2 9.4 42.2 14.1V25.7C42.2 30.4 39.1 33.5 34.1 33.5H25L14 41.5V33.4C8.9 33 5.8 30 5.8 25.4V14.2C5.8 9.3 9 6.2 14.2 6.2Z",
			fill: filled ? "currentColor" : "none",
			stroke: filled ? "none" : "currentColor",
			strokeWidth: "3.6",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M17.2 20H30.8",
			fill: "none",
			stroke: filled ? "#0c1110" : "currentColor",
			strokeWidth: "3.5",
			strokeLinecap: "round"
		})]
	});
}
function ProfileIcon({ className, filled = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Svg, {
		className,
		viewBox: "0 0 48 48",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
			fill: filled ? "currentColor" : "none",
			stroke: filled ? "none" : "currentColor",
			strokeWidth: "3.6",
			strokeLinecap: "round",
			strokeLinejoin: "round",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "24",
				cy: "13.2",
				r: "8.15"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M7.4 39.8C8.4 31.2 14.2 27.2 24 27.2s15.6 4 16.6 12.6c.2 1.7-1.1 3.5-3.2 4.2-3.6 1.2-8.2 1.8-13.4 1.8s-9.8-.6-13.4-1.8c-2.1-.7-3.4-2.5-3.2-4.2Z" })]
		})
	});
}
function HeartIcon({ className, filled }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Svg, {
		className,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M12 20.55c-.4-.3-7.55-5.45-7.55-10.4C4.45 7.2 6.6 5.05 9.2 5.05c1.35 0 2.5.6 3.2 1.65.7-1.05 1.85-1.65 3.2-1.65 2.6 0 4.75 2.15 4.75 5.1 0 4.95-7.15 10.1-7.55 10.4Z",
			fill: filled ? "currentColor" : "none",
			stroke: "currentColor",
			strokeWidth: filled ? 0 : 2.05,
			strokeLinejoin: "round"
		})
	});
}
function CommentIcon({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: comment_icon_default,
		alt: "",
		draggable: false,
		className
	});
}
function SaveIcon({ className, filled = true }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Svg, {
		className,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M6.15 2.9h11.7c.72 0 1.25.55 1.25 1.25v17.1l-7.1-3.9-7.1 3.9V4.15c0-.7.53-1.25 1.25-1.25Z",
			fill: filled ? "currentColor" : "none",
			stroke: "currentColor",
			strokeWidth: filled ? 0 : 1.8,
			strokeLinejoin: "round"
		})
	});
}
function ShareIcon({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Svg, {
		className,
		viewBox: "0 0 48 48",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "currentColor",
			d: "M5.2 29C6.4 22.5 11.1 17.6 18 16 20 15.5 22 15.2 24 15.2V7.7c0-2.7 3.1-3.9 5-2L43 19.1c1.7 1.7 1.7 3.9 0 5.6L29 38.2c-1.9 1.9-5 .6-5-2v-6.4c-6.8 0-12.4 3.2-16.5 8.8-1.5 2-3.8.6-3.3-1.7Z"
		})
	});
}
function SearchIcon({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Svg, {
		className,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "10.6",
			cy: "10.6",
			r: "6",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "2"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M15.2 15.2 20.2 20.2",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "2",
			strokeLinecap: "round"
		})]
	});
}
function CreateIcon({ className, filled = true }) {
	if (!filled) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Svg, {
		className,
		viewBox: "0 0 112 68",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "8",
				y: "10",
				width: "80",
				height: "48",
				rx: "16",
				fill: "none",
				stroke: "#25F4EE",
				strokeWidth: "5"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "24",
				y: "10",
				width: "80",
				height: "48",
				rx: "16",
				fill: "none",
				stroke: "#FE2C55",
				strokeWidth: "5"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M56 24v20M46 34h20",
				fill: "none",
				stroke: "#fff",
				strokeWidth: "5",
				strokeLinecap: "round"
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Svg, {
		className,
		viewBox: "0 0 112 68",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "4",
				y: "8",
				width: "88",
				height: "52",
				rx: "18",
				fill: "#25F4EE"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "20",
				y: "8",
				width: "88",
				height: "52",
				rx: "18",
				fill: "#FE2C55"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "12",
				y: "8",
				width: "88",
				height: "52",
				rx: "18",
				fill: "#FFFFFF"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M56 24v20M46 34h20",
				fill: "none",
				stroke: "#111111",
				strokeWidth: "6.2",
				strokeLinecap: "square"
			})
		]
	});
}
function PlayIcon({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Svg, {
		className,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "currentColor",
			d: "M8.2 4.7v14.6c0 .75.82 1.2 1.45.8l10.4-7.3a.95.95 0 0 0 0-1.6L9.65 3.9c-.63-.4-1.45.05-1.45.8Z"
		})
	});
}
function PlaylistIcon({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Svg, {
		className,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "3",
			y: "5",
			width: "12",
			height: "14",
			rx: "2",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.6"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M17 8.5 21 7v9.2a2 2 0 1 1-1.4-1.9V9.2",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.6",
			strokeLinecap: "round"
		})]
	});
}
function ChevronIcon({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Svg, {
		className,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "m9 6 6 6-6 6",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.8",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		})
	});
}
function PostsTabIcon({ className, caret = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 32 24",
		className,
		"aria-hidden": "true",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.7",
			strokeLinejoin: "round",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "1.2",
					y: "2.2",
					width: "6.2",
					height: "8.2",
					rx: "1"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "9.2",
					y: "2.2",
					width: "6.2",
					height: "8.2",
					rx: "1"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "17.2",
					y: "2.2",
					width: "6.2",
					height: "8.2",
					rx: "1"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "1.2",
					y: "12.6",
					width: "6.2",
					height: "8.2",
					rx: "1"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "9.2",
					y: "12.6",
					width: "6.2",
					height: "8.2",
					rx: "1"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "17.2",
					y: "12.6",
					width: "6.2",
					height: "8.2",
					rx: "1"
				})
			]
		}), caret ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M26.2 13.2 28.6 15.8 31 13.2",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.7",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		}) : null]
	});
}
function LockTabIcon({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Svg, {
		className,
		viewBox: "0 0 24 24",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "5",
			y: "10.2",
			width: "14",
			height: "10",
			rx: "2",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.7"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M8.2 10.2V7.6a3.8 3.8 0 0 1 7.6 0v2.6",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.7",
			strokeLinecap: "round"
		})]
	});
}
function RepostTabIcon({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Svg, {
		className,
		viewBox: "0 0 24 24",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M7 7.2h8.2l-1.8-1.9M17 16.8H8.8l1.8 1.9",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.7",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M16.6 5.2A7.2 7.2 0 0 0 6.2 9.4M7.4 18.8A7.2 7.2 0 0 0 17.8 14.6",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.7",
			strokeLinecap: "round"
		})]
	});
}
function BookmarkTabIcon({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Svg, {
		className,
		viewBox: "0 0 24 24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M7 3.8h10c.7 0 1.2.5 1.2 1.2v15.2l-6.2-3.6-6.2 3.6V5c0-.7.5-1.2 1.2-1.2Z",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.7",
			strokeLinejoin: "round"
		})
	});
}
function SmileTabIcon({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Svg, {
		className,
		viewBox: "0 0 24 24",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "12",
				cy: "12",
				r: "8.2",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.7"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "9",
				cy: "10.2",
				r: "0.9",
				fill: "currentColor"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "15",
				cy: "10.2",
				r: "0.9",
				fill: "currentColor"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M8.6 13.6c.8 1.6 2 2.4 3.4 2.4s2.6-.8 3.4-2.4",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.7",
				strokeLinecap: "round"
			})
		]
	});
}
function PencilIcon({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Svg, {
		className,
		viewBox: "0 0 24 24",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M14.2 4.6 19.4 9.8 8.6 20.6 3.2 21l.4-5.4L14.2 4.6Z",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.7",
			strokeLinejoin: "round"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "m12.6 6.2 5.2 5.2",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.7"
		})]
	});
}
function MenuIcon({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Svg, {
		className,
		viewBox: "0 0 24 24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M4 7h16M4 12h16M4 17h16",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.8",
			strokeLinecap: "round"
		})
	});
}
function StarCalendarIcon({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Svg, {
		className,
		viewBox: "0 0 24 24",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "3.4",
			y: "3.4",
			width: "17.2",
			height: "17.2",
			rx: "3.2",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.7"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "m12 7.2 1.15 2.45 2.7.3-2.02 1.85.56 2.65L12 13.15 9.61 14.45l.56-2.65-2.02-1.85 2.7-.3L12 7.2Z",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.4",
			strokeLinejoin: "round"
		})]
	});
}
var RAIL_ICON = {
	like: "size-9",
	comment: "h-[26.3px] w-[29.1px] object-contain",
	save: "h-[31px] w-8",
	share: "size-8"
};
var TABS = [
	{
		id: "stem",
		label: "STEM"
	},
	{
		id: "community",
		label: "Community"
	},
	{
		id: "nearby",
		label: "Nearby"
	},
	{
		id: "following",
		label: "Following"
	},
	{
		id: "foryou",
		label: "For You"
	}
];
var YOU_AVATAR = "data:image/svg+xml," + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' fill='#222'/><text x='32' y='42' text-anchor='middle' font-size='28' fill='white' font-family='sans-serif'>Y</text></svg>");
function ForYou({ mode = "home", onSearch, onOpenUser, onComment }) {
	const follows = useFeed((s) => s.follows);
	const blocked = useFeed((s) => s.blocked);
	const uploads = useFeed((s) => s.uploads);
	const meAvatar = useFeed((s) => s.avatar);
	const [tab, setTab] = (0, import_react.useState)("foryou");
	const [sheet, setSheet] = (0, import_react.useState)(null);
	const [story, setStory] = (0, import_react.useState)(false);
	const [activeId, setActiveId] = (0, import_react.useState)(CLIPS[0]?.id ?? "");
	const scroller = (0, import_react.useRef)(null);
	const clips = (0, import_react.useMemo)(() => {
		const pool = [...uploads.map((item) => ({
			id: item.id,
			src: item.src,
			avatar: YOU_AVATAR,
			name: "You",
			handle: "you",
			verified: false,
			ago: "now",
			region: "",
			caption: item.caption,
			sound: "original sound - you",
			likes: 0,
			comments: 0,
			saves: 0,
			shares: 0,
			thread: []
		})), ...CLIPS].filter((clip) => !blocked[clip.handle]);
		if (mode === "friends") return FRIEND_CLIPS.filter((clip) => !blocked[clip.handle]);
		if (tab === "following") {
			const followed = pool.filter((clip) => follows[clip.handle]);
			return followed.length ? followed : FRIEND_CLIPS;
		}
		if (tab === "community") return [...pool].reverse();
		if (tab === "stem") return pool.filter((_, index) => index % 2 === 0);
		if (tab === "nearby") return [...pool].slice().reverse();
		return pool;
	}, [
		mode,
		tab,
		follows,
		blocked,
		uploads
	]);
	(0, import_react.useEffect)(() => {
		const root = scroller.current;
		if (!root) return;
		const nodes = [...root.querySelectorAll("[data-clip]")];
		const obs = new IntersectionObserver((entries) => {
			for (const entry of entries) if (entry.isIntersecting && entry.intersectionRatio > .6) {
				const id = entry.target.getAttribute("data-clip");
				if (id) setActiveId(id);
			}
		}, {
			root,
			threshold: [.6]
		});
		nodes.forEach((n) => obs.observe(n));
		return () => obs.disconnect();
	}, [clips]);
	const active = clips.find((c) => c.id === activeId) ?? clips[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative h-full bg-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative h-full",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						ref: scroller,
						className: "feed-scroll h-full snap-y snap-mandatory overflow-y-auto overscroll-contain",
						children: clips.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyFeed, {
							tab,
							onBack: () => setTab("foryou")
						}) : clips.map((clip) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slide, {
							clip,
							showFollow: mode !== "friends",
							showDate: mode === "friends",
							active: clip.id === active?.id,
							onComment: () => {
								setActiveId(clip.id);
								if (onComment) onComment(clip.id);
								else setSheet("comments");
							},
							onShare: () => {
								setActiveId(clip.id);
								setSheet("share");
							},
							onOpenUser: () => onOpenUser?.(clip.handle, clip.id)
						}, clip.id))
					}),
					sheet === "comments" && active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommentSheet, {
						clip: active,
						onClose: () => setSheet(null)
					}),
					sheet === "share" && active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShareSheet, {
						clip: active,
						onClose: () => setSheet(null)
					}),
					sheet === "search" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchSheet, {
						onClose: () => setSheet(null),
						onPick: (id) => {
							setTab("foryou");
							setSheet(null);
							requestAnimationFrame(() => {
								scroller.current?.querySelector(`[data-clip="${id}"]`)?.scrollIntoView({ behavior: "smooth" });
							});
						}
					})
				]
			}),
			mode === "friends" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "pointer-events-none absolute inset-x-0 top-0 z-20 flex h-12 items-center px-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						"aria-label": "Your story",
						onClick: () => setStory(true),
						className: "pointer-events-auto relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: meAvatar,
							alt: "",
							className: "size-8 rounded-full object-cover"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "absolute -right-1 -bottom-1 grid size-4 place-items-center rounded-full bg-[#2ee6ff] text-[11px] font-black leading-none text-ink",
							children: "+"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "pointer-events-none absolute left-1/2 -translate-x-1/2 text-[17px] font-bold text-paper",
						children: "Friends"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": "Search",
						onClick: () => onSearch ? onSearch() : setSheet("search"),
						className: "pointer-events-auto ml-auto text-paper",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchIcon, { className: "size-6" })
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "pointer-events-none absolute inset-x-0 top-0 z-20 flex h-11 items-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "pointer-events-auto ml-3 flex min-w-0 flex-1 items-center gap-3 overflow-x-auto pr-12 [scrollbar-width:none]",
					children: TABS.map((item) => {
						const on = tab === item.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setTab(item.id),
							className: on ? "relative shrink-0 text-[15px] font-bold text-paper" : "shrink-0 text-[14px] font-semibold text-paper/70",
							children: [item.label, on && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute -bottom-1 left-1/2 h-[2px] w-6 -translate-x-1/2 rounded-full bg-paper" })]
						}, item.id);
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": "Search",
					onClick: () => onSearch ? onSearch() : setSheet("search"),
					className: "pointer-events-auto absolute right-3 text-paper",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchIcon, { className: "size-6" })
				})]
			}), tab === "following" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => setStory(true),
				className: "absolute top-11 left-1/2 z-20 -translate-x-1/2 rounded-full bg-black/50 px-3 py-0.5 text-[12px] font-semibold text-white",
				children: "Story"
			})] }),
			story && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute inset-0 z-30 bg-black",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: CLIPS[0]?.src,
						alt: "",
						className: "h-full w-full object-cover"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setStory(false),
						className: "absolute top-3 right-3 rounded-full bg-black/50 px-3 py-1 text-sm font-semibold",
						children: "Close"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "absolute bottom-8 left-4 right-4 text-sm font-semibold",
						children: ["Story · ", CLIPS[0]?.name]
					})
				]
			})
		]
	});
}
function Slide({ clip, showFollow = true, showDate = false, active, onComment, onShare, onOpenUser }) {
	const liked = useFeed((s) => !!s.likes[clip.id]);
	const saved = useFeed((s) => !!s.saves[clip.id]);
	const followed = useFeed((s) => !!s.follows[clip.handle]);
	const likeCount = useFeed((s) => s.likeCounts[clip.id] ?? clip.likes);
	const saveCount = useFeed((s) => s.saveCounts[clip.id] ?? clip.saves);
	const commentCount = useFeed((s) => s.commentCounts[clip.id] ?? clip.comments);
	const toggleLike = useFeed((s) => s.toggleLike);
	const toggleSave = useFeed((s) => s.toggleSave);
	const toggleFollow = useFeed((s) => s.toggleFollow);
	const muted = useFeed((s) => s.muted);
	const toggleMuted = useFeed((s) => s.toggleMuted);
	const [paused, setPaused] = (0, import_react.useState)(false);
	const [progress, setProgress] = (0, import_react.useState)(0);
	const [burst, setBurst] = (0, import_react.useState)(false);
	const lastTap = (0, import_react.useRef)(0);
	const tapTimer = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (!active || paused) return;
		let frame = 0;
		let last = performance.now();
		const tick = (now) => {
			setProgress((p) => (p + (now - last) / 15e3) % 1);
			last = now;
			frame = requestAnimationFrame(tick);
		};
		frame = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(frame);
	}, [active, paused]);
	const fullCaption = clip.caption.replace(/…more$/, "");
	function burstHeart() {
		setBurst(true);
		window.setTimeout(() => setBurst(false), 700);
	}
	function like() {
		const was = !!useFeed.getState().likes[clip.id];
		toggleLike(clip.id, clip.likes);
		if (!was) burstHeart();
	}
	function onSurfaceClick() {
		const now = Date.now();
		if (now - lastTap.current < 280) {
			lastTap.current = 0;
			if (tapTimer.current) window.clearTimeout(tapTimer.current);
			if (!useFeed.getState().likes[clip.id]) toggleLike(clip.id, clip.likes);
			burstHeart();
			return;
		}
		lastTap.current = now;
		tapTimer.current = window.setTimeout(() => {
			setPaused((p) => !p);
		}, 280);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		"data-clip": clip.id,
		className: `relative h-full snap-start snap-always overflow-hidden ${paused || !active ? "is-paused" : ""}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-label": paused ? "Play" : "Pause",
				onClick: onSurfaceClick,
				className: "absolute inset-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: clip.src,
					alt: "",
					className: "ken h-full w-full object-cover",
					draggable: false
				})
			}),
			burst && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeartIcon, {
				filled: true,
				className: "heartpop pointer-events-none absolute top-1/2 left-1/2 z-10 size-24 text-magenta"
			}),
			paused && active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "pointer-events-none absolute top-1/2 left-1/2 z-10 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-black/45 text-white",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlayIcon, { className: "size-8" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-x-0 bottom-0 z-10 h-44 bg-gradient-to-t from-black/75 via-black/20 to-transparent" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pointer-events-auto absolute right-1 bottom-3 z-20 flex w-14 flex-col items-center gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative mb-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": clip.name,
							onClick: onOpenUser,
							className: "size-12 overflow-hidden rounded-full border-2 border-white",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: clip.avatar,
								alt: "",
								className: "size-full object-cover"
							})
						}), showFollow && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": followed ? `Unfollow ${clip.name}` : `Follow ${clip.name}`,
							onClick: () => toggleFollow(clip.handle),
							className: "absolute -bottom-1.5 left-1/2 grid size-5 -translate-x-1/2 place-items-center rounded-full bg-magenta text-sm font-bold leading-none text-paper",
							children: followed ? "✓" : "+"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RailButton, {
						label: formatCount(likeCount),
						onClick: like,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeartIcon, {
							filled: liked,
							className: liked ? `${RAIL_ICON.like} text-[#fe2c55]` : `${RAIL_ICON.like} text-paper`
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RailButton, {
						label: commentCount ? formatCount(commentCount) : "Add 1st",
						onClick: onComment,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommentIcon, { className: RAIL_ICON.comment })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RailButton, {
						label: formatCount(saveCount),
						onClick: () => toggleSave(clip.id, clip.saves),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SaveIcon, {
							filled: saved,
							className: saved ? `${RAIL_ICON.save} text-[#ffd60a]` : `${RAIL_ICON.save} text-paper`
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RailButton, {
						label: clip.shares ? formatCount(clip.shares) : "Share",
						onClick: onShare,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShareIcon, { className: `${RAIL_ICON.share} text-paper` })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": muted ? "Unmute" : "Mute",
						onClick: toggleMuted,
						className: "size-11 overflow-hidden rounded-full",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: clip.avatar,
							alt: "",
							className: "size-full object-cover",
							style: { animation: paused ? void 0 : "spin 8s linear infinite" }
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute bottom-4 left-3 z-20 w-[calc(100%-4.5rem)]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onOpenUser,
						className: "text-left text-[15px] font-bold leading-tight text-white drop-shadow",
						children: [clip.name, showDate && clip.ago ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-semibold text-white/85",
							children: [" · ", clip.ago]
						}) : null]
					}),
					clip.caption && !(clip.ai && clip.caption.startsWith("Contains AI")) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-0.5 line-clamp-2 text-[14px] font-medium text-white drop-shadow",
						children: fullCaption
					}),
					clip.ai && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 inline-flex max-w-full truncate rounded bg-black/55 px-1.5 py-0.5 text-[12px] font-medium text-white",
						children: "Contains AI-generated media"
					}),
					clip.sound ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 truncate text-[13px] text-white drop-shadow",
						children: ["♪ ", clip.sound]
					}) : null
				]
			}),
			paused && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-x-0 bottom-0 z-30 h-[3px] bg-white/25",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "relative h-full bg-white",
					style: { width: `${Math.max(progress, .02) * 100}%` },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute top-1/2 right-0 size-2 -translate-y-1/2 translate-x-1/2 rounded-full bg-white" })
				})
			})
		]
	});
}
function RailButton({ children, label, onClick, className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick,
		className: `flex flex-col items-center gap-0.5 text-paper ${className}`,
		children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-micro font-semibold leading-none legible",
			children: label
		})]
	});
}
function EmptyFeed({ tab, onBack }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full snap-start flex-col items-center justify-center gap-3 px-8 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-lg font-extrabold",
				children: tab === "following" ? "Nothing followed yet" : "No matches"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-mute",
				children: "Follow a creator from For You and they will land here."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: onBack,
				className: "mt-2 rounded-full bg-paper px-4 py-2 text-sm font-bold text-ink",
				children: "Back to For You"
			})
		]
	});
}
function CommentSheet({ clip, onClose }) {
	const count = useFeed((s) => s.commentCounts[clip.id] ?? clip.comments);
	const bump = useFeed((s) => s.bumpComments);
	const [text, setText] = (0, import_react.useState)("");
	const [extra, setExtra] = (0, import_react.useState)([]);
	function send() {
		const value = text.trim();
		if (!value) return;
		setExtra((list) => [{
			id: `me-${Date.now()}`,
			user: "you",
			text: value,
			likes: 0
		}, ...list]);
		bump(clip.id, clip.comments);
		setText("");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "absolute inset-0 z-40 flex flex-col justify-end bg-ink/50",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			"aria-label": "Close comments",
			className: "flex-1",
			onClick: onClose
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "flex max-h-[72%] flex-col rounded-t-2xl bg-sheet",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "relative flex items-center justify-center border-b border-line py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm font-bold",
						children: [formatCount(count), " comments"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": "Close",
						onClick: onClose,
						className: "absolute right-3 text-mute",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "flex-1 space-y-4 overflow-y-auto px-4 py-4",
					children: [...extra, ...clip.thread].map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid size-9 shrink-0 place-items-center rounded-full bg-line text-micro font-bold uppercase",
							children: row.user.slice(0, 1)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-micro font-semibold text-mute",
								children: row.user
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm leading-snug",
								children: row.text
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-micro text-mute",
								children: [formatCount(row.likes), " likes"]
							})
						] })]
					}, row.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "flex items-center gap-2 border-t border-line px-3 py-3",
					onSubmit: (e) => {
						e.preventDefault();
						send();
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: text,
						onChange: (e) => setText(e.target.value),
						placeholder: "Add comment...",
						className: "h-10 flex-1 rounded-full bg-line px-4 text-sm outline-none placeholder:text-mute"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						"aria-label": "Send comment",
						className: "grid size-10 place-items-center text-magenta",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "size-5" })
					})]
				})
			]
		})]
	});
}
function ShareSheet({ clip, onClose }) {
	const [copied, setCopied] = (0, import_react.useState)(false);
	const block = useFeed((s) => s.block);
	async function copy() {
		try {
			await navigator.clipboard.writeText(`https://clipstudio.app/v/${clip.id}`);
		} catch {}
		setCopied(true);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "absolute inset-0 z-40 flex flex-col justify-end bg-ink/50",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			"aria-label": "Close share",
			className: "flex-1",
			onClick: onClose
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "rounded-t-2xl bg-sheet px-4 pt-4 pb-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-4 text-center text-sm font-bold",
				children: "Send to"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-3 text-center text-micro font-semibold",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => void copy(),
					className: "rounded-xl bg-line px-2 py-4",
					children: copied ? "Copied" : "Copy link"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						block(clip.handle);
						onClose();
					},
					className: "rounded-xl bg-line px-2 py-4",
					children: "Block"
				})]
			})]
		})]
	});
}
function SearchSheet({ pool = CLIPS, onClose, onPick }) {
	const [query, setQuery] = (0, import_react.useState)("");
	const hits = pool.filter((c) => {
		const q = query.trim().toLowerCase();
		if (!q) return true;
		return c.name.toLowerCase().includes(q) || c.caption.toLowerCase().includes(q) || c.handle.includes(q);
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "absolute inset-0 z-40 flex flex-col bg-ink",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2 px-3 pt-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchIcon, { className: "size-5 text-mute" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					autoFocus: true,
					value: query,
					onChange: (e) => setQuery(e.target.value),
					placeholder: "Search",
					className: "h-10 flex-1 bg-transparent text-sm outline-none placeholder:text-mute"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					className: "text-sm font-semibold",
					children: "Cancel"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-2 flex-1 overflow-y-auto",
			children: hits.map((clip) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => onPick(clip.id),
				className: "flex w-full items-center gap-3 px-3 py-2 text-left",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: clip.src,
					alt: "",
					className: "h-14 w-11 rounded-md object-cover"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "block text-sm font-bold",
					children: ["@", clip.handle]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block text-micro text-mute",
					children: clip.caption
				})] })]
			}) }, clip.id))
		})]
	});
}
var RANGES = [
	{
		id: "7",
		label: "7 days"
	},
	{
		id: "28",
		label: "28 days"
	},
	{
		id: "60",
		label: "60 days"
	},
	{
		id: "365",
		label: "365 days"
	},
	{
		id: "custom",
		label: "Custom"
	}
];
var OVERVIEW = {
	"7": {
		period: "Nov 15 - Nov 21",
		start: "Nov 15",
		end: "Nov 21",
		metrics: [
			{
				label: "Post views",
				value: "44.6K",
				delta: "+12.1K (+37.3%)",
				up: true
			},
			{
				label: "Profile views",
				value: "49",
				delta: "+9 (+22.5%)",
				up: true
			},
			{
				label: "Likes",
				value: "376",
				delta: "-197 (-34.4%)",
				up: false
			},
			{
				label: "Comments",
				value: "5",
				delta: "-16 (-76.2%)",
				up: false
			},
			{
				label: "Shares",
				value: "9",
				delta: "-11 (-55%)",
				up: false
			},
			{
				label: "Est. rewards",
				value: "$0.00",
				delta: "+$0.00"
			}
		],
		series: [
			4,
			18,
			6,
			5,
			7,
			16,
			3
		],
		traffic: [
			{
				label: "For You",
				pct: 80.7
			},
			{
				label: "Search",
				pct: 17.2
			},
			{
				label: "Personal profile",
				pct: 1.4
			},
			{
				label: "Following",
				pct: .5
			},
			{
				label: "Sound",
				pct: .2
			}
		],
		queries: [
			{
				label: "window light pastry",
				pct: 6.2
			},
			{
				label: "goat ridge",
				pct: 1.2
			},
			{
				label: "night noodles",
				pct: .9
			}
		]
	},
	"28": {
		period: "Oct 25 - Nov 21",
		start: "Oct 25",
		end: "Nov 21",
		metrics: [
			{
				label: "Post views",
				value: "159.2K",
				delta: "-391.7K (-71.1%)",
				up: false
			},
			{
				label: "Profile views",
				value: "212",
				delta: "-2.8K (-93%)",
				up: false
			},
			{
				label: "Likes",
				value: "1.5K",
				delta: "-255 (-14.4%)",
				up: false
			},
			{
				label: "Comments",
				value: "31",
				delta: "-32 (-50.8%)",
				up: false
			},
			{
				label: "Shares",
				value: "87",
				delta: "-248 (-74%)",
				up: false
			},
			{
				label: "Est. rewards",
				value: "$0.00",
				delta: "+$0.00"
			}
		],
		series: [
			6,
			8,
			28,
			10,
			4,
			3,
			18,
			7,
			9,
			22,
			4,
			2
		],
		traffic: [
			{
				label: "For You",
				pct: 80.7
			},
			{
				label: "Search",
				pct: 17.2
			},
			{
				label: "Personal profile",
				pct: .9
			},
			{
				label: "Following",
				pct: .4
			},
			{
				label: "Sound",
				pct: .1
			}
		],
		queries: [{
			label: "original sound",
			pct: 4.1
		}, {
			label: "kitten television",
			pct: 1.8
		}]
	},
	"60": {
		period: "Sep 23 - Nov 21",
		start: "Sep 23",
		end: "Nov 21",
		metrics: [
			{
				label: "Post views",
				value: "640K",
				delta: "+88.2K (+16%)",
				up: true
			},
			{
				label: "Profile views",
				value: "1,104",
				delta: "+240 (+27.8%)",
				up: true
			},
			{
				label: "Likes",
				value: "8.4K",
				delta: "+1.1K (+15%)",
				up: true
			},
			{
				label: "Comments",
				value: "210",
				delta: "-40 (-16%)",
				up: false
			},
			{
				label: "Shares",
				value: "1.2K",
				delta: "+90 (+8%)",
				up: true
			},
			{
				label: "Est. rewards",
				value: "$0.00",
				delta: "+$0.00"
			}
		],
		series: [
			10,
			22,
			8,
			30,
			12,
			9,
			14,
			40,
			11,
			7,
			16,
			6
		],
		traffic: [
			{
				label: "For You",
				pct: 86.6
			},
			{
				label: "Search",
				pct: 12.3
			},
			{
				label: "Personal profile",
				pct: .9
			}
		],
		queries: [{
			label: "ridge golden hour",
			pct: 2.4
		}]
	},
	"365": {
		period: "Nov 22, 2025 - Nov 21, 2026",
		start: "Nov 22, 2025",
		end: "Nov 21, 2026",
		metrics: [
			{
				label: "Post views",
				value: "12.8M",
				delta: ""
			},
			{
				label: "Profile views",
				value: "28.7K",
				delta: ""
			},
			{
				label: "Likes",
				value: "82.7K",
				delta: ""
			},
			{
				label: "Comments",
				value: "1.6K",
				delta: ""
			},
			{
				label: "Shares",
				value: "3.5K",
				delta: ""
			},
			{
				label: "Est. rewards",
				value: "-",
				delta: ""
			}
		],
		series: [
			4,
			8,
			40,
			6,
			5,
			22,
			7,
			6,
			5,
			8,
			12,
			9,
			4,
			3,
			6
		],
		traffic: [
			{
				label: "For You",
				pct: 86.6
			},
			{
				label: "Search",
				pct: 12.3
			},
			{
				label: "Personal profile",
				pct: .9
			},
			{
				label: "Following",
				pct: .2
			}
		],
		queries: [{
			label: "pastry swan",
			pct: 3.3
		}, {
			label: "market noodles",
			pct: 1.1
		}]
	},
	custom: {
		period: "Custom range",
		start: "Start",
		end: "End",
		metrics: [
			{
				label: "Post views",
				value: "44.6K",
				delta: "+12.1K (+37.3%)",
				up: true
			},
			{
				label: "Profile views",
				value: "49",
				delta: "+9 (+22.5%)",
				up: true
			},
			{
				label: "Likes",
				value: "376",
				delta: "-197 (-34.4%)",
				up: false
			},
			{
				label: "Comments",
				value: "5",
				delta: "-16 (-76.2%)",
				up: false
			},
			{
				label: "Shares",
				value: "9",
				delta: "-11 (-55%)",
				up: false
			},
			{
				label: "Est. rewards",
				value: "$0.00",
				delta: "+$0.00"
			}
		],
		series: [
			4,
			18,
			6,
			5,
			7,
			16,
			3
		],
		traffic: [{
			label: "For You",
			pct: 80.7
		}, {
			label: "Search",
			pct: 17.2
		}],
		queries: []
	}
};
var TOP_POSTS = {
	views: [
		{
			title: "Window light, cold cream, one chance.",
			meta: "532K views in the last 60 days",
			when: "Posted on Aug 4",
			src: "/media/clip-swan.jpg"
		},
		{
			title: "Night market, one wok, too much fire.",
			meta: "14K views in the last 60 days",
			when: "3w ago",
			src: "/media/clip-noodles.jpg"
		},
		{
			title: "Tiny television, full commitment.",
			meta: "14K views in the last 60 days",
			when: "1w ago",
			src: "/media/clip-kitten.jpg"
		},
		{
			title: "Golden hour on the ridge.",
			meta: "14K views in the last 60 days",
			when: "5d ago",
			src: "/media/clip-goat.jpg"
		},
		{
			title: "The kid waited until I sat down.",
			meta: "13K views in the last 60 days",
			when: "5d ago",
			src: "/media/clip-goat.jpg"
		},
		{
			title: "He will not blink until the credits.",
			meta: "12K views in the last 60 days",
			when: "1w ago",
			src: "/media/clip-kitten.jpg"
		}
	],
	viewers: [
		{
			title: "Night market, one wok, too much fire.",
			meta: "1.5M new viewers in the last 365 days",
			when: "Posted on Feb 8",
			src: "/media/clip-noodles.jpg"
		},
		{
			title: "Window light, cold cream, one chance.",
			meta: "1.3M new viewers in the last 365 days",
			when: "Posted on Dec 9, 2025",
			src: "/media/clip-swan.jpg"
		},
		{
			title: "Golden hour on the ridge.",
			meta: "1.2M new viewers in the last 365 days",
			when: "Posted on Dec 31, 2025",
			src: "/media/clip-goat.jpg"
		},
		{
			title: "Tiny television, full commitment.",
			meta: "1.2M new viewers in the last 365 days",
			when: "Posted on Aug 4",
			src: "/media/clip-kitten.jpg"
		}
	],
	likes: [
		{
			title: "Night market, one wok, too much fire.",
			meta: "17K likes in the last 365 days",
			when: "Posted on Dec 9, 2025",
			src: "/media/clip-noodles.jpg"
		},
		{
			title: "Window light, cold cream, one chance.",
			meta: "11K likes in the last 365 days",
			when: "Posted on Aug 4",
			src: "/media/clip-swan.jpg"
		},
		{
			title: "Golden hour on the ridge.",
			meta: "6,737 likes in the last 365 days",
			when: "Posted on Feb 3",
			src: "/media/clip-goat.jpg"
		},
		{
			title: "Tiny television, full commitment.",
			meta: "5,176 likes in the last 365 days",
			when: "Posted on Aug 4",
			src: "/media/clip-kitten.jpg"
		}
	],
	follows: [{
		title: "Window light, cold cream, one chance.",
		meta: "1 new follower in the last 7 days",
		when: "Posted on Aug 4",
		src: "/media/clip-swan.jpg"
	}]
};
var LOCATIONS = [
	{
		label: "United States",
		pct: 43.1
	},
	{
		label: "Pakistan",
		pct: 6.3
	},
	{
		label: "United Kingdom",
		pct: 4.8
	},
	{
		label: "Egypt",
		pct: 3.7
	},
	{
		label: "Nepal",
		pct: 3.5
	}
];
var AGES = [
	{
		label: "18 - 24",
		pct: 9.4
	},
	{
		label: "25 - 34",
		pct: 21.8
	},
	{
		label: "35 - 44",
		pct: 22.7
	},
	{
		label: "45 - 54",
		pct: 21.3
	},
	{
		label: "55+",
		pct: 24.8
	}
];
var HOURS = [
	8,
	12,
	18,
	22,
	28,
	36,
	48,
	70,
	90,
	110,
	130,
	150,
	170,
	190,
	210,
	240,
	180,
	120,
	80,
	40,
	24,
	16,
	12,
	10
];
var TOPICS = [
	{
		title: "Ridge light premieres at dusk",
		views: "218.5M"
	},
	{
		title: "Night market sunrise service",
		views: "207M"
	},
	{
		title: "Pastry case, one swan left",
		views: "200.2M"
	},
	{
		title: "Harbor honors a long season",
		views: "177.7M"
	},
	{
		title: "A quiet lead, a louder chorus",
		views: "168.7M"
	},
	{
		title: "Derby night, two cities",
		views: "144.4M"
	},
	{
		title: "Screen test in a cold room",
		views: "135.3M"
	},
	{
		title: "Street dance, one pink light",
		views: "129.4M"
	},
	{
		title: "Tour bus, best street yet",
		views: "126.1M"
	},
	{
		title: "Dawn launch over the water",
		views: "119.2M"
	}
];
/** Video-analysis ages (per-post), not the account analytics ages. */
var VIDEO_AGES = [
	{
		label: "18 - 24",
		pct: 10
	},
	{
		label: "25 - 34",
		pct: 23
	},
	{
		label: "35 - 44",
		pct: 24
	},
	{
		label: "45 - 54",
		pct: 25
	},
	{
		label: "55+",
		pct: 18
	}
];
var COMEDY_VIDEO_LOCATIONS = [
	{
		label: "United States",
		pct: 60.1
	},
	{
		label: "Russia",
		pct: 6.8
	},
	{
		label: "Myanmar (Burma)",
		pct: 2.3
	},
	{
		label: "Pakistan",
		pct: 2.2
	}
];
var COMEDY_LOCATIONS = [
	{
		label: "United States",
		pct: 74.8
	},
	{
		label: "Pakistan",
		pct: 3.2
	},
	{
		label: "Mexico",
		pct: 2.3
	},
	{
		label: "Russia",
		pct: 2.2
	},
	{
		label: "Guatemala",
		pct: 2.1
	}
];
var COMEDY_AGES = [
	{
		label: "18 - 24",
		pct: 5.9
	},
	{
		label: "25 - 34",
		pct: 20.2
	},
	{
		label: "35 - 44",
		pct: 22.9
	},
	{
		label: "45 - 54",
		pct: 25.8
	},
	{
		label: "55+",
		pct: 25.2
	}
];
/** Friday 3pm is the highlighted bar. */
var COMEDY_HOURS = [
	12,
	18,
	28,
	40,
	55,
	70,
	88,
	110,
	130,
	150,
	168,
	190,
	210,
	230,
	248,
	296,
	180,
	120,
	70,
	40,
	28,
	18,
	14,
	10
];
var COMEDY_OVERVIEW = {
	"7": {
		period: "Nov 14 - Nov 20",
		start: "Nov 14",
		end: "Nov 20",
		metrics: [
			{
				label: "Post views",
				value: "24.8K",
				delta: "+2.47K (+49462%)",
				up: true
			},
			{
				label: "Profile views",
				value: "14",
				delta: "+12 (+600%)",
				up: true
			},
			{
				label: "Likes",
				value: "29",
				delta: "+25 (+625%)",
				up: true
			},
			{
				label: "Comments",
				value: "5",
				delta: "+5",
				up: true
			},
			{
				label: "Shares",
				value: "9",
				delta: "+9",
				up: true
			},
			{
				label: "Est. rewards",
				value: "$0.00",
				delta: "+$0.00"
			}
		],
		series: [
			1,
			1.2,
			1.4,
			2.2,
			16,
			10.5,
			2
		],
		traffic: [{
			label: "For You",
			pct: 99.8
		}, {
			label: "Personal profile",
			pct: .2
		}],
		queries: []
	},
	"28": {
		period: "Oct 25 - Nov 21",
		start: "Oct 25",
		end: "Nov 21",
		metrics: [
			{
				label: "Post views",
				value: "25.5K",
				delta: "-110.4K (-81.2%)",
				up: false
			},
			{
				label: "Profile views",
				value: "20",
				delta: "-85 (-81%)",
				up: false
			},
			{
				label: "Likes",
				value: "37",
				delta: "-709 (-95%)",
				up: false
			},
			{
				label: "Comments",
				value: "5",
				delta: "-47 (-90.4%)",
				up: false
			},
			{
				label: "Shares",
				value: "9",
				delta: "-35 (-79.5%)",
				up: false
			},
			{
				label: "Est. rewards",
				value: "$0.00",
				delta: "+$0.00"
			}
		],
		series: [
			1,
			1,
			1,
			1,
			1,
			1,
			1.2,
			1,
			1,
			1.4,
			16,
			2
		],
		traffic: [{
			label: "For You",
			pct: 99.3
		}, {
			label: "Following",
			pct: .5
		}],
		queries: []
	},
	"60": {
		period: "Sep 23 - Nov 21",
		start: "Sep 23",
		end: "Nov 21",
		metrics: [
			{
				label: "Post views",
				value: "—",
				delta: ""
			},
			{
				label: "Profile views",
				value: "—",
				delta: ""
			},
			{
				label: "Likes",
				value: "874",
				delta: "+697 (+393.8%)",
				up: true
			},
			{
				label: "Comments",
				value: "70",
				delta: "+55 (+366.7%)",
				up: true
			},
			{
				label: "Shares",
				value: "53",
				delta: "+8 (+17.8%)",
				up: true
			},
			{
				label: "Est. rewards",
				value: "$0.00",
				delta: "+$0.00"
			}
		],
		series: [
			6,
			14,
			3,
			16,
			2,
			9,
			15,
			4,
			2,
			1,
			1,
			14
		],
		traffic: [
			{
				label: "For You",
				pct: 99.5
			},
			{
				label: "Personal profile",
				pct: .4
			},
			{
				label: "Following",
				pct: .1
			},
			{
				label: "Search",
				pct: 0
			},
			{
				label: "Sound",
				pct: 0
			}
		],
		queries: []
	},
	"365": {
		period: "Nov 22, 2025 - Nov 21, 2026",
		start: "Nov 22, 2025",
		end: "Nov 21, 2026",
		metrics: [
			{
				label: "Post views",
				value: "—",
				delta: ""
			},
			{
				label: "Profile views",
				value: "—",
				delta: ""
			},
			{
				label: "Likes",
				value: "—",
				delta: ""
			},
			{
				label: "Comments",
				value: "—",
				delta: ""
			},
			{
				label: "Shares",
				value: "—",
				delta: ""
			},
			{
				label: "Est. rewards",
				value: "$0.00",
				delta: "+$0.00"
			}
		],
		series: [
			1,
			1,
			1,
			1,
			2,
			1,
			1,
			3,
			8,
			14,
			6,
			2
		],
		traffic: [{
			label: "For You",
			pct: 99.5
		}, {
			label: "Personal profile",
			pct: .4
		}],
		queries: []
	},
	custom: {
		period: "Nov 14 - Nov 20",
		start: "Nov 14",
		end: "Nov 20",
		metrics: [
			{
				label: "Post views",
				value: "24.8K",
				delta: "+2.47K (+49462%)",
				up: true
			},
			{
				label: "Profile views",
				value: "14",
				delta: "+12 (+600%)",
				up: true
			},
			{
				label: "Likes",
				value: "29",
				delta: "+25 (+625%)",
				up: true
			},
			{
				label: "Comments",
				value: "5",
				delta: "+5",
				up: true
			},
			{
				label: "Shares",
				value: "9",
				delta: "+9",
				up: true
			},
			{
				label: "Est. rewards",
				value: "$0.00",
				delta: "+$0.00"
			}
		],
		series: [
			1,
			1.2,
			1.4,
			2.2,
			16,
			10.5,
			2
		],
		traffic: [{
			label: "For You",
			pct: 99.8
		}, {
			label: "Personal profile",
			pct: .2
		}],
		queries: []
	}
};
var comedyThumb = [
	"/media/clip-noodles.jpg",
	"/media/clip-goat.jpg",
	"/media/clip-kitten.jpg",
	"/media/clip-swan.jpg",
	"/media/inbox-dog.jpg"
];
var COMEDY_TOP_POSTS = {
	views: [
		{
			title: "DID THAT REALLY JUST HAPPEN?",
			meta: "21K views in the last 365 days",
			when: "5d ago",
			src: comedyThumb[0]
		},
		{
			title: "Morning on the ridge, nobody blinking",
			meta: "9,666 views in the last 365 days",
			when: "Posted on Oct 9",
			src: comedyThumb[1]
		},
		{
			title: "The stare outlasted the credits",
			meta: "8,735 views in the last 365 days",
			when: "Posted on Sep 26",
			src: comedyThumb[2]
		},
		{
			title: "Contains AI-generated media",
			meta: "8,574 views in the last 365 days",
			when: "Posted on Oct 13",
			src: comedyThumb[3]
		},
		{
			title: "One more lap around the yard",
			meta: "8,380 views in the last 365 days",
			when: "Posted on Sep 26",
			src: comedyThumb[4]
		}
	],
	viewers: [{
		title: "DID THAT REALLY JUST HAPPEN?",
		meta: "Ranked from posts on this account",
		when: "5d ago",
		src: comedyThumb[0]
	}, {
		title: "Morning on the ridge, nobody blinking",
		meta: "Ranked from posts on this account",
		when: "Posted on Oct 9",
		src: comedyThumb[1]
	}],
	likes: [{
		title: "DID THAT REALLY JUST HAPPEN?",
		meta: "52 likes on this post",
		when: "5d ago",
		src: comedyThumb[0]
	}, {
		title: "Contains AI-generated media",
		meta: "Ranked from posts on this account",
		when: "Posted on Oct 13",
		src: comedyThumb[3]
	}],
	follows: [{
		title: "DID THAT REALLY JUST HAPPEN?",
		meta: "3 new followers from this post",
		when: "5d ago",
		src: comedyThumb[0]
	}]
};
var COMEDY_VIEWERS = {
	"7": {
		total: "17.6K",
		fresh: "16.9K",
		totalDelta: "+17.6K (+92489.5%)",
		freshDelta: "+16.9K (>999%)",
		up: true,
		male: 89,
		female: 9,
		other: 2
	},
	"365": {
		total: "165K",
		fresh: "132.2K",
		male: 85,
		female: 12,
		other: 3
	}
};
var EXTRA_THREADS = {
	"pin-water": [
		{
			id: "rk",
			user: "R-k. Ram",
			text: "aago lagyo ki",
			likes: 2
		},
		{
			id: "ar",
			user: "الحمدلله",
			text: "حلوه اوي",
			likes: 2
		},
		{
			id: "girl",
			user: "girl",
			text: "q",
			likes: 0
		}
	],
	"c-regret": [{
		id: "cr1",
		user: "replay",
		text: "I'm going to need a replay",
		likes: 1
	}]
};
var COMMENT_WHEN = {
	rk: "08-25",
	ar: "09-30",
	girl: "09-30",
	cr1: "2d"
};
function shortDate(posted) {
	if (/ago|just/i.test(posted)) return posted;
	const months = {
		Jan: "01",
		Feb: "02",
		Mar: "03",
		Apr: "04",
		May: "05",
		Jun: "06",
		Jul: "07",
		Aug: "08",
		Sep: "09",
		Oct: "10",
		Nov: "11",
		Dec: "12"
	};
	const match = posted.match(/^([A-Za-z]{3})\s+(\d{1,2})/);
	if (match && months[match[1]]) return `${months[match[1]]}-${match[2].padStart(2, "0")}`;
	return posted.split(",")[0] ?? posted;
}
function Page({ children, tone = "light" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `absolute inset-0 z-[60] flex flex-col ${tone === "dark" ? "bg-black text-white" : "bg-[#f5f5f5] text-black"}`,
		children
	});
}
function BackBtn({ onClick, light = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-label": "Back",
		onClick,
		className: `grid size-9 place-items-center ${light ? "text-white" : "text-black"}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
			viewBox: "0 0 24 24",
			className: "size-6",
			"aria-hidden": "true",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M15 5 8 12l7 7",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "2.1",
				strokeLinecap: "round",
				strokeLinejoin: "round"
			})
		})
	});
}
function Back({ onBack, title, right }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "relative flex h-12 shrink-0 items-center justify-center px-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "absolute left-1",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackBtn, { onClick: onBack })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-[17px] font-bold",
				children: title
			}),
			right ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute right-3",
				children: right
			}) : null
		]
	});
}
function Card({ children, className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: `mx-3 mb-3 rounded-2xl bg-white px-3 py-3 ${className}`,
		children
	});
}
function Bars({ rows }) {
	const max = Math.max(...rows.map((row) => row.pct), 1);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "space-y-2.5",
		children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-1 flex justify-between text-[13px]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: row.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "text-[#6d6d6d]",
				children: [row.pct.toFixed(1), "%"]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "h-2 overflow-hidden rounded-full bg-[#ececec]",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-full rounded-full bg-[#1d6fe8]",
				style: { width: `${Math.max(1.5, row.pct / max * 100)}%` }
			})
		})] }, row.label))
	});
}
function AreaChart({ series, start, end, ticks }) {
	const max = Math.max(...series, 1);
	const w = 320;
	const h = 108;
	const step = series.length > 1 ? w / (series.length - 1) : w;
	const line = series.map((value, index) => [index * step, 100 - value / max * 84]).map((point, index) => `${index === 0 ? "M" : "L"}${point[0]},${point[1]}`).join(" ");
	const fill = `${line} L${w},${h} L0,${h} Z`;
	const labels = ticks ?? [
		formatTick(max),
		formatTick(max * .66),
		formatTick(max * .33)
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "pointer-events-none absolute inset-y-0 right-0 flex flex-col justify-between py-1 text-[10px] text-[#9a9a9a]",
			children: labels.map((label) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }, label))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: `0 0 ${w} ${h}`,
			className: "h-28 w-full",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: fill,
				fill: "#d7ebfb"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: line,
				fill: "none",
				stroke: "#3d98e0",
				strokeWidth: "2"
			})]
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex justify-between text-[11px] text-[#8a8a8a]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: start }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: end })]
	})] });
}
function formatTick(n) {
	if (n >= 1e6) return `${(n / 1e6).toFixed(1)}M`;
	if (n >= 1e3) return `${Math.round(n / 100) / 10}K`;
	return String(Math.round(n));
}
function HalfDonut({ parts }) {
	const length = Math.PI * 58;
	let offset = 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		viewBox: "0 0 160 96",
		className: "mx-auto h-28 w-44",
		children: parts.map((part, index) => {
			const dash = Math.max(part.pct, 0) / 100 * length;
			const node = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M18 82 A62 62 0 0 1 142 82",
				fill: "none",
				stroke: part.color,
				strokeWidth: "18",
				strokeDasharray: `${dash} ${length}`,
				strokeDashoffset: -offset,
				strokeLinecap: "butt"
			}, index);
			offset += dash;
			return node;
		})
	});
}
function Stat({ n, label }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "text-left",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "block text-[17px] font-bold leading-none",
			children: n
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-[13px] text-[#8a8a8a]",
			children: label
		})]
	});
}
function TabIcon({ on, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative flex h-11 flex-1 items-center justify-center text-black",
		children: [children, on ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "pointer-events-none absolute inset-x-3 bottom-0 h-[2px] bg-black" }) : null]
	});
}
function clipFor(id) {
	return [...CLIPS, ...FRIEND_CLIPS].find((clip) => clip.id === id);
}
function CommentsSheet({ clipId, onClose }) {
	const clip = clipFor(clipId);
	const post = postById(clipId);
	const bumpComments = useFeed((s) => s.bumpComments);
	const commentCount = useFeed((s) => s.commentCounts[clipId]);
	const [tab, setTab] = (0, import_react.useState)("comments");
	const [draft, setDraft] = (0, import_react.useState)("");
	const [care, setCare] = (0, import_react.useState)(true);
	const [sort, setSort] = (0, import_react.useState)(false);
	const [newest, setNewest] = (0, import_react.useState)(false);
	const [liked, setLiked] = (0, import_react.useState)({});
	const [extra, setExtra] = (0, import_react.useState)([]);
	const [openReply, setOpenReply] = (0, import_react.useState)(null);
	const base = commentCount ?? post?.comments ?? clip?.comments ?? 0;
	const likes = post?.likes ?? clip?.likes ?? 0;
	const thread = [
		...extra,
		...EXTRA_THREADS[clipId] ?? [],
		...clip?.thread ?? []
	];
	const rows = newest ? [...thread].reverse() : thread;
	const caption = post?.caption ?? clip?.caption ?? "";
	const name = post?.name ?? clip?.name ?? "Creator";
	const avatar = post?.avatar ?? clip?.avatar ?? "/media/ava-marco.jpg";
	const when = post ? shortDate(post.posted) : clip?.ago ?? "";
	function send() {
		const text = draft.trim();
		if (!text) return;
		setExtra((current) => [{
			id: `me-${Date.now()}`,
			user: "you",
			text,
			likes: 0
		}, ...current]);
		setDraft("");
		bumpComments(clipId, post?.comments ?? clip?.comments ?? 0);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "absolute inset-0 z-[70] flex flex-col justify-end bg-black/50",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "h-[28%] shrink-0",
			"aria-label": "Close comments",
			onClick: onClose
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "flex min-h-0 flex-1 flex-col rounded-t-2xl bg-white text-black",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between px-4 pt-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-5 text-[15px]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setTab("comments"),
							className: tab === "comments" ? "border-b-2 border-black pb-2 font-bold" : "pb-2 text-[#8a8a8a]",
							children: ["Comments ", formatCount(base)]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setTab("likes"),
							className: tab === "likes" ? "border-b-2 border-black pb-2 font-bold" : "pb-2 text-[#8a8a8a]",
							children: ["Likes ", formatCount(likes)]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "Sort comments",
							onClick: () => setSort((v) => !v),
							className: "text-lg",
							children: "⇅"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "Close",
							onClick: onClose,
							className: "text-2xl leading-none",
							children: "×"
						})]
					})]
				}),
				sort && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-4 mb-2 flex gap-2",
					children: ["Top", "Newest"].map((label) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							setNewest(label === "Newest");
							setSort(false);
						},
						className: "rounded-full bg-[#f1f1f2] px-3 py-1 text-[13px] font-semibold",
						children: label
					}, label))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setCare((v) => !v),
					className: "flex items-center gap-2 border-b border-[#f1f1f2] px-4 py-2.5 text-left text-[13px]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `grid size-4 place-items-center rounded-full text-[10px] text-white ${care ? "bg-[#22c55e]" : "bg-[#ccc]"}`,
							children: "✓"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex-1",
							children: ["Creator Care Mode turned ", care ? "on" : "off"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[#aaa]",
							children: "›"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "min-h-0 flex-1 overflow-y-auto px-4 py-3",
					children: tab === "comments" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-4 flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: avatar,
							alt: "",
							className: "size-9 rounded-full object-cover"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 text-[14px]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-bold",
									children: [
										name,
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "ml-1 rounded bg-[#f1f1f2] px-1 text-[11px] font-semibold",
											children: "Creator"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									caption,
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[#8a8a8a]",
										children: when
									})
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 inline-flex items-center gap-1 rounded bg-[#f6f6f6] px-2 py-1 text-[12px] text-[#444]",
									children: "✂ Captions"
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-4",
						children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "grid size-9 shrink-0 place-items-center rounded-full bg-[#eee] text-[12px] font-bold",
									children: row.user.slice(0, 1)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[13px] font-semibold",
											children: row.user
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[14px]",
											children: row.text
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-1 text-[12px] text-[#8a8a8a]",
											children: [COMMENT_WHEN[row.id] ?? "1d", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: "ml-3 font-semibold",
												onClick: () => setOpenReply(row.id),
												children: "Reply"
											})]
										}),
										row.id === "rk" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "mt-1 text-[12px] text-[#8a8a8a]",
											onClick: () => setOpenReply(openReply === "rk-view" ? null : "rk-view"),
											children: openReply === "rk-view" ? "Hide reply" : "View 1 reply"
										}),
										openReply === "rk-view" && row.id === "rk" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 pl-2 text-[13px] text-[#444]",
											children: "still remembers"
										}),
										openReply === row.id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-[12px] text-[#8a8a8a]",
											children: "Reply from the field below."
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"aria-label": "Like comment",
									onClick: () => setLiked((s) => ({
										...s,
										[row.id]: !s[row.id]
									})),
									className: "flex flex-col items-center text-[12px]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeartIcon, {
										filled: !!liked[row.id],
										className: `size-4 ${liked[row.id] ? "text-[#fe2c55]" : "text-black"}`
									}), row.likes + (liked[row.id] ? 1 : 0)]
								})
							]
						}) }, row.id))
					})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: [
						"Noah Park",
						"Lina Brooks",
						"Mira Solano",
						"Jose Lujantiti"
					].map((person) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center gap-3 py-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid size-10 place-items-center rounded-full bg-[#eee] text-sm font-bold",
								children: person.slice(0, 1)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "flex-1 text-[15px] font-semibold",
								children: person
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeartIcon, {
								filled: true,
								className: "size-4 text-[#fe2c55]"
							})
						]
					}, person)) })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "flex items-center gap-2 border-t border-[#f1f1f2] px-3 py-2",
					onSubmit: (event) => {
						event.preventDefault();
						send();
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: avatar,
							alt: "",
							className: "size-8 rounded-full object-cover"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: draft,
							onChange: (event) => setDraft(event.target.value),
							placeholder: "Add comment...",
							className: "h-10 flex-1 rounded-full bg-[#f1f1f2] px-3 text-sm outline-none"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							disabled: !draft.trim(),
							className: "text-sm font-bold text-[#fe2c55] disabled:opacity-40",
							children: "Post"
						})
					]
				})
			]
		})]
	});
}
var SEARCH_TABS = [
	"Top",
	"Videos",
	"Users",
	"Sounds",
	"Places",
	"Hashtags"
];
function SearchPage({ initial = "", onBack, onOpenUser, onOpenPost }) {
	const me = useFeed(useShallow((s) => ({
		name: s.name,
		handle: s.handle,
		avatar: s.avatar,
		stats: s.stats
	})));
	const follows = useFeed((s) => s.follows);
	const toggleFollow = useFeed((s) => s.toggleFollow);
	const [query, setQuery] = (0, import_react.useState)(initial);
	const [tab, setTab] = (0, import_react.useState)("Top");
	const q = query.trim().toLowerCase();
	const users = (0, import_react.useMemo)(() => {
		const pool = [
			{
				name: me.name,
				handle: me.handle,
				avatar: me.avatar,
				followers: me.stats.followers,
				likes: me.stats.likes
			},
			{
				name: "Animals Comedy's",
				handle: "animalslol4",
				avatar: "/media/inbox-devil.jpg",
				followers: "93",
				likes: "1,125"
			},
			{
				name: "please follow account",
				handle: "asim.yt1",
				avatar: "/media/ava-mira.jpg",
				followers: "161K",
				likes: "1.9M"
			},
			...CLIPS.map((clip) => ({
				name: clip.name,
				handle: clip.handle,
				avatar: clip.avatar,
				followers: "12.4K",
				likes: formatCount(clip.likes)
			}))
		];
		const seen = /* @__PURE__ */ new Set();
		return pool.filter((user) => {
			if (seen.has(user.handle)) return false;
			seen.add(user.handle);
			if (!q) return true;
			return user.handle.includes(q) || user.name.toLowerCase().includes(q);
		});
	}, [me, q]);
	const posts = (0, import_react.useMemo)(() => {
		const mine = q.includes(me.handle) || me.name.toLowerCase().includes(q);
		const comedy = q.includes("animals") || q.includes("comedy");
		const pool = mine ? MY_POSTS.filter((post) => !post.locked) : comedy ? COMEDY_POSTS : [...MY_POSTS, ...COMEDY_POSTS];
		if (!q || mine || comedy) return pool;
		return pool.filter((post) => `${post.caption} ${post.overlay ?? ""} ${post.handle}`.toLowerCase().includes(q));
	}, [
		me.handle,
		me.name,
		q
	]);
	const sounds = SOUNDS.filter((sound) => !q || sound.title.toLowerCase().includes(q));
	const places = PLACES.filter((place) => !q || place.name.toLowerCase().includes(q));
	const tags = Array.from(new Set([...MY_POSTS, ...COMEDY_POSTS].flatMap((post) => post.caption.match(/#[\p{L}\p{N}_]+/gu) ?? []))).filter((tag) => !q || tag.toLowerCase().includes(q));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Page, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col bg-white",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 px-2 pt-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackBtn, { onClick: onBack }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex h-10 flex-1 items-center rounded-full bg-[#f1f1f2] px-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchIcon, { className: "mr-2 size-4 text-[#8a8a8a]" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: query,
							onChange: (event) => setQuery(event.target.value),
							placeholder: "Search",
							className: "w-full bg-transparent text-sm outline-none"
						}),
						query && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "Clear",
							onClick: () => setQuery(""),
							className: "text-[#8a8a8a]",
							children: "×"
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex gap-4 overflow-x-auto px-4 pt-3 text-[15px]",
				children: SEARCH_TABS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setTab(item),
					className: tab === item ? "border-b-2 border-black pb-2 font-bold" : "pb-2 text-[#8a8a8a]",
					children: item
				}, item))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-h-0 flex-1 overflow-y-auto pb-6",
				children: [
					!q && tab === "Top" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-4 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-2 text-[13px] font-semibold text-[#8a8a8a]",
							children: "You may like"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-2",
							children: SUGGESTED_SEARCHES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setQuery(item),
								className: "rounded-full bg-[#f1f1f2] px-3 py-1.5 text-[13px]",
								children: item
							}, item))
						})]
					}),
					(tab === "Top" || tab === "Users") && users.slice(0, tab === "Users" ? 12 : 1).map((user) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex w-full items-center gap-3 px-4 py-3 text-left",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onOpenUser(user.handle),
							className: "flex min-w-0 flex-1 items-center gap-3 text-left",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: user.avatar,
								alt: "",
								className: "size-12 rounded-full object-cover"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-[14px] text-[#8a8a8a]",
										children: user.handle
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block font-bold",
										children: user.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "block text-[12px] text-[#8a8a8a]",
										children: [
											user.followers,
											" followers · ",
											user.likes,
											" likes"
										]
									})
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => toggleFollow(user.handle),
							className: `rounded-md px-3 py-1.5 text-[14px] font-semibold text-white ${follows[user.handle] ? "bg-[#8d8d8d]" : "bg-[#fe2c55]"}`,
							children: follows[user.handle] ? "Following" : "Follow back"
						})]
					}, user.handle)),
					(tab === "Top" || tab === "Videos") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-3 gap-0.5 px-0.5",
						children: posts.map((post) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onOpenPost(post.id),
							className: "relative aspect-[3/4] bg-[#111]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: post.src,
									alt: "",
									className: "size-full object-cover"
								}),
								post.overlay && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "absolute inset-x-1 bottom-6 line-clamp-2 text-left text-[10px] font-black text-white drop-shadow",
									children: post.overlay
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "absolute bottom-1 left-1 flex items-center gap-0.5 text-[11px] font-bold text-white",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeartIcon, {
										filled: true,
										className: "size-3 text-[#fe2c55]"
									}), formatCount(post.likes)]
								})
							]
						}, post.id))
					}),
					tab === "Sounds" && sounds.map((sound) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setQuery(sound.title),
						className: "flex w-full items-center gap-3 px-4 py-3 text-left",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid size-12 place-items-center rounded-lg bg-[#111] text-white",
							children: "♪"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block font-semibold",
							children: sound.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[12px] text-[#8a8a8a]",
							children: [sound.uses, " posts"]
						})] })]
					}, sound.id)),
					tab === "Places" && places.map((place) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setQuery(place.name),
						className: "block w-full px-4 py-3 text-left",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block font-semibold",
							children: place.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[12px] text-[#8a8a8a]",
							children: [place.posts, " posts"]
						})]
					}, place.id)),
					tab === "Hashtags" && (tags.length ? tags : ["#couplegoals", "#fyp"]).map((tag) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setQuery(tag),
						className: "block w-full px-4 py-3 text-left font-semibold",
						children: tag
					}, tag)),
					q && posts.length === 0 && users.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "px-4 py-10 text-center text-sm text-[#8a8a8a]",
						children: "No results"
					})
				]
			})
		]
	}) });
}
function UserProfile({ handle, just, onBack, onOpenPost }) {
	const me = useFeed(useShallow((s) => ({
		name: s.name,
		handle: s.handle,
		avatar: s.avatar,
		bio: s.bio
	})));
	const follows = useFeed((s) => s.follows);
	const toggleFollow = useFeed((s) => s.toggleFollow);
	const [message, setMessage] = (0, import_react.useState)(false);
	const [draft, setDraft] = (0, import_react.useState)("");
	const [sent, setSent] = (0, import_react.useState)([]);
	const [tab, setTab] = (0, import_react.useState)("posts");
	const creator = creatorFor(handle, me);
	const followed = !!follows[creator.handle];
	const grid = creator.posts.filter((post) => tab === "reposts" ? post.repost : !post.repost && !post.locked);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Page, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col bg-white",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between px-2 pt-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackBtn, { onClick: onBack }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": "Activity",
						className: "text-lg",
						onClick: () => setSent((rows) => rows.length ? rows : ["New activity on this profile"]),
						children: "🔔"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": "Share profile",
						onClick: () => {
							navigator.clipboard?.writeText(`https://clipstudio.app/@${creator.handle}`);
							setSent((rows) => ["Link copied", ...rows]);
						},
						children: "↗"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-h-0 flex-1 overflow-y-auto",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between px-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-[22px] font-extrabold",
							children: creator.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[14px] text-[#666]",
							children: ["@", creator.handle]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: creator.avatar,
							alt: "",
							className: "size-[88px] rounded-full object-cover"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex gap-6 px-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
								n: creator.following,
								label: "Following"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
								n: creator.followers,
								label: "Followers"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
								n: creator.likes,
								label: "Likes"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex items-center gap-2 px-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => toggleFollow(creator.handle),
								className: `h-10 flex-1 rounded-md text-[15px] font-bold text-white ${followed ? "bg-[#8d8d8d]" : "bg-[#fe2c55]"}`,
								children: followed ? "Following" : "Follow"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setMessage(true),
								className: "h-10 flex-1 rounded-md bg-[#f1f1f2] text-[15px] font-bold",
								children: "Message"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Suggested",
								onClick: () => toggleFollow(creator.handle),
								className: "grid size-10 place-items-center rounded-md bg-[#f1f1f2]",
								children: "☺"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "px-4 py-3 text-[14px]",
						children: creator.bio
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex border-b border-[#eee]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabIcon, {
							on: tab === "posts",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Posts",
								onClick: () => setTab("posts"),
								className: "grid size-full place-items-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostsTabIcon, {
									className: "h-5 w-6",
									caret: tab === "posts"
								})
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabIcon, {
							on: tab === "reposts",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Reposts",
								onClick: () => setTab("reposts"),
								className: "grid size-full place-items-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RepostTabIcon, { className: "size-6" })
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-3 gap-px",
						children: grid.map((post) => {
							const watched = just === post.id || post.id.endsWith(`-${just}`);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onOpenPost(post.id),
								className: "relative aspect-[3/4] bg-[#ddd]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: post.src,
										alt: "",
										className: "size-full object-cover"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "absolute bottom-1 left-1 text-[12px] font-bold text-white drop-shadow",
										children: ["▶ ", formatCount(post.views)]
									}),
									watched && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "absolute right-1 bottom-1 rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold",
										children: "Just watched"
									})
								]
							}, post.id);
						})
					}),
					grid.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "py-16 text-center text-sm text-[#8a8a8a]",
						children: "No posts yet"
					})
				]
			}),
			message && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute inset-0 z-10 flex flex-col bg-white",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 px-2 pt-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackBtn, { onClick: () => setMessage(false) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-bold",
							children: creator.name
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex-1 space-y-2 overflow-y-auto px-4 py-3",
						children: sent.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "ml-auto w-fit rounded-2xl bg-[#fe2c55] px-3 py-2 text-sm text-white",
							children: line
						}, line))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						className: "flex gap-2 border-t px-3 py-2",
						onSubmit: (event) => {
							event.preventDefault();
							if (!draft.trim()) return;
							setSent((rows) => [...rows, draft.trim()]);
							setDraft("");
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: draft,
							onChange: (event) => setDraft(event.target.value),
							placeholder: "Message...",
							className: "h-10 flex-1 rounded-full bg-[#f1f1f2] px-3 text-sm outline-none"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							className: "text-sm font-bold text-[#fe2c55]",
							children: "Send"
						})]
					})
				]
			})
		]
	}) });
}
function WatchPage({ postId, owner, onBack, onInsights, onComment, onSearch }) {
	const post = postById(postId);
	const liked = useFeed((s) => !!s.likes[postId]);
	const saved = useFeed((s) => !!s.saves[postId]);
	const likeCount = useFeed((s) => s.likeCounts[postId]);
	const saveCount = useFeed((s) => s.saveCounts[postId]);
	const commentCount = useFeed((s) => s.commentCounts[postId]);
	const toggleLike = useFeed((s) => s.toggleLike);
	const toggleSave = useFeed((s) => s.toggleSave);
	const toggleFollow = useFeed((s) => s.toggleFollow);
	const followed = useFeed((s) => !!s.follows[post?.handle ?? ""]);
	const [paused, setPaused] = (0, import_react.useState)(false);
	const [promote, setPromote] = (0, import_react.useState)(false);
	const [privacy, setPrivacy] = (0, import_react.useState)(false);
	const [share, setShare] = (0, import_react.useState)(false);
	const [who, setWho] = (0, import_react.useState)("Everyone");
	const [copied, setCopied] = (0, import_react.useState)(false);
	if (!post) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Page, {
		tone: "dark",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "p-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackBtn, {
				onClick: onBack,
				light: true
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6",
				children: "This clip is unavailable."
			})]
		})
	});
	const comedy = post.handle === "animalslol4";
	const likes = likeCount ?? post.likes;
	const saves = saveCount ?? post.saves;
	const comments = commentCount ?? post.comments;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "absolute inset-0 z-[60] bg-black text-white",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "absolute inset-0",
				"aria-label": paused ? "Play" : "Pause",
				onClick: () => setPaused((v) => !v),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: post.src,
					alt: "",
					className: "size-full object-cover"
				})
			}),
			post.overlay && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "pointer-events-none absolute top-[42%] right-16 left-6 text-[22px] font-black uppercase leading-tight text-white [text-shadow:0_1px_0_#000,0_2px_8px_rgba(0,0,0,0.85)]",
				children: post.overlay
			}),
			paused && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "pointer-events-none absolute top-1/2 left-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-black/35 text-3xl",
				children: "▶"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "absolute inset-x-0 top-0 flex items-center justify-between px-2 pt-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackBtn, {
					onClick: onBack,
					light: true
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": "Search",
					onClick: onSearch,
					className: "grid size-9 place-items-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchIcon, { className: "size-6" })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute right-2 bottom-24 flex flex-col items-center gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => toggleFollow(post.handle),
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: post.avatar,
							alt: "",
							className: "size-12 rounded-full object-cover"
						}), !owner && !followed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "absolute -bottom-1 left-1/2 grid size-5 -translate-x-1/2 place-items-center rounded-full bg-[#fe2c55] text-sm font-bold",
							children: "+"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => toggleLike(post.id, post.likes),
						className: "flex flex-col items-center text-[12px] font-semibold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeartIcon, {
							filled: liked,
							className: `size-9 ${liked ? "text-[#fe2c55]" : "text-white"}`
						}), formatCount(likes)]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onComment,
						className: "flex flex-col items-center text-[12px] font-semibold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommentIcon, { className: "h-[26px] w-[29px] object-contain" }), formatCount(comments)]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => toggleSave(post.id, post.saves),
						className: "flex flex-col items-center text-[12px] font-semibold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SaveIcon, {
							filled: saved,
							className: `h-[31px] w-8 ${saved ? "text-[#ffd60a]" : "text-white"}`
						}), formatCount(saves)]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setShare(true),
						className: "flex flex-col items-center text-[12px] font-semibold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShareIcon, { className: "size-8" }), formatCount(post.shares)]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: post.avatar,
						alt: "",
						className: `size-10 rounded-full object-cover ${paused ? "" : "animate-spin"}`,
						style: { animationDuration: "8s" }
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-3 pt-16 pb-3",
				children: [
					post.id === "pin-water" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mb-2 flex flex-col gap-1.5",
						children: [{
							name: "R-k. Ram",
							text: "aago lagyo ki"
						}, {
							name: "loveroom 35",
							text: "still remembers"
						}].map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex w-fit max-w-full items-center gap-1.5 rounded-full bg-black/45 py-1 pr-3 pl-1 text-[12px] backdrop-blur-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: post.avatar,
								alt: "",
								className: "size-6 shrink-0 rounded-full object-cover"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "truncate",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold",
										children: row.name
									}),
									" ",
									row.text
								]
							})]
						}, row.name))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-[15px] font-bold",
						children: [
							post.name,
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-medium text-white/80",
								children: ["· ", shortDate(post.posted)]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 line-clamp-2 text-[14px]",
						children: post.caption
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-[13px]",
						children: ["♪ ", post.sound]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "mt-1 rounded bg-white/15 px-2 py-0.5 text-[12px]",
						children: "✂ Captions"
					}),
					owner && comedy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setPromote(true),
						className: "mt-2 block w-full truncate rounded-md bg-white/10 px-2 py-1.5 text-left text-[12px]",
						children: "Your content's fire—just needs more viewers. Spend $18 get 6,766 views"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-2 flex items-center justify-between",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[13px] font-semibold",
								children: [
									"▶ ",
									formatCount(post.views),
									comedy ? " views" : "",
									!comedy && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "ml-3",
										children: ["♡ ", formatCount(likes)]
									})
								]
							}),
							owner && !comedy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: onInsights,
								className: "rounded-full bg-white/15 px-3 py-1.5 text-[13px] font-semibold",
								children: "↗ More insights"
							}),
							owner && comedy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setPrivacy(true),
								className: "rounded-full bg-white/15 px-3 py-1.5 text-[13px] font-semibold",
								children: "Privacy settings"
							})
						]
					})
				]
			}),
			paused && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inset-x-0 bottom-0 h-0.5 bg-white/80" }),
			promote && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
				title: "Promote",
				onClose: () => setPromote(false),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm",
					children: "Spend $18 to reach about 6,766 more viewers. This preview does not charge a card."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setPromote(false),
					className: "mt-4 h-11 w-full rounded-md bg-[#f1f1f2] font-bold",
					children: "Not now"
				})]
			}),
			privacy && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
				title: "Who can watch",
				onClose: () => setPrivacy(false),
				children: [[
					"Everyone",
					"Friends",
					"Only you"
				].map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setWho(option),
					className: "flex w-full items-center justify-between py-3 text-left text-[15px]",
					children: [option, who === option && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[#fe2c55]",
						children: "✓"
					})]
				}, option)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setPrivacy(false),
					className: "mt-2 h-11 w-full font-bold text-[#fe2c55]",
					children: "Done"
				})]
			}),
			share && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
				title: "Share",
				onClose: () => setShare(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "h-11 w-full rounded-md bg-[#f1f1f2] font-semibold",
					onClick: () => {
						navigator.clipboard?.writeText(`https://clipstudio.app/@${post.handle}/video/${post.id}`);
						setCopied(true);
					},
					children: copied ? "Link copied" : "Copy link"
				})
			})
		]
	});
}
function Sheet({ title, onClose, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "absolute inset-0 z-10 flex flex-col justify-end bg-black/50",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "flex-1",
			"aria-label": "Close",
			onClick: onClose
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "rounded-t-2xl bg-white px-4 pt-4 pb-6 text-black",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-3 text-center text-[16px] font-bold",
				children: title
			}), children]
		})]
	});
}
var DURATION = {
	"pin-water": "47.97s",
	"c-pin-2": "12.03s"
};
function AnalysisPage({ postId, onBack, onStudio }) {
	const post = postById(postId);
	const [tab, setTab] = (0, import_react.useState)("overview");
	const [chip, setChip] = (0, import_react.useState)("gender");
	const [appeal, setAppeal] = (0, import_react.useState)(false);
	const [promote, setPromote] = (0, import_react.useState)(false);
	const comedy = post?.handle === "animalslol4";
	const thumbs = (comedy ? COMEDY_POSTS : MY_POSTS).slice(0, 6);
	if (!post) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Page, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Back, {
		onBack,
		title: "Video analysis"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "p-4",
		children: "Unavailable"
	})] });
	const ages = comedy ? VIDEO_AGES : AGES;
	const locations = comedy ? COMEDY_VIDEO_LOCATIONS : LOCATIONS;
	const traffic = comedy ? [{
		label: "For You",
		pct: 99.8
	}, {
		label: "Personal profile",
		pct: .2
	}] : [
		{
			label: "Search",
			pct: 95.2
		},
		{
			label: "For You",
			pct: 4.4
		},
		{
			label: "Other",
			pct: .3
		},
		{
			label: "Personal profile",
			pct: .1
		},
		{
			label: "Sound",
			pct: 0
		},
		{
			label: "Following",
			pct: 0
		}
	];
	const queries = comedy ? [] : [
		{
			label: "romantic videos best romance",
			pct: 6.2
		},
		{
			label: "love",
			pct: 1.2
		},
		{
			label: "Best romantic videos",
			pct: .9
		},
		{
			label: "yêu nhau",
			pct: .7
		},
		{
			label: "Çok Romantik Aşk Videoları",
			pct: .7
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Page, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Back, {
				onBack,
				title: "Video analysis",
				right: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onStudio,
					className: "rounded-full bg-white px-3 py-1 text-[12px] font-semibold",
					children: "Studio"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-h-0 flex-1 overflow-y-auto pb-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-2 text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative mx-auto h-28 w-20 overflow-hidden rounded-md",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: post.src,
								alt: "",
								className: "size-full object-cover"
							}), DURATION[post.id] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "absolute inset-x-0 bottom-1 text-[11px] font-bold text-white",
								children: DURATION[post.id]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-[13px] text-[#666]",
							children: ["Posted on ", post.posted]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mb-2 grid grid-cols-5 px-2 text-center text-[12px]",
						children: [
							["▶", formatCount(post.views)],
							["♡", formatCount(post.likes)],
							["💬", formatCount(post.comments)],
							["↗", formatCount(post.shares)],
							["▣", formatCount(post.saves)]
						].map(([icon, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-lg",
							children: icon
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-bold",
							children: value
						})] }, icon))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex justify-around border-b border-[#e6e6e6] text-[14px]",
						children: [
							"inspiration",
							"overview",
							"viewers",
							"engagement"
						].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setTab(item),
							className: `relative px-1 py-2 capitalize ${tab === item ? "font-bold" : "text-[#666]"}`,
							children: [
								item === "inspiration" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute top-2 -right-2 size-1.5 rounded-full bg-[#fe2c55]" }),
								item,
								tab === item && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inset-x-0 bottom-0 h-0.5 bg-black" })
							]
						}, item))
					}),
					tab === "overview" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						!comedy && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setAppeal(true),
							className: "mx-3 mt-3 block rounded-xl bg-[#fff4e8] px-3 py-3 text-left text-[13px] text-[#5c4632]",
							children: ["Your video is not eligible for recommendation in the For You feed. If you disagree with the content restriction, you can appeal.", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "float-right",
								children: "›"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-bold",
								children: "Key metrics"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[12px] text-[#8a8a8a]",
								children: "Updated on 11/21/2026."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-2 grid grid-cols-2 gap-2",
								children: (comedy ? [
									["Video views", formatCount(post.views)],
									["Total play time", "—"],
									["Average watch time", "—"],
									["Watched full video", "—"],
									["New followers", "3"]
								] : [
									["Video views", "1.4M"],
									["Total play time", "2097h:16m"],
									["Average watch time", "4.2s"],
									["Watched full video", "0.63%"],
									["New followers", "702"]
								]).map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-[#f7fbff] p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[12px] text-[#666]",
										children: label
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[20px] font-extrabold",
										children: value
									})]
								}, label))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AreaChart, {
									series: comedy ? [
										18,
										3,
										2,
										2,
										2,
										2,
										2
									] : [
										8,
										22,
										9,
										8,
										10,
										16,
										14
									],
									start: comedy ? "Oct 14" : "Post",
									end: comedy ? "Oct 20" : "Now",
									ticks: comedy ? [
										"10K",
										"6.7K",
										"3.3K"
									] : [
										"27.8K",
										"18.5K",
										"9.3K"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-[12px] text-[#8a8a8a]",
									children: "Chart shows the data trend during the first 7 days after posting."
								})]
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mb-2 font-bold",
							children: "Traffic source"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bars, { rows: traffic })] }),
						!comedy && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mb-2 font-bold",
							children: "Search queries"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bars, { rows: queries })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-bold",
							children: "Retention rate"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-[14px]",
							children: comedy ? "On average, viewers watched 63% of your video. Most viewers stopped watching at 0:02." : "On average, viewers watched 63% of this video. Most stopped at 0:02."
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setPromote(true),
							className: "mx-3 mb-3 flex w-[calc(100%-1.5rem)] items-center justify-between rounded-2xl bg-white px-3 py-3 text-left",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block font-bold",
								children: "Want more traffic?"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[13px] text-[#666]",
								children: "Use Promote to grow your audience."
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "›" })]
						})
					] }),
					tab === "inspiration" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-bold",
							children: "Creation inspiration"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[13px] text-[#666]",
							children: "Discover your next big idea."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-3 space-y-3",
							children: TOPICS.slice(0, 6).map((topic, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: thumbs[index]?.src ?? post.src,
									alt: "",
									className: "size-12 rounded object-cover"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "line-clamp-2 text-[13px] font-semibold",
										children: topic.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[12px] text-[#8a8a8a]",
										children: topic.views
									})]
								})]
							}, topic.title))
						})
					] }),
					tab === "viewers" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mb-3 flex gap-2",
							children: [
								"gender",
								"age",
								"locations"
							].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setChip(item),
								className: `rounded-full px-3 py-1 text-[13px] capitalize ${chip === item ? "bg-[#d9f4ff] font-semibold" : "bg-[#f1f1f2]"}`,
								children: item
							}, item))
						}),
						chip === "gender" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HalfDonut, { parts: [
							{
								pct: 78,
								color: "#1d6fe8"
							},
							{
								pct: 16,
								color: "#7eb6ff"
							},
							{
								pct: 6,
								color: "#d6e6ff"
							}
						] }), [
							["Male", "78%"],
							["Female", "16%"],
							["Other", "6%"]
						].map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "flex justify-between py-1 text-[14px]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: value })]
						}, label))] }),
						chip === "age" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bars, { rows: ages }),
						chip === "locations" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bars, { rows: locations })
					] }),
					tab === "engagement" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-bold",
						children: "Top words used in comments"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-[14px] text-[#666]",
						children: "Top word insights are not ready yet. Please check back later."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-bold",
							children: "Likes"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[13px] text-[#666]",
							children: "Most viewers liked this video at 0:00."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: post.src,
							alt: "",
							className: "mx-auto mt-2 h-40 w-28 rounded-md object-cover"
						})
					] })] })
				]
			}),
			appeal && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
				title: "Appeal",
				onClose: () => setAppeal(false),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm",
					children: "Appeal sent for review. This demo does not contact a real moderation queue."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "mt-3 h-11 w-full rounded-md bg-[#fe2c55] font-bold text-white",
					onClick: () => setAppeal(false),
					children: "Done"
				})]
			}),
			promote && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
				title: "Promote",
				onClose: () => setPromote(false),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm",
					children: "Promote is preview-only and does not spend money."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "mt-3 h-11 w-full rounded-md bg-[#f1f1f2] font-bold",
					onClick: () => setPromote(false),
					children: "Not now"
				})]
			})
		]
	}) });
}
function EditProfile({ onBack, onStudio }) {
	const profile = useFeed(useShallow((s) => ({
		name: s.name,
		handle: s.handle,
		bio: s.bio,
		avatar: s.avatar,
		link: s.link
	})));
	const updateProfile = useFeed((s) => s.updateProfile);
	const [field, setField] = (0, import_react.useState)(null);
	const [draft, setDraft] = (0, import_react.useState)("");
	const [copied, setCopied] = (0, import_react.useState)(false);
	const [order, setOrder] = (0, import_react.useState)(false);
	const [bioFirst, setBioFirst] = (0, import_react.useState)(true);
	const [avatarOpen, setAvatarOpen] = (0, import_react.useState)(false);
	const [ai, setAi] = (0, import_react.useState)(false);
	const rows = bioFirst ? [[
		"Bio",
		profile.bio || "Add bio",
		"bio"
	], [
		"Links",
		profile.link || "Add link",
		"link"
	]] : [[
		"Links",
		profile.link || "Add link",
		"link"
	], [
		"Bio",
		profile.bio || "Add bio",
		"bio"
	]];
	function open(key) {
		setField(key);
		setDraft(key === "link" ? profile.link : profile[key]);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Page, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Back, {
				onBack,
				title: "Edit profile"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-h-0 flex-1 overflow-y-auto pb-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setAvatarOpen(true),
						className: "mx-3 flex h-14 w-[calc(100%-1.5rem)] items-center justify-between rounded-xl bg-[#2de2c5] px-3 font-bold text-white",
						children: ["Create your avatar ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "›" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "relative inline-block cursor-pointer",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: profile.avatar,
									alt: "",
									className: "size-24 rounded-full object-cover"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "absolute inset-0 grid place-items-center rounded-full bg-black/35 text-white",
									children: "📷"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "file",
									accept: "image/*",
									className: "sr-only",
									onChange: (event) => {
										const file = event.target.files?.[0];
										if (!file) return;
										const reader = new FileReader();
										reader.onload = () => updateProfile({ avatar: String(reader.result ?? "") });
										reader.readAsDataURL(file);
									}
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 font-semibold text-[#1aa6a6]",
							children: "Edit photo or Avatar"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "mt-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "Name",
								value: profile.name,
								onClick: () => open("name")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "Username",
								value: profile.handle,
								onClick: () => open("handle")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "flex w-full items-center justify-between py-2 text-left text-[14px] text-[#444]",
								onClick: () => {
									navigator.clipboard?.writeText(`https://clipstudio.app/@${profile.handle}`);
									setCopied(true);
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "truncate",
									children: ["clipstudio.app/@", profile.handle]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copied ? "Copied" : "⧉" })]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "px-4 pb-1 text-[13px] text-[#8a8a8a]",
						children: "Basic info"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: rows.map(([label, value, key]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
						label,
						value,
						onClick: () => open(key)
					}, key)) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "px-4 pb-1 text-[13px] text-[#8a8a8a]",
						children: "Others"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
						label: "AI self",
						value: "Add AI self",
						onClick: () => setAi(true)
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setOrder(true),
						className: "px-4 py-2 text-[15px] font-semibold",
						children: "Change display order"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onStudio,
						className: "flex w-full items-center justify-between py-1 text-left font-semibold",
						children: ["Studio ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "≡" })]
					}) })
				]
			}),
			field && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
				title: field,
				onClose: () => setField(null),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: draft,
					onChange: (event) => setDraft(event.target.value),
					className: "h-11 w-full rounded-xl bg-[#f1f1f2] px-3 outline-none"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "mt-3 h-11 w-full rounded-md bg-[#fe2c55] font-bold text-white",
					onClick: () => {
						updateProfile({ [field]: draft.trim() });
						setField(null);
					},
					children: "Save"
				})]
			}),
			order && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
				title: "Display order",
				onClose: () => setOrder(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "h-11 w-full rounded-md bg-[#f1f1f2] font-semibold",
					onClick: () => {
						setBioFirst((v) => !v);
						setOrder(false);
					},
					children: "Swap bio and links"
				})
			}),
			avatarOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
				title: "Avatar",
				onClose: () => setAvatarOpen(false),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm",
					children: "Pick a stand-in color. A generated likeness is not created here."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 flex gap-2",
					children: [
						"#2de2c5",
						"#fe2c55",
						"#1d6fe8",
						"#111"
					].map((color) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": color,
						className: "size-10 rounded-full",
						style: { background: color },
						onClick: () => setAvatarOpen(false)
					}, color))
				})]
			}),
			ai && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
				title: "AI self",
				onClose: () => setAi(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm",
					children: "AI self is not connected. Nothing is uploaded."
				})
			})
		]
	}) });
}
function Row({ label, value, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick,
		className: "flex w-full items-center gap-3 py-2.5 text-left",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "w-24 text-[14px] text-[#666]",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "min-w-0 flex-1 truncate font-semibold",
				children: value
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-[#bbb]",
				children: "›"
			})
		]
	});
}
function StudioPage({ onBack, onAnalytics }) {
	const comedy = useFeed((s) => s.handle) === "animalslol4";
	const [gear, setGear] = (0, import_react.useState)(false);
	const [join, setJoin] = (0, import_react.useState)(null);
	const [paid, setPaid] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Page, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col bg-[#f5f5f5]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Back, {
				onBack,
				title: "Studio",
				right: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": "Studio settings",
					onClick: () => setGear(true),
					children: "⚙"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-h-0 flex-1 overflow-y-auto pb-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onAnalytics,
						className: "mx-3 mb-3 block w-[calc(100%-1.5rem)] rounded-2xl bg-white p-4 text-left",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-bold",
							children: ["Analytics ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "float-right",
								children: "›"
							})]
						}), comedy ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-[14px]",
							children: [
								"Net followers ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "1" }),
								" · Likes ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "29" })
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-[14px]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "44.6K" }),
								" views · ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "5,237" }),
								" followers"
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[13px]",
						children: "Post when the time is right with Scheduled Posts."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "mt-2 font-bold text-[#fe2c55]",
						onClick: () => setJoin("Scheduled"),
						children: "Set up"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-3 mb-3 grid grid-cols-2 gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setJoin("Video gifts"),
							className: "rounded-2xl bg-[#f6e7c8] p-3 text-left",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-bold",
									children: "Video gifts"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[12px]",
									children: "Gifts on your top posts. Preview only."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-3 inline-block rounded-full bg-white px-4 py-1 text-sm font-bold",
									children: "Join"
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setJoin("Service+"),
							className: "rounded-2xl bg-[#f6f38a] p-3 text-left",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-bold",
									children: "Service+"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[12px]",
									children: "Connections while you are LIVE."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-3 inline-block rounded-full bg-white px-4 py-1 text-sm font-bold",
									children: "Join"
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mx-3 mb-3 grid grid-cols-4 gap-2 text-center text-[11px]",
						children: [
							"Work with Artists",
							"LIVE rewards",
							"Creator Marketplace",
							"Subscription"
						].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setJoin(item),
							className: "rounded-xl bg-white px-1 py-3 font-semibold",
							children: item
						}, item))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setPaid(true),
						className: "mx-3 mb-3 h-11 w-[calc(100%-1.5rem)] rounded-xl bg-white font-semibold",
						children: "More ways to get paid"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mb-2 font-bold",
						children: "Inspiration"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: TOPICS.slice(0, 8).map((topic, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center justify-between gap-2 py-1.5 text-[13px]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "min-w-0 truncate",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {
								className: "mr-2",
								children: index + 1
							}), topic.title]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "shrink-0 text-[#8a8a8a]",
							children: topic.views
						})]
					}, topic.title)) })] })
				]
			}),
			gear && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
				title: "Studio settings",
				onClose: () => setGear(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm",
					children: "Notifications for this preview account stay on this device."
				})
			}),
			(join || paid) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
				title: join ?? "Payouts",
				onClose: () => {
					setJoin(null);
					setPaid(false);
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm",
					children: "Request noted. No payment account is connected, and nothing is charged."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "mt-3 h-11 w-full rounded-md bg-[#111] font-bold text-white",
					onClick: () => {
						setJoin(null);
						setPaid(false);
					},
					children: "OK"
				})]
			})
		]
	}) });
}
var FOLLOWER_LOCS = [
	{
		label: "Romania",
		pct: 18.6
	},
	{
		label: "Italy",
		pct: 7
	},
	{
		label: "Germany",
		pct: 3.6
	},
	{
		label: "Spain",
		pct: 3.6
	},
	{
		label: "France",
		pct: 3.3
	}
];
var VIEWER_365 = [
	{
		label: "Romania",
		pct: 19.6
	},
	{
		label: "Türkiye",
		pct: 14.6
	},
	{
		label: "Italy",
		pct: 6.3
	},
	{
		label: "Kazakhstan",
		pct: 4.7
	},
	{
		label: "Ukraine",
		pct: 4.1
	}
];
function AnalyticsPage({ onBack }) {
	const comedy = useFeed((s) => s.handle) === "animalslol4";
	const [tab, setTab] = (0, import_react.useState)("overview");
	const [range, setRange] = (0, import_react.useState)("7");
	const [sort, setSort] = (0, import_react.useState)("views");
	const [insight, setInsight] = (0, import_react.useState)("gender");
	const [moreLoc, setMoreLoc] = (0, import_react.useState)(false);
	const [clock, setClock] = (0, import_react.useState)("hours");
	const [banner, setBanner] = (0, import_react.useState)(true);
	const pack = (comedy ? COMEDY_OVERVIEW : OVERVIEW)[range];
	const posts = (comedy ? COMEDY_TOP_POSTS : TOP_POSTS)[sort];
	const locations = comedy ? COMEDY_LOCATIONS : range === "365" ? VIEWER_365 : LOCATIONS;
	const ages = comedy ? COMEDY_AGES : AGES;
	const hours = comedy ? COMEDY_HOURS : HOURS;
	const viewers = comedy ? COMEDY_VIEWERS[range] ?? (range === "365" ? COMEDY_VIEWERS["365"] : void 0) : void 0;
	const gender = comedy ? range === "365" ? {
		male: 85,
		female: 12,
		other: 3
	} : {
		male: viewers?.male ?? 89,
		female: viewers?.female ?? 9,
		other: viewers?.other ?? 2
	} : {
		male: 89,
		female: 9,
		other: 2
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Page, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Back, {
				onBack,
				title: "Analytics"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex gap-3 overflow-x-auto px-3 text-[14px]",
				children: [
					"inspiration",
					"overview",
					"content",
					"viewers",
					"followers"
				].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setTab(item),
					className: `relative shrink-0 pb-2 capitalize ${tab === item ? "font-bold" : "text-[#666]"}`,
					children: [
						item === "inspiration" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute -top-0.5 -right-2 size-1.5 rounded-full bg-[#fe2c55]" }),
						item,
						tab === item && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inset-x-0 bottom-0 h-0.5 bg-black" })
					]
				}, item))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex gap-2 overflow-x-auto px-3 py-2",
				children: RANGES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setRange(item.id),
					className: `shrink-0 rounded-full px-3 py-1.5 text-[13px] font-semibold ${range === item.id ? "bg-black text-white" : "bg-[#ececec]"}`,
					children: item.label
				}, item.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-h-0 flex-1 overflow-y-auto pb-8",
				children: [
					tab === "inspiration" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: TOPICS.map((topic, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "flex justify-between gap-2 py-2 text-[14px]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "truncate",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {
								className: "mr-2",
								children: index + 1
							}), topic.title]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: topic.views })]
					}, topic.title)) }),
					tab === "overview" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-bold",
								children: "Key metrics"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[12px] text-[#8a8a8a]",
								children: pack.period
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-2 grid grid-cols-2 gap-2",
								children: pack.metrics.map((metric) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-[#f7fbff] p-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[12px] text-[#666]",
											children: metric.label
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[22px] font-extrabold leading-tight",
											children: metric.value
										}),
										metric.delta && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: `text-[12px] ${metric.up === false ? "text-[#8a8a8a]" : "text-[#1d6fe8]"}`,
											children: [
												metric.up === false ? "↓" : "↑",
												" ",
												metric.delta
											]
										})
									]
								}, metric.label))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AreaChart, {
									series: pack.series,
									start: pack.start,
									end: pack.end
								})
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mb-2 font-bold",
							children: "Traffic source"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bars, { rows: pack.traffic })] }),
						pack.queries.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mb-2 font-bold",
							children: "Search queries"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bars, { rows: pack.queries })] })
					] }),
					tab === "content" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [comedy && range === "365" && banner && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-3 mb-3 rounded-xl bg-white p-3 text-[13px]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-bold",
							children: ["Update to “Posts” ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "float-right",
								onClick: () => setBanner(false),
								children: "×"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[#666]",
							children: "This section moved. You can still view posts on your profile."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-bold",
							children: "Your top posts"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-2 flex gap-2 overflow-x-auto",
							children: [
								["views", "Most views"],
								["viewers", "Most new viewers"],
								["likes", "Most likes"],
								["follows", "New followers"]
							].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setSort(id),
								className: `shrink-0 rounded-md px-2 py-1 text-[12px] ${sort === id ? "bg-[#d9f4ff] font-semibold" : "bg-[#f1f1f2]"}`,
								children: label
							}, id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-3",
							children: posts.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex gap-2 py-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "w-4 text-[13px] text-[#888]",
										children: index + 1
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: item.src,
										alt: "",
										className: "size-12 rounded object-cover"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "min-w-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "line-clamp-2 text-[13px] font-semibold",
												children: item.title
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block text-[12px] text-[#666]",
												children: item.meta
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[12px] text-[#999]",
												children: item.when
											})
										]
									})
								]
							}, `${item.title}-${index}`))
						})
					] })] }),
					tab === "viewers" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						viewers && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-bold",
							children: "Key metrics"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2 grid grid-cols-2 gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-[#f7fbff] p-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[12px]",
										children: "Total viewers"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[22px] font-extrabold",
										children: viewers.total
									}),
									viewers.totalDelta && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[12px] text-[#1d6fe8]",
										children: ["↑ ", viewers.totalDelta]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-white p-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[12px]",
										children: "New viewers"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[22px] font-extrabold",
										children: viewers.fresh
									}),
									viewers.freshDelta && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[12px] text-[#1d6fe8]",
										children: ["↑ ", viewers.freshDelta]
									})
								]
							})]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AreaChart, {
							series: comedy ? range === "365" ? [
								1,
								1,
								2,
								4,
								14,
								8
							] : COMEDY_OVERVIEW["7"].series : range === "365" ? OVERVIEW["365"].series : [
								12,
								11,
								4,
								4,
								14,
								8,
								5
							],
							start: comedy ? "Nov 14" : "Nov 15",
							end: comedy ? "Nov 20" : "Nov 21"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-bold",
								children: "Viewer insights"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "my-2 flex gap-2",
								children: [
									"gender",
									"age",
									"locations"
								].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setInsight(item),
									className: `rounded-full px-3 py-1 text-[13px] capitalize ${insight === item ? "bg-[#d9f4ff]" : "bg-[#f1f1f2]"}`,
									children: item
								}, item))
							}),
							insight === "gender" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HalfDonut, { parts: [
									{
										pct: gender.male,
										color: "#1d6fe8"
									},
									{
										pct: gender.female,
										color: "#7eb6ff"
									},
									{
										pct: gender.other,
										color: "#d6e6ff"
									}
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "flex justify-between text-[14px]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Male" }),
										gender.male,
										"%"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "flex justify-between text-[14px]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Female" }),
										gender.female,
										"%"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "flex justify-between text-[14px]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Other" }),
										gender.other,
										"%"
									]
								})
							] }),
							insight === "age" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bars, { rows: ages }),
							insight === "locations" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bars, { rows: moreLoc ? locations : locations.slice(0, 5) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setMoreLoc((v) => !v),
								className: "mt-3 h-10 w-full rounded-lg bg-[#f1f1f2] font-semibold",
								children: "See more"
							})] })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-bold",
								children: "Most active times"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "my-2 flex gap-2",
								children: ["hours", "days"].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setClock(item),
									className: `rounded-full px-3 py-1 text-[13px] capitalize ${clock === item ? "bg-[#d9f4ff]" : "bg-[#f1f1f2]"}`,
									children: item
								}, item))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[14px]",
								children: comedy ? "In the last 7 days, your viewers were most active on Friday, between 3pm to 4pm." : "In the last 7 days, your viewers were most active on Saturday, between 4am to 5am."
							}),
							clock === "hours" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-3 flex h-24 items-end gap-0.5",
								children: hours.map((value, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `flex-1 rounded-sm ${index === hours.indexOf(Math.max(...hours)) ? "bg-[#1d6fe8]" : "bg-[#b9d7f5]"}`,
									style: { height: `${value / Math.max(...hours) * 100}%` }
								}, index))
							}),
							clock === "days" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-[13px] text-[#666]",
								children: comedy ? "Friday is the busiest day." : "Saturday is the busiest day."
							})
						] })
					] }),
					tab === "followers" && (comedy ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mx-3 mb-3 rounded-xl bg-[#fff4e5] px-3 py-2 text-center text-[13px] text-[#8a5a12]",
							children: "Get more insights once you reach 100 followers"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-bold",
							children: "Key metrics"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2 grid grid-cols-2 gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "h-20 rounded-xl bg-[#f7fbff] p-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[12px]",
										children: "Total followers"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[22px] font-extrabold",
										children: "—"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-[#999]",
										children: "All time"
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "h-20 rounded-xl bg-[#f7f7f7] p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[12px]",
									children: "Net followers"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[22px] font-extrabold",
									children: "—"
								})]
							})]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-bold",
								children: "Follower insights"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bars, { rows: ages.map(() => ({
								label: "—",
								pct: 0
							})) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[13px] text-[#8a8a8a]",
								children: "Information will be displayed when there is enough data."
							})
						] })
					] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						range === "365" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mx-3 mb-3 rounded-xl bg-[#fff4e5] px-3 py-2 text-center text-[13px] text-[#8a5a12]",
							children: "Get more insights once you reach 100 followers"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-bold",
								children: "Key metrics"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[12px] text-[#8a8a8a]",
								children: range === "60" ? "Sep 23 - Nov 21" : range === "365" ? "Nov 22, 2025 - Nov 21, 2026" : "Nov 15 - Nov 21"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2 grid grid-cols-2 gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-[#f7fbff] p-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[12px]",
											children: "Total followers"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[22px] font-extrabold",
											children: "5,237"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px]",
											children: "All time"
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-white p-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[12px]",
											children: "Net followers"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[22px] font-extrabold",
											children: range === "60" ? "217" : range === "7" ? "-5" : "—"
										}),
										range === "7" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[12px] text-[#888]",
											children: "↓ -6 (-600%)"
										}),
										range === "60" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[12px] text-[#888]",
											children: "↓ -82 (-27.4%)"
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AreaChart, {
								series: range === "365" ? [
									2,
									8,
									9,
									9,
									9,
									8
								] : [
									8,
									8,
									8,
									8,
									8,
									8
								],
								start: range === "60" ? "Sep 23" : "Nov 15",
								end: "Nov 21",
								ticks: [
									"6K",
									"4K",
									"2K"
								]
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-bold",
								children: "Follower insights"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "my-2 flex gap-2",
								children: [
									"gender",
									"age",
									"locations"
								].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setInsight(item),
									className: `rounded-full px-3 py-1 text-[13px] capitalize ${insight === item ? "bg-[#d9f4ff]" : "bg-[#f1f1f2]"}`,
									children: item
								}, item))
							}),
							insight === "gender" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HalfDonut, { parts: [
									{
										pct: 66,
										color: "#1d6fe8"
									},
									{
										pct: 34,
										color: "#7eb6ff"
									},
									{
										pct: 0,
										color: "#d6e6ff"
									}
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Male" }), "66%"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Female" }), "34%"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Other" }), "0%"]
								})
							] }),
							insight === "age" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bars, { rows: AGES }),
							insight === "locations" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bars, { rows: FOLLOWER_LOCS })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-bold",
							children: "Most active times"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[14px]",
							children: "Over the past 7 days, most of your followers were active on Nov 16 at 10am."
						})] })
					] }))
				]
			})
		]
	}) });
}
var PEOPLE = [
	{
		name: "Jose Lujantiti",
		handle: "jose",
		sub: "Follows you",
		avatar: "/media/ava-noah.jpg"
	},
	{
		name: "Lina Brooks",
		handle: "linabrooks",
		sub: "Follows you",
		avatar: "/media/ava-lina.jpg"
	},
	{
		name: "Mira Solano",
		handle: "mirasolano",
		sub: "Suggested",
		avatar: "/media/ava-mira.jpg"
	}
];
function PeoplePage({ mode, onBack, onOpenUser }) {
	const follows = useFeed((s) => s.follows);
	const toggleFollow = useFeed((s) => s.toggleFollow);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Page, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col bg-white",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Back, {
			onBack,
			title: mode === "followers" ? "Followers" : "Following"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "px-4",
			children: PEOPLE.map((person) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex items-center gap-3 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => onOpenUser(person.handle),
					className: "flex min-w-0 flex-1 items-center gap-3 text-left",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: person.avatar,
						alt: "",
						className: "size-12 rounded-full object-cover"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block font-bold",
						children: person.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-[13px] text-[#8a8a8a]",
						children: [
							"@",
							person.handle,
							" · ",
							person.sub
						]
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => toggleFollow(person.handle),
					className: `rounded-md px-3 py-1.5 text-[13px] font-bold text-white ${follows[person.handle] ? "bg-[#8d8d8d]" : "bg-[#fe2c55]"}`,
					children: follows[person.handle] ? "Following" : "Follow back"
				})]
			}, person.handle))
		})]
	}) });
}
function SettingsPage({ onBack }) {
	const privateAccount = useFeed((s) => s.privateAccount);
	const muted = useFeed((s) => s.muted);
	const togglePrivate = useFeed((s) => s.togglePrivate);
	const toggleMuted = useFeed((s) => s.toggleMuted);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Page, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col bg-white",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Back, {
			onBack,
			title: "Settings and privacy"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: togglePrivate,
					className: "flex w-full items-center justify-between border-b border-[#f1f1f2] py-4 text-left",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block font-semibold",
						children: "Private account"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[13px] text-[#8a8a8a]",
						children: "Only followers see private posts"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `h-6 w-11 rounded-full p-0.5 ${privateAccount ? "bg-[#fe2c55]" : "bg-[#ddd]"}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `block size-5 rounded-full bg-white ${privateAccount ? "ml-auto" : ""}` })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: toggleMuted,
					className: "flex w-full items-center justify-between border-b border-[#f1f1f2] py-4 text-left",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block font-semibold",
						children: "Muted"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[13px] text-[#8a8a8a]",
						children: "Keep the feed quiet"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `h-6 w-11 rounded-full p-0.5 ${muted ? "bg-[#fe2c55]" : "bg-[#ddd]"}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `block size-5 rounded-full bg-white ${muted ? "ml-auto" : ""}` })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "py-4 text-[13px] text-[#8a8a8a]",
					children: "Liked videos can be made public from this privacy switch. This preview stays on this device."
				})
			]
		})]
	}) });
}
function ProfileScreen({ onOpenPost, onEdit, onStudio, onAnalytics, onPeople, onSettings, onSearch, onNote }) {
	const profile = useFeed(useShallow((s) => ({
		name: s.name,
		handle: s.handle,
		bio: s.bio,
		note: s.note,
		avatar: s.avatar,
		stats: s.stats
	})));
	const likes = useFeed((s) => s.likes);
	const saves = useFeed((s) => s.saves);
	const switchAccount = useFeed((s) => s.switchAccount);
	const comedy = profile.handle === "animalslol4";
	const [tab, setTab] = (0, import_react.useState)("posts");
	const [sort, setSort] = (0, import_react.useState)("latest");
	const [sortOpen, setSortOpen] = (0, import_react.useState)(false);
	const [fav, setFav] = (0, import_react.useState)("posts");
	const [banner, setBanner] = (0, import_react.useState)(true);
	const [menu, setMenu] = (0, import_react.useState)(false);
	const [accounts, setAccounts] = (0, import_react.useState)(false);
	const [college, setCollege] = (0, import_react.useState)(null);
	const [collegeOpen, setCollegeOpen] = (0, import_react.useState)(false);
	const [draftCollege, setDraftCollege] = (0, import_react.useState)("");
	const [find, setFind] = (0, import_react.useState)(false);
	const [cal, setCal] = (0, import_react.useState)(false);
	const [likedTip, setLikedTip] = (0, import_react.useState)(true);
	const grid = (0, import_react.useMemo)(() => {
		const base = comedy ? COMEDY_POSTS : MY_POSTS;
		if (tab === "posts") {
			const rows = base.filter((post) => !post.locked && !post.repost);
			return sort === "popular" ? [...rows].sort((a, b) => b.views - a.views) : rows;
		}
		if (tab === "private") return base.filter((post) => post.locked);
		if (tab === "reposts") return base.filter((post) => post.repost);
		if (tab === "saved") {
			if (comedy || fav !== "posts") return [];
			return [...MY_POSTS, ...COMEDY_POSTS].filter((post) => saves[post.id]);
		}
		return [
			...MY_POSTS,
			...COMEDY_POSTS,
			...CLIPS.map((clip) => postById(clip.id)).filter(Boolean)
		].filter((post) => likes[post.id]);
	}, [
		comedy,
		tab,
		sort,
		fav,
		saves,
		likes
	]);
	const hideEmpty = comedy && (tab === "reposts" || tab === "saved");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative h-full overflow-y-auto bg-white text-black",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between px-3 pt-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": "Edit profile",
					onClick: onEdit,
					className: "grid size-9 place-items-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PencilIcon, { className: "size-6" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "Calendar",
							onClick: () => setCal(true),
							className: "relative grid size-9 place-items-center",
							children: comedy ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[13px] font-bold",
								children: ["12", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "ml-0.5 rounded bg-[#ff8a00] px-1 text-[10px] text-white",
									children: "ma"
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StarCalendarIcon, { className: "size-6" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "absolute -top-0.5 -right-0.5 grid size-4 place-items-center rounded-full bg-[#fe2c55] text-[9px] font-bold text-white",
								children: "2"
							})] })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"aria-label": "Find friends",
							onClick: () => setFind(true),
							className: "relative grid size-9 place-items-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
								viewBox: "0 0 24 24",
								className: "size-6",
								"aria-hidden": "true",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx: "10",
										cy: "8",
										r: "3",
										fill: "none",
										stroke: "currentColor",
										strokeWidth: "1.7"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
										d: "M4.5 19c.6-3 2.6-4.5 5.5-4.5s4.9 1.5 5.5 4.5",
										fill: "none",
										stroke: "currentColor",
										strokeWidth: "1.7"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
										d: "M18 8v5M15.5 10.5h5",
										fill: "none",
										stroke: "currentColor",
										strokeWidth: "1.7",
										strokeLinecap: "round"
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "absolute -top-1 -right-1 grid size-4 place-items-center rounded-full bg-[#fe2c55] text-[9px] font-bold text-white",
								children: "2"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "Menu",
							onClick: () => setMenu(true),
							className: "grid size-9 place-items-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuIcon, { className: "size-6" })
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between px-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setAccounts(true),
						className: "flex items-center gap-1 text-left text-[22px] font-extrabold tracking-tight",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "truncate",
								children: profile.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid size-5 place-items-center rounded-full bg-[#fe2c55] text-[11px] text-white",
								children: "4"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm",
								children: "▾"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-[14px] text-[#666]",
						children: ["@", profile.handle]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex shrink-0 flex-col items-end",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onNote,
						className: "relative mb-1 whitespace-nowrap rounded-2xl border border-[#ececec] bg-white px-2.5 py-1 text-[12px] leading-none text-[#161823] shadow-sm",
						children: [profile.note, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute -bottom-1 right-7 size-2 rotate-45 border-r border-b border-[#ececec] bg-white" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: profile.avatar,
							alt: "",
							className: "size-[84px] rounded-full object-cover"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "absolute right-0 bottom-0 grid size-6 place-items-center rounded-full border-2 border-white bg-[#25f4ee] text-sm font-bold text-white",
							children: "+"
						})]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex gap-6 px-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => onPeople("following"),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							n: profile.stats.following,
							label: "Following"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => onPeople("followers"),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							n: profile.stats.followers,
							label: comedy && profile.stats.followers === "1" ? "Follower" : "Followers"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setTab("liked"),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							n: profile.stats.likes,
							label: comedy && profile.stats.likes === "1" ? "Like" : "Likes"
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-4 pt-3 text-[14px]",
				children: profile.bio
			}),
			comedy && (college ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => setCollegeOpen(true),
				className: "mx-4 mt-2 rounded-md bg-[#f1f1f2] px-3 py-1 text-[13px] font-semibold",
				children: college
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => setCollegeOpen(true),
				className: "mx-4 mt-2 rounded-md bg-[#f1f1f2] px-3 py-1 text-[13px] font-semibold text-[#666]",
				children: "+ Add college"
			})),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: onStudio,
				className: "mx-4 mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#e5e5e5] bg-white px-3 py-1 text-[13px] font-semibold shadow-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "grid size-4 place-items-center rounded-full bg-[#fe2c55] text-[8px] leading-none text-white",
					children: "▶"
				}), "Studio"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex border-b border-[#eee]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabIcon, {
						on: tab === "posts",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "Posts",
							className: "grid size-full place-items-center",
							onClick: () => {
								setTab("posts");
								setSortOpen((open) => tab === "posts" ? !open : false);
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostsTabIcon, {
								className: "h-5 w-7",
								caret: tab === "posts"
							})
						})
					}),
					comedy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabIcon, {
						on: tab === "reposts",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "Reposts",
							className: "grid size-full place-items-center",
							onClick: () => setTab("reposts"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SmileTabIcon, { className: "size-6" })
						})
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabIcon, {
						on: tab === "private",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "Private",
							className: "grid size-full place-items-center",
							onClick: () => setTab("private"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockTabIcon, { className: "size-6" })
						})
					}),
					!comedy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabIcon, {
						on: tab === "reposts",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "Reposts",
							className: "grid size-full place-items-center",
							onClick: () => setTab("reposts"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RepostTabIcon, { className: "size-6" })
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabIcon, {
						on: tab === "saved",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "Saved",
							className: "grid size-full place-items-center",
							onClick: () => setTab("saved"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookmarkTabIcon, { className: "size-6" })
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabIcon, {
						on: tab === "liked",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "Liked",
							className: "grid size-full place-items-center",
							onClick: () => setTab("liked"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeartIcon, { className: "size-6" })
						})
					})
				]
			}),
			sortOpen && tab === "posts" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute left-4 z-10 mt-1 w-36 rounded-xl bg-white py-1 shadow-lg ring-1 ring-black/10",
				children: ["latest", "popular"].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						setSort(item);
						setSortOpen(false);
					},
					className: "block w-full px-3 py-2 text-left text-sm capitalize",
					children: item
				}, item))
			}),
			tab === "posts" && banner && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 px-3 py-2 text-[13px]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlaylistIcon, { className: "size-5" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "flex-1 font-semibold",
						children: "Get more views with playlists"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronIcon, { className: "size-4" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": "Dismiss playlist tip",
						onClick: () => setBanner(false),
						children: "×"
					})
				]
			}),
			tab === "saved" && comedy && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-4 px-3 py-2 text-[14px]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-semibold",
						children: "Posts 43"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[#8a8a8a]",
						children: "Collections 0"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[#8a8a8a]",
						children: "Sounds 3"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchIcon, { className: "ml-auto size-5" })
				]
			}),
			tab === "saved" && !comedy && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-4 px-3 py-2 text-[14px]",
				children: [[
					"posts",
					"collections",
					"sounds"
				].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setFav(item),
					className: fav === item ? "font-semibold capitalize" : "capitalize text-[#8a8a8a]",
					children: item === "posts" ? `Posts ${grid.length}` : item === "sounds" ? `Sounds ${SOUNDS.length}` : "Collections 0"
				}, item)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": "Search saved",
					onClick: onSearch,
					className: "ml-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchIcon, { className: "size-5" })
				})]
			}),
			tab === "liked" && !comedy && likedTip && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "flex items-center gap-2 px-3 py-2 text-[13px] text-[#161823]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex-1",
					children: ["You can make liked videos public in ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "font-semibold text-[#fe2c55]",
						onClick: onSettings,
						children: "Privacy settings"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": "Dismiss liked tip",
					onClick: () => setLikedTip(false),
					className: "px-1 text-lg leading-none text-[#8a8a8a]",
					children: "×"
				})]
			}),
			tab === "saved" && !comedy && fav === "sounds" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "px-4",
				children: SOUNDS.map((sound) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-semibold",
						children: sound.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[12px] text-[#8a8a8a]",
						children: sound.uses
					})]
				}, sound.id))
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-3 gap-px bg-[#f3f3f3]",
				children: grid.map((post) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => onOpenPost(post.id),
					className: "relative aspect-[3/4] bg-[#e9e9e9] text-left",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: post.src,
							alt: "",
							className: "size-full object-cover"
						}),
						post.pinned && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "absolute top-1 left-1 rounded-sm bg-[#fe2c55] px-1 text-[10px] font-bold text-white",
							children: "Pinned"
						}),
						post.overlay && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "absolute inset-x-1 bottom-6 line-clamp-3 text-[10px] font-black text-white drop-shadow",
							children: post.overlay
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "absolute bottom-1 left-1 flex items-center gap-0.5 text-[12px] font-bold text-white drop-shadow",
							children: [post.locked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockTabIcon, { className: "size-3.5" }) : "▶", formatCount(post.views)]
						})
					]
				}, post.id))
			}),
			grid.length === 0 && !hideEmpty && tab !== "saved" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "py-16 text-center text-sm text-[#8a8a8a]",
				children: "Nothing here yet"
			}),
			menu && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 z-20 bg-black/40",
				onClick: () => setMenu(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute inset-x-0 bottom-0 rounded-t-2xl bg-white p-2",
					onClick: (event) => event.stopPropagation(),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "block w-full px-3 py-3 text-left font-semibold",
							onClick: () => {
								setMenu(false);
								onSettings();
							},
							children: "Settings and privacy"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "block w-full px-3 py-3 text-left font-semibold",
							onClick: () => {
								setMenu(false);
								onStudio();
							},
							children: "Studio"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "block w-full px-3 py-3 text-left font-semibold",
							onClick: () => {
								setMenu(false);
								onAnalytics();
							},
							children: "Analytics"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "block w-full px-3 py-3 text-left font-semibold",
							onClick: () => {
								setMenu(false);
								onEdit();
							},
							children: "Edit profile"
						})
					]
				})
			}),
			accounts && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 z-20 bg-black/40",
				onClick: () => setAccounts(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute inset-x-4 top-24 rounded-2xl bg-white p-2",
					onClick: (event) => event.stopPropagation(),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "flex w-full items-center gap-2 px-2 py-2 text-left",
						onClick: () => {
							switchAccount("football");
							setAccounts(false);
							setTab("posts");
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/media/ava-marco.jpg",
							alt: "",
							className: "size-9 rounded-full object-cover"
						}), " FOOTBALL FANS"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "flex w-full items-center gap-2 px-2 py-2 text-left",
						onClick: () => {
							switchAccount("comedy");
							setAccounts(false);
							setTab("posts");
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/media/inbox-devil.jpg",
							alt: "",
							className: "size-9 rounded-full object-cover"
						}), " Animals Comedy's"]
					})]
				})
			}),
			collegeOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 z-20 flex items-end bg-black/40",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "w-full rounded-t-2xl bg-white p-4",
					onSubmit: (event) => {
						event.preventDefault();
						setCollege(draftCollege.trim() || null);
						setCollegeOpen(false);
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-bold",
							children: "Add college"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: draftCollege,
							onChange: (event) => setDraftCollege(event.target.value),
							className: "mt-3 h-11 w-full rounded-xl bg-[#f1f1f2] px-3 outline-none",
							placeholder: "College"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							className: "mt-3 h-11 w-full rounded-md bg-[#111] font-bold text-white",
							children: "Save"
						})
					]
				})
			}),
			find && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute inset-0 z-20 bg-white",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 px-2 pt-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackBtn, { onClick: () => setFind(false) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-bold",
						children: "Find friends"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "px-4",
					children: PEOPLE.map((person) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center gap-3 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: person.avatar,
							alt: "",
							className: "size-11 rounded-full object-cover"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "flex-1 font-semibold",
							children: person.name
						})]
					}, person.handle))
				})]
			}),
			cal && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute inset-0 z-20 bg-white",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 px-2 pt-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackBtn, { onClick: () => setCal(false) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-bold",
						children: comedy ? "March 12" : "Calendar"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "px-4 py-4 text-sm text-[#666]",
					children: comedy ? "ma · 12" : "2 upcoming moments on this account."
				})]
			})
		]
	});
}
function AppShell() {
	const [tab, setTab] = (0, import_react.useState)("home");
	const [createOpen, setCreateOpen] = (0, import_react.useState)(false);
	const [stack, setStack] = (0, import_react.useState)([]);
	const push = (screen) => setStack((current) => [...current, screen]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex h-dvh items-stretch justify-center bg-stage text-paper",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative h-dvh w-full max-w-md overflow-hidden bg-ink [container-type:inline-size] md:border-x md:border-paper/10",
			style: { ["--icon"]: "calc(100cqw / 691)" },
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute inset-0 bottom-16",
					children: [
						tab === "home" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ForYou, {
							onSearch: () => push({ name: "search" }),
							onOpenUser: (handle, id) => push({
								name: "user",
								handle,
								just: id
							}),
							onComment: (id) => push({
								name: "comments",
								clipId: id
							})
						}),
						tab === "friends" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ForYou, {
							mode: "friends",
							onSearch: () => push({ name: "search" }),
							onOpenUser: (handle, id) => push({
								name: "user",
								handle,
								just: id
							}),
							onComment: (id) => push({
								name: "comments",
								clipId: id
							})
						}),
						tab === "inbox" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InboxView, {}),
						tab === "profile" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProfileScreen, {
							onOpenPost: (id) => push({
								name: "watch",
								postId: id,
								owner: true
							}),
							onEdit: () => push({ name: "edit" }),
							onStudio: () => push({ name: "studio" }),
							onAnalytics: () => push({ name: "analytics" }),
							onPeople: (mode) => push({
								name: "people",
								mode
							}),
							onSettings: () => push({ name: "settings" }),
							onSearch: () => push({
								name: "search",
								query: "footballfans0193"
							}),
							onNote: () => push({ name: "edit" })
						})
					]
				}),
				stack.map((screen, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScreenHost, {
					screen,
					onBack: () => setStack((current) => current.slice(0, index)),
					push
				}, `${screen.name}-${index}`)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "absolute inset-x-0 bottom-0 z-50 grid h-16 grid-cols-5 items-end bg-ink px-1 pb-1.5 pointer-events-auto",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, {
							label: "Home",
							active: tab === "home",
							onClick: () => setTab("home"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HomeIcon, {
								filled: tab === "home",
								className: "h-[calc(41*var(--icon))] w-[calc(40*var(--icon))]"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, {
							label: "Friends",
							active: tab === "friends",
							onClick: () => setTab("friends"),
							dot: tab !== "friends",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FriendsIcon, {
								filled: tab === "friends",
								className: "h-[calc(41*var(--icon))] w-[calc(51*var(--icon))]"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "Create",
							onClick: () => setCreateOpen(true),
							className: "relative z-50 mx-auto mb-2 block h-[calc(56*var(--icon))] w-[calc(89*var(--icon))] touch-manipulation",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreateIcon, { className: "size-full" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, {
							label: "Inbox",
							active: tab === "inbox",
							onClick: () => setTab("inbox"),
							badge: "99+",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InboxIcon, {
								filled: tab === "inbox",
								className: "h-[calc(44*var(--icon))] w-[calc(45*var(--icon))]"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, {
							label: "Profile",
							active: tab === "profile",
							onClick: () => setTab("profile"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProfileIcon, {
								filled: tab === "profile",
								className: "h-[calc(43*var(--icon))] w-[calc(41*var(--icon))]"
							})
						})
					]
				}),
				createOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreateSheet, { onClose: () => setCreateOpen(false) })
			]
		})
	});
}
function ScreenHost({ screen, onBack, push }) {
	if (screen.name === "search") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchPage, {
		initial: screen.query,
		onBack,
		onOpenUser: (handle) => push({
			name: "user",
			handle
		}),
		onOpenPost: (id) => push({
			name: "watch",
			postId: id,
			owner: postById(id)?.handle === useFeed.getState().handle
		})
	});
	if (screen.name === "user") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserProfile, {
		handle: screen.handle,
		just: screen.just,
		onBack,
		onOpenPost: (id) => push({
			name: "watch",
			postId: id,
			owner: screen.handle === useFeed.getState().handle
		})
	});
	if (screen.name === "watch") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WatchPage, {
		postId: screen.postId,
		owner: screen.owner,
		onBack,
		onInsights: () => push({
			name: "analysis",
			postId: screen.postId
		}),
		onComment: () => push({
			name: "comments",
			clipId: screen.postId
		}),
		onSearch: () => push({ name: "search" })
	});
	if (screen.name === "analysis") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnalysisPage, {
		postId: screen.postId,
		onBack,
		onStudio: () => push({ name: "studio" })
	});
	if (screen.name === "edit") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditProfile, {
		onBack,
		onStudio: () => push({ name: "studio" })
	});
	if (screen.name === "studio") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StudioPage, {
		onBack,
		onAnalytics: () => push({ name: "analytics" })
	});
	if (screen.name === "analytics") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnalyticsPage, { onBack });
	if (screen.name === "people") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PeoplePage, {
		mode: screen.mode,
		onBack,
		onOpenUser: (handle) => push({
			name: "user",
			handle
		})
	});
	if (screen.name === "settings") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsPage, { onBack });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommentsSheet, {
		clipId: screen.clipId,
		onClose: onBack
	});
}
function NavButton({ label, active, onClick, dot, badge, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick,
		className: "relative z-50 flex h-full w-full touch-manipulation flex-col items-center justify-end gap-0.5 text-paper",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "relative",
			children: [
				children,
				dot && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute -top-0.5 -right-1 size-2 rounded-full bg-magenta" }),
				badge && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "absolute -top-2 -right-3 rounded-full bg-[#fe2c55] px-1 text-[9px] font-bold leading-[14px] text-white",
					children: badge
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: active ? "text-micro font-semibold" : "text-micro font-medium text-paper/90",
			children: label
		})]
	});
}
function CreateSheet({ onClose }) {
	const addUpload = useFeed((s) => s.addUpload);
	const [caption, setCaption] = (0, import_react.useState)("");
	const [fileName, setFileName] = (0, import_react.useState)("");
	const [src, setSrc] = (0, import_react.useState)("");
	function onFile(file) {
		if (!file) return;
		setFileName(file.name);
		const reader = new FileReader();
		reader.onload = () => setSrc(String(reader.result ?? ""));
		reader.readAsDataURL(file);
	}
	function publish() {
		if (!src) return;
		addUpload({
			id: `up-${Date.now()}`,
			src,
			caption: caption.trim() || fileName || "New clip"
		});
		onClose();
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "absolute inset-0 z-[60] flex flex-col justify-end bg-ink/60",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "flex-1",
			"aria-label": "Close create",
			onClick: onClose
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "rounded-t-2xl bg-sheet px-4 pt-5 pb-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-center text-base font-extrabold",
					children: "New clip"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "mt-4 flex h-28 cursor-pointer items-center justify-center rounded-2xl bg-line text-sm font-bold",
					children: [fileName || "Choose a photo", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "file",
						accept: "image/*",
						className: "sr-only",
						onChange: (e) => onFile(e.target.files?.[0])
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: caption,
					onChange: (e) => setCaption(e.target.value),
					placeholder: "Caption",
					className: "mt-3 h-11 w-full rounded-xl bg-line px-3 text-sm outline-none placeholder:text-mute"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					disabled: !src,
					onClick: publish,
					className: "mt-3 h-11 w-full rounded-xl bg-magenta text-sm font-bold disabled:opacity-40",
					children: "Post"
				})
			]
		})]
	});
}
function InboxView() {
	const [chip, setChip] = (0, import_react.useState)("main");
	const [panel, setPanel] = (0, import_react.useState)(null);
	const [statusOpen, setStatusOpen] = (0, import_react.useState)(false);
	const [activeNow, setActiveNow] = (0, import_react.useState)(true);
	const [query, setQuery] = (0, import_react.useState)("");
	const [note, setNote] = (0, import_react.useState)("Coffee or tea?");
	const [streak, setStreak] = (0, import_react.useState)(true);
	const [gone, setGone] = (0, import_react.useState)([]);
	const [followed, setFollowed] = (0, import_react.useState)({});
	const suggestions = [{
		id: "ff",
		name: "FOOTBALL FANS",
		sub: "Follows you",
		src: "/media/ava-marco.jpg",
		label: "Follow back"
	}, {
		id: "wild",
		name: "Wild Life",
		sub: "People you may know",
		src: "/media/inbox-dog.jpg",
		label: "Follow"
	}].filter((item) => !gone.includes(item.id));
	const showFollowers = chip === "main" || chip === "requests" || chip === "unread";
	const showActivity = chip === "main" || chip === "unread" || chip === "starred";
	const showSystem = chip === "main" || chip === "unread";
	const showChat = chip === "main";
	const showAnimals = chip === "main" || chip === "starred";
	const showSuggested = chip === "main" || chip === "requests";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative flex h-full flex-col bg-white text-black",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "relative px-3 pt-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Contacts",
								onClick: () => setPanel("find"),
								className: "absolute left-3 grid size-9 place-items-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
									viewBox: "0 0 32 32",
									className: "size-7",
									"aria-hidden": "true",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
											cx: "11.2",
											cy: "8.6",
											r: "3.15",
											fill: "currentColor"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
											cx: "19.4",
											cy: "9.2",
											r: "2.55",
											fill: "currentColor"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
											d: "M3.8 22.8c.7-4.6 3.4-7 7.2-7 3.6 0 6 2.3 6.8 6.8.2.9-.4 1.6-1.3 1.6H5.2c-.9 0-1.5-.7-1.4-1.4Z",
											fill: "currentColor"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
											d: "M17.6 16.6c2.6.1 4.6 1.8 5.4 5.4.2.8-.3 1.5-1.1 1.6h-2.2",
											fill: "currentColor"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
											d: "M25.1 13.2h1.8v1.9h1.9v1.8h-1.9v1.9h-1.8v-1.9h-1.9v-1.8h1.9v-1.9Z",
											fill: "currentColor"
										})
									]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setStatusOpen((v) => !v),
								className: "flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[17px] font-bold tracking-tight",
									children: "Inbox"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex h-5 items-center gap-0.5 rounded-full bg-[#ececec] px-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `size-2 rounded-full ${activeNow ? "bg-[#22c55e]" : "bg-[#8d8d8d]"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
										viewBox: "0 0 12 12",
										className: "size-2.5 text-[#8d8d8d]",
										"aria-hidden": "true",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
											d: "M2.5 4.5 6 8l3.5-3.5",
											fill: "none",
											stroke: "currentColor",
											strokeWidth: "1.6",
											strokeLinecap: "round"
										})
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "absolute right-3 flex items-center gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": "Search",
									onClick: () => setPanel("search"),
									className: "grid size-8 place-items-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
										viewBox: "0 0 24 24",
										className: "size-6",
										"aria-hidden": "true",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
											cx: "11",
											cy: "11",
											r: "6.2",
											fill: "none",
											stroke: "currentColor",
											strokeWidth: "2.2"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
											d: "M16 16.5 20 20.5",
											fill: "none",
											stroke: "currentColor",
											strokeWidth: "2.2",
											strokeLinecap: "round"
										})]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": "More",
									onClick: () => setPanel("more"),
									className: "grid size-8 place-items-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
										viewBox: "0 0 24 24",
										className: "size-6",
										"aria-hidden": "true",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
												cx: "5",
												cy: "12",
												r: "1.6",
												fill: "currentColor"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
												cx: "12",
												cy: "12",
												r: "1.6",
												fill: "currentColor"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
												cx: "19",
												cy: "12",
												r: "1.6",
												fill: "currentColor"
											})
										]
									})
								})]
							})
						]
					}),
					statusOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute top-11 left-1/2 z-10 w-40 -translate-x-1/2 rounded-xl bg-white py-1 shadow-lg ring-1 ring-black/10",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								setActiveNow(true);
								setStatusOpen(false);
							},
							className: "block w-full px-3 py-2 text-left text-sm",
							children: "Active now"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								setActiveNow(false);
								setStatusOpen(false);
							},
							className: "block w-full px-3 py-2 text-left text-sm",
							children: "Do not disturb"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setPanel("story"),
						className: "mt-1 flex w-[72px] flex-col items-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "relative mb-2 rounded-2xl bg-white px-2 py-1 text-center text-[11px] leading-[1.15] text-[#9a9a9a] shadow-[0_2px_10px_rgba(0,0,0,0.08)]",
								children: [note.includes(" ") ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									note.split(" ").slice(0, -1).join(" "),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									note.split(" ").slice(-1)
								] }) : note, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute -bottom-1 left-1/2 size-2 -translate-x-1/2 rotate-45 bg-white" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: "/media/inbox-devil.jpg",
									alt: "",
									className: "size-14 rounded-full object-cover"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "absolute -right-0.5 -bottom-0.5 grid size-5 place-items-center rounded-full border-2 border-white bg-[#25f4ee] text-sm font-bold leading-none text-white",
									children: "+"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1 text-[12px] text-black",
								children: "Create"
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-1.5 px-3 pt-2 pb-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex min-w-0 flex-1 gap-1.5 overflow-x-auto",
					children: [
						["main", "Main"],
						["requests", "Requests"],
						["unread", "Unread"],
						["starred", "Starred"]
					].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setChip(id),
						className: `shrink-0 whitespace-nowrap rounded-full px-2 py-1 text-[12px] font-semibold ${chip === id ? "bg-[#d9f4ff] text-black" : "bg-[#f1f1f2] text-black"}`,
						children: [
							label,
							id === "main" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "ml-1 text-[#fe2c55]",
								children: "99+"
							}) : "",
							id === "requests" ? " >" : ""
						]
					}, id))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": "Filter",
					onClick: () => setPanel("filter"),
					className: "grid size-8 shrink-0 place-items-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
						viewBox: "0 0 24 24",
						className: "size-5",
						"aria-hidden": "true",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								d: "M3 8h18M3 16h18",
								fill: "none",
								stroke: "currentColor",
								strokeWidth: "1.8",
								strokeLinecap: "round"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx: "16",
								cy: "8",
								r: "2.1",
								fill: "white",
								stroke: "currentColor",
								strokeWidth: "1.8"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx: "8",
								cy: "16",
								r: "2.1",
								fill: "white",
								stroke: "currentColor",
								strokeWidth: "1.8"
							})
						]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-h-0 flex-1 overflow-y-auto pb-4",
				children: [
					chip === "main" && streak && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-3 mb-1 flex items-center gap-2 rounded-xl border border-[#f0f0f0] bg-white px-3 py-2 shadow-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-lg",
								"aria-hidden": "true",
								children: "🥑"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0 flex-1 text-[13px] leading-tight",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block font-bold",
									children: "Grow a Streak Pet together!"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[#666]",
									children: "Invite people to try it out."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setPanel("find"),
								className: "rounded-full bg-[#fe2c55] px-3 py-1.5 text-[13px] font-semibold text-white",
								children: "Invite"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Dismiss streak",
								onClick: () => setStreak(false),
								className: "px-1 text-[#999]",
								children: "×"
							})
						]
					}),
					showChat && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setPanel("find"),
						className: "flex w-full items-center gap-3 px-4 py-3 text-left",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid size-12 shrink-0 place-items-center rounded-full bg-[#22c55e] text-white",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
									viewBox: "0 0 32 32",
									className: "size-7",
									"aria-hidden": "true",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
										x: "8",
										y: "5.5",
										width: "16",
										height: "21",
										rx: "3.2",
										fill: "none",
										stroke: "currentColor",
										strokeWidth: "1.8"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
										fill: "currentColor",
										d: "M13.1 12.1c.25-.55.9-.8 1.45-.55l.85.4c.45.2.65.75.48 1.22l-.32.72c.62.48 1.15 1 1.62 1.62l.72-.32c.47-.17 1.02.03 1.22.48l.4.85c.25.55 0 1.2-.55 1.45l-.7.28c-.55.22-1.85-.15-3.15-1.45s-1.67-2.6-1.45-3.15l.28-.7c.12-.3.15-.45.15-.85Z"
									})]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-[15px] font-bold",
									children: "Chat with contacts"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-[13px] text-[#8a8a8a]",
									children: "Find and chat with them"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "inline-flex h-8 min-w-[88px] items-center justify-center rounded-full bg-[#fe2c55] px-5 text-[15px] font-semibold leading-none text-white",
								children: "Find"
							})
						]
					}),
					showFollowers && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setPanel("followers"),
							className: "flex w-full items-center gap-3 bg-[#f5f5f5] px-4 py-3 text-left",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "relative size-12 shrink-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: "/media/inbox-food.jpg",
											alt: "",
											className: "absolute top-0 left-0 size-8 rounded-full object-cover"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "absolute right-0 bottom-0 grid size-9 place-items-center rounded-full bg-[#1aa6a6] text-[18px] font-bold text-white",
											children: "R"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "absolute right-0 bottom-0 grid size-4 place-items-center rounded-full border border-white bg-[#3b82f6] text-white",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
												viewBox: "0 0 16 16",
												className: "size-2.5",
												"aria-hidden": "true",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
														cx: "6",
														cy: "5",
														r: "2",
														fill: "currentColor"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
														cx: "11",
														cy: "5.5",
														r: "1.5",
														fill: "currentColor"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
														d: "M2.5 12c.4-2.2 2-3.2 3.5-3.2s3.1 1 3.5 3.2",
														fill: "currentColor"
													})
												]
											})
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block truncate text-[15px] font-bold",
										children: "Ruben Martinez and 95 others"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-[13px] text-[#8a8a8a]",
										children: "started following you"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-full bg-[#fe2c55] px-2 py-0.5 text-[12px] font-bold text-white",
									children: "96"
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute -bottom-1.5 left-9 size-3 rotate-45 bg-[#f5f5f5]" })]
					}),
					showActivity && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setPanel("activity"),
						className: "mt-1 flex w-full items-center gap-3 px-4 py-3 text-left",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid size-12 shrink-0 place-items-center rounded-full bg-[#fe2c55] text-white",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
									viewBox: "0 0 24 24",
									className: "size-7",
									"aria-hidden": "true",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
										fill: "currentColor",
										d: "M13.6 3.4 6.4 12.2h4.1l-1.5 8.4 8.6-10.2h-4.2l.2-7Z"
									})
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-[15px] font-bold",
									children: "Activity & new followers"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block truncate text-[13px] text-[#8a8a8a]",
									children: "liked your post. You now have 96 new followers"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-full bg-[#fe2c55] px-2 py-0.5 text-[12px] font-bold text-white",
								children: "99+"
							})
						]
					}),
					showSystem && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setPanel("system"),
						className: "flex w-full items-center gap-3 px-4 py-3 text-left",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid size-12 shrink-0 place-items-center rounded-full bg-[#16143f] text-white",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
									viewBox: "0 0 32 32",
									className: "size-8",
									"aria-hidden": "true",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
										x: "9",
										y: "6.2",
										width: "14",
										height: "19.2",
										rx: "2.4",
										fill: "currentColor"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
										x: "9",
										y: "11.2",
										width: "14",
										height: "1.7",
										fill: "#16143f"
									})]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-[15px] font-bold",
									children: "System notifications"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block truncate text-[13px] text-[#8a8a8a]",
									children: "Notice: Join #BookTok now · 1d"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2 rounded-full bg-[#fe2c55]" })
						]
					}),
					showAnimals && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setPanel("animals"),
						className: "flex w-full items-center gap-3 px-4 py-3 text-left",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/media/inbox-dog.jpg",
								alt: "",
								className: "size-12 shrink-0 rounded-full object-cover"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-[15px] font-bold",
									children: "Animals World"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-[13px] text-[#8a8a8a]",
									children: "Say hi to Animals World"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid size-10 place-items-center rounded-full bg-[#f3f3f3] text-xl",
								children: "👋"
							})
						]
					}),
					showChat && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setPanel("hi"),
						className: "flex w-full items-center gap-3 px-4 py-3 text-left",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid size-12 shrink-0 place-items-center rounded-full bg-[#e8e8e8] text-[#9a9a9a]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
									viewBox: "0 0 24 24",
									className: "size-7",
									"aria-hidden": "true",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx: "12",
										cy: "9",
										r: "3.2",
										fill: "currentColor"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
										d: "M6 18.5c.8-3 2.8-4.5 6-4.5s5.2 1.5 6 4.5",
										fill: "currentColor"
									})]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-[15px] font-bold",
									children: "user88706904176"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-[13px] text-[#8a8a8a]",
									children: "Say hi to user88706904176"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid size-9 place-items-center text-[#111]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
									viewBox: "0 0 24 24",
									className: "size-6",
									"aria-hidden": "true",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
											d: "M8 8h6.5A3.5 3.5 0 0 1 18 11.5V16H9.5A3.5 3.5 0 0 1 6 12.5V8Z",
											fill: "none",
											stroke: "currentColor",
											strokeWidth: "1.6"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
											cx: "11",
											cy: "12",
											r: "1",
											fill: "currentColor"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
											d: "M16 10.5 20 8v8l-4-2.5",
											fill: "none",
											stroke: "currentColor",
											strokeWidth: "1.6",
											strokeLinejoin: "round"
										})
									]
								})
							})
						]
					}),
					showSuggested && suggestions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mt-4 px-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "flex items-center gap-1 text-[16px] font-bold",
							children: ["Suggested accounts", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid size-4 place-items-center rounded-full border border-[#c8c8c8] text-[10px] text-[#9a9a9a]",
								children: "i"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-3",
							children: suggestions.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-center gap-3 py-2.5",
								children: [
									item.src ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: item.src,
										alt: "",
										className: "size-12 rounded-full object-cover"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "grid size-12 place-items-center rounded-full bg-[#e6e6e6] text-[#b5b5b5]",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
											viewBox: "0 0 24 24",
											className: "size-7",
											"aria-hidden": "true",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
												cx: "12",
												cy: "9",
												r: "3.2",
												fill: "currentColor"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
												d: "M6 18.5c.8-3 2.8-4.5 6-4.5s5.2 1.5 6 4.5",
												fill: "currentColor"
											})]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block truncate text-[15px] font-bold",
											children: item.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block text-[13px] text-[#8a8a8a]",
											children: item.sub
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setFollowed((s) => ({
											...s,
											[item.id]: !s[item.id]
										})),
										className: `rounded-full px-3.5 py-1.5 text-[14px] font-semibold text-white ${followed[item.id] ? "bg-[#8d8d8d]" : "bg-[#fe2c55]"}`,
										children: followed[item.id] ? "Following" : item.label
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-label": `Dismiss ${item.name}`,
										onClick: () => setGone((s) => [...s, item.id]),
										className: "grid size-7 place-items-center text-[#9a9a9a]",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
											viewBox: "0 0 16 16",
											className: "size-4",
											"aria-hidden": "true",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
												d: "M3 3l10 10M13 3 3 13",
												fill: "none",
												stroke: "currentColor",
												strokeWidth: "1.6",
												strokeLinecap: "round"
											})
										})
									})
								]
							}, item.id))
						})]
					}),
					!showChat && !showFollowers && !showActivity && !showSystem && !showAnimals && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "px-4 py-10 text-center text-sm text-[#8a8a8a]",
						children: "Nothing here"
					})
				]
			}),
			panel && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InboxPanelView, {
				panel,
				query,
				note,
				onQuery: setQuery,
				onNote: setNote,
				onChip: setChip,
				onClose: () => setPanel(null)
			})
		]
	});
}
function InboxPanelView({ panel, query, note, onQuery, onNote, onChip, onClose }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "absolute inset-0 z-20 flex flex-col bg-white text-black",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-3 px-3 pt-3 pb-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-label": "Back",
				onClick: onClose,
				className: "grid size-8 place-items-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
					viewBox: "0 0 24 24",
					className: "size-6",
					"aria-hidden": "true",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M15 5 8 12l7 7",
						fill: "none",
						stroke: "currentColor",
						strokeWidth: "2",
						strokeLinecap: "round",
						strokeLinejoin: "round"
					})
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-[17px] font-bold",
				children: {
					search: "Search",
					more: "More",
					story: "New note",
					find: "Find contacts",
					followers: "New followers",
					activity: "Activity",
					system: "System notifications",
					animals: "Animals World",
					hi: "Say hi",
					filter: "Filter"
				}[panel]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-h-0 flex-1 overflow-y-auto px-4 pb-6",
			children: [
				panel === "search" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: query,
					onChange: (e) => onQuery(e.target.value),
					placeholder: "Search inbox",
					className: "h-11 w-full rounded-xl bg-[#f1f1f2] px-3 text-sm outline-none"
				}),
				panel === "more" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "text-[15px]",
					children: [
						"Message requests",
						"Direct messages",
						"Notification settings"
					].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "border-b border-[#f1f1f2] py-3",
						children: item
					}, item))
				}),
				panel === "story" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: (e) => {
						e.preventDefault();
						onClose();
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: note,
						onChange: (e) => onNote(e.target.value),
						className: "h-11 w-full rounded-xl bg-[#f1f1f2] px-3 text-sm outline-none"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						className: "mt-3 h-11 w-full rounded-full bg-[#fe2c55] text-sm font-bold text-white",
						children: "Post note"
					})]
				}),
				panel === "find" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-[#8a8a8a]",
					children: "Find people from your contacts and start a chat."
				}),
				panel === "followers" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[15px] font-semibold",
					children: "Ruben Martinez and 95 others started following you."
				}),
				panel === "activity" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-[#444]",
					children: "liked your post. You now have 96 new followers."
				}),
				panel === "system" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-[#444]",
					children: "Notice: Join #BookTok now. 1d."
				}),
				panel === "hi" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid size-14 place-items-center rounded-full bg-[#e8e8e8] text-[#9a9a9a]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
							viewBox: "0 0 24 24",
							className: "size-8",
							"aria-hidden": "true",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx: "12",
								cy: "9",
								r: "3.2",
								fill: "currentColor"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								d: "M6 18.5c.8-3 2.8-4.5 6-4.5s5.2 1.5 6 4.5",
								fill: "currentColor"
							})]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[15px] font-bold",
						children: "Say hi to user88706904176"
					})]
				}),
				panel === "animals" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "/media/inbox-dog.jpg",
						alt: "",
						className: "size-14 rounded-full object-cover"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[15px] font-bold",
						children: "Say hi to Animals World"
					})]
				}),
				panel === "filter" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-col gap-2",
					children: [
						["main", "Main"],
						["requests", "Requests"],
						["unread", "Unread"],
						["starred", "Starred"]
					].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							onChip(id);
							onClose();
						},
						className: "rounded-xl bg-[#f1f1f2] px-3 py-3 text-left text-sm font-semibold",
						children: label
					}, id))
				})
			]
		})]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {});
}
//#endregion
export { Home as component };
