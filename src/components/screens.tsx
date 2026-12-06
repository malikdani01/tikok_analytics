import { useMemo, useState, type ReactNode } from "react";
import { useShallow } from "zustand/react/shallow";
import { CLIPS, FRIEND_CLIPS, formatCount, type ThreadComment } from "@/data/clips";
import {
  AGES,
  COMEDY_AGES,
  COMEDY_HOURS,
  COMEDY_LOCATIONS,
  COMEDY_OVERVIEW,
  COMEDY_TOP_POSTS,
  COMEDY_VIDEO_LOCATIONS,
  COMEDY_VIEWERS,
  HOURS,
  LOCATIONS,
  OVERVIEW,
  RANGES,
  TOPICS,
  TOP_POSTS,
  VIDEO_AGES,
  type RangeId,
} from "@/data/insights";
import {
  COMEDY_POSTS,
  MY_POSTS,
  PLACES,
  SOUNDS,
  SUGGESTED_SEARCHES,
  creatorFor,
  postById,
  type ProfilePost,
} from "@/data/profile";
import { BookmarkTabIcon, ChevronIcon, CommentIcon, HeartIcon, LockTabIcon, MenuIcon, PencilIcon, PlaylistIcon, PostsTabIcon, RepostTabIcon, SaveIcon, SearchIcon, ShareIcon, SmileTabIcon, StarCalendarIcon } from "@/components/glyphs";
import { useFeed } from "@/store/feed-store";

const EXTRA_THREADS: Record<string, ThreadComment[]> = {
  "pin-water": [
    { id: "rk", user: "R-k. Ram", text: "aago lagyo ki", likes: 2 },
    { id: "ar", user: "الحمدلله", text: "حلوه اوي", likes: 2 },
    { id: "girl", user: "girl", text: "q", likes: 0 },
  ],
  "c-regret": [{ id: "cr1", user: "replay", text: "I'm going to need a replay", likes: 1 }],
};

const COMMENT_WHEN: Record<string, string> = { rk: "08-25", ar: "09-30", girl: "09-30", cr1: "2d" };

export type Screen =
  | { name: "search"; query?: string }
  | { name: "user"; handle: string; just?: string }
  | { name: "comments"; clipId: string }
  | { name: "watch"; postId: string; owner: boolean }
  | { name: "analysis"; postId: string }
  | { name: "edit" }
  | { name: "studio" }
  | { name: "analytics" }
  | { name: "people"; mode: "following" | "followers" }
  | { name: "settings" };

function shortDate(posted: string) {
  if (/ago|just/i.test(posted)) return posted;
  const months: Record<string, string> = {
    Jan: "01", Feb: "02", Mar: "03", Apr: "04", May: "05", Jun: "06",
    Jul: "07", Aug: "08", Sep: "09", Oct: "10", Nov: "11", Dec: "12",
  };
  const match = posted.match(/^([A-Za-z]{3})\s+(\d{1,2})/);
  if (match && months[match[1]!]) return `${months[match[1]!]}-${match[2]!.padStart(2, "0")}`;
  return posted.split(",")[0] ?? posted;
}

