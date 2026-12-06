import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Send, X } from "lucide-react";
import { CLIPS, FRIEND_CLIPS, formatCount, type Clip } from "@/data/clips";
import { useFeed } from "@/store/feed-store";
import {
  CommentIcon,
  HeartIcon,
  PlayIcon,
  SaveIcon,
  SearchIcon,
  ShareIcon,
} from "@/components/glyphs";

type FeedTab = "stem" | "community" | "nearby" | "following" | "foryou";

const RAIL_ICON = {
  like: "size-9",
  comment: "h-[26.3px] w-[29.1px] object-contain",
  save: "h-[31px] w-8",
  share: "size-8",
} as const;

type Sheet = "comments" | "share" | "search" | null;

const TABS: { id: FeedTab; label: string }[] = [
  { id: "stem", label: "STEM" },
  { id: "community", label: "Community" },
  { id: "nearby", label: "Nearby" },
  { id: "following", label: "Following" },
  { id: "foryou", label: "For You" },
];

const YOU_AVATAR =
  "data:image/svg+xml," +
  encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' fill='#222'/><text x='32' y='42' text-anchor='middle' font-size='28' fill='white' font-family='sans-serif'>Y</text></svg>",
  );

export function ForYou({
  mode = "home",
  onSearch,
  onOpenUser,
  onComment,
}: {
  mode?: "home" | "friends";
  onSearch?: () => void;
  onOpenUser?: (handle: string, clipId: string) => void;
  onComment?: (id: string) => void;
}) {
  const follows = useFeed((s) => s.follows);
  const blocked = useFeed((s) => s.blocked);
  const uploads = useFeed((s) => s.uploads);
  const meAvatar = useFeed((s) => s.avatar);
  const [tab, setTab] = useState<FeedTab>("foryou");
  const [sheet, setSheet] = useState<Sheet>(null);
  const [story, setStory] = useState(false);
  const [activeId, setActiveId] = useState(CLIPS[0]?.id ?? "");
  const scroller = useRef<HTMLDivElement>(null);

  const clips = useMemo(() => {
    const mine: Clip[] = uploads.map((item) => ({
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
      thread: [],
    }));
    const pool = [...mine, ...CLIPS].filter((clip) => !blocked[clip.handle]);
    if (mode === "friends") return FRIEND_CLIPS.filter((clip) => !blocked[clip.handle]);
    if (tab === "following") {
      const followed = pool.filter((clip) => follows[clip.handle]);
      return followed.length ? followed : FRIEND_CLIPS;
    }
    if (tab === "community") return [...pool].reverse();
    if (tab === "stem") return pool.filter((_, index) => index % 2 === 0);
    if (tab === "nearby") return [...pool].slice().reverse();
    return pool;
  }, [mode, tab, follows, blocked, uploads]);

  useEffect(() => {
    const root = scroller.current;
    if (!root) return;
    const nodes = [...root.querySelectorAll<HTMLElement>("[data-clip]")];
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio > 0.6) {
            const id = entry.target.getAttribute("data-clip");
            if (id) setActiveId(id);
          }
        }
      },
      { root, threshold: [0.6] },
    );
    nodes.forEach((n) => obs.observe(n));
    return () => obs.disconnect();
  }, [clips]);

  const active = clips.find((c) => c.id === activeId) ?? clips[0];

  return (
    <div className="relative h-full bg-ink">
      <div className="relative h-full">
      <div ref={scroller} className="feed-scroll h-full snap-y snap-mandatory overflow-y-auto overscroll-contain">
        {clips.length === 0 ? (
          <EmptyFeed tab={tab} onBack={() => setTab("foryou")} />
        ) : (
          clips.map((clip) => (
            <Slide
              key={clip.id}
              clip={clip}
              showFollow={mode !== "friends"}
              showDate={mode === "friends"}
              active={clip.id === active?.id}
              onComment={() => {
                setActiveId(clip.id);
                if (onComment) onComment(clip.id);
                else setSheet("comments");
              }}
              onShare={() => {
                setActiveId(clip.id);
                setSheet("share");
              }}
              onOpenUser={() => onOpenUser?.(clip.handle, clip.id)}
            />
          ))
        )}
      </div>

      {sheet === "comments" && active && <CommentSheet clip={active} onClose={() => setSheet(null)} />}
      {sheet === "share" && active && <ShareSheet clip={active} onClose={() => setSheet(null)} />}
      {sheet === "search" && (
        <SearchSheet
          onClose={() => setSheet(null)}
          onPick={(id) => {
            setTab("foryou");
            setSheet(null);
            requestAnimationFrame(() => {
              scroller.current?.querySelector(`[data-clip="${id}"]`)?.scrollIntoView({ behavior: "smooth" });
            });
          }}
        />
      )}
    </div>
      {mode === "friends" ? (
        <header className="pointer-events-none absolute inset-x-0 top-0 z-20 flex h-12 items-center px-3">
          <button type="button" aria-label="Your story" onClick={() => setStory(true)} className="pointer-events-auto relative">
            <img src={meAvatar} alt="" className="size-8 rounded-full object-cover" />
            <span className="absolute -right-1 -bottom-1 grid size-4 place-items-center rounded-full bg-[#2ee6ff] text-[11px] font-black leading-none text-ink">
              +
            </span>
          </button>
          <p className="pointer-events-none absolute left-1/2 -translate-x-1/2 text-[17px] font-bold text-paper">Friends</p>
          <button
            type="button"
            aria-label="Search"
            onClick={() => (onSearch ? onSearch() : setSheet("search"))}
            className="pointer-events-auto ml-auto text-paper"
          >
            <SearchIcon className="size-6" />
          </button>
        </header>
      ) : (
        <>
          <header className="pointer-events-none absolute inset-x-0 top-0 z-20 flex h-11 items-center">
            <nav className="pointer-events-auto ml-3 flex min-w-0 flex-1 items-center gap-3 overflow-x-auto pr-12 [scrollbar-width:none]">
              {TABS.map((item) => {
                const on = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id)}
                    className={on ? "relative shrink-0 text-[15px] font-bold text-paper" : "shrink-0 text-[14px] font-semibold text-paper/70"}
                  >
                    {item.label}
                    {on && <span className="absolute -bottom-1 left-1/2 h-[2px] w-6 -translate-x-1/2 rounded-full bg-paper" />}
                  </button>
                );
              })}
            </nav>
            <button
              type="button"
              aria-label="Search"
              onClick={() => (onSearch ? onSearch() : setSheet("search"))}
              className="pointer-events-auto absolute right-3 text-paper"
            >
              <SearchIcon className="size-6" />
            </button>
          </header>
          {tab === "following" && (
            <button
              type="button"
              onClick={() => setStory(true)}
              className="absolute top-11 left-1/2 z-20 -translate-x-1/2 rounded-full bg-black/50 px-3 py-0.5 text-[12px] font-semibold text-white"
            >
              Story
            </button>
          )}
        </>
      )}
      {story && (
        <div className="absolute inset-0 z-30 bg-black">
          <img src={CLIPS[0]?.src} alt="" className="h-full w-full object-cover" />
          <button type="button" onClick={() => setStory(false)} className="absolute top-3 right-3 rounded-full bg-black/50 px-3 py-1 text-sm font-semibold">
            Close
          </button>
          <p className="absolute bottom-8 left-4 right-4 text-sm font-semibold">Story · {CLIPS[0]?.name}</p>
        </div>
      )}
    </div>
  );
}

