import { useState, type ReactNode } from "react";
import { ForYou } from "@/components/for-you";
import { CreateIcon, FriendsIcon, HomeIcon, InboxIcon, ProfileIcon } from "@/components/glyphs";
import {
  AnalyticsPage,
  AnalysisPage,
  CommentsSheet,
  EditProfile,
  PeoplePage,
  ProfileScreen,
  SearchPage,
  SettingsPage,
  StudioPage,
  UserProfile,
  WatchPage,
  type Screen,
} from "@/components/screens";
import { useFeed } from "@/store/feed-store";
import { postById } from "@/data/profile";

type Tab = "home" | "friends" | "inbox" | "profile";

export function AppShell() {
  const [tab, setTab] = useState<Tab>("home");
  const [createOpen, setCreateOpen] = useState(false);
  const [stack, setStack] = useState<Screen[]>([]);
  const push = (screen: Screen) => setStack((current) => [...current, screen]);

  return (
    <div className="flex h-dvh items-stretch justify-center bg-stage text-paper">
      <div
        className="relative h-dvh w-full max-w-md overflow-hidden bg-ink [container-type:inline-size] md:border-x md:border-paper/10"
        style={{ ["--icon" as string]: "calc(100cqw / 691)" }}
      >
        <div className="absolute inset-0 bottom-16">
          {tab === "home" && (
            <ForYou
              onSearch={() => push({ name: "search" })}
              onOpenUser={(handle, id) => push({ name: "user", handle, just: id })}
              onComment={(id) => push({ name: "comments", clipId: id })}
            />
          )}
          {tab === "friends" && (
            <ForYou
              mode="friends"
              onSearch={() => push({ name: "search" })}
              onOpenUser={(handle, id) => push({ name: "user", handle, just: id })}
              onComment={(id) => push({ name: "comments", clipId: id })}
            />
          )}
          {tab === "inbox" && <InboxView />}
          {tab === "profile" && (
            <ProfileScreen
              onOpenPost={(id) => push({ name: "watch", postId: id, owner: true })}
              onEdit={() => push({ name: "edit" })}
              onStudio={() => push({ name: "studio" })}
              onAnalytics={() => push({ name: "analytics" })}
              onPeople={(mode) => push({ name: "people", mode })}
              onSettings={() => push({ name: "settings" })}
              onSearch={() => push({ name: "search", query: "footballfans0193" })}
              onNote={() => push({ name: "edit" })}
            />
          )}
        </div>

        {stack.map((screen, index) => (
          <ScreenHost
            key={`${screen.name}-${index}`}
            screen={screen}
            onBack={() => setStack((current) => current.slice(0, index))}
            push={push}
          />
        ))}

        <nav className="absolute inset-x-0 bottom-0 z-50 grid h-16 grid-cols-5 items-end bg-ink px-1 pb-1.5 pointer-events-auto">
          <NavButton label="Home" active={tab === "home"} onClick={() => setTab("home")}>
            <HomeIcon filled={tab === "home"} className="h-[calc(41*var(--icon))] w-[calc(40*var(--icon))]" />
          </NavButton>
          <NavButton label="Friends" active={tab === "friends"} onClick={() => setTab("friends")} dot={tab !== "friends"}>
            <FriendsIcon filled={tab === "friends"} className="h-[calc(41*var(--icon))] w-[calc(51*var(--icon))]" />
          </NavButton>
          <button
            type="button"
            aria-label="Create"
            onClick={() => setCreateOpen(true)}
            className="relative z-50 mx-auto mb-2 block h-[calc(56*var(--icon))] w-[calc(89*var(--icon))] touch-manipulation"
          >
            <CreateIcon className="size-full" />
          </button>
          <NavButton label="Inbox" active={tab === "inbox"} onClick={() => setTab("inbox")} badge="99+">
            <InboxIcon filled={tab === "inbox"} className="h-[calc(44*var(--icon))] w-[calc(45*var(--icon))]" />
          </NavButton>
          <NavButton label="Profile" active={tab === "profile"} onClick={() => setTab("profile")}>
            <ProfileIcon filled={tab === "profile"} className="h-[calc(43*var(--icon))] w-[calc(41*var(--icon))]" />
          </NavButton>
        </nav>

        {createOpen && <CreateSheet onClose={() => setCreateOpen(false)} />}
      </div>
    </div>
  );
}