function Page({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" }) {
  return (
    <div className={`absolute inset-0 z-[60] flex flex-col ${tone === "dark" ? "bg-black text-white" : "bg-[#f5f5f5] text-black"}`}>
      {children}
    </div>
  );
}

function BackBtn({ onClick, light = false }: { onClick: () => void; light?: boolean }) {
  return (
    <button type="button" aria-label="Back" onClick={onClick} className={`grid size-9 place-items-center ${light ? "text-white" : "text-black"}`}>
      <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
        <path d="M15 5 8 12l7 7" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

function Back({ onBack, title, right }: { onBack: () => void; title: string; right?: ReactNode }) {
  return (
    <header className="relative flex h-12 shrink-0 items-center justify-center px-2">
      <span className="absolute left-1"><BackBtn onClick={onBack} /></span>
      <h1 className="text-[17px] font-bold">{title}</h1>
      {right ? <div className="absolute right-3">{right}</div> : null}
    </header>
  );
}

function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`mx-3 mb-3 rounded-2xl bg-white px-3 py-3 ${className}`}>{children}</section>;
}

function Bars({ rows }: { rows: { label: string; pct: number }[] }) {
  const max = Math.max(...rows.map((row) => row.pct), 1);
  return (
    <ul className="space-y-2.5">
      {rows.map((row) => (
        <li key={row.label}>
          <div className="mb-1 flex justify-between text-[13px]">
            <span>{row.label}</span>
            <span className="text-[#6d6d6d]">{row.pct.toFixed(1)}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-[#ececec]">
            <div className="h-full rounded-full bg-[#1d6fe8]" style={{ width: `${Math.max(1.5, (row.pct / max) * 100)}%` }} />
          </div>
        </li>
      ))}
    </ul>
  );
}

function AreaChart({ series, start, end, ticks }: { series: number[]; start: string; end: string; ticks?: string[] }) {
  const max = Math.max(...series, 1);
  const w = 320;
  const h = 108;
  const step = series.length > 1 ? w / (series.length - 1) : w;
  const pts = series.map((value, index) => [index * step, h - 8 - (value / max) * (h - 24)] as const);
  const line = pts.map((point, index) => `${index === 0 ? "M" : "L"}${point[0]},${point[1]}`).join(" ");
  const fill = `${line} L${w},${h} L0,${h} Z`;
  const labels = ticks ?? [formatTick(max), formatTick(max * 0.66), formatTick(max * 0.33)];
  return (
    <div>
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 right-0 flex flex-col justify-between py-1 text-[10px] text-[#9a9a9a]">
          {labels.map((label) => <span key={label}>{label}</span>)}
        </div>
        <svg viewBox={`0 0 ${w} ${h}`} className="h-28 w-full">
          <path d={fill} fill="#d7ebfb" />
          <path d={line} fill="none" stroke="#3d98e0" strokeWidth="2" />
        </svg>
      </div>
      <div className="flex justify-between text-[11px] text-[#8a8a8a]">
        <span>{start}</span>
        <span>{end}</span>
      </div>
    </div>
  );
}

function formatTick(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1000) return `${Math.round(n / 100) / 10}K`;
  return String(Math.round(n));
}

function HalfDonut({ parts }: { parts: { pct: number; color: string }[] }) {
  const r = 58;
  const length = Math.PI * r;
  let offset = 0;
  return (
    <svg viewBox="0 0 160 96" className="mx-auto h-28 w-44">
      {parts.map((part, index) => {
        const dash = (Math.max(part.pct, 0) / 100) * length;
        const node = (
          <path
            key={index}
            d="M18 82 A62 62 0 0 1 142 82"
            fill="none"
            stroke={part.color}
            strokeWidth="18"
            strokeDasharray={`${dash} ${length}`}
            strokeDashoffset={-offset}
            strokeLinecap="butt"
          />
        );
        offset += dash;
        return node;
      })}
    </svg>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <p className="text-left">
      <span className="block text-[17px] font-bold leading-none">{n}</span>
      <span className="text-[13px] text-[#8a8a8a]">{label}</span>
    </p>
  );
}

function TabIcon({ on, children }: { on: boolean; children: ReactNode }) {
  return (
    <div className="relative flex h-11 flex-1 items-center justify-center text-black">
      {children}
      {on ? <span className="pointer-events-none absolute inset-x-3 bottom-0 h-[2px] bg-black" /> : null}
    </div>
  );
}

function clipFor(id: string) {
  return [...CLIPS, ...FRIEND_CLIPS].find((clip) => clip.id === id);
}

export function CommentsSheet({ clipId, onClose }: { clipId: string; onClose: () => void }) {
  const clip = clipFor(clipId);
  const post = postById(clipId);
  const bumpComments = useFeed((s) => s.bumpComments);
  const commentCount = useFeed((s) => s.commentCounts[clipId]);
  const [tab, setTab] = useState<"comments" | "likes">("comments");
  const [draft, setDraft] = useState("");
  const [care, setCare] = useState(true);
  const [sort, setSort] = useState(false);
  const [newest, setNewest] = useState(false);
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const [extra, setExtra] = useState<ThreadComment[]>([]);
  const [openReply, setOpenReply] = useState<string | null>(null);
  const base = commentCount ?? post?.comments ?? clip?.comments ?? 0;
  const likes = post?.likes ?? clip?.likes ?? 0;
  const thread = [...extra, ...(EXTRA_THREADS[clipId] ?? []), ...(clip?.thread ?? [])];
  const rows = newest ? [...thread].reverse() : thread;
  const caption = post?.caption ?? clip?.caption ?? "";
  const name = post?.name ?? clip?.name ?? "Creator";
  const avatar = post?.avatar ?? clip?.avatar ?? "/media/ava-marco.jpg";
  const when = post ? shortDate(post.posted) : clip?.ago ?? "";

  function send() {
    const text = draft.trim();
    if (!text) return;
    setExtra((current) => [{ id: `me-${Date.now()}`, user: "you", text, likes: 0 }, ...current]);
    setDraft("");
    bumpComments(clipId, post?.comments ?? clip?.comments ?? 0);
  }

  return (
    <div className="absolute inset-0 z-[70] flex flex-col justify-end bg-black/50">
      <button type="button" className="h-[28%] shrink-0" aria-label="Close comments" onClick={onClose} />
      <section className="flex min-h-0 flex-1 flex-col rounded-t-2xl bg-white text-black">
        <div className="flex items-center justify-between px-4 pt-3">
          <div className="flex gap-5 text-[15px]">
            <button type="button" onClick={() => setTab("comments")} className={tab === "comments" ? "border-b-2 border-black pb-2 font-bold" : "pb-2 text-[#8a8a8a]"}>
              Comments {formatCount(base)}
            </button>
            <button type="button" onClick={() => setTab("likes")} className={tab === "likes" ? "border-b-2 border-black pb-2 font-bold" : "pb-2 text-[#8a8a8a]"}>
              Likes {formatCount(likes)}
            </button>
          </div>
          <div className="flex items-center gap-3">
            <button type="button" aria-label="Sort comments" onClick={() => setSort((v) => !v)} className="text-lg">⇅</button>
            <button type="button" aria-label="Close" onClick={onClose} className="text-2xl leading-none">×</button>
          </div>
        </div>
        {sort && (
          <div className="mx-4 mb-2 flex gap-2">
            {["Top", "Newest"].map((label) => (
              <button key={label} type="button" onClick={() => { setNewest(label === "Newest"); setSort(false); }} className="rounded-full bg-[#f1f1f2] px-3 py-1 text-[13px] font-semibold">
                {label}
              </button>
            ))}
          </div>
        )}
        <button type="button" onClick={() => setCare((v) => !v)} className="flex items-center gap-2 border-b border-[#f1f1f2] px-4 py-2.5 text-left text-[13px]">
          <span className={`grid size-4 place-items-center rounded-full text-[10px] text-white ${care ? "bg-[#22c55e]" : "bg-[#ccc]"}`}>✓</span>
          <span className="flex-1">Creator Care Mode turned {care ? "on" : "off"}</span>
          <span className="text-[#aaa]">›</span>
        </button>
        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-3">
          {tab === "comments" ? (
            <>
              <div className="mb-4 flex gap-2">
                <img src={avatar} alt="" className="size-9 rounded-full object-cover" />
                <div className="min-w-0 text-[14px]">
                  <p className="font-bold">{name} <span className="ml-1 rounded bg-[#f1f1f2] px-1 text-[11px] font-semibold">Creator</span></p>
                  <p>{caption} <span className="text-[#8a8a8a]">{when}</span></p>
                  <p className="mt-1 inline-flex items-center gap-1 rounded bg-[#f6f6f6] px-2 py-1 text-[12px] text-[#444]">✂ Captions</p>
                </div>
              </div>
              <ul className="space-y-4">
                {rows.map((row) => (
                  <li key={row.id}>
                    <div className="flex gap-2">
                      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#eee] text-[12px] font-bold">{row.user.slice(0, 1)}</span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[13px] font-semibold">{row.user}</p>
                        <p className="text-[14px]">{row.text}</p>
                        <p className="mt-1 text-[12px] text-[#8a8a8a]">
                          {COMMENT_WHEN[row.id] ?? "1d"}
                          <button type="button" className="ml-3 font-semibold" onClick={() => setOpenReply(row.id)}>Reply</button>
                        </p>
                        {row.id === "rk" && (
                          <button type="button" className="mt-1 text-[12px] text-[#8a8a8a]" onClick={() => setOpenReply(openReply === "rk-view" ? null : "rk-view")}>
                            {openReply === "rk-view" ? "Hide reply" : "View 1 reply"}
                          </button>
                        )}
                        {openReply === "rk-view" && row.id === "rk" && <p className="mt-1 pl-2 text-[13px] text-[#444]">still remembers</p>}
                        {openReply === row.id && <p className="mt-1 text-[12px] text-[#8a8a8a]">Reply from the field below.</p>}
                      </div>
                      <button type="button" aria-label="Like comment" onClick={() => setLiked((s) => ({ ...s, [row.id]: !s[row.id] }))} className="flex flex-col items-center text-[12px]">
                        <HeartIcon filled={!!liked[row.id]} className={`size-4 ${liked[row.id] ? "text-[#fe2c55]" : "text-black"}`} />
                        {row.likes + (liked[row.id] ? 1 : 0)}
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <ul>
              {["Noah Park", "Lina Brooks", "Mira Solano", "Jose Lujantiti"].map((person) => (
                <li key={person} className="flex items-center gap-3 py-2">
                  <span className="grid size-10 place-items-center rounded-full bg-[#eee] text-sm font-bold">{person.slice(0, 1)}</span>
                  <span className="flex-1 text-[15px] font-semibold">{person}</span>
                  <HeartIcon filled className="size-4 text-[#fe2c55]" />
                </li>
              ))}
            </ul>
          )}
        </div>
        <form
          className="flex items-center gap-2 border-t border-[#f1f1f2] px-3 py-2"
          onSubmit={(event) => { event.preventDefault(); send(); }}
        >
          <img src={avatar} alt="" className="size-8 rounded-full object-cover" />
          <input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Add comment..." className="h-10 flex-1 rounded-full bg-[#f1f1f2] px-3 text-sm outline-none" />
          <button type="submit" disabled={!draft.trim()} className="text-sm font-bold text-[#fe2c55] disabled:opacity-40">Post</button>
        </form>
      </section>
    </div>
  );
}

const SEARCH_TABS = ["Top", "Videos", "Users", "Sounds", "Places", "Hashtags"] as const;

export function SearchPage({
  initial = "",
  onBack,
  onOpenUser,
  onOpenPost,
}: {
  initial?: string;
  onBack: () => void;
  onOpenUser: (handle: string) => void;
  onOpenPost: (id: string) => void;
}) {
  const me = useFeed(useShallow((s) => ({ name: s.name, handle: s.handle, avatar: s.avatar, stats: s.stats })));
  const follows = useFeed((s) => s.follows);
  const toggleFollow = useFeed((s) => s.toggleFollow);
  const [query, setQuery] = useState(initial);
  const [tab, setTab] = useState<(typeof SEARCH_TABS)[number]>("Top");
  const q = query.trim().toLowerCase();
  const users = useMemo(() => {
    const pool = [
      { name: me.name, handle: me.handle, avatar: me.avatar, followers: me.stats.followers, likes: me.stats.likes },
      { name: "Animals Comedy's", handle: "animalslol4", avatar: "/media/inbox-devil.jpg", followers: "93", likes: "1,125" },
      { name: "please follow account", handle: "asim.yt1", avatar: "/media/ava-mira.jpg", followers: "161K", likes: "1.9M" },
      ...CLIPS.map((clip) => ({ name: clip.name, handle: clip.handle, avatar: clip.avatar, followers: "12.4K", likes: formatCount(clip.likes) })),
    ];
    const seen = new Set<string>();
    return pool.filter((user) => {
      if (seen.has(user.handle)) return false;
      seen.add(user.handle);
      if (!q) return true;
      return user.handle.includes(q) || user.name.toLowerCase().includes(q);
    });
  }, [me, q]);
  const posts = useMemo(() => {
    const mine = q.includes(me.handle) || me.name.toLowerCase().includes(q);
    const comedy = q.includes("animals") || q.includes("comedy");
    const pool = mine ? MY_POSTS.filter((post) => !post.locked) : comedy ? COMEDY_POSTS : [...MY_POSTS, ...COMEDY_POSTS];
    if (!q || mine || comedy) return pool;
    return pool.filter((post) => `${post.caption} ${post.overlay ?? ""} ${post.handle}`.toLowerCase().includes(q));
  }, [me.handle, me.name, q]);
  const sounds = SOUNDS.filter((sound) => !q || sound.title.toLowerCase().includes(q));
  const places = PLACES.filter((place) => !q || place.name.toLowerCase().includes(q));
  const tags = Array.from(new Set([...MY_POSTS, ...COMEDY_POSTS].flatMap((post) => post.caption.match(/#[\p{L}\p{N}_]+/gu) ?? [])))
    .filter((tag) => !q || tag.toLowerCase().includes(q));

  return (
    <Page>
      <div className="flex h-full flex-col bg-white">
        <div className="flex items-center gap-2 px-2 pt-2">
          <BackBtn onClick={onBack} />
          <label className="flex h-10 flex-1 items-center rounded-full bg-[#f1f1f2] px-3">
            <SearchIcon className="mr-2 size-4 text-[#8a8a8a]" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search" className="w-full bg-transparent text-sm outline-none" />
            {query && <button type="button" aria-label="Clear" onClick={() => setQuery("")} className="text-[#8a8a8a]">×</button>}
          </label>
        </div>
        <div className="flex gap-4 overflow-x-auto px-4 pt-3 text-[15px]">
          {SEARCH_TABS.map((item) => (
            <button key={item} type="button" onClick={() => setTab(item)} className={tab === item ? "border-b-2 border-black pb-2 font-bold" : "pb-2 text-[#8a8a8a]"}>
              {item}
            </button>
          ))}
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto pb-6">
          {!q && tab === "Top" && (
            <div className="px-4 py-3">
              <p className="mb-2 text-[13px] font-semibold text-[#8a8a8a]">You may like</p>
              <div className="flex flex-wrap gap-2">
                {SUGGESTED_SEARCHES.map((item) => (
                  <button key={item} type="button" onClick={() => setQuery(item)} className="rounded-full bg-[#f1f1f2] px-3 py-1.5 text-[13px]">{item}</button>
                ))}
              </div>
            </div>
          )}
          {(tab === "Top" || tab === "Users") && users.slice(0, tab === "Users" ? 12 : 1).map((user) => (
            <div key={user.handle} className="flex w-full items-center gap-3 px-4 py-3 text-left">
              <button type="button" onClick={() => onOpenUser(user.handle)} className="flex min-w-0 flex-1 items-center gap-3 text-left">
                <img src={user.avatar} alt="" className="size-12 rounded-full object-cover" />
                <span className="min-w-0">
                  <span className="block text-[14px] text-[#8a8a8a]">{user.handle}</span>
                  <span className="block font-bold">{user.name}</span>
                  <span className="block text-[12px] text-[#8a8a8a]">{user.followers} followers · {user.likes} likes</span>
                </span>
              </button>
              <button
                type="button"
                onClick={() => toggleFollow(user.handle)}
                className={`rounded-md px-3 py-1.5 text-[14px] font-semibold text-white ${follows[user.handle] ? "bg-[#8d8d8d]" : "bg-[#fe2c55]"}`}
              >
                {follows[user.handle] ? "Following" : "Follow back"}
              </button>
            </div>
          ))}
          {(tab === "Top" || tab === "Videos") && (
            <div className="grid grid-cols-3 gap-0.5 px-0.5">
              {posts.map((post) => (
                <button key={post.id} type="button" onClick={() => onOpenPost(post.id)} className="relative aspect-[3/4] bg-[#111]">
                  <img src={post.src} alt="" className="size-full object-cover" />
                  {post.overlay && <span className="absolute inset-x-1 bottom-6 line-clamp-2 text-left text-[10px] font-black text-white drop-shadow">{post.overlay}</span>}
                  <span className="absolute bottom-1 left-1 flex items-center gap-0.5 text-[11px] font-bold text-white">
                    <HeartIcon filled className="size-3 text-[#fe2c55]" />
                    {formatCount(post.likes)}
                  </span>
                </button>
              ))}
            </div>
          )}
          {tab === "Sounds" && sounds.map((sound) => (
            <button key={sound.id} type="button" onClick={() => setQuery(sound.title)} className="flex w-full items-center gap-3 px-4 py-3 text-left">
              <span className="grid size-12 place-items-center rounded-lg bg-[#111] text-white">♪</span>
              <span><span className="block font-semibold">{sound.title}</span><span className="text-[12px] text-[#8a8a8a]">{sound.uses} posts</span></span>
            </button>
          ))}
          {tab === "Places" && places.map((place) => (
            <button key={place.id} type="button" onClick={() => setQuery(place.name)} className="block w-full px-4 py-3 text-left">
              <span className="block font-semibold">{place.name}</span>
              <span className="text-[12px] text-[#8a8a8a]">{place.posts} posts</span>
            </button>
          ))}
          {tab === "Hashtags" && (tags.length ? tags : ["#couplegoals", "#fyp"]).map((tag) => (
            <button key={tag} type="button" onClick={() => setQuery(tag)} className="block w-full px-4 py-3 text-left font-semibold">{tag}</button>
          ))}
          {q && posts.length === 0 && users.length === 0 && <p className="px-4 py-10 text-center text-sm text-[#8a8a8a]">No results</p>}
        </div>
      </div>
    </Page>
  );
}

export function UserProfile({
  handle,
  just,
  onBack,
  onOpenPost,
}: {
  handle: string;
  just?: string;
  onBack: () => void;
  onOpenPost: (id: string) => void;
}) {
  const me = useFeed(useShallow((s) => ({ name: s.name, handle: s.handle, avatar: s.avatar, bio: s.bio })));
  const follows = useFeed((s) => s.follows);
  const toggleFollow = useFeed((s) => s.toggleFollow);
  const [message, setMessage] = useState(false);
  const [draft, setDraft] = useState("");
  const [sent, setSent] = useState<string[]>([]);
  const [tab, setTab] = useState<"posts" | "reposts">("posts");
  const creator = creatorFor(handle, me);
  const followed = !!follows[creator.handle];
  const grid = creator.posts.filter((post) => (tab === "reposts" ? post.repost : !post.repost && !post.locked));

  return (
    <Page>
      <div className="flex h-full flex-col bg-white">
        <div className="flex items-center justify-between px-2 pt-2">
          <BackBtn onClick={onBack} />
          <span className="flex gap-3">
            <button type="button" aria-label="Activity" className="text-lg" onClick={() => setSent((rows) => rows.length ? rows : ["New activity on this profile"])}>🔔</button>
            <button type="button" aria-label="Share profile" onClick={() => { void navigator.clipboard?.writeText(`https://clipstudio.app/@${creator.handle}`); setSent((rows) => ["Link copied", ...rows]); }}>↗</button>
          </span>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto">
          <div className="flex items-start justify-between px-4">
            <div>
              <h1 className="text-[22px] font-extrabold">{creator.name}</h1>
              <p className="text-[14px] text-[#666]">@{creator.handle}</p>
            </div>
            <img src={creator.avatar} alt="" className="size-[88px] rounded-full object-cover" />
          </div>
          <div className="mt-3 flex gap-6 px-4">
            <Stat n={creator.following} label="Following" />
            <Stat n={creator.followers} label="Followers" />
            <Stat n={creator.likes} label="Likes" />
          </div>
          <div className="mt-3 flex items-center gap-2 px-4">
            <button type="button" onClick={() => toggleFollow(creator.handle)} className={`h-10 flex-1 rounded-md text-[15px] font-bold text-white ${followed ? "bg-[#8d8d8d]" : "bg-[#fe2c55]"}`}>
              {followed ? "Following" : "Follow"}
            </button>
            <button type="button" onClick={() => setMessage(true)} className="h-10 flex-1 rounded-md bg-[#f1f1f2] text-[15px] font-bold">Message</button>
            <button type="button" aria-label="Suggested" onClick={() => toggleFollow(creator.handle)} className="grid size-10 place-items-center rounded-md bg-[#f1f1f2]">☺</button>
          </div>
          <p className="px-4 py-3 text-[14px]">{creator.bio}</p>
          <div className="flex border-b border-[#eee]">
            <TabIcon on={tab === "posts"}><button type="button" aria-label="Posts" onClick={() => setTab("posts")} className="grid size-full place-items-center"><PostsTabIcon className="h-5 w-6" caret={tab === "posts"} /></button></TabIcon>
            <TabIcon on={tab === "reposts"}><button type="button" aria-label="Reposts" onClick={() => setTab("reposts")} className="grid size-full place-items-center"><RepostTabIcon className="size-6" /></button></TabIcon>
          </div>
          <div className="grid grid-cols-3 gap-px">
            {grid.map((post) => {
              const watched = just === post.id || post.id.endsWith(`-${just}`);
              return (
                <button key={post.id} type="button" onClick={() => onOpenPost(post.id)} className="relative aspect-[3/4] bg-[#ddd]">
                  <img src={post.src} alt="" className="size-full object-cover" />
                  <span className="absolute bottom-1 left-1 text-[12px] font-bold text-white drop-shadow">▶ {formatCount(post.views)}</span>
                  {watched && <span className="absolute right-1 bottom-1 rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold">Just watched</span>}
                </button>
              );
            })}
          </div>
          {grid.length === 0 && <p className="py-16 text-center text-sm text-[#8a8a8a]">No posts yet</p>}
        </div>
        {message && (
          <div className="absolute inset-0 z-10 flex flex-col bg-white">
            <div className="flex items-center gap-2 px-2 pt-2">
              <BackBtn onClick={() => setMessage(false)} />
              <p className="font-bold">{creator.name}</p>
            </div>
            <div className="flex-1 space-y-2 overflow-y-auto px-4 py-3">
              {sent.map((line) => <p key={line} className="ml-auto w-fit rounded-2xl bg-[#fe2c55] px-3 py-2 text-sm text-white">{line}</p>)}
            </div>
            <form className="flex gap-2 border-t px-3 py-2" onSubmit={(event) => { event.preventDefault(); if (!draft.trim()) return; setSent((rows) => [...rows, draft.trim()]); setDraft(""); }}>
              <input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Message..." className="h-10 flex-1 rounded-full bg-[#f1f1f2] px-3 text-sm outline-none" />
              <button type="submit" className="text-sm font-bold text-[#fe2c55]">Send</button>
            </form>
          </div>
        )}
      </div>
    </Page>
  );
}

export function WatchPage({
  postId,
  owner,
  onBack,
  onInsights,
  onComment,
  onSearch,
}: {
  postId: string;
  owner: boolean;
  onBack: () => void;
  onInsights: () => void;
  onComment: () => void;
  onSearch: () => void;
}) {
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
  const [paused, setPaused] = useState(false);
  const [promote, setPromote] = useState(false);
  const [privacy, setPrivacy] = useState(false);
  const [share, setShare] = useState(false);
  const [who, setWho] = useState("Everyone");
  const [copied, setCopied] = useState(false);
  if (!post) {
    return <Page tone="dark"><div className="p-4"><BackBtn onClick={onBack} light /><p className="mt-6">This clip is unavailable.</p></div></Page>;
  }
  const comedy = post.handle === "animalslol4";
  const likes = likeCount ?? post.likes;
  const saves = saveCount ?? post.saves;
  const comments = commentCount ?? post.comments;

  return (
    <div className="absolute inset-0 z-[60] bg-black text-white">
      <button type="button" className="absolute inset-0" aria-label={paused ? "Play" : "Pause"} onClick={() => setPaused((v) => !v)}>
        <img src={post.src} alt="" className="size-full object-cover" />
      </button>
      {post.overlay && (
        <p className="pointer-events-none absolute top-[42%] right-16 left-6 text-[22px] font-black uppercase leading-tight text-white [text-shadow:0_1px_0_#000,0_2px_8px_rgba(0,0,0,0.85)]">
          {post.overlay}
        </p>
      )}
      {paused && <span className="pointer-events-none absolute top-1/2 left-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-black/35 text-3xl">▶</span>}
      <header className="absolute inset-x-0 top-0 flex items-center justify-between px-2 pt-2">
        <BackBtn onClick={onBack} light />
        <button type="button" aria-label="Search" onClick={onSearch} className="grid size-9 place-items-center"><SearchIcon className="size-6" /></button>
      </header>
      <div className="absolute right-2 bottom-24 flex flex-col items-center gap-3">
        <button type="button" onClick={() => toggleFollow(post.handle)} className="relative">
          <img src={post.avatar} alt="" className="size-12 rounded-full object-cover" />
          {!owner && !followed && <span className="absolute -bottom-1 left-1/2 grid size-5 -translate-x-1/2 place-items-center rounded-full bg-[#fe2c55] text-sm font-bold">+</span>}
        </button>
        <button type="button" onClick={() => toggleLike(post.id, post.likes)} className="flex flex-col items-center text-[12px] font-semibold">
          <HeartIcon filled={liked} className={`size-9 ${liked ? "text-[#fe2c55]" : "text-white"}`} />
          {formatCount(likes)}
        </button>
        <button type="button" onClick={onComment} className="flex flex-col items-center text-[12px] font-semibold">
          <CommentIcon className="h-[26px] w-[29px] object-contain" />
          {formatCount(comments)}
        </button>
        <button type="button" onClick={() => toggleSave(post.id, post.saves)} className="flex flex-col items-center text-[12px] font-semibold">
          <SaveIcon filled={saved} className={`h-[31px] w-8 ${saved ? "text-[#ffd60a]" : "text-white"}`} />
          {formatCount(saves)}
        </button>
        <button type="button" onClick={() => setShare(true)} className="flex flex-col items-center text-[12px] font-semibold">
          <ShareIcon className="size-8" />
          {formatCount(post.shares)}
        </button>
        <img src={post.avatar} alt="" className={`size-10 rounded-full object-cover ${paused ? "" : "animate-spin"}`} style={{ animationDuration: "8s" }} />
      </div>
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-3 pt-16 pb-3">
        {post.id === "pin-water" && (
          <div className="mb-2 flex flex-col gap-1.5">
            {[
              { name: "R-k. Ram", text: "aago lagyo ki" },
              { name: "loveroom 35", text: "still remembers" },
            ].map((row) => (
              <span key={row.name} className="flex w-fit max-w-full items-center gap-1.5 rounded-full bg-black/45 py-1 pr-3 pl-1 text-[12px] backdrop-blur-sm">
                <img src={post.avatar} alt="" className="size-6 shrink-0 rounded-full object-cover" />
                <span className="truncate"><span className="font-semibold">{row.name}</span> {row.text}</span>
              </span>
            ))}
          </div>
        )}
        <p className="text-[15px] font-bold">{post.name} <span className="font-medium text-white/80">· {shortDate(post.posted)}</span></p>
        <p className="mt-1 line-clamp-2 text-[14px]">{post.caption}</p>
        <p className="mt-1 text-[13px]">♪ {post.sound}</p>
        <button type="button" className="mt-1 rounded bg-white/15 px-2 py-0.5 text-[12px]">✂ Captions</button>
        {owner && comedy && (
          <button type="button" onClick={() => setPromote(true)} className="mt-2 block w-full truncate rounded-md bg-white/10 px-2 py-1.5 text-left text-[12px]">
            Your content's fire—just needs more viewers. Spend $18 get 6,766 views
          </button>
        )}
        <div className="mt-2 flex items-center justify-between">
          <p className="text-[13px] font-semibold">▶ {formatCount(post.views)}{comedy ? " views" : ""}{!comedy && <span className="ml-3">♡ {formatCount(likes)}</span>}</p>
          {owner && !comedy && <button type="button" onClick={onInsights} className="rounded-full bg-white/15 px-3 py-1.5 text-[13px] font-semibold">↗ More insights</button>}
          {owner && comedy && <button type="button" onClick={() => setPrivacy(true)} className="rounded-full bg-white/15 px-3 py-1.5 text-[13px] font-semibold">Privacy settings</button>}
        </div>
      </div>
      {paused && <span className="absolute inset-x-0 bottom-0 h-0.5 bg-white/80" />}
      {promote && (
        <Sheet title="Promote" onClose={() => setPromote(false)}>
          <p className="text-sm">Spend $18 to reach about 6,766 more viewers. This preview does not charge a card.</p>
          <button type="button" onClick={() => setPromote(false)} className="mt-4 h-11 w-full rounded-md bg-[#f1f1f2] font-bold">Not now</button>
        </Sheet>
      )}
      {privacy && (
        <Sheet title="Who can watch" onClose={() => setPrivacy(false)}>
          {["Everyone", "Friends", "Only you"].map((option) => (
            <button key={option} type="button" onClick={() => setWho(option)} className="flex w-full items-center justify-between py-3 text-left text-[15px]">
              {option}
              {who === option && <span className="text-[#fe2c55]">✓</span>}
            </button>
          ))}
          <button type="button" onClick={() => setPrivacy(false)} className="mt-2 h-11 w-full font-bold text-[#fe2c55]">Done</button>
        </Sheet>
      )}
      {share && (
        <Sheet title="Share" onClose={() => setShare(false)}>
          <button
            type="button"
            className="h-11 w-full rounded-md bg-[#f1f1f2] font-semibold"
            onClick={() => { void navigator.clipboard?.writeText(`https://clipstudio.app/@${post.handle}/video/${post.id}`); setCopied(true); }}
          >
            {copied ? "Link copied" : "Copy link"}
          </button>
        </Sheet>
      )}
    </div>
  );
}

function Sheet({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  return (
    <div className="absolute inset-0 z-10 flex flex-col justify-end bg-black/50">
      <button type="button" className="flex-1" aria-label="Close" onClick={onClose} />
      <section className="rounded-t-2xl bg-white px-4 pt-4 pb-6 text-black">
        <p className="mb-3 text-center text-[16px] font-bold">{title}</p>
        {children}
      </section>
    </div>
  );
}

const DURATION: Record<string, string> = { "pin-water": "47.97s", "c-pin-2": "12.03s" };

export function AnalysisPage({ postId, onBack, onStudio }: { postId: string; onBack: () => void; onStudio: () => void }) {
  const post = postById(postId);
  const [tab, setTab] = useState<"inspiration" | "overview" | "viewers" | "engagement">("overview");
  const [chip, setChip] = useState<"gender" | "age" | "locations">("gender");
  const [appeal, setAppeal] = useState(false);
  const [promote, setPromote] = useState(false);
  const comedy = post?.handle === "animalslol4";
  const thumbs = (comedy ? COMEDY_POSTS : MY_POSTS).slice(0, 6);
  if (!post) return <Page><Back onBack={onBack} title="Video analysis" /><p className="p-4">Unavailable</p></Page>;
  const ages = comedy ? VIDEO_AGES : AGES;
  const locations = comedy ? COMEDY_VIDEO_LOCATIONS : LOCATIONS;
  const traffic = comedy
    ? [{ label: "For You", pct: 99.8 }, { label: "Personal profile", pct: 0.2 }]
    : [
        { label: "Search", pct: 95.2 },
        { label: "For You", pct: 4.4 },
        { label: "Other", pct: 0.3 },
        { label: "Personal profile", pct: 0.1 },
        { label: "Sound", pct: 0 },
        { label: "Following", pct: 0 },
      ];
  const queries = comedy ? [] : [
    { label: "romantic videos best romance", pct: 6.2 },
    { label: "love", pct: 1.2 },
    { label: "Best romantic videos", pct: 0.9 },
    { label: "yêu nhau", pct: 0.7 },
    { label: "Çok Romantik Aşk Videoları", pct: 0.7 },
  ];

  return (
    <Page>
      <div className="flex h-full flex-col">
        <Back
          onBack={onBack}
          title="Video analysis"
          right={<button type="button" onClick={onStudio} className="rounded-full bg-white px-3 py-1 text-[12px] font-semibold">Studio</button>}
        />
        <div className="min-h-0 flex-1 overflow-y-auto pb-8">
          <div className="mb-2 text-center">
            <div className="relative mx-auto h-28 w-20 overflow-hidden rounded-md">
              <img src={post.src} alt="" className="size-full object-cover" />
              {DURATION[post.id] && <span className="absolute inset-x-0 bottom-1 text-[11px] font-bold text-white">{DURATION[post.id]}</span>}
            </div>
            <p className="mt-2 text-[13px] text-[#666]">Posted on {post.posted}</p>
          </div>
          <div className="mb-2 grid grid-cols-5 px-2 text-center text-[12px]">
            {[
              ["▶", formatCount(post.views)],
              ["♡", formatCount(post.likes)],
              ["💬", formatCount(post.comments)],
              ["↗", formatCount(post.shares)],
              ["▣", formatCount(post.saves)],
            ].map(([icon, value]) => (
              <p key={icon}><span className="block text-lg">{icon}</span><span className="font-bold">{value}</span></p>
            ))}
          </div>
          <div className="flex justify-around border-b border-[#e6e6e6] text-[14px]">
            {(["inspiration", "overview", "viewers", "engagement"] as const).map((item) => (
              <button key={item} type="button" onClick={() => setTab(item)} className={`relative px-1 py-2 capitalize ${tab === item ? "font-bold" : "text-[#666]"}`}>
                {item === "inspiration" && <span className="absolute top-2 -right-2 size-1.5 rounded-full bg-[#fe2c55]" />}
                {item}
                {tab === item && <span className="absolute inset-x-0 bottom-0 h-0.5 bg-black" />}
              </button>
            ))}
          </div>
          {tab === "overview" && (
            <>
              {!comedy && (
                <button type="button" onClick={() => setAppeal(true)} className="mx-3 mt-3 block rounded-xl bg-[#fff4e8] px-3 py-3 text-left text-[13px] text-[#5c4632]">
                  Your video is not eligible for recommendation in the For You feed. If you disagree with the content restriction, you can appeal.
                  <span className="float-right">›</span>
                </button>
              )}
              <Card>
                <h2 className="font-bold">Key metrics</h2>
                <p className="text-[12px] text-[#8a8a8a]">Updated on 11/21/2026.</p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {(comedy
                    ? [["Video views", formatCount(post.views)], ["Total play time", "—"], ["Average watch time", "—"], ["Watched full video", "—"], ["New followers", "3"]]
                    : [["Video views", "1.4M"], ["Total play time", "2097h:16m"], ["Average watch time", "4.2s"], ["Watched full video", "0.63%"], ["New followers", "702"]]
                  ).map(([label, value]) => (
                    <div key={label} className="rounded-xl bg-[#f7fbff] p-3">
                      <p className="text-[12px] text-[#666]">{label}</p>
                      <p className="text-[20px] font-extrabold">{value}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-3">
                  <AreaChart series={comedy ? [18, 3, 2, 2, 2, 2, 2] : [8, 22, 9, 8, 10, 16, 14]} start={comedy ? "Oct 14" : "Post"} end={comedy ? "Oct 20" : "Now"} ticks={comedy ? ["10K", "6.7K", "3.3K"] : ["27.8K", "18.5K", "9.3K"]} />
                  <p className="mt-1 text-[12px] text-[#8a8a8a]">Chart shows the data trend during the first 7 days after posting.</p>
                </div>
              </Card>
              <Card><h2 className="mb-2 font-bold">Traffic source</h2><Bars rows={traffic} /></Card>
              {!comedy && (
                <Card>
                  <h2 className="mb-2 font-bold">Search queries</h2>
                  <Bars rows={queries} />
                </Card>
              )}
              <Card>
                <h2 className="font-bold">Retention rate</h2>
                <p className="mt-1 text-[14px]">
                  {comedy
                    ? "On average, viewers watched 63% of your video. Most viewers stopped watching at 0:02."
                    : "On average, viewers watched 63% of this video. Most stopped at 0:02."}
                </p>
              </Card>
              <button type="button" onClick={() => setPromote(true)} className="mx-3 mb-3 flex w-[calc(100%-1.5rem)] items-center justify-between rounded-2xl bg-white px-3 py-3 text-left">
                <span><span className="block font-bold">Want more traffic?</span><span className="text-[13px] text-[#666]">Use Promote to grow your audience.</span></span>
                <span>›</span>
              </button>
            </>
          )}
          {tab === "inspiration" && (
            <Card>
              <h2 className="font-bold">Creation inspiration</h2>
              <p className="text-[13px] text-[#666]">Discover your next big idea.</p>
              <ul className="mt-3 space-y-3">
                {TOPICS.slice(0, 6).map((topic, index) => (
                  <li key={topic.title} className="flex items-center gap-2">
                    <img src={thumbs[index]?.src ?? post.src} alt="" className="size-12 rounded object-cover" />
                    <span className="min-w-0 flex-1"><span className="line-clamp-2 text-[13px] font-semibold">{topic.title}</span><span className="text-[12px] text-[#8a8a8a]">{topic.views}</span></span>
                  </li>
                ))}
              </ul>
            </Card>
          )}
          {tab === "viewers" && (
            <Card>
              <div className="mb-3 flex gap-2">
                {(["gender", "age", "locations"] as const).map((item) => (
                  <button key={item} type="button" onClick={() => setChip(item)} className={`rounded-full px-3 py-1 text-[13px] capitalize ${chip === item ? "bg-[#d9f4ff] font-semibold" : "bg-[#f1f1f2]"}`}>{item}</button>
                ))}
              </div>
              {chip === "gender" && (
                <>
                  <HalfDonut parts={[{ pct: 78, color: "#1d6fe8" }, { pct: 16, color: "#7eb6ff" }, { pct: 6, color: "#d6e6ff" }]} />
                  {[["Male", "78%"], ["Female", "16%"], ["Other", "6%"]].map(([label, value]) => (
                    <p key={label} className="flex justify-between py-1 text-[14px]"><span>{label}</span><span>{value}</span></p>
                  ))}
                </>
              )}
              {chip === "age" && <Bars rows={ages} />}
              {chip === "locations" && <Bars rows={locations} />}
            </Card>
          )}
          {tab === "engagement" && (
            <>
              <Card>
                <h2 className="font-bold">Top words used in comments</h2>
                <p className="mt-1 text-[14px] text-[#666]">Top word insights are not ready yet. Please check back later.</p>
              </Card>
              <Card>
                <h2 className="font-bold">Likes</h2>
                <p className="text-[13px] text-[#666]">Most viewers liked this video at 0:00.</p>
                <img src={post.src} alt="" className="mx-auto mt-2 h-40 w-28 rounded-md object-cover" />
              </Card>
            </>
          )}
        </div>
        {appeal && <Sheet title="Appeal" onClose={() => setAppeal(false)}><p className="text-sm">Appeal sent for review. This demo does not contact a real moderation queue.</p><button type="button" className="mt-3 h-11 w-full rounded-md bg-[#fe2c55] font-bold text-white" onClick={() => setAppeal(false)}>Done</button></Sheet>}
        {promote && <Sheet title="Promote" onClose={() => setPromote(false)}><p className="text-sm">Promote is preview-only and does not spend money.</p><button type="button" className="mt-3 h-11 w-full rounded-md bg-[#f1f1f2] font-bold" onClick={() => setPromote(false)}>Not now</button></Sheet>}
      </div>
    </Page>
  );
}

export function EditProfile({ onBack, onStudio }: { onBack: () => void; onStudio: () => void }) {
  const profile = useFeed(useShallow((s) => ({ name: s.name, handle: s.handle, bio: s.bio, avatar: s.avatar, link: s.link })));
  const updateProfile = useFeed((s) => s.updateProfile);
  const [field, setField] = useState<null | "name" | "handle" | "bio" | "link">(null);
  const [draft, setDraft] = useState("");
  const [copied, setCopied] = useState(false);
  const [order, setOrder] = useState(false);
  const [bioFirst, setBioFirst] = useState(true);
  const [avatarOpen, setAvatarOpen] = useState(false);
  const [ai, setAi] = useState(false);
  const rows = bioFirst
    ? [["Bio", profile.bio || "Add bio", "bio"] as const, ["Links", profile.link || "Add link", "link"] as const]
    : [["Links", profile.link || "Add link", "link"] as const, ["Bio", profile.bio || "Add bio", "bio"] as const];

  function open(key: "name" | "handle" | "bio" | "link") {
    setField(key);
    setDraft(key === "link" ? profile.link : profile[key]);
  }

  return (
    <Page>
      <div className="flex h-full flex-col">
        <Back onBack={onBack} title="Edit profile" />
        <div className="min-h-0 flex-1 overflow-y-auto pb-8">
          <button type="button" onClick={() => setAvatarOpen(true)} className="mx-3 flex h-14 w-[calc(100%-1.5rem)] items-center justify-between rounded-xl bg-[#2de2c5] px-3 font-bold text-white">
            Create your avatar <span>›</span>
          </button>
          <div className="mt-4 text-center">
            <label className="relative inline-block cursor-pointer">
              <img src={profile.avatar} alt="" className="size-24 rounded-full object-cover" />
              <span className="absolute inset-0 grid place-items-center rounded-full bg-black/35 text-white">📷</span>
              <input type="file" accept="image/*" className="sr-only" onChange={(event) => {
                const file = event.target.files?.[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = () => updateProfile({ avatar: String(reader.result ?? "") });
                reader.readAsDataURL(file);
              }} />
            </label>
            <p className="mt-2 font-semibold text-[#1aa6a6]">Edit photo or Avatar</p>
          </div>
          <Card className="mt-4">
            <Row label="Name" value={profile.name} onClick={() => open("name")} />
            <Row label="Username" value={profile.handle} onClick={() => open("handle")} />
            <button type="button" className="flex w-full items-center justify-between py-2 text-left text-[14px] text-[#444]" onClick={() => { void navigator.clipboard?.writeText(`https://clipstudio.app/@${profile.handle}`); setCopied(true); }}>
              <span className="truncate">clipstudio.app/@{profile.handle}</span>
              <span>{copied ? "Copied" : "⧉"}</span>
            </button>
          </Card>
          <p className="px-4 pb-1 text-[13px] text-[#8a8a8a]">Basic info</p>
          <Card>
            {rows.map(([label, value, key]) => <Row key={key} label={label} value={value} onClick={() => open(key)} />)}
          </Card>
          <p className="px-4 pb-1 text-[13px] text-[#8a8a8a]">Others</p>
          <Card><Row label="AI self" value="Add AI self" onClick={() => setAi(true)} /></Card>
          <button type="button" onClick={() => setOrder(true)} className="px-4 py-2 text-[15px] font-semibold">Change display order</button>
          <Card><button type="button" onClick={onStudio} className="flex w-full items-center justify-between py-1 text-left font-semibold">Studio <span>≡</span></button></Card>
        </div>
        {field && (
          <Sheet title={field} onClose={() => setField(null)}>
            <input value={draft} onChange={(event) => setDraft(event.target.value)} className="h-11 w-full rounded-xl bg-[#f1f1f2] px-3 outline-none" />
            <button type="button" className="mt-3 h-11 w-full rounded-md bg-[#fe2c55] font-bold text-white" onClick={() => { updateProfile({ [field]: draft.trim() }); setField(null); }}>Save</button>
          </Sheet>
        )}
        {order && (
          <Sheet title="Display order" onClose={() => setOrder(false)}>
            <button type="button" className="h-11 w-full rounded-md bg-[#f1f1f2] font-semibold" onClick={() => { setBioFirst((v) => !v); setOrder(false); }}>Swap bio and links</button>
          </Sheet>
        )}
        {avatarOpen && (
          <Sheet title="Avatar" onClose={() => setAvatarOpen(false)}>
            <p className="text-sm">Pick a stand-in color. A generated likeness is not created here.</p>
            <div className="mt-3 flex gap-2">
              {["#2de2c5", "#fe2c55", "#1d6fe8", "#111"].map((color) => (
                <button key={color} type="button" aria-label={color} className="size-10 rounded-full" style={{ background: color }} onClick={() => setAvatarOpen(false)} />
              ))}
            </div>
          </Sheet>
        )}
        {ai && <Sheet title="AI self" onClose={() => setAi(false)}><p className="text-sm">AI self is not connected. Nothing is uploaded.</p></Sheet>}
      </div>
    </Page>
  );
}

function Row({ label, value, onClick }: { label: string; value: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="flex w-full items-center gap-3 py-2.5 text-left">
      <span className="w-24 text-[14px] text-[#666]">{label}</span>
      <span className="min-w-0 flex-1 truncate font-semibold">{value}</span>
      <span className="text-[#bbb]">›</span>
    </button>
  );
}

export function StudioPage({ onBack, onAnalytics }: { onBack: () => void; onAnalytics: () => void }) {
  const handle = useFeed((s) => s.handle);
  const comedy = handle === "animalslol4";
  const [gear, setGear] = useState(false);
  const [join, setJoin] = useState<string | null>(null);
  const [paid, setPaid] = useState(false);
  return (
    <Page>
      <div className="flex h-full flex-col bg-[#f5f5f5]">
        <Back onBack={onBack} title="Studio" right={<button type="button" aria-label="Studio settings" onClick={() => setGear(true)}>⚙</button>} />
        <div className="min-h-0 flex-1 overflow-y-auto pb-8">
          <button type="button" onClick={onAnalytics} className="mx-3 mb-3 block w-[calc(100%-1.5rem)] rounded-2xl bg-white p-4 text-left">
            <p className="font-bold">Analytics <span className="float-right">›</span></p>
            {comedy ? (
              <p className="mt-2 text-[14px]">Net followers <b>1</b> · Likes <b>29</b></p>
            ) : (
              <p className="mt-2 text-[14px]"><b>44.6K</b> views · <b>5,237</b> followers</p>
            )}
          </button>
          <Card>
            <p className="text-[13px]">Post when the time is right with Scheduled Posts.</p>
            <button type="button" className="mt-2 font-bold text-[#fe2c55]" onClick={() => setJoin("Scheduled")}>Set up</button>
          </Card>
          <div className="mx-3 mb-3 grid grid-cols-2 gap-2">
            <button type="button" onClick={() => setJoin("Video gifts")} className="rounded-2xl bg-[#f6e7c8] p-3 text-left">
              <p className="font-bold">Video gifts</p>
              <p className="text-[12px]">Gifts on your top posts. Preview only.</p>
              <span className="mt-3 inline-block rounded-full bg-white px-4 py-1 text-sm font-bold">Join</span>
            </button>
            <button type="button" onClick={() => setJoin("Service+")} className="rounded-2xl bg-[#f6f38a] p-3 text-left">
              <p className="font-bold">Service+</p>
              <p className="text-[12px]">Connections while you are LIVE.</p>
              <span className="mt-3 inline-block rounded-full bg-white px-4 py-1 text-sm font-bold">Join</span>
            </button>
          </div>
          <div className="mx-3 mb-3 grid grid-cols-4 gap-2 text-center text-[11px]">
            {["Work with Artists", "LIVE rewards", "Creator Marketplace", "Subscription"].map((item) => (
              <button key={item} type="button" onClick={() => setJoin(item)} className="rounded-xl bg-white px-1 py-3 font-semibold">{item}</button>
            ))}
          </div>
          <button type="button" onClick={() => setPaid(true)} className="mx-3 mb-3 h-11 w-[calc(100%-1.5rem)] rounded-xl bg-white font-semibold">More ways to get paid</button>
          <Card>
            <h2 className="mb-2 font-bold">Inspiration</h2>
            <ul>
              {TOPICS.slice(0, 8).map((topic, index) => (
                <li key={topic.title} className="flex items-center justify-between gap-2 py-1.5 text-[13px]">
                  <span className="min-w-0 truncate"><b className="mr-2">{index + 1}</b>{topic.title}</span>
                  <span className="shrink-0 text-[#8a8a8a]">{topic.views}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
        {gear && <Sheet title="Studio settings" onClose={() => setGear(false)}><p className="text-sm">Notifications for this preview account stay on this device.</p></Sheet>}
        {(join || paid) && (
          <Sheet title={join ?? "Payouts"} onClose={() => { setJoin(null); setPaid(false); }}>
            <p className="text-sm">Request noted. No payment account is connected, and nothing is charged.</p>
            <button type="button" className="mt-3 h-11 w-full rounded-md bg-[#111] font-bold text-white" onClick={() => { setJoin(null); setPaid(false); }}>OK</button>
          </Sheet>
        )}
      </div>
    </Page>
  );
}

const FOLLOWER_LOCS = [
  { label: "Romania", pct: 18.6 },
  { label: "Italy", pct: 7 },
  { label: "Germany", pct: 3.6 },
  { label: "Spain", pct: 3.6 },
  { label: "France", pct: 3.3 },
];

const VIEWER_365 = [
  { label: "Romania", pct: 19.6 },
  { label: "Türkiye", pct: 14.6 },
  { label: "Italy", pct: 6.3 },
  { label: "Kazakhstan", pct: 4.7 },
  { label: "Ukraine", pct: 4.1 },
];

export function AnalyticsPage({ onBack }: { onBack: () => void }) {
  const handle = useFeed((s) => s.handle);
  const comedy = handle === "animalslol4";
  const [tab, setTab] = useState<"inspiration" | "overview" | "content" | "viewers" | "followers">("overview");
  const [range, setRange] = useState<RangeId>("7");
  const [sort, setSort] = useState<"views" | "viewers" | "likes" | "follows">("views");
  const [insight, setInsight] = useState<"gender" | "age" | "locations">("gender");
  const [moreLoc, setMoreLoc] = useState(false);
  const [clock, setClock] = useState<"hours" | "days">("hours");
  const [banner, setBanner] = useState(true);
  const pack = (comedy ? COMEDY_OVERVIEW : OVERVIEW)[range];
  const posts = (comedy ? COMEDY_TOP_POSTS : TOP_POSTS)[sort];
  const locations = comedy ? COMEDY_LOCATIONS : range === "365" ? VIEWER_365 : LOCATIONS;
  const ages = comedy ? COMEDY_AGES : AGES;
  const hours = comedy ? COMEDY_HOURS : HOURS;
  const viewers = comedy ? COMEDY_VIEWERS[range] ?? (range === "365" ? COMEDY_VIEWERS["365"] : undefined) : undefined;
  const gender = comedy
    ? range === "365"
      ? { male: 85, female: 12, other: 3 }
      : { male: viewers?.male ?? 89, female: viewers?.female ?? 9, other: viewers?.other ?? 2 }
    : { male: 89, female: 9, other: 2 };

  return (
    <Page>
      <div className="flex h-full flex-col">
        <Back onBack={onBack} title="Analytics" />
        <div className="flex gap-3 overflow-x-auto px-3 text-[14px]">
          {(["inspiration", "overview", "content", "viewers", "followers"] as const).map((item) => (
            <button key={item} type="button" onClick={() => setTab(item)} className={`relative shrink-0 pb-2 capitalize ${tab === item ? "font-bold" : "text-[#666]"}`}>
              {item === "inspiration" && <span className="absolute -top-0.5 -right-2 size-1.5 rounded-full bg-[#fe2c55]" />}
              {item}
              {tab === item && <span className="absolute inset-x-0 bottom-0 h-0.5 bg-black" />}
            </button>
          ))}
        </div>
        <div className="flex gap-2 overflow-x-auto px-3 py-2">
          {RANGES.map((item) => (
            <button key={item.id} type="button" onClick={() => setRange(item.id)} className={`shrink-0 rounded-full px-3 py-1.5 text-[13px] font-semibold ${range === item.id ? "bg-black text-white" : "bg-[#ececec]"}`}>
              {item.label}
            </button>
          ))}
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto pb-8">
          {tab === "inspiration" && (
            <Card>
              {TOPICS.map((topic, index) => (
                <p key={topic.title} className="flex justify-between gap-2 py-2 text-[14px]"><span className="truncate"><b className="mr-2">{index + 1}</b>{topic.title}</span><span>{topic.views}</span></p>
              ))}
            </Card>
          )}
          {tab === "overview" && (
            <>
              <Card>
                <h2 className="font-bold">Key metrics</h2>
                <p className="text-[12px] text-[#8a8a8a]">{pack.period}</p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {pack.metrics.map((metric) => (
                    <div key={metric.label} className="rounded-xl bg-[#f7fbff] p-3">
                      <p className="text-[12px] text-[#666]">{metric.label}</p>
                      <p className="text-[22px] font-extrabold leading-tight">{metric.value}</p>
                      {metric.delta && <p className={`text-[12px] ${metric.up === false ? "text-[#8a8a8a]" : "text-[#1d6fe8]"}`}>{metric.up === false ? "↓" : "↑"} {metric.delta}</p>}
                    </div>
                  ))}
                </div>
                <div className="mt-3"><AreaChart series={pack.series} start={pack.start} end={pack.end} /></div>
              </Card>
              <Card><h2 className="mb-2 font-bold">Traffic source</h2><Bars rows={pack.traffic} /></Card>
              {pack.queries.length > 0 && <Card><h2 className="mb-2 font-bold">Search queries</h2><Bars rows={pack.queries} /></Card>}
            </>
          )}
          {tab === "content" && (
            <>
              {comedy && range === "365" && banner && (
                <div className="mx-3 mb-3 rounded-xl bg-white p-3 text-[13px]">
                  <p className="font-bold">Update to “Posts” <button type="button" className="float-right" onClick={() => setBanner(false)}>×</button></p>
                  <p className="text-[#666]">This section moved. You can still view posts on your profile.</p>
                </div>
              )}
              <Card>
                <h2 className="font-bold">Your top posts</h2>
                <div className="mt-2 flex gap-2 overflow-x-auto">
                  {([["views", "Most views"], ["viewers", "Most new viewers"], ["likes", "Most likes"], ["follows", "New followers"]] as const).map(([id, label]) => (
                    <button key={id} type="button" onClick={() => setSort(id)} className={`shrink-0 rounded-md px-2 py-1 text-[12px] ${sort === id ? "bg-[#d9f4ff] font-semibold" : "bg-[#f1f1f2]"}`}>{label}</button>
                  ))}
                </div>
                <ul className="mt-3">
                  {posts.map((item, index) => (
                    <li key={`${item.title}-${index}`} className="flex gap-2 py-2">
                      <span className="w-4 text-[13px] text-[#888]">{index + 1}</span>
                      <img src={item.src} alt="" className="size-12 rounded object-cover" />
                      <span className="min-w-0"><span className="line-clamp-2 text-[13px] font-semibold">{item.title}</span><span className="block text-[12px] text-[#666]">{item.meta}</span><span className="text-[12px] text-[#999]">{item.when}</span></span>
                    </li>
                  ))}
                </ul>
              </Card>
            </>
          )}
          {tab === "viewers" && (
            <>
              {viewers && (
                <Card>
                  <h2 className="font-bold">Key metrics</h2>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    <div className="rounded-xl bg-[#f7fbff] p-3"><p className="text-[12px]">Total viewers</p><p className="text-[22px] font-extrabold">{viewers.total}</p>{viewers.totalDelta && <p className="text-[12px] text-[#1d6fe8]">↑ {viewers.totalDelta}</p>}</div>
                    <div className="rounded-xl bg-white p-3"><p className="text-[12px]">New viewers</p><p className="text-[22px] font-extrabold">{viewers.fresh}</p>{viewers.freshDelta && <p className="text-[12px] text-[#1d6fe8]">↑ {viewers.freshDelta}</p>}</div>
                  </div>
                </Card>
              )}
              <Card>
                <AreaChart series={comedy ? (range === "365" ? [1, 1, 2, 4, 14, 8] : COMEDY_OVERVIEW["7"].series) : range === "365" ? OVERVIEW["365"].series : [12, 11, 4, 4, 14, 8, 5]} start={comedy ? "Nov 14" : "Nov 15"} end={comedy ? "Nov 20" : "Nov 21"} />
              </Card>
              <Card>
                <h2 className="font-bold">Viewer insights</h2>
                <div className="my-2 flex gap-2">
                  {(["gender", "age", "locations"] as const).map((item) => (
                    <button key={item} type="button" onClick={() => setInsight(item)} className={`rounded-full px-3 py-1 text-[13px] capitalize ${insight === item ? "bg-[#d9f4ff]" : "bg-[#f1f1f2]"}`}>{item}</button>
                  ))}
                </div>
                {insight === "gender" && (
                  <>
                    <HalfDonut parts={[{ pct: gender.male, color: "#1d6fe8" }, { pct: gender.female, color: "#7eb6ff" }, { pct: gender.other, color: "#d6e6ff" }]} />
                    <p className="flex justify-between text-[14px]"><span>Male</span>{gender.male}%</p>
                    <p className="flex justify-between text-[14px]"><span>Female</span>{gender.female}%</p>
                    <p className="flex justify-between text-[14px]"><span>Other</span>{gender.other}%</p>
                  </>
                )}
                {insight === "age" && <Bars rows={ages} />}
                {insight === "locations" && (
                  <>
                    <Bars rows={moreLoc ? locations : locations.slice(0, 5)} />
                    <button type="button" onClick={() => setMoreLoc((v) => !v)} className="mt-3 h-10 w-full rounded-lg bg-[#f1f1f2] font-semibold">See more</button>
                  </>
                )}
              </Card>
              <Card>
                <h2 className="font-bold">Most active times</h2>
                <div className="my-2 flex gap-2">
                  {(["hours", "days"] as const).map((item) => (
                    <button key={item} type="button" onClick={() => setClock(item)} className={`rounded-full px-3 py-1 text-[13px] capitalize ${clock === item ? "bg-[#d9f4ff]" : "bg-[#f1f1f2]"}`}>{item}</button>
                  ))}
                </div>
                <p className="text-[14px]">
                  {comedy
                    ? "In the last 7 days, your viewers were most active on Friday, between 3pm to 4pm."
                    : "In the last 7 days, your viewers were most active on Saturday, between 4am to 5am."}
                </p>
                {clock === "hours" && (
                  <div className="mt-3 flex h-24 items-end gap-0.5">
                    {hours.map((value, index) => (
                      <span key={index} className={`flex-1 rounded-sm ${index === hours.indexOf(Math.max(...hours)) ? "bg-[#1d6fe8]" : "bg-[#b9d7f5]"}`} style={{ height: `${(value / Math.max(...hours)) * 100}%` }} />
                    ))}
                  </div>
                )}
                {clock === "days" && <p className="mt-3 text-[13px] text-[#666]">{comedy ? "Friday is the busiest day." : "Saturday is the busiest day."}</p>}
              </Card>
            </>
          )}
          {tab === "followers" && (
            comedy ? (
              <>
                <div className="mx-3 mb-3 rounded-xl bg-[#fff4e5] px-3 py-2 text-center text-[13px] text-[#8a5a12]">Get more insights once you reach 100 followers</div>
                <Card>
                  <h2 className="font-bold">Key metrics</h2>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    <div className="h-20 rounded-xl bg-[#f7fbff] p-3"><p className="text-[12px]">Total followers</p><p className="text-[22px] font-extrabold">—</p><p className="text-[11px] text-[#999]">All time</p></div>
                    <div className="h-20 rounded-xl bg-[#f7f7f7] p-3"><p className="text-[12px]">Net followers</p><p className="text-[22px] font-extrabold">—</p></div>
                  </div>
                </Card>
                <Card>
                  <h2 className="font-bold">Follower insights</h2>
                  <Bars rows={ages.map(() => ({ label: "—", pct: 0 }))} />
                  <p className="text-[13px] text-[#8a8a8a]">Information will be displayed when there is enough data.</p>
                </Card>
              </>
            ) : (
              <>
                {range === "365" && <div className="mx-3 mb-3 rounded-xl bg-[#fff4e5] px-3 py-2 text-center text-[13px] text-[#8a5a12]">Get more insights once you reach 100 followers</div>}
                <Card>
                  <h2 className="font-bold">Key metrics</h2>
                  <p className="text-[12px] text-[#8a8a8a]">{range === "60" ? "Sep 23 - Nov 21" : range === "365" ? "Nov 22, 2025 - Nov 21, 2026" : "Nov 15 - Nov 21"}</p>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    <div className="rounded-xl bg-[#f7fbff] p-3"><p className="text-[12px]">Total followers</p><p className="text-[22px] font-extrabold">5,237</p><p className="text-[11px]">All time</p></div>
                    <div className="rounded-xl bg-white p-3"><p className="text-[12px]">Net followers</p><p className="text-[22px] font-extrabold">{range === "60" ? "217" : range === "7" ? "-5" : "—"}</p>{range === "7" && <p className="text-[12px] text-[#888]">↓ -6 (-600%)</p>}{range === "60" && <p className="text-[12px] text-[#888]">↓ -82 (-27.4%)</p>}</div>
                  </div>
                  <AreaChart series={range === "365" ? [2, 8, 9, 9, 9, 8] : [8, 8, 8, 8, 8, 8]} start={range === "60" ? "Sep 23" : "Nov 15"} end="Nov 21" ticks={["6K", "4K", "2K"]} />
                </Card>
                <Card>
                  <h2 className="font-bold">Follower insights</h2>
                  <div className="my-2 flex gap-2">
                    {(["gender", "age", "locations"] as const).map((item) => (
                      <button key={item} type="button" onClick={() => setInsight(item)} className={`rounded-full px-3 py-1 text-[13px] capitalize ${insight === item ? "bg-[#d9f4ff]" : "bg-[#f1f1f2]"}`}>{item}</button>
                    ))}
                  </div>
                  {insight === "gender" && (
                    <>
                      <HalfDonut parts={[{ pct: 66, color: "#1d6fe8" }, { pct: 34, color: "#7eb6ff" }, { pct: 0, color: "#d6e6ff" }]} />
                      <p className="flex justify-between"><span>Male</span>66%</p>
                      <p className="flex justify-between"><span>Female</span>34%</p>
                      <p className="flex justify-between"><span>Other</span>0%</p>
                    </>
                  )}
                  {insight === "age" && <Bars rows={AGES} />}
                  {insight === "locations" && <Bars rows={FOLLOWER_LOCS} />}
                </Card>
                <Card>
                  <h2 className="font-bold">Most active times</h2>
                  <p className="text-[14px]">Over the past 7 days, most of your followers were active on Nov 16 at 10am.</p>
                </Card>
              </>
            )
          )}
        </div>
      </div>
    </Page>
  );
}

const PEOPLE = [
  { name: "Jose Lujantiti", handle: "jose", sub: "Follows you", avatar: "/media/ava-noah.jpg" },
  { name: "Lina Brooks", handle: "linabrooks", sub: "Follows you", avatar: "/media/ava-lina.jpg" },
  { name: "Mira Solano", handle: "mirasolano", sub: "Suggested", avatar: "/media/ava-mira.jpg" },
];

export function PeoplePage({
  mode,
  onBack,
  onOpenUser,
}: {
  mode: "following" | "followers";
  onBack: () => void;
  onOpenUser: (handle: string) => void;
}) {
  const follows = useFeed((s) => s.follows);
  const toggleFollow = useFeed((s) => s.toggleFollow);
  return (
    <Page>
      <div className="flex h-full flex-col bg-white">
        <Back onBack={onBack} title={mode === "followers" ? "Followers" : "Following"} />
        <ul className="px-4">
          {PEOPLE.map((person) => (
            <li key={person.handle} className="flex items-center gap-3 py-3">
              <button type="button" onClick={() => onOpenUser(person.handle)} className="flex min-w-0 flex-1 items-center gap-3 text-left">
                <img src={person.avatar} alt="" className="size-12 rounded-full object-cover" />
                <span><span className="block font-bold">{person.name}</span><span className="text-[13px] text-[#8a8a8a]">@{person.handle} · {person.sub}</span></span>
              </button>
              <button type="button" onClick={() => toggleFollow(person.handle)} className={`rounded-md px-3 py-1.5 text-[13px] font-bold text-white ${follows[person.handle] ? "bg-[#8d8d8d]" : "bg-[#fe2c55]"}`}>
                {follows[person.handle] ? "Following" : "Follow back"}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </Page>
  );
}

export function SettingsPage({ onBack }: { onBack: () => void }) {
  const privateAccount = useFeed((s) => s.privateAccount);
  const muted = useFeed((s) => s.muted);
  const togglePrivate = useFeed((s) => s.togglePrivate);
  const toggleMuted = useFeed((s) => s.toggleMuted);
  return (
    <Page>
      <div className="flex h-full flex-col bg-white">
        <Back onBack={onBack} title="Settings and privacy" />
        <div className="px-4">
          <button type="button" onClick={togglePrivate} className="flex w-full items-center justify-between border-b border-[#f1f1f2] py-4 text-left">
            <span><span className="block font-semibold">Private account</span><span className="text-[13px] text-[#8a8a8a]">Only followers see private posts</span></span>
            <span className={`h-6 w-11 rounded-full p-0.5 ${privateAccount ? "bg-[#fe2c55]" : "bg-[#ddd]"}`}><span className={`block size-5 rounded-full bg-white ${privateAccount ? "ml-auto" : ""}`} /></span>
          </button>
          <button type="button" onClick={toggleMuted} className="flex w-full items-center justify-between border-b border-[#f1f1f2] py-4 text-left">
            <span><span className="block font-semibold">Muted</span><span className="text-[13px] text-[#8a8a8a]">Keep the feed quiet</span></span>
            <span className={`h-6 w-11 rounded-full p-0.5 ${muted ? "bg-[#fe2c55]" : "bg-[#ddd]"}`}><span className={`block size-5 rounded-full bg-white ${muted ? "ml-auto" : ""}`} /></span>
          </button>
          <p className="py-4 text-[13px] text-[#8a8a8a]">Liked videos can be made public from this privacy switch. This preview stays on this device.</p>
        </div>
      </div>
    </Page>
  );
}

type ProfileTab = "posts" | "private" | "reposts" | "saved" | "liked";

export function ProfileScreen({
  onOpenPost,
  onEdit,
  onStudio,
  onAnalytics,
  onPeople,
  onSettings,
  onSearch,
  onNote,
}: {
  onOpenPost: (id: string) => void;
  onEdit: () => void;
  onStudio: () => void;
  onAnalytics: () => void;
  onPeople: (mode: "following" | "followers") => void;
  onSettings: () => void;
  onSearch: () => void;
  onNote: () => void;
}) {
  const profile = useFeed(useShallow((s) => ({
    name: s.name,
    handle: s.handle,
    bio: s.bio,
    note: s.note,
    avatar: s.avatar,
    stats: s.stats,
  })));
  const likes = useFeed((s) => s.likes);
  const saves = useFeed((s) => s.saves);
  const switchAccount = useFeed((s) => s.switchAccount);
  const comedy = profile.handle === "animalslol4";
  const [tab, setTab] = useState<ProfileTab>("posts");
  const [sort, setSort] = useState<"latest" | "popular">("latest");
  const [sortOpen, setSortOpen] = useState(false);
  const [fav, setFav] = useState<"posts" | "collections" | "sounds">("posts");
  const [banner, setBanner] = useState(true);
  const [menu, setMenu] = useState(false);
  const [accounts, setAccounts] = useState(false);
  const [college, setCollege] = useState<string | null>(null);
  const [collegeOpen, setCollegeOpen] = useState(false);
  const [draftCollege, setDraftCollege] = useState("");
  const [find, setFind] = useState(false);
  const [cal, setCal] = useState(false);
  const [likedTip, setLikedTip] = useState(true);

  const grid = useMemo((): ProfilePost[] => {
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
    return [...MY_POSTS, ...COMEDY_POSTS, ...CLIPS.map((clip) => postById(clip.id)!).filter(Boolean)].filter((post) => likes[post.id]);
  }, [comedy, tab, sort, fav, saves, likes]);

  const hideEmpty = comedy && (tab === "reposts" || tab === "saved");

  return (
    <div className="relative h-full overflow-y-auto bg-white text-black">
      <div className="flex items-center justify-between px-3 pt-3">
        <button type="button" aria-label="Edit profile" onClick={onEdit} className="grid size-9 place-items-center">
          <PencilIcon className="size-6" />
        </button>
        <div className="flex items-center gap-2">
          <button type="button" aria-label="Calendar" onClick={() => setCal(true)} className="relative grid size-9 place-items-center">
            {comedy ? (
              <span className="text-[13px] font-bold">12<span className="ml-0.5 rounded bg-[#ff8a00] px-1 text-[10px] text-white">ma</span></span>
            ) : (
              <>
                <StarCalendarIcon className="size-6" />
                <span className="absolute -top-0.5 -right-0.5 grid size-4 place-items-center rounded-full bg-[#fe2c55] text-[9px] font-bold text-white">2</span>
              </>
            )}
          </button>
          <button type="button" aria-label="Find friends" onClick={() => setFind(true)} className="relative grid size-9 place-items-center">
            <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true"><circle cx="10" cy="8" r="3" fill="none" stroke="currentColor" strokeWidth="1.7" /><path d="M4.5 19c.6-3 2.6-4.5 5.5-4.5s4.9 1.5 5.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.7" /><path d="M18 8v5M15.5 10.5h5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>
            <span className="absolute -top-1 -right-1 grid size-4 place-items-center rounded-full bg-[#fe2c55] text-[9px] font-bold text-white">2</span>
          </button>
          <button type="button" aria-label="Menu" onClick={() => setMenu(true)} className="grid size-9 place-items-center">
            <MenuIcon className="size-6" />
          </button>
        </div>
      </div>
      <div className="flex items-start justify-between px-4">
        <div className="min-w-0">
          <button type="button" onClick={() => setAccounts(true)} className="flex items-center gap-1 text-left text-[22px] font-extrabold tracking-tight">
            <span className="truncate">{profile.name}</span>
            <span className="grid size-5 place-items-center rounded-full bg-[#fe2c55] text-[11px] text-white">4</span>
            <span className="text-sm">▾</span>
          </button>
          <p className="text-[14px] text-[#666]">@{profile.handle}</p>
        </div>
        <div className="flex shrink-0 flex-col items-end">
          <button type="button" onClick={onNote} className="relative mb-1 whitespace-nowrap rounded-2xl border border-[#ececec] bg-white px-2.5 py-1 text-[12px] leading-none text-[#161823] shadow-sm">
            {profile.note}
            <span className="absolute -bottom-1 right-7 size-2 rotate-45 border-r border-b border-[#ececec] bg-white" />
          </button>
          <span className="relative">
            <img src={profile.avatar} alt="" className="size-[84px] rounded-full object-cover" />
            <span className="absolute right-0 bottom-0 grid size-6 place-items-center rounded-full border-2 border-white bg-[#25f4ee] text-sm font-bold text-white">+</span>
          </span>
        </div>
      </div>
      <div className="mt-3 flex gap-6 px-4">
        <button type="button" onClick={() => onPeople("following")}><Stat n={profile.stats.following} label="Following" /></button>
        <button type="button" onClick={() => onPeople("followers")}><Stat n={profile.stats.followers} label={comedy && profile.stats.followers === "1" ? "Follower" : "Followers"} /></button>
        <button type="button" onClick={() => setTab("liked")}><Stat n={profile.stats.likes} label={comedy && profile.stats.likes === "1" ? "Like" : "Likes"} /></button>
      </div>
      <p className="px-4 pt-3 text-[14px]">{profile.bio}</p>
      {comedy && (
        college ? (
          <button type="button" onClick={() => setCollegeOpen(true)} className="mx-4 mt-2 rounded-md bg-[#f1f1f2] px-3 py-1 text-[13px] font-semibold">{college}</button>
        ) : (
          <button type="button" onClick={() => setCollegeOpen(true)} className="mx-4 mt-2 rounded-md bg-[#f1f1f2] px-3 py-1 text-[13px] font-semibold text-[#666]">+ Add college</button>
        )
      )}
      <button type="button" onClick={onStudio} className="mx-4 mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#e5e5e5] bg-white px-3 py-1 text-[13px] font-semibold shadow-sm">
        <span className="grid size-4 place-items-center rounded-full bg-[#fe2c55] text-[8px] leading-none text-white">▶</span>
        Studio
      </button>
      <div className="mt-3 flex border-b border-[#eee]">
        <TabIcon on={tab === "posts"}>
          <button type="button" aria-label="Posts" className="grid size-full place-items-center" onClick={() => { setTab("posts"); setSortOpen((open) => (tab === "posts" ? !open : false)); }}>
            <PostsTabIcon className="h-5 w-7" caret={tab === "posts"} />
          </button>
        </TabIcon>
        {comedy ? (
          <TabIcon on={tab === "reposts"}><button type="button" aria-label="Reposts" className="grid size-full place-items-center" onClick={() => setTab("reposts")}><SmileTabIcon className="size-6" /></button></TabIcon>
        ) : null}
        <TabIcon on={tab === "private"}><button type="button" aria-label="Private" className="grid size-full place-items-center" onClick={() => setTab("private")}><LockTabIcon className="size-6" /></button></TabIcon>
        {!comedy && <TabIcon on={tab === "reposts"}><button type="button" aria-label="Reposts" className="grid size-full place-items-center" onClick={() => setTab("reposts")}><RepostTabIcon className="size-6" /></button></TabIcon>}
        <TabIcon on={tab === "saved"}><button type="button" aria-label="Saved" className="grid size-full place-items-center" onClick={() => setTab("saved")}><BookmarkTabIcon className="size-6" /></button></TabIcon>
        <TabIcon on={tab === "liked"}><button type="button" aria-label="Liked" className="grid size-full place-items-center" onClick={() => setTab("liked")}><HeartIcon className="size-6" /></button></TabIcon>
      </div>
      {sortOpen && tab === "posts" && (
        <div className="absolute left-4 z-10 mt-1 w-36 rounded-xl bg-white py-1 shadow-lg ring-1 ring-black/10">
          {(["latest", "popular"] as const).map((item) => (
            <button key={item} type="button" onClick={() => { setSort(item); setSortOpen(false); }} className="block w-full px-3 py-2 text-left text-sm capitalize">{item}</button>
          ))}
        </div>
      )}
      {tab === "posts" && banner && (
        <div className="flex items-center gap-2 px-3 py-2 text-[13px]">
          <PlaylistIcon className="size-5" />
          <span className="flex-1 font-semibold">Get more views with playlists</span>
          <ChevronIcon className="size-4" />
          <button type="button" aria-label="Dismiss playlist tip" onClick={() => setBanner(false)}>×</button>
        </div>
      )}
      {tab === "saved" && comedy && (
        <div className="flex items-center gap-4 px-3 py-2 text-[14px]">
          <span className="font-semibold">Posts 43</span>
          <span className="text-[#8a8a8a]">Collections 0</span>
          <span className="text-[#8a8a8a]">Sounds 3</span>
          <SearchIcon className="ml-auto size-5" />
        </div>
      )}
      {tab === "saved" && !comedy && (
        <div className="flex items-center gap-4 px-3 py-2 text-[14px]">
          {(["posts", "collections", "sounds"] as const).map((item) => (
            <button key={item} type="button" onClick={() => setFav(item)} className={fav === item ? "font-semibold capitalize" : "capitalize text-[#8a8a8a]"}>
              {item === "posts" ? `Posts ${grid.length}` : item === "sounds" ? `Sounds ${SOUNDS.length}` : "Collections 0"}
            </button>
          ))}
          <button type="button" aria-label="Search saved" onClick={onSearch} className="ml-auto"><SearchIcon className="size-5" /></button>
        </div>
      )}
      {tab === "liked" && !comedy && likedTip && (
        <p className="flex items-center gap-2 px-3 py-2 text-[13px] text-[#161823]">
          <span className="flex-1">You can make liked videos public in <button type="button" className="font-semibold text-[#fe2c55]" onClick={onSettings}>Privacy settings</button></span>
          <button type="button" aria-label="Dismiss liked tip" onClick={() => setLikedTip(false)} className="px-1 text-lg leading-none text-[#8a8a8a]">×</button>
        </p>
      )}
      {tab === "saved" && !comedy && fav === "sounds" ? (
        <ul className="px-4">
          {SOUNDS.map((sound) => <li key={sound.id} className="py-3"><p className="font-semibold">{sound.title}</p><p className="text-[12px] text-[#8a8a8a]">{sound.uses}</p></li>)}
        </ul>
      ) : (
        <div className="grid grid-cols-3 gap-px bg-[#f3f3f3]">
          {grid.map((post) => (
            <button key={post.id} type="button" onClick={() => onOpenPost(post.id)} className="relative aspect-[3/4] bg-[#e9e9e9] text-left">
              <img src={post.src} alt="" className="size-full object-cover" />
              {post.pinned && <span className="absolute top-1 left-1 rounded-sm bg-[#fe2c55] px-1 text-[10px] font-bold text-white">Pinned</span>}
              {post.overlay && <span className="absolute inset-x-1 bottom-6 line-clamp-3 text-[10px] font-black text-white drop-shadow">{post.overlay}</span>}
              <span className="absolute bottom-1 left-1 flex items-center gap-0.5 text-[12px] font-bold text-white drop-shadow">{post.locked ? <LockTabIcon className="size-3.5" /> : "▶"}{formatCount(post.views)}</span>
            </button>
          ))}
        </div>
      )}
      {grid.length === 0 && !hideEmpty && tab !== "saved" && <p className="py-16 text-center text-sm text-[#8a8a8a]">Nothing here yet</p>}
      {menu && (
        <div className="absolute inset-0 z-20 bg-black/40" onClick={() => setMenu(false)}>
          <div className="absolute inset-x-0 bottom-0 rounded-t-2xl bg-white p-2" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="block w-full px-3 py-3 text-left font-semibold" onClick={() => { setMenu(false); onSettings(); }}>Settings and privacy</button>
            <button type="button" className="block w-full px-3 py-3 text-left font-semibold" onClick={() => { setMenu(false); onStudio(); }}>Studio</button>
            <button type="button" className="block w-full px-3 py-3 text-left font-semibold" onClick={() => { setMenu(false); onAnalytics(); }}>Analytics</button>
            <button type="button" className="block w-full px-3 py-3 text-left font-semibold" onClick={() => { setMenu(false); onEdit(); }}>Edit profile</button>
          </div>
        </div>
      )}
      {accounts && (
        <div className="absolute inset-0 z-20 bg-black/40" onClick={() => setAccounts(false)}>
          <div className="absolute inset-x-4 top-24 rounded-2xl bg-white p-2" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="flex w-full items-center gap-2 px-2 py-2 text-left" onClick={() => { switchAccount("football"); setAccounts(false); setTab("posts"); }}>
              <img src="/media/ava-marco.jpg" alt="" className="size-9 rounded-full object-cover" /> FOOTBALL FANS
            </button>
            <button type="button" className="flex w-full items-center gap-2 px-2 py-2 text-left" onClick={() => { switchAccount("comedy"); setAccounts(false); setTab("posts"); }}>
              <img src="/media/inbox-devil.jpg" alt="" className="size-9 rounded-full object-cover" /> Animals Comedy's
            </button>
          </div>
        </div>
      )}
      {collegeOpen && (
        <div className="absolute inset-0 z-20 flex items-end bg-black/40">
          <form className="w-full rounded-t-2xl bg-white p-4" onSubmit={(event) => { event.preventDefault(); setCollege(draftCollege.trim() || null); setCollegeOpen(false); }}>
            <p className="font-bold">Add college</p>
            <input value={draftCollege} onChange={(event) => setDraftCollege(event.target.value)} className="mt-3 h-11 w-full rounded-xl bg-[#f1f1f2] px-3 outline-none" placeholder="College" />
            <button type="submit" className="mt-3 h-11 w-full rounded-md bg-[#111] font-bold text-white">Save</button>
          </form>
        </div>
      )}
      {find && (
        <div className="absolute inset-0 z-20 bg-white">
          <div className="flex items-center gap-2 px-2 pt-2"><BackBtn onClick={() => setFind(false)} /><h2 className="font-bold">Find friends</h2></div>
          <ul className="px-4">
            {PEOPLE.map((person) => (
              <li key={person.handle} className="flex items-center gap-3 py-3">
                <img src={person.avatar} alt="" className="size-11 rounded-full object-cover" />
                <span className="flex-1 font-semibold">{person.name}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      {cal && (
        <div className="absolute inset-0 z-20 bg-white">
          <div className="flex items-center gap-2 px-2 pt-2"><BackBtn onClick={() => setCal(false)} /><h2 className="font-bold">{comedy ? "March 12" : "Calendar"}</h2></div>
          <p className="px-4 py-4 text-sm text-[#666]">{comedy ? "ma · 12" : "2 upcoming moments on this account."}</p>
        </div>
      )}
    </div>
  );
}