function Slide({
  clip,
  showFollow = true,
  showDate = false,
  active,
  onComment,
  onShare,
  onOpenUser,
}: {
  clip: Clip;
  showFollow?: boolean;
  showDate?: boolean;
  active: boolean;
  onComment: () => void;
  onShare: () => void;
  onOpenUser?: () => void;
}) {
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

  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [burst, setBurst] = useState(false);
  const lastTap = useRef(0);
  const tapTimer = useRef<number | null>(null);

  useEffect(() => {
    if (!active || paused) return;
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      setProgress((p) => (p + (now - last) / 15000) % 1);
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

  return (
    <article
      data-clip={clip.id}
      className={`relative h-full snap-start snap-always overflow-hidden ${paused || !active ? "is-paused" : ""}`}
    >
      <button type="button" aria-label={paused ? "Play" : "Pause"} onClick={onSurfaceClick} className="absolute inset-0">
        <img src={clip.src} alt="" className="ken h-full w-full object-cover" draggable={false} />
      </button>

      {burst && <HeartIcon filled className="heartpop pointer-events-none absolute top-1/2 left-1/2 z-10 size-24 text-magenta" />}
      {paused && active && (
        <span className="pointer-events-none absolute top-1/2 left-1/2 z-10 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-black/45 text-white">
          <PlayIcon className="size-8" />
        </span>
      )}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-44 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

      <div className="pointer-events-auto absolute right-1 bottom-3 z-20 flex w-14 flex-col items-center gap-3">
        <div className="relative mb-1">
          <button type="button" aria-label={clip.name} onClick={onOpenUser} className="size-12 overflow-hidden rounded-full border-2 border-white">
            <img src={clip.avatar} alt="" className="size-full object-cover" />
          </button>
          {showFollow && (
            <button
              type="button"
              aria-label={followed ? `Unfollow ${clip.name}` : `Follow ${clip.name}`}
              onClick={() => toggleFollow(clip.handle)}
              className="absolute -bottom-1.5 left-1/2 grid size-5 -translate-x-1/2 place-items-center rounded-full bg-magenta text-sm font-bold leading-none text-paper"
            >
              {followed ? "✓" : "+"}
            </button>
          )}
        </div>
        <RailButton label={formatCount(likeCount)} onClick={like}>
          <HeartIcon filled={liked} className={liked ? `${RAIL_ICON.like} text-[#fe2c55]` : `${RAIL_ICON.like} text-paper`} />
        </RailButton>
        <RailButton label={commentCount ? formatCount(commentCount) : "Add 1st"} onClick={onComment}>
          <CommentIcon className={RAIL_ICON.comment} />
        </RailButton>
        <RailButton label={formatCount(saveCount)} onClick={() => toggleSave(clip.id, clip.saves)}>
          <SaveIcon filled={saved} className={saved ? `${RAIL_ICON.save} text-[#ffd60a]` : `${RAIL_ICON.save} text-paper`} />
        </RailButton>
        <RailButton label={clip.shares ? formatCount(clip.shares) : "Share"} onClick={onShare}>
          <ShareIcon className={`${RAIL_ICON.share} text-paper`} />
        </RailButton>
        <button
          type="button"
          aria-label={muted ? "Unmute" : "Mute"}
          onClick={toggleMuted}
          className="size-11 overflow-hidden rounded-full"
        >
          <img
            src={clip.avatar}
            alt=""
            className="size-full object-cover"
            style={{ animation: paused ? undefined : "spin 8s linear infinite" }}
          />
        </button>
      </div>

      <div className="absolute bottom-4 left-3 z-20 w-[calc(100%-4.5rem)]">
        <button type="button" onClick={onOpenUser} className="text-left text-[15px] font-bold leading-tight text-white drop-shadow">
          {clip.name}
          {showDate && clip.ago ? <span className="font-semibold text-white/85"> · {clip.ago}</span> : null}
        </button>
        {clip.caption && !(clip.ai && clip.caption.startsWith("Contains AI")) && (
          <p className="mt-0.5 line-clamp-2 text-[14px] font-medium text-white drop-shadow">{fullCaption}</p>
        )}
        {clip.ai && (
          <p className="mt-1 inline-flex max-w-full truncate rounded bg-black/55 px-1.5 py-0.5 text-[12px] font-medium text-white">
            Contains AI-generated media
          </p>
        )}
        {clip.sound ? <p className="mt-1 truncate text-[13px] text-white drop-shadow">♪ {clip.sound}</p> : null}
      </div>

      {paused && (
        <div className="absolute inset-x-0 bottom-0 z-30 h-[3px] bg-white/25">
          <div className="relative h-full bg-white" style={{ width: `${Math.max(progress, 0.02) * 100}%` }}>
            <span className="absolute top-1/2 right-0 size-2 -translate-y-1/2 translate-x-1/2 rounded-full bg-white" />
          </div>
        </div>
      )}
    </article>
  );
}

function RailButton({
  children,
  label,
  onClick,
  className = "",
}: {
  children: ReactNode;
  label: string;
  onClick: () => void;
  className?: string;
}) {
  return (
    <button type="button" onClick={onClick} className={`flex flex-col items-center gap-0.5 text-paper ${className}`}>
      {children}
      <span className="text-micro font-semibold leading-none legible">{label}</span>
    </button>
  );
}

function EmptyFeed({ tab, onBack }: { tab: FeedTab; onBack: () => void }) {
  return (
    <div className="flex h-full snap-start flex-col items-center justify-center gap-3 px-8 text-center">
      <p className="text-lg font-extrabold">{tab === "following" ? "Nothing followed yet" : "No matches"}</p>
      <p className="text-sm text-mute">Follow a creator from For You and they will land here.</p>
      <button type="button" onClick={onBack} className="mt-2 rounded-full bg-paper px-4 py-2 text-sm font-bold text-ink">
        Back to For You
      </button>
    </div>
  );
}

function CommentSheet({ clip, onClose }: { clip: Clip; onClose: () => void }) {
  const count = useFeed((s) => s.commentCounts[clip.id] ?? clip.comments);
  const bump = useFeed((s) => s.bumpComments);
  const [text, setText] = useState("");
  const [extra, setExtra] = useState<{ id: string; user: string; text: string; likes: number }[]>([]);

  function send() {
    const value = text.trim();
    if (!value) return;
    setExtra((list) => [{ id: `me-${Date.now()}`, user: "you", text: value, likes: 0 }, ...list]);
    bump(clip.id, clip.comments);
    setText("");
  }

  return (
    <div className="absolute inset-0 z-40 flex flex-col justify-end bg-ink/50">
      <button type="button" aria-label="Close comments" className="flex-1" onClick={onClose} />
      <section className="flex max-h-[72%] flex-col rounded-t-2xl bg-sheet">
        <header className="relative flex items-center justify-center border-b border-line py-3">
          <p className="text-sm font-bold">{formatCount(count)} comments</p>
          <button type="button" aria-label="Close" onClick={onClose} className="absolute right-3 text-mute">
            <X className="size-5" />
          </button>
        </header>
        <ul className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
          {[...extra, ...clip.thread].map((row) => (
            <li key={row.id} className="flex gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-line text-micro font-bold uppercase">
                {row.user.slice(0, 1)}
              </span>
              <div>
                <p className="text-micro font-semibold text-mute">{row.user}</p>
                <p className="text-sm leading-snug">{row.text}</p>
                <p className="mt-1 text-micro text-mute">{formatCount(row.likes)} likes</p>
              </div>
            </li>
          ))}
        </ul>
        <form
          className="flex items-center gap-2 border-t border-line px-3 py-3"
          onSubmit={(e) => {
            e.preventDefault();
            send();
          }}
        >
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Add comment..."
            className="h-10 flex-1 rounded-full bg-line px-4 text-sm outline-none placeholder:text-mute"
          />
          <button type="submit" aria-label="Send comment" className="grid size-10 place-items-center text-magenta">
            <Send className="size-5" />
          </button>
        </form>
      </section>
    </div>
  );
}

function ShareSheet({ clip, onClose }: { clip: Clip; onClose: () => void }) {
  const [copied, setCopied] = useState(false);
  const block = useFeed((s) => s.block);

  async function copy() {
    try {
      await navigator.clipboard.writeText(`https://clipstudio.app/v/${clip.id}`);
    } catch {
      /* clipboard can be blocked in the preview */
    }
    setCopied(true);
  }

  return (
    <div className="absolute inset-0 z-40 flex flex-col justify-end bg-ink/50">
      <button type="button" aria-label="Close share" className="flex-1" onClick={onClose} />
      <section className="rounded-t-2xl bg-sheet px-4 pt-4 pb-6">
        <p className="mb-4 text-center text-sm font-bold">Send to</p>
        <div className="grid grid-cols-2 gap-3 text-center text-micro font-semibold">
          <button type="button" onClick={() => void copy()} className="rounded-xl bg-line px-2 py-4">
            {copied ? "Copied" : "Copy link"}
          </button>
          <button
            type="button"
            onClick={() => {
              block(clip.handle);
              onClose();
            }}
            className="rounded-xl bg-line px-2 py-4"
          >
            Block
          </button>
        </div>
      </section>
    </div>
  );
}

function SearchSheet({
  pool = CLIPS,
  onClose,
  onPick,
}: {
  pool?: Clip[];
  onClose: () => void;
  onPick: (id: string) => void;
}) {
  const [query, setQuery] = useState("");
  const hits = pool.filter((c) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return c.name.toLowerCase().includes(q) || c.caption.toLowerCase().includes(q) || c.handle.includes(q);
  });

  return (
    <div className="absolute inset-0 z-40 flex flex-col bg-ink">
      <div className="flex items-center gap-2 px-3 pt-3">
        <SearchIcon className="size-5 text-mute" />
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search"
          className="h-10 flex-1 bg-transparent text-sm outline-none placeholder:text-mute"
        />
        <button type="button" onClick={onClose} className="text-sm font-semibold">
          Cancel
        </button>
      </div>
      <ul className="mt-2 flex-1 overflow-y-auto">
        {hits.map((clip) => (
          <li key={clip.id}>
            <button type="button" onClick={() => onPick(clip.id)} className="flex w-full items-center gap-3 px-3 py-2 text-left">
              <img src={clip.src} alt="" className="h-14 w-11 rounded-md object-cover" />
              <span>
                <span className="block text-sm font-bold">@{clip.handle}</span>
                <span className="block text-micro text-mute">{clip.caption}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