function ScreenHost({
  screen,
  onBack,
  push,
}: {
  screen: Screen;
  onBack: () => void;
  push: (screen: Screen) => void;
}) {
  if (screen.name === "search") {
    return (
      <SearchPage
        initial={screen.query}
        onBack={onBack}
        onOpenUser={(handle) => push({ name: "user", handle })}
        onOpenPost={(id) => push({ name: "watch", postId: id, owner: postById(id)?.handle === useFeed.getState().handle })}
      />
    );
  }
  if (screen.name === "user") {
    return (
      <UserProfile
        handle={screen.handle}
        just={screen.just}
        onBack={onBack}
        onOpenPost={(id) => push({ name: "watch", postId: id, owner: screen.handle === useFeed.getState().handle })}
      />
    );
  }
  if (screen.name === "watch") {
    return (
      <WatchPage
        postId={screen.postId}
        owner={screen.owner}
        onBack={onBack}
        onInsights={() => push({ name: "analysis", postId: screen.postId })}
        onComment={() => push({ name: "comments", clipId: screen.postId })}
        onSearch={() => push({ name: "search" })}
      />
    );
  }
  if (screen.name === "analysis") {
    return <AnalysisPage postId={screen.postId} onBack={onBack} onStudio={() => push({ name: "studio" })} />;
  }
  if (screen.name === "edit") return <EditProfile onBack={onBack} onStudio={() => push({ name: "studio" })} />;
  if (screen.name === "studio") return <StudioPage onBack={onBack} onAnalytics={() => push({ name: "analytics" })} />;
  if (screen.name === "analytics") return <AnalyticsPage onBack={onBack} />;
  if (screen.name === "people") {
    return <PeoplePage mode={screen.mode} onBack={onBack} onOpenUser={(handle) => push({ name: "user", handle })} />;
  }
  if (screen.name === "settings") return <SettingsPage onBack={onBack} />;
  return <CommentsSheet clipId={screen.clipId} onClose={onBack} />;
}

function NavButton({
  label,
  active,
  onClick,
  dot,
  badge,
  children,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
  dot?: boolean;
  badge?: string;
  children: ReactNode;
}) {
  return (
    <button type="button" onClick={onClick} className="relative z-50 flex h-full w-full touch-manipulation flex-col items-center justify-end gap-0.5 text-paper">
      <span className="relative">
        {children}
        {dot && <span className="absolute -top-0.5 -right-1 size-2 rounded-full bg-magenta" />}
        {badge && (
          <span className="absolute -top-2 -right-3 rounded-full bg-[#fe2c55] px-1 text-[9px] font-bold leading-[14px] text-white">
            {badge}
          </span>
        )}
      </span>
      <span className={active ? "text-micro font-semibold" : "text-micro font-medium text-paper/90"}>{label}</span>
    </button>
  );
}

function CreateSheet({ onClose }: { onClose: () => void }) {
  const addUpload = useFeed((s) => s.addUpload);
  const [caption, setCaption] = useState("");
  const [fileName, setFileName] = useState("");
  const [src, setSrc] = useState("");

  function onFile(file: File | undefined) {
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
      caption: caption.trim() || fileName || "New clip",
    });
    onClose();
  }

  return (
    <div className="absolute inset-0 z-[60] flex flex-col justify-end bg-ink/60">
      <button type="button" className="flex-1" aria-label="Close create" onClick={onClose} />
      <section className="rounded-t-2xl bg-sheet px-4 pt-5 pb-8">
        <p className="text-center text-base font-extrabold">New clip</p>
        <label className="mt-4 flex h-28 cursor-pointer items-center justify-center rounded-2xl bg-line text-sm font-bold">
          {fileName || "Choose a photo"}
          <input
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={(e) => onFile(e.target.files?.[0])}
          />
        </label>
        <input
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          placeholder="Caption"
          className="mt-3 h-11 w-full rounded-xl bg-line px-3 text-sm outline-none placeholder:text-mute"
        />
        <button
          type="button"
          disabled={!src}
          onClick={publish}
          className="mt-3 h-11 w-full rounded-xl bg-magenta text-sm font-bold disabled:opacity-40"
        >
          Post
        </button>
      </section>
    </div>
  );
}

