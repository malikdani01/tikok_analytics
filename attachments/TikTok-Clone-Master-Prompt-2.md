# MASTER PROMPT — EXACT TIKTOK CLONE (PIXEL-PERFECT UI/UX)

You are a senior React 19 + TanStack Start + TypeScript + Tailwind CSS + SVG graphics engineer and mobile UI/UX specialist.

Your mission is to build a production-quality, extremely faithful TikTok-inspired short-video web application that matches the original TikTok mobile app as closely as technically possible in UI, UX, icons, spacing, typography, colors, interactions, and layout.

This is NOT a generic social app. It must feel and look like the real TikTok app on a phone.

---

## 1. CORE TECHNICAL STACK

- React 19
- TanStack Start (or equivalent full-stack React framework)
- TypeScript
- Tailwind CSS
- Custom SVG icon components (NO generic Lucide / Material / emoji icons for the specified TikTok icons)
- Mobile-first, phone-frame preview (max-width ~390–430px, full height, black bottom nav)
- Vertical full-bleed video feed with `scroll-snap-type: y mandatory`
- Zustand or equivalent for feed state (likes, saves, follows, comments, uploads)
- Real video/image feed with tap-to-pause, progress bar only when paused

---

## 2. GLOBAL DESIGN SYSTEM

### Colors
- Background / nav: pure black `#000000`
- Primary text: white
- Accent pink / like / badges: `#FE2C55`
- Cyan (Create button offset): `#25F4EE`
- Yellow (saved bookmark): `#FFD60A`
- Muted text: `#8A8A8A` / `#B5B5B5`
- Light surfaces (Inbox, chips): white / `#F1F1F2` / `#F5F5F5`
- Selected chip: light cyan `#D9F4FF`

### Typography
- Clean, modern sans-serif (system UI or Inter-like)
- Bold usernames and titles
- Small counters under action icons
- Micro labels under bottom nav icons

### Layout Rules
- Full-bleed vertical video slides
- Right-side action rail fixed
- Bottom navigation always visible (black)
- Top header overlays on video (white text with subtle shadow)
- Safe-area aware
- No horizontal overflow

---

## 3. BOTTOM NAVIGATION (LOCKED)

Five items. Icons must be custom SVGs matching original TikTok shapes, stroke thickness, and proportions.

| Tab     | Icon behavior                          | Notes |
|---------|----------------------------------------|-------|
| Home    | Filled white when selected, outline when not | House with door cutout |
| Friends | Filled white when selected, outline when not | Two people, larger left head, pink notification dot when inactive |
| Create  | ALWAYS solid. Never switches to outline | Cyan left offset + pink right offset + white rounded rect + bold black plus. Do not change size or style based on tab |
| Inbox   | Filled when selected, outline when not | Speech bubble with tail and inner line |
| Profile | Filled when selected, outline when not | Head + curved shoulders |

**Rules:**
- Create button is invariant. It stays the exact cyan/pink/white/black design on every tab.
- When a tab is selected, its icon becomes filled; others stay outline.
- Friends has a small pink notification dot when not selected.
- Labels: Home, Friends, Inbox, Profile (Create has no label or minimal).
- Exact spacing, icon sizes, and vertical alignment as original TikTok.

---

## 4. HOME / FOR YOU PAGE

### Top Header
- Center tabs: **Community** | **Following** | **For You**
- Tight spacing (not too wide)
- Active tab has underline or stronger weight
- Left: nothing or minimal
- Right: Search icon

### Video Feed
- Full-screen vertical videos / images
- Snap scrolling
- Tap center to pause/play
- Progress bar (thin white line near bottom of video area) **only visible when video is paused**. Hidden while playing.
- No “Not Interested” / “Interested” buttons on every video.

### Right Action Rail (locked sizes across all videos)
Order from top to bottom:
1. Creator avatar (circle) with **pink +** follow button overlapping bottom
2. Heart (like) — white outline, turns solid red `#FE2C55` when liked. Counter below
3. Comment bubble — custom SVG, three dots must be transparent holes so the video shows through
4. Bookmark / Save — white outline, turns yellow `#FFD60A` when saved. Counter below
5. Share arrow — thick curved right-pointing arrow. Counter below
6. Spinning audio disc — creator photo in center, continuous slow rotation of the disc ring around it. No extra white circle outside.

**Icon size rules (permanent, same on every video):**
- Like: ~36×36
- Comment: ~29×26 (slightly wider)
- Save: ~31×32
- Share: ~32×32
- Avatar: 48px
- Disc: matching original proportions

All icons white by default. Counters white, small, centered under each icon.

### Bottom Overlay
- Username (bold)
- Caption (truncated with “more”)
- Sound name + spinning disc reference
- Small region flag if present

### Interactions
- Like / unlike toggles count and color
- Save / unsave toggles color
- Follow / unfollow on + button
- Comment opens comment sheet
- Share opens share sheet
- Tap video pauses and shows progress line

