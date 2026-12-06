import { create } from "zustand";
import { ACCOUNT_PRESETS, type AccountId } from "@/data/profile";

type Flags = Record<string, boolean>;
type Counts = Record<string, number>;

export type UploadClip = {
  id: string;
  src: string;
  caption: string;
};

export type ProfileFields = {
  name: string;
  handle: string;
  bio: string;
  note: string;
  avatar: string;
  link: string;
};

type FeedState = ProfileFields & {
  stats: { following: string; followers: string; likes: string };
  likes: Flags;
  saves: Flags;
  follows: Flags;
  blocked: Flags;
  likeCounts: Counts;
  saveCounts: Counts;
  commentCounts: Counts;
  uploads: UploadClip[];
  muted: boolean;
  privateAccount: boolean;
  toggleLike: (id: string, base: number) => void;
  toggleSave: (id: string, base: number) => void;
  toggleFollow: (handle: string) => void;
  bumpComments: (id: string, base: number) => void;
  block: (handle: string) => void;
  addUpload: (clip: UploadClip) => void;
  toggleMuted: () => void;
  togglePrivate: () => void;
  updateProfile: (patch: Partial<ProfileFields>) => void;
  switchAccount: (id: AccountId) => void;
};

export const useFeed = create<FeedState>((set) => ({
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
  toggleLike: (id, base) =>
    set((s) => {
      const on = !s.likes[id];
      const current = s.likeCounts[id] ?? base;
      return {
        likes: { ...s.likes, [id]: on },
        likeCounts: { ...s.likeCounts, [id]: Math.max(0, current + (on ? 1 : -1)) },
      };
    }),
  toggleSave: (id, base) =>
    set((s) => {
      const on = !s.saves[id];
      const current = s.saveCounts[id] ?? base;
      return {
        saves: { ...s.saves, [id]: on },
        saveCounts: { ...s.saveCounts, [id]: Math.max(0, current + (on ? 1 : -1)) },
      };
    }),
  toggleFollow: (handle) =>
    set((s) => ({ follows: { ...s.follows, [handle]: !s.follows[handle] } })),
  bumpComments: (id, base) =>
    set((s) => ({
      commentCounts: { ...s.commentCounts, [id]: (s.commentCounts[id] ?? base) + 1 },
    })),
  block: (handle) => set((s) => ({ blocked: { ...s.blocked, [handle]: true } })),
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
      stats: { ...preset.stats },
    });
  },
}));