type InboxChip = "main" | "requests" | "unread" | "starred";
type InboxPanel = "search" | "more" | "story" | "find" | "followers" | "activity" | "system" | "animals" | "filter" | "hi" | null;

function InboxView() {
  const [chip, setChip] = useState<InboxChip>("main");
  const [panel, setPanel] = useState<InboxPanel>(null);
  const [statusOpen, setStatusOpen] = useState(false);
  const [activeNow, setActiveNow] = useState(true);
  const [query, setQuery] = useState("");
  const [note, setNote] = useState("Coffee or tea?");
  const [streak, setStreak] = useState(true);
  const [gone, setGone] = useState<string[]>([]);
  const [followed, setFollowed] = useState<Record<string, boolean>>({});

  const suggestions = [
    { id: "ff", name: "FOOTBALL FANS", sub: "Follows you", src: "/media/ava-marco.jpg", label: "Follow back" },
    { id: "wild", name: "Wild Life", sub: "People you may know", src: "/media/inbox-dog.jpg", label: "Follow" },
  ].filter((item) => !gone.includes(item.id));

  const showFollowers = chip === "main" || chip === "requests" || chip === "unread";
  const showActivity = chip === "main" || chip === "unread" || chip === "starred";
  const showSystem = chip === "main" || chip === "unread";
  const showChat = chip === "main";
  const showAnimals = chip === "main" || chip === "starred";
  const showSuggested = chip === "main" || chip === "requests";

  return (
    <div className="relative flex h-full flex-col bg-white text-black">
      <header className="relative px-3 pt-3">
        <div className="flex items-center justify-center">
          <button type="button" aria-label="Contacts" onClick={() => setPanel("find")} className="absolute left-3 grid size-9 place-items-center">
            <svg viewBox="0 0 32 32" className="size-7" aria-hidden="true">
              <circle cx="11.2" cy="8.6" r="3.15" fill="currentColor" />
              <circle cx="19.4" cy="9.2" r="2.55" fill="currentColor" />
              <path d="M3.8 22.8c.7-4.6 3.4-7 7.2-7 3.6 0 6 2.3 6.8 6.8.2.9-.4 1.6-1.3 1.6H5.2c-.9 0-1.5-.7-1.4-1.4Z" fill="currentColor" />
              <path d="M17.6 16.6c2.6.1 4.6 1.8 5.4 5.4.2.8-.3 1.5-1.1 1.6h-2.2" fill="currentColor" />
              <path d="M25.1 13.2h1.8v1.9h1.9v1.8h-1.9v1.9h-1.8v-1.9h-1.9v-1.8h1.9v-1.9Z" fill="currentColor" />
            </svg>
          </button>
          <button type="button" onClick={() => setStatusOpen((v) => !v)} className="flex items-center gap-1.5">
            <span className="text-[17px] font-bold tracking-tight">Inbox</span>
            <span className="flex h-5 items-center gap-0.5 rounded-full bg-[#ececec] px-1.5">
              <span className={`size-2 rounded-full ${activeNow ? "bg-[#22c55e]" : "bg-[#8d8d8d]"}`} />
              <svg viewBox="0 0 12 12" className="size-2.5 text-[#8d8d8d]" aria-hidden="true">
                <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </span>
          </button>
          <div className="absolute right-3 flex items-center gap-4">
            <button type="button" aria-label="Search" onClick={() => setPanel("search")} className="grid size-8 place-items-center">
              <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
                <circle cx="11" cy="11" r="6.2" fill="none" stroke="currentColor" strokeWidth="2.2" />
                <path d="M16 16.5 20 20.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              </svg>
            </button>
            <button type="button" aria-label="More" onClick={() => setPanel("more")} className="grid size-8 place-items-center">
              <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
                <circle cx="5" cy="12" r="1.6" fill="currentColor" />
                <circle cx="12" cy="12" r="1.6" fill="currentColor" />
                <circle cx="19" cy="12" r="1.6" fill="currentColor" />
              </svg>
            </button>
          </div>
        </div>
        {statusOpen && (
          <div className="absolute top-11 left-1/2 z-10 w-40 -translate-x-1/2 rounded-xl bg-white py-1 shadow-lg ring-1 ring-black/10">
            <button type="button" onClick={() => { setActiveNow(true); setStatusOpen(false); }} className="block w-full px-3 py-2 text-left text-sm">Active now</button>
            <button type="button" onClick={() => { setActiveNow(false); setStatusOpen(false); }} className="block w-full px-3 py-2 text-left text-sm">Do not disturb</button>
          </div>
        )}

        <button type="button" onClick={() => setPanel("story")} className="mt-1 flex w-[72px] flex-col items-center">
          <span className="relative mb-2 rounded-2xl bg-white px-2 py-1 text-center text-[11px] leading-[1.15] text-[#9a9a9a] shadow-[0_2px_10px_rgba(0,0,0,0.08)]">
            {note.includes(" ") ? (
              <>
                {note.split(" ").slice(0, -1).join(" ")}
                <br />
                {note.split(" ").slice(-1)}
              </>
            ) : (
              note
            )}
            <span className="absolute -bottom-1 left-1/2 size-2 -translate-x-1/2 rotate-45 bg-white" />
          </span>
          <span className="relative">
            <img src="/media/inbox-devil.jpg" alt="" className="size-14 rounded-full object-cover" />
            <span className="absolute -right-0.5 -bottom-0.5 grid size-5 place-items-center rounded-full border-2 border-white bg-[#25f4ee] text-sm font-bold leading-none text-white">
              +
            </span>
          </span>
          <span className="mt-1 text-[12px] text-black">Create</span>
        </button>
      </header>

      <div className="flex items-center gap-1.5 px-3 pt-2 pb-1">
        <div className="flex min-w-0 flex-1 gap-1.5 overflow-x-auto">
          {(
            [
              ["main", "Main"],
              ["requests", "Requests"],
              ["unread", "Unread"],
              ["starred", "Starred"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setChip(id)}
              className={`shrink-0 whitespace-nowrap rounded-full px-2 py-1 text-[12px] font-semibold ${
                chip === id ? "bg-[#d9f4ff] text-black" : "bg-[#f1f1f2] text-black"
              }`}
            >
              {label}
              {id === "main" ? <span className="ml-1 text-[#fe2c55]">99+</span> : ""}
              {id === "requests" ? " >" : ""}
            </button>
          ))}
        </div>
        <button type="button" aria-label="Filter" onClick={() => setPanel("filter")} className="grid size-8 shrink-0 place-items-center">
          <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
            <path d="M3 8h18M3 16h18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="16" cy="8" r="2.1" fill="white" stroke="currentColor" strokeWidth="1.8" />
            <circle cx="8" cy="16" r="2.1" fill="white" stroke="currentColor" strokeWidth="1.8" />
          </svg>
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto pb-4">
        {chip === "main" && streak && (
          <div className="mx-3 mb-1 flex items-center gap-2 rounded-xl border border-[#f0f0f0] bg-white px-3 py-2 shadow-sm">
            <span className="text-lg" aria-hidden="true">🥑</span>
            <span className="min-w-0 flex-1 text-[13px] leading-tight">
              <span className="block font-bold">Grow a Streak Pet together!</span>
              <span className="text-[#666]">Invite people to try it out.</span>
            </span>
            <button type="button" onClick={() => setPanel("find")} className="rounded-full bg-[#fe2c55] px-3 py-1.5 text-[13px] font-semibold text-white">
              Invite
            </button>
            <button type="button" aria-label="Dismiss streak" onClick={() => setStreak(false)} className="px-1 text-[#999]">
              ×
            </button>
          </div>
        )}
        {showChat && (
          <button type="button" onClick={() => setPanel("find")} className="flex w-full items-center gap-3 px-4 py-3 text-left">
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#22c55e] text-white">
              <svg viewBox="0 0 32 32" className="size-7" aria-hidden="true">
                <rect x="8" y="5.5" width="16" height="21" rx="3.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
                <path
                  fill="currentColor"
                  d="M13.1 12.1c.25-.55.9-.8 1.45-.55l.85.4c.45.2.65.75.48 1.22l-.32.72c.62.48 1.15 1 1.62 1.62l.72-.32c.47-.17 1.02.03 1.22.48l.4.85c.25.55 0 1.2-.55 1.45l-.7.28c-.55.22-1.85-.15-3.15-1.45s-1.67-2.6-1.45-3.15l.28-.7c.12-.3.15-.45.15-.85Z"
                />
              </svg>
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[15px] font-bold">Chat with contacts</span>
              <span className="block text-[13px] text-[#8a8a8a]">Find and chat with them</span>
            </span>
            <span className="inline-flex h-8 min-w-[88px] items-center justify-center rounded-full bg-[#fe2c55] px-5 text-[15px] font-semibold leading-none text-white">Find</span>
          </button>
        )}

        {showFollowers && (
          <div className="relative">
            <button type="button" onClick={() => setPanel("followers")} className="flex w-full items-center gap-3 bg-[#f5f5f5] px-4 py-3 text-left">
              <span className="relative size-12 shrink-0">
                <img src="/media/inbox-food.jpg" alt="" className="absolute top-0 left-0 size-8 rounded-full object-cover" />
                <span className="absolute right-0 bottom-0 grid size-9 place-items-center rounded-full bg-[#1aa6a6] text-[18px] font-bold text-white">R</span>
                <span className="absolute right-0 bottom-0 grid size-4 place-items-center rounded-full border border-white bg-[#3b82f6] text-white">
                  <svg viewBox="0 0 16 16" className="size-2.5" aria-hidden="true">
                    <circle cx="6" cy="5" r="2" fill="currentColor" />
                    <circle cx="11" cy="5.5" r="1.5" fill="currentColor" />
                    <path d="M2.5 12c.4-2.2 2-3.2 3.5-3.2s3.1 1 3.5 3.2" fill="currentColor" />
                  </svg>
                </span>
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[15px] font-bold">Ruben Martinez and 95 others</span>
                <span className="block text-[13px] text-[#8a8a8a]">started following you</span>
              </span>
              <span className="rounded-full bg-[#fe2c55] px-2 py-0.5 text-[12px] font-bold text-white">96</span>
            </button>
            <span className="absolute -bottom-1.5 left-9 size-3 rotate-45 bg-[#f5f5f5]" />
          </div>
        )}

        {showActivity && (
          <button type="button" onClick={() => setPanel("activity")} className="mt-1 flex w-full items-center gap-3 px-4 py-3 text-left">
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#fe2c55] text-white">
              <svg viewBox="0 0 24 24" className="size-7" aria-hidden="true">
                <path fill="currentColor" d="M13.6 3.4 6.4 12.2h4.1l-1.5 8.4 8.6-10.2h-4.2l.2-7Z" />
              </svg>
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[15px] font-bold">Activity & new followers</span>
              <span className="block truncate text-[13px] text-[#8a8a8a]">liked your post. You now have 96 new followers</span>
            </span>
            <span className="rounded-full bg-[#fe2c55] px-2 py-0.5 text-[12px] font-bold text-white">99+</span>
          </button>
        )}

        {showSystem && (
          <button type="button" onClick={() => setPanel("system")} className="flex w-full items-center gap-3 px-4 py-3 text-left">
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#16143f] text-white">
              <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
                <rect x="9" y="6.2" width="14" height="19.2" rx="2.4" fill="currentColor" />
                <rect x="9" y="11.2" width="14" height="1.7" fill="#16143f" />
              </svg>
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[15px] font-bold">System notifications</span>
              <span className="block truncate text-[13px] text-[#8a8a8a]">Notice: Join #BookTok now · 1d</span>
            </span>
            <span className="size-2 rounded-full bg-[#fe2c55]" />
          </button>
        )}

        {showAnimals && (
          <button type="button" onClick={() => setPanel("animals")} className="flex w-full items-center gap-3 px-4 py-3 text-left">
            <img src="/media/inbox-dog.jpg" alt="" className="size-12 shrink-0 rounded-full object-cover" />
            <span className="min-w-0 flex-1">
              <span className="block text-[15px] font-bold">Animals World</span>
              <span className="block text-[13px] text-[#8a8a8a]">Say hi to Animals World</span>
            </span>
            <span className="grid size-10 place-items-center rounded-full bg-[#f3f3f3] text-xl">👋</span>
          </button>
        )}

        {showChat && (
          <button type="button" onClick={() => setPanel("hi")} className="flex w-full items-center gap-3 px-4 py-3 text-left">
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#e8e8e8] text-[#9a9a9a]">
              <svg viewBox="0 0 24 24" className="size-7" aria-hidden="true">
                <circle cx="12" cy="9" r="3.2" fill="currentColor" />
                <path d="M6 18.5c.8-3 2.8-4.5 6-4.5s5.2 1.5 6 4.5" fill="currentColor" />
              </svg>
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[15px] font-bold">user88706904176</span>
              <span className="block text-[13px] text-[#8a8a8a]">Say hi to user88706904176</span>
            </span>
            <span className="grid size-9 place-items-center text-[#111]">
              <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
                <path d="M8 8h6.5A3.5 3.5 0 0 1 18 11.5V16H9.5A3.5 3.5 0 0 1 6 12.5V8Z" fill="none" stroke="currentColor" strokeWidth="1.6" />
                <circle cx="11" cy="12" r="1" fill="currentColor" />
                <path d="M16 10.5 20 8v8l-4-2.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
              </svg>
            </span>
          </button>
        )}

        {showSuggested && suggestions.length > 0 && (
          <section className="mt-4 px-4">
            <h2 className="flex items-center gap-1 text-[16px] font-bold">
              Suggested accounts
              <span className="grid size-4 place-items-center rounded-full border border-[#c8c8c8] text-[10px] text-[#9a9a9a]">i</span>
            </h2>
            <ul className="mt-3">
              {suggestions.map((item) => (
                <li key={item.id} className="flex items-center gap-3 py-2.5">
                  {item.src ? (
                    <img src={item.src} alt="" className="size-12 rounded-full object-cover" />
                  ) : (
                    <span className="grid size-12 place-items-center rounded-full bg-[#e6e6e6] text-[#b5b5b5]">
                      <svg viewBox="0 0 24 24" className="size-7" aria-hidden="true">
                        <circle cx="12" cy="9" r="3.2" fill="currentColor" />
                        <path d="M6 18.5c.8-3 2.8-4.5 6-4.5s5.2 1.5 6 4.5" fill="currentColor" />
                      </svg>
                    </span>
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[15px] font-bold">{item.name}</span>
                    <span className="block text-[13px] text-[#8a8a8a]">{item.sub}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setFollowed((s) => ({ ...s, [item.id]: !s[item.id] }))}
                    className={`rounded-full px-3.5 py-1.5 text-[14px] font-semibold text-white ${followed[item.id] ? "bg-[#8d8d8d]" : "bg-[#fe2c55]"}`}
                  >
                    {followed[item.id] ? "Following" : item.label}
                  </button>
                  <button type="button" aria-label={`Dismiss ${item.name}`} onClick={() => setGone((s) => [...s, item.id])} className="grid size-7 place-items-center text-[#9a9a9a]">
                    <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true">
                      <path d="M3 3l10 10M13 3 3 13" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}

        {!showChat && !showFollowers && !showActivity && !showSystem && !showAnimals && (
          <p className="px-4 py-10 text-center text-sm text-[#8a8a8a]">Nothing here</p>
        )}
      </div>

      {panel && (
        <InboxPanelView
          panel={panel}
          query={query}
          note={note}
          onQuery={setQuery}
          onNote={setNote}
          onChip={setChip}
          onClose={() => setPanel(null)}
        />
      )}
    </div>
  );
}

function InboxPanelView({
  panel,
  query,
  note,
  onQuery,
  onNote,
  onChip,
  onClose,
}: {
  panel: Exclude<InboxPanel, null>;
  query: string;
  note: string;
  onQuery: (value: string) => void;
  onNote: (value: string) => void;
  onChip: (chip: InboxChip) => void;
  onClose: () => void;
}) {
  const titles: Record<Exclude<InboxPanel, null>, string> = {
    search: "Search",
    more: "More",
    story: "New note",
    find: "Find contacts",
    followers: "New followers",
    activity: "Activity",
    system: "System notifications",
    animals: "Animals World",
    hi: "Say hi",
    filter: "Filter",
  };
  return (
    <div className="absolute inset-0 z-20 flex flex-col bg-white text-black">
      <div className="flex items-center gap-3 px-3 pt-3 pb-2">
        <button type="button" aria-label="Back" onClick={onClose} className="grid size-8 place-items-center">
          <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
            <path d="M15 5 8 12l7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <h2 className="text-[17px] font-bold">{titles[panel]}</h2>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-6">
        {panel === "search" && (
          <input
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder="Search inbox"
            className="h-11 w-full rounded-xl bg-[#f1f1f2] px-3 text-sm outline-none"
          />
        )}
        {panel === "more" && (
          <ul className="text-[15px]">
            {["Message requests", "Direct messages", "Notification settings"].map((item) => (
              <li key={item} className="border-b border-[#f1f1f2] py-3">{item}</li>
            ))}
          </ul>
        )}
        {panel === "story" && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onClose();
            }}
          >
            <input value={note} onChange={(e) => onNote(e.target.value)} className="h-11 w-full rounded-xl bg-[#f1f1f2] px-3 text-sm outline-none" />
            <button type="submit" className="mt-3 h-11 w-full rounded-full bg-[#fe2c55] text-sm font-bold text-white">Post note</button>
          </form>
        )}
        {panel === "find" && <p className="text-sm text-[#8a8a8a]">Find people from your contacts and start a chat.</p>}
        {panel === "followers" && (
          <p className="text-[15px] font-semibold">Ruben Martinez and 95 others started following you.</p>
        )}
        {panel === "activity" && (
          <p className="text-sm text-[#444]">liked your post. You now have 96 new followers.</p>
        )}
        {panel === "system" && (
          <p className="text-sm text-[#444]">Notice: Join #BookTok now. 1d.</p>
        )}
        {panel === "hi" && (
          <div className="flex items-center gap-3">
            <span className="grid size-14 place-items-center rounded-full bg-[#e8e8e8] text-[#9a9a9a]">
              <svg viewBox="0 0 24 24" className="size-8" aria-hidden="true">
                <circle cx="12" cy="9" r="3.2" fill="currentColor" />
                <path d="M6 18.5c.8-3 2.8-4.5 6-4.5s5.2 1.5 6 4.5" fill="currentColor" />
              </svg>
            </span>
            <p className="text-[15px] font-bold">Say hi to user88706904176</p>
          </div>
        )}
        {panel === "animals" && (
          <div className="flex items-center gap-3">
            <img src="/media/inbox-dog.jpg" alt="" className="size-14 rounded-full object-cover" />
            <p className="text-[15px] font-bold">Say hi to Animals World</p>
          </div>
        )}
        {panel === "filter" && (
          <div className="flex flex-col gap-2">
            {(
              [
                ["main", "Main"],
                ["requests", "Requests"],
                ["unread", "Unread"],
                ["starred", "Starred"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  onChip(id);
                  onClose();
                }}
                className="rounded-xl bg-[#f1f1f2] px-3 py-3 text-left text-sm font-semibold"
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