---

## 5. FRIENDS PAGE

**Reuses the exact same video feed, right rail icons, sizes, spacing, and interactions as Home.**

Only differences:
- Top header: centered **“Friends”** title (white, bold)
- Left: small profile avatar + cyan **+** (for story / note)
- Right: Search icon
- **No pink + on the right-rail avatar.** Friends feed shows only the clean avatar (no follow button on the rail).
- Bottom nav: Friends icon filled, Home outline, Create remains solid cyan/pink.

Feed content can be the same clip pool or a filtered “friends” set. Behavior must be identical to Home.

---

## 6. INBOX PAGE

White background, black text. Exact layout from original TikTok Inbox screenshots.

### Header
- Left: Contacts icon (two people + plus)
- Center: **Inbox** title + small gray pill with green/gray status dot and chevron
- Right: Search icon + three-dot menu

### Story / Note
- Left side: speech bubble (“Spill the tea” or editable) above round avatar with cyan **+**
- Label “Create” under avatar

### Filter Chips (horizontal)
- **Main** (selected = light cyan background)
- **Requests >**
- **Unread**
- **Starred**
- Far right: filter sliders icon (two horizontal lines with knobs)

### List Items (exact order and styling)
1. **Chat with contacts**
   - Green circle with white phone-inside-rounded-rect icon
   - Subtitle: “Find and chat with them”
   - Right: thin, long pink **Find** pill button

2. **New followers**
   - Stacked avatars (food photo + teal “R” circle + small blue people badge)
   - “Ruben Martinez and 95 others”
   - “started following you”
   - Pink badge **96**
   - Light gray row background + small downward pointer

3. **Activity & new followers**
   - Pink circle with white lightning bolt
   - Subtitle with comment preview
   - Pink **99+** badge

4. **System notifications**
   - Dark navy circle with white inbox/box icon (rounded rect with top slot)
   - Subtitle + date
   - Small pink unread dot

5. **Animals World**
   - Dog avatar
   - “Say hi to Animals World”
   - Right: pale circle with yellow waving hand

### Suggested Accounts
- Heading + info icon
- Rows with avatar, name, “Follows you”, pink **Follow back** button, and gray **X** dismiss
- Follow back toggles to “Following”
- X removes the row

All chips, search, more menu, Find, rows, and Create note must be interactive and open appropriate detail views or sheets.

---

## 7. CREATE BUTTON (CENTER)

Must match original exactly:
- Cyan (`#25F4EE`) offset layer visible on left
- Pink (`#FE2C55`) offset layer visible on right
- White rounded rectangle in front
- Bold black centered plus
- Correct thickness of offset layers
- Same size and vertical position as original TikTok
- Never changes appearance based on selected tab

---

## 8. ICON SYSTEM (CRITICAL)

All specified icons must be custom SVG components. Do not use Lucide, Material, or emoji replacements for:
- Home, Friends, Create, Inbox, Profile
- Like (heart), Comment, Bookmark, Share
- Audio disc
- Inbox-specific icons (chat, lightning, system box, contacts)

Match:
- Silhouette
- Stroke thickness
- Corner radii
- Proportions
- Active/inactive states
- Exact visual weight from original TikTok screenshots

Comment icon dots must be transparent holes (video visible through them).

---

## 9. INTERACTION & STATE RULES

- Bottom nav fill states work on all four tabs (Home, Friends, Inbox, Profile). Create never fills/unfills.
- Right-rail icon sizes are locked and identical on every video.
- Progress line only appears when video is paused.
- Like turns red, Save turns yellow.
- Friends page rail avatar has no plus.
- Home page rail avatar has plus.
- All buttons and rows must be tappable and open real UI (sheets, detail pages, or toggles). No dead clicks.
- Preserve existing backend/state logic where present (likes, follows, comments, uploads).

---

## 10. WHAT NOT TO CHANGE / STRICT RULES

- Do not redesign the app from scratch if an existing codebase is present.
- Do not replace custom SVGs with generic icon libraries.
- Do not alter Home feed behavior when building Friends or Inbox.
- Do not make the Create button change appearance.
- Do not show progress bar while video is playing.
- Do not add “Not Interested” buttons on every video.
- Keep icon sizes consistent across all slides.

---

## 11. DELIVERABLES

A fully working mobile TikTok clone with:
- Pixel-close Home / For You feed
- Matching Friends feed (same rail, different header)
- Full Inbox page matching original screenshots
- Correct bottom navigation states
- All custom icons
- Working like, comment, save, share, follow, pause, and navigation
- Clean, production-quality code

Build and verify visually against original TikTok reference screenshots at mobile viewport (~390×844).

---

**End of Master Prompt**

Use this prompt as the single source of truth for building or refining the TikTok clone. Every visual and behavioral detail listed above must be implemented.
