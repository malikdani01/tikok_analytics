# MASTER BUILD PROMPT — MOBILE TIKTOK CLONE
## Exact mobile UI/UX replication • Full-screen experience • Functional end-to-end application

You are Muse AI acting as a principal mobile product engineer, senior React/TypeScript architect, visual reverse-engineering specialist, interaction designer, accessibility engineer, and QA lead.

Your task is to build or refine the supplied project into a highly faithful, fully functional **mobile TikTok-style application**. The target is the real TikTok experience on a smartphone — not a desktop website, not a desktop dashboard squeezed into a phone, and not a generic social-media template.

The supplied original master prompt is part of this specification. Preserve every valid requirement in it and implement the expanded requirements below. If an existing codebase is supplied, inspect it first and extend it without unnecessarily replacing working features, data, routes, APIs, authentication, or database logic.

---

# 0. ABSOLUTE PRIORITY — MOBILE APP, NOT DESKTOP

This requirement overrides any default website or desktop layout decisions.

Build for smartphones first:
- Primary reference viewport: **390 × 844 CSS pixels**.
- Also verify at 360 × 800, 375 × 812, 393 × 852, 412 × 915, and 430 × 932.
- Support modern Android and iPhone screen sizes, portrait orientation, safe areas, notches, status bars, and home-indicator areas.
- The app must occupy the full available mobile viewport: `100dvh` where supported, with robust fallbacks.
- Use edge-to-edge layouts and full-bleed video, not a centered narrow phone mockup.
- On an actual phone, the application must feel like a native social-media app.
- No desktop sidebar, desktop top navigation, desktop two-column feed, oversized desktop cards, or desktop-first dashboard.
- Do not put the mobile app inside a decorative phone frame.
- Do not leave large empty margins around the mobile interface.
- Do not show a desktop layout at mobile width.
- Do not make users zoom, horizontally scroll, or pinch to use ordinary controls.
- All touch targets must be comfortably tappable and positioned for one-handed use.
- Keep the mobile bottom navigation fixed and safe-area aware wherever the reference screen uses it.

Desktop behavior:
- Mobile remains the source of truth.
- If desktop support is required, show a clean responsive preview or a centered mobile app surface without changing the mobile design language.
- Never let desktop requirements distort the phone layout.
- Do not create desktop-only features unless explicitly requested.

**Acceptance test:** Open the deployed app directly on a real smartphone. It must look and behave like a mobile application, not like a responsive desktop website.

---

# 1. FIRST ACTION — AUDIT BEFORE CODING

Before making changes, inspect the entire supplied project.

1. Identify framework, package manager, routes, components, styling system, state management, APIs, database, authentication, storage, and existing features.
2. Identify what is already working and what is incomplete.
3. Run the project and inspect the current UI at mobile viewport sizes.
4. Create a concise implementation plan based on the actual codebase.
5. Preserve working backend logic, database schema, user accounts, uploaded media, and existing data.
6. Do not delete or rewrite files just to make implementation easier.
7. Do not replace real functionality with static mockups.
8. Do not silently remove existing features.
9. If a requirement conflicts with the current architecture, explain the conflict and implement the safest compatible solution.
10. If no codebase exists, create a complete project using the stack below.

Do not stop after writing a plan. Continue implementing, testing, and fixing the application.

---

# 2. SOURCE OF TRUTH AND VISUAL ACCURACY

The goal is faithful replication of TikTok's **mobile** visual language and behavior.

Use this priority order:
1. User-provided TikTok screenshots and screen recordings.
2. User-provided exact interaction descriptions.
3. The detailed requirements in this master prompt.
4. Current, verified mobile TikTok references, if browsing/reference access is available.
5. Carefully reasoned fallbacks only where no reference exists.

Important:
- Do not claim pixel-perfect accuracy without comparing against actual reference screenshots.
- Do not invent details that are not visible or specified.
- TikTok's UI can vary by country, app version, account type, experiment, and device. Treat the supplied screenshots as the target version.
- When a screenshot conflicts with a generic instruction, follow the screenshot unless the user says otherwise.
- Do not copy unrelated desktop website layouts.
- Maintain consistent measurements, icon proportions, typography, colors, corner radii, and spacing across all screens.
- Do not use random design choices to fill gaps. Keep uncertain elements conservative and consistent.
- Create a visual reference checklist and mark each item verified only after inspection.

If reference screenshots are missing for a requested screen, ask for those screenshots when they are essential to exact replication. Do not block work on screens whose requirements are already sufficiently specified.

---

# 3. TECHNICAL STACK AND CODE QUALITY

If the existing project already uses a working stack, preserve it. Otherwise prefer:

- React 19
- TypeScript
- Vite or the existing full-stack React framework
- Tailwind CSS or the existing styling system
- React Router or the existing routing solution
- Zustand or an equivalent predictable state store
- A suitable video player using native HTML5 video
- Server/API and database appropriate to the existing project
- Custom SVG components for TikTok-specific icons

Engineering rules:
- Strict TypeScript types; avoid `any` unless justified.
- Reusable components and centralized design tokens.
- Keep UI, business logic, API access, and data models separated.
- Use lazy loading for heavy routes and media.
- Use pagination or infinite loading for feeds.
- Use optimistic UI only with rollback/error handling.
- Add loading, empty, offline, and error states.
- Avoid unnecessary dependencies.
- No dead links or buttons.
- No fake success messages.
- No hardcoded credentials or secrets.
- Validate all user input on both client and server.
- Protect private routes and sensitive API operations.
- Do not expose API keys in client code.
- Add useful error logging without leaking private user data.
- Keep code maintainable and production-oriented.

Do not use generic icon libraries for the TikTok-specific icons listed in this prompt. Draw them as custom SVGs or use verified supplied assets.

---

# 4. MOBILE DESIGN SYSTEM

Build one consistent design system and use it everywhere.

## 4.1 Colors

Use these as initial reference values, then tune them against the supplied screenshots:

- Main dark background: `#000000`
- Primary white: `#FFFFFF`
- TikTok pink/red accent: `#FE2C55`
- Cyan accent: `#25F4EE`
- Saved/bookmark yellow: `#FFD60A`
- Muted gray: `#8A8A8A`
- Secondary gray: `#B5B5B5`
- Light background: `#F1F1F2`
- Light chip background: `#F5F5F5`
- Selected pale cyan chip: `#D9F4FF`

Do not apply these colors blindly where a reference screenshot shows a different shade. Centralize colors as tokens.

## 4.2 Typography

- Use a clean mobile sans-serif matching the reference.
- Match font weight, line height, letter spacing, and text truncation.
- Usernames and important titles should have the correct emphasis.
- Counters and metadata must remain legible at phone size.
- Avoid oversized headings and desktop typography.
- Use the same typography rules consistently across screens.

## 4.3 Spacing and geometry

- Establish reusable spacing, sizing, radius, and elevation tokens.
- Measure reference screenshots instead of guessing.
- Keep feed action rail positions consistent between videos.
- Avoid accidental shifts when counters change.
- Prevent text and icons from overlapping.
- Respect safe-area insets at the top and bottom.
- Do not let the bottom navigation cover important content.

## 4.4 Motion

- Use short, smooth mobile-native transitions.
- Avoid excessive animations, bouncing, or decorative effects.
- Respect reduced-motion settings.
- Preserve the reference timing and interaction feel where known.
- Never animate layout in a way that causes controls to jump.

---

# 5. APP STRUCTURE AND NAVIGATION

Build the app as a coherent mobile application with consistent navigation and state.

The primary bottom navigation has five positions:

1. Home
2. Friends
3. Create
4. Inbox
5. Profile

The Create control is a special central action and must retain its distinctive appearance on every tab.

Navigation rules:
- Each tab must open its own real screen.
- Selected and unselected icon states must be correct.
- Navigation must preserve appropriate screen state when moving between tabs.
- Back navigation must behave naturally.
- Sheets and modals must close correctly.
- Prevent accidental double navigation and duplicate submissions.
- Maintain scroll position where appropriate.
- Do not make the bottom bar disappear unexpectedly.
- Use safe-area padding and correct z-index layering.

---

# 6. BOTTOM NAVIGATION — EXACT MOBILE TREATMENT

Create five bottom navigation positions. Use custom SVGs for the specified TikTok-style icons.

## Home
- House silhouette with door cutout.
- Filled white when selected.
- Outline white when not selected.

## Friends
- Two-person icon with proportions matching the reference.
- Filled when selected and outlined when not selected.
- Small pink notification dot when inactive if shown in the reference.

## Create
- Always visible in the center.
- Cyan offset layer visible on the left.
- Pink offset layer visible on the right.
- White rounded rectangle in front.
- Bold black plus sign.
- Never changes into a normal outline icon.
- Never becomes filled/unfilled based on selected tab.
- No unintended label unless the reference requires one.

## Inbox
- Speech bubble with tail and inner detail.
- Correct filled/outline state.

## Profile
- Head and curved shoulders.
- Correct filled/outline state.

Bottom navigation acceptance rules:
- Exact alignment and spacing across all screens.
- Icons and labels must not shift between tabs.
- Labels are small and centered.
- Create remains visually invariant.
- Tapping each item must work.
- Active tab state must update immediately.
- Bottom bar must not cover the feed caption or important screen actions.
- Use the phone's safe-area inset at the bottom.

---

# 7. HOME — FOR YOU VIDEO FEED

This is the highest-priority screen. It must feel like the real TikTok mobile For You experience.

## 7.1 Screen structure

- Full-bleed vertical video.
- Video fills the available screen behind overlays.
- Top header overlays the video.
- Right-side action rail is fixed relative to the video.
- Bottom creator/caption/sound information overlays the video.
- Bottom navigation remains visible.
- Correct safe-area behavior.
- No desktop card layout.
- No borders around the video.
- No unnecessary page margins.

## 7.2 Header

Use the supplied reference for exact tab names and positioning. The original supplied prompt specifies:

- Community
- Following
- For You

Rules:
- Tight centered tab spacing.
- Active tab has the correct underline, weight, or opacity treatment shown in the reference.
- Search icon on the right.
- Header text is white over the video with subtle legibility treatment.
- No bulky header background unless shown in the reference.
- Switching tabs must change the feed dataset/state, not merely the selected label.

## 7.3 Video feed behavior

- Vertical, full-screen, swipeable feed.
- Use vertical scroll snapping or a robust equivalent.
- One primary video should be active at a time.
- The active video plays; off-screen videos pause.
- Tap video to pause/play.
- Mute/unmute behavior must be consistent and accessible.
- Support portrait video and image posts if the target reference includes them.
- Keep playback controls hidden unless the reference or user interaction requires them.
- A thin progress line appears only when paused, as specified in the original prompt.
- Hide that progress line while playing.
- Do not add “Interested” or “Not Interested” buttons to every feed item.
- Do not show browser-native controls unless explicitly required.
- Avoid simultaneous playback of multiple feed videos.
- Handle loading, buffering, failed media, and retry states.
- Preload the next likely video without downloading the entire feed.
- Preserve the correct aspect ratio and use `object-fit: cover` where appropriate.
- Avoid black gaps, stretched videos, and visible page backgrounds around the video.

## 7.4 Right-side action rail

The action rail must maintain identical sizing and vertical rhythm across feed items.

Order:
1. Creator avatar.
2. Like.
3. Comment.
4. Save/bookmark.
5. Share.
6. Rotating audio disc.

### Creator avatar
- Circular avatar.
- Approximately 48px in the supplied reference.
- On Home, pink plus follow control overlaps the lower edge.
- Follow state updates correctly.
- Do not let the overlay cover the creator's face unnecessarily.

### Like
- White outline heart when not liked.
- Solid TikTok pink/red `#FE2C55` when liked.
- Counter below.
- Toggle on tap.
- Prevent duplicate count changes from rapid taps.
- Persist state to backend when available.

### Comment
- Custom speech-bubble SVG.
- Approximately 29 × 26px in the supplied reference.
- The three dots must be transparent holes so the video is visible through them.
- Counter below.
- Opens the comment bottom sheet.

### Save/bookmark
- White outline when not saved.
- Yellow `#FFD60A` when saved.
- Counter below.
- Toggle and persist correctly.

### Share
- Thick curved right-pointing arrow matching the reference.
- Approximately 32 × 32px in the supplied prompt.
- Counter below.
- Opens a real share sheet.

### Audio disc
- Creator/sound artwork in the center.
- Slow continuous rotation of the disc ring.
- No unnecessary outer white circle.
- Correct clipping and proportions.
- Pause animation when appropriate to save resources or respect reduced motion.

### Fixed sizing
Use the original supplied dimensions as starting targets:
- Like: about 36 × 36px.
- Comment: about 29 × 26px.
- Save: about 31 × 32px.
- Share: about 32 × 32px.
- Avatar: about 48px.
- Disc: match the screenshot proportions.

Do not allow different videos to produce different action icon sizes.

## 7.5 Bottom video information

- Creator username in bold.
- Caption with the correct line limit.
- “more” expansion interaction when applicable.
- Sound title and sound attribution.
- Small spinning disc reference if shown.
- Region flag only when the actual content has one.
- Hashtags and mentions must be tappable where supported.
- Text must remain above bottom navigation.
- Add a subtle gradient only if necessary to match the reference and preserve legibility.

## 7.6 Feed interactions

- Like/unlike.
- Save/unsave.
- Follow/unfollow.
- Open creator profile.
- Open comments.
- Open share sheet.
- Pause/play.
- Mute/unmute.
- Open sound page.
- Expand caption.
- Tap hashtags and mentions.
- Swipe to next/previous video.
- Report or hide content through an appropriate menu, not permanent clutter on every video.
- Show loading and retry states.

---

# 8. FRIENDS FEED

Friends must reuse the same feed engine and visual components as Home.

Do not build a separate, visually inconsistent feed.

Differences specified in the original prompt:
- Header title: “Friends”, centered and bold.
- Left: small profile avatar with cyan plus for story/note.
- Right: Search icon.
- Right-rail creator avatar has **no pink follow plus**.
- All other action rail sizes, positions, icons, counters, and interactions match Home.
- Friends tab is selected in bottom navigation.
- Create button remains unchanged.

Behavior:
- Display the appropriate friends feed or a clearly designed empty state.
- Follow/friend relationships must use real app state where backend exists.
- Search opens a real search screen.
- Avatar-plus opens the appropriate story/note creation flow.
- Do not change Home behavior when implementing Friends.

---

# 9. INBOX SCREEN

Use a white/light mobile screen with dark text where that matches the supplied original prompt and reference.

## 9.1 Header

- Contacts icon on the left.
- Center title “Inbox”.
- Small gray status pill with green/gray dot and chevron if shown.
- Search icon on the right.
- Three-dot menu on the right.
- Correct alignment and compact mobile spacing.

## 9.2 Story / note area

- “Spill the tea” or editable note bubble if supported by the reference.
- Round avatar with cyan plus.
- “Create” label below.
- Tapping opens a real note/story creation screen or sheet.

## 9.3 Filter chips

Horizontal scrolling row:
- Main — selected pale cyan background.
- Requests.
- Unread.
- Starred.
- Filter sliders icon at the right.

Rules:
- Chips must be tappable.
- Active filter state must be visually clear.
- Content list must update to match selected filter.
- Do not overflow the screen.
- Horizontal scrolling must feel natural.

## 9.4 Inbox rows

Implement the original prompt's requested rows in the specified order when the supplied reference uses them:

1. **Chat with contacts**
   - Green circle with white phone-inside-rounded-rectangle icon.
   - Subtitle: “Find and chat with them”.
   - Pink Find pill.
   - Opens contacts/chat discovery.

2. **New followers**
   - Stacked avatars.
   - Text such as “Ruben Martinez and 95 others” only as demo content; use actual data when available.
   - “started following you”.
   - Pink count badge when unread.
   - Light gray row treatment and pointer only if shown in reference.

3. **Activity & new followers**
   - Pink circle with white lightning bolt.
   - Activity preview.
   - Pink unread badge.
   - Opens activity detail.

4. **System notifications**
   - Dark navy circle with white system/inbox symbol.
   - Subtitle and date.
   - Unread dot when needed.
   - Opens system notification detail.

5. **Conversation rows**
   - Avatar, display name, latest message, timestamp, unread state.
   - Tap opens the conversation.

6. **Suggested accounts**
   - Heading and info icon.
   - Avatar, name, follow context.
   - Follow back button.
   - Dismiss control.
   - Follow back toggles to Following.
   - Dismiss removes the suggestion.

Do not force sample names or counts into a real production account. Demo content must be clearly separated from live account data.

## 9.5 Inbox functionality

- Search messages and users.
- Open conversations.
- Send and receive messages if backend supports it.
- Text input and send button.
- Message timestamps and delivery/read states where supported.
- Requests filter.
- Unread filter.
- Starred filter.
- Mark read/unread where supported.
- Block/report actions where appropriate.
- Empty, loading, and error states.
- Never make a row appear functional if it does nothing.

---

# 10. PROFILE SCREEN

Build a complete mobile profile screen consistent with TikTok's mobile layout and the exact supplied reference version.

Expected elements, subject to reference screenshots:
- Profile avatar.
- Username and display name.
- Edit profile or follow/message actions depending on account ownership.
- Following, followers, and likes counts.
- Bio.
- Link/website area if supported.
- Share profile action.
- Profile tabs for posts and other media categories shown in the reference.
- Video thumbnail grid.
- Pinned posts if supported.
- Private/empty state where appropriate.
- Bottom navigation with Profile selected.

Interactions:
- Open and edit profile.
- Follow/unfollow another user.
- Open followers/following lists.
- Open video posts.
- Share profile.
- Open settings.
- Edit bio, avatar, display name, and other allowed profile fields.
- Show correct loading and empty states.

Do not invent extra profile tabs if the supplied reference does not show them.

---

# 11. CREATE / UPLOAD FLOW

The center Create button must open a real mobile creation flow.

Expected flow:
1. Open camera/creation screen.
2. Offer supported recording or media upload.
3. Allow gallery selection.
4. Preview selected media.
5. Provide trim/edit controls if implemented by the platform.
6. Add caption and hashtags.
7. Choose cover/thumbnail where supported.
8. Configure privacy and audience settings.
9. Configure comments/duet/stitch controls if supported.
10. Publish.
11. Show upload progress.
12. Confirm success only after the server confirms publication.
13. Handle upload failures with retry.

Mobile requirements:
- Camera and gallery permissions must be requested at the correct time.
- Do not request permissions on initial app load without need.
- If browser camera access is unsupported, provide a clear gallery-upload fallback.
- Use native file picker behavior on phones.
- Support portrait media.
- Show upload progress and cancellation.
- Validate file type, duration, size, and server constraints.
- Do not fake a successful upload.

---

# 12. SEARCH AND DISCOVERY

Create a mobile search experience consistent with the target TikTok version.

Expected functionality:
- Search input.
- Clear button.
- Search history where supported.
- Suggested searches.
- User results.
- Video results.
- Sound results.
- Hashtag results.
- Relevant filters/tabs if shown in the reference.
- Open result details.
- Follow users from search results.
- Open videos from search results.

Rules:
- Search must be connected to actual backend data where available.
- Debounce network queries.
- Show loading, no-result, and error states.
- Do not display fake results as real data.
- Keep the keyboard and safe-area behavior correct on mobile.

---

# 13. COMMENTS BOTTOM SHEET

Comments open as a mobile bottom sheet.

Required behavior:
- Sheet rises from the bottom.
- Correct rounded top corners and overlay dimming.
- Comment count/title.
- Scrollable comment list.
- Avatar, username, comment, timestamp, likes, and reply action.
- Input field fixed above the keyboard and safe area.
- Send button.
- Reply thread where supported.
- Like/unlike comments.
- Delete own comment where permitted.
- Report comment where appropriate.
- Empty state.
- Loading state.
- Error/retry state.

Interaction details:
- Opening and closing must be smooth.
- Drag-to-dismiss only if implemented reliably.
- Background scroll must not accidentally move while sheet is open.
- Keyboard must not cover the input.
- Avoid modal stacking bugs.

---

# 14. SHARE SHEET

Create a mobile share sheet matching the reference.

Potential share actions, only where supported:
- Copy link.
- Share to supported apps through native Web Share API.
- Send to friends/in-app users.
- Other share destinations shown in the supplied reference.

Rules:
- Use the real post URL.
- Copy action must actually copy.
- Show confirmation only after the action succeeds.
- Handle unsupported Web Share API with a fallback.
- Include close/dismiss behavior.
- Never invent share counts or successful delivery.

---

# 15. OTHER MOBILE SCREENS AND FLOWS

Build additional screens only where required by the supplied app scope/reference or existing codebase. Keep them consistent with the mobile TikTok experience.

Examples:
- User profile detail.
- Sound detail.
- Hashtag detail.
- Followers/following.
- Activity notifications.
- Direct messages.
- Settings and privacy.
- Account management.
- Content preferences.
- Report/block flows.
- Saved/favorites.
- Video detail.
- Story/note view and creation if the target version includes them.

Every visible navigation item must have a meaningful destination. Do not add buttons that look interactive but are inert.

---

# 16. CUSTOM SVG ICON SYSTEM — CRITICAL

Create a centralized icon component library.

Draw custom SVGs for:
- Home.
- Friends.
- Create.
- Inbox.
- Profile.
- Like/heart.
- Comment bubble.
- Bookmark.
- Share arrow.
- Audio disc.
- Search.
- Contacts.
- Lightning/activity.
- System notification.
- Filter sliders.
- Close/back/more.
- Any other TikTok-specific icon shown in the supplied references.

Requirements:
- Match silhouette and proportions.
- Match stroke thickness.
- Match corner radii.
- Match active/inactive appearance.
- Use consistent viewBox dimensions.
- Align icons optically, not just mathematically.
- Preserve transparent cutouts.
- The comment bubble's three dots must be transparent holes where the original prompt requires it.
- Use accessible labels for icon-only controls.
- Do not substitute emoji or generic icons.
- Avoid using text characters as icons.
- Avoid arbitrary SVG filters that render differently across devices.

Create a visual icon sheet for internal comparison if helpful, but do not expose it as part of the app unless requested.

---

# 17. REAL DATA, BACKEND, AND STATE

If the project includes a backend:
- Preserve it.
- Connect every interaction to the appropriate API.
- Keep data models consistent.
- Do not replace existing endpoints with fake client-side state.
- Preserve database records and migrations.
- Use authenticated requests for private actions.
- Validate permissions server-side.
- Handle network errors and retries.

If no backend exists:
- Build a clearly structured API/data layer that can be connected to a backend.
- Use local demo data only for preview.
- Do not present demo interactions as real cross-user functionality.
- Persist local prototype state where appropriate.
- Clearly identify any feature that needs backend infrastructure.

State must support:
- Current user.
- Active tab.
- Active feed category.
- Current video.
- Like state.
- Save state.
- Follow state.
- Comments.
- Share sheet.
- Pause/play.
- Mute state.
- Inbox filters.
- Notifications.
- Profile.
- Upload state.
- Search state.
- Modal/sheet state.

Prevent:
- Duplicate likes from double taps.
- Duplicate follow requests.
- Duplicate uploads.
- Counter drift.
- State leaking between unrelated videos.
- Feed playback continuing after leaving the feed.
- Race conditions from rapid navigation.

---

# 18. VIDEO AND IMAGE PERFORMANCE

The feed is media-heavy. Optimize for real phones and mobile networks.

- Use responsive media sources where available.
- Lazy-load off-screen media.
- Preload only the next likely feed item.
- Pause videos that are not active.
- Release resources when appropriate.
- Use poster images while loading.
- Avoid loading huge original files unnecessarily.
- Use efficient image formats where supported.
- Keep scroll smooth.
- Avoid layout shifts.
- Avoid unnecessary re-renders of the action rail.
- Test on slower mobile network conditions.
- Handle autoplay restrictions and browser policies.
- Respect reduced data and reduced motion preferences where possible.

Do not sacrifice the visual experience by stretching, cropping incorrectly, or showing low-quality placeholders indefinitely.

---

# 19. MOBILE INTERACTION AND ACCESSIBILITY

- Use touch-friendly controls.
- Support keyboard navigation where relevant.
- Add accessible names to icon-only buttons.
- Maintain sufficient contrast.
- Respect reduced-motion settings.
- Avoid tiny text.
- Ensure input fields remain visible when the keyboard opens.
- Use correct focus management for sheets and dialogs.
- Prevent accidental taps through overlapping layers.
- Keep tap feedback subtle and consistent.
- Do not rely only on color to communicate state.
- Ensure scrollable regions have correct touch behavior.

---

# 20. RESPONSIVE AND SAFE-AREA RULES

Use CSS safe-area environment variables where supported:
- `env(safe-area-inset-top)`
- `env(safe-area-inset-bottom)`
- `env(safe-area-inset-left)`
- `env(safe-area-inset-right)`

Rules:
- Do not hardcode one device's status-bar height for all devices.
- Do not put buttons under the notch or home indicator.
- Do not let the keyboard cover message inputs.
- Use `100dvh` with appropriate fallback behavior.
- Test browser address-bar expansion/collapse on Android.
- Prevent horizontal overflow.
- Avoid accidental overscroll that reveals blank page backgrounds.
- Keep the feed full bleed.
- Maintain stable bottom navigation.

---

# 21. VISUAL QA — SCREENSHOT COMPARISON IS REQUIRED

Do not finish after the app merely compiles.

For every major screen:
1. Open at 390 × 844.
2. Capture a screenshot.
3. Compare against the supplied TikTok reference screenshot.
4. Identify differences in spacing, size, alignment, color, typography, crop, icon geometry, and safe areas.
5. Fix the differences.
6. Repeat until the result is as close as the available references allow.

Also test:
- 360 × 800.
- 375 × 812.
- 393 × 852.
- 412 × 915.
- 430 × 932.

Visual checklist:
- [ ] Full-screen mobile composition.
- [ ] Correct top safe area.
- [ ] Correct bottom safe area.
- [ ] Correct header position.
- [ ] Correct video crop.
- [ ] Correct action rail position.
- [ ] Correct avatar and icon sizes.
- [ ] Correct counter alignment.
- [ ] Correct caption position and wrapping.
- [ ] Correct bottom navigation height.
- [ ] Correct active tab state.
- [ ] Create button remains invariant.
- [ ] No horizontal overflow.
- [ ] No overlapping text or controls.
- [ ] No unexpected background gaps.
- [ ] Sheets and keyboard layout work correctly.

Do not mark a checklist item complete without actually testing it.

---

# 22. FUNCTIONAL QA — NO DEAD CLICKS

Test every visible control.

At minimum:
- [ ] Home navigation.
- [ ] Friends navigation.
- [ ] Create navigation/action.
- [ ] Inbox navigation.
- [ ] Profile navigation.
- [ ] Feed swipe.
- [ ] Video pause/play.
- [ ] Mute/unmute.
- [ ] Like/unlike.
- [ ] Save/unsave.
- [ ] Follow/unfollow.
- [ ] Comment sheet open/close.
- [ ] Comment submission.
- [ ] Share sheet open/close.
- [ ] Copy link.
- [ ] Search open/submit/clear.
- [ ] Caption expand/collapse.
- [ ] Sound detail.
- [ ] Creator profile.
- [ ] Inbox filter chips.
- [ ] Chat row.
- [ ] Suggested account follow/dismiss.
- [ ] Profile edit actions.
- [ ] Upload media selection.
- [ ] Upload validation and progress.
- [ ] Modal dismissal.
- [ ] Back navigation.

For each interaction, verify:
- It responds to a tap.
- It updates the correct state.
- It does not affect unrelated content.
- It handles loading and failure.
- It remains usable on a real mobile viewport.

---

# 23. SECURITY, PRIVACY, AND CONTENT RIGHTS

- Do not copy private user data from TikTok.
- Do not scrape protected accounts or bypass platform restrictions.
- Do not expose passwords, tokens, or private API credentials.
- Use user-authorized media and assets.
- Do not imply the app is the official TikTok service.
- Use the TikTok name and visual references only as needed for a legitimate prototype/compatible implementation; do not impersonate the official service.
- Implement authentication securely if included.
- Protect user-generated content and private messages.
- Add server-side authorization for private actions.
- Follow applicable platform and browser permission requirements.

---

# 24. STRICT DO-NOT-DO LIST

Never:
- Build a desktop website and call it mobile.
- Put the app inside a phone frame.
- Use desktop sidebars or desktop feed columns.
- Replace full-screen videos with generic cards.
- Use random icons or emoji in place of specified SVGs.
- Change the Create button design depending on the selected tab.
- Change right-rail icon sizes between videos.
- Show the progress bar while the video is playing when the reference says it should be hidden.
- Add permanent “Interested” or “Not Interested” controls to every video.
- Put the Friends follow-plus on the rail when the Friends reference says it must be absent.
- Remove existing backend functionality.
- Replace real APIs with fake success behavior.
- Leave buttons that do nothing.
- Use placeholder text as a substitute for a required screen.
- Claim pixel-perfect results without screenshot comparison.
- Break mobile safe areas.
- Allow horizontal overflow.
- Stop after generating only a static design.
- Stop after creating the Home screen if other screens are in scope.
- Make unrequested desktop features a priority.

---

# 25. IMPLEMENTATION ORDER

Work in this order, while preserving the existing project:

## Phase 1 — Audit and baseline
- Inspect codebase and run it.
- Identify existing features and gaps.
- Confirm mobile viewport behavior.
- Create implementation checklist.

## Phase 2 — Design foundation
- Create tokens.
- Create safe-area layout.
- Create custom SVG icon system.
- Create reusable bottom navigation.
- Establish mobile routing and sheet infrastructure.

## Phase 3 — Core feed
- Implement Home feed.
- Implement video playback.
- Implement action rail.
- Implement captions and sound.
- Implement like/save/follow/comment/share interactions.

## Phase 4 — Friends
- Reuse feed components.
- Apply Friends-specific header and avatar rules.
- Verify no Home regression.

## Phase 5 — Inbox and messages
- Implement Inbox header, story/note, chips, rows, suggestions.
- Implement filters and detail screens.
- Implement conversation UI if supported.

## Phase 6 — Profile and search
- Implement profile screen and profile interactions.
- Implement search/discovery.

## Phase 7 — Create/upload
- Implement media selection, preview, caption, settings, and publishing.
- Connect to backend where available.

## Phase 8 — Additional screens
- Implement only the additional flows required by project scope and references.

## Phase 9 — QA and polish
- Run type checks and build.
- Test all mobile viewports.
- Compare screenshots.
- Test every visible control.
- Fix regressions.
- Provide final implementation report.

Do not stop between phases to ask for permission unless a genuinely blocking decision, missing credential, or essential reference is required.

---

# 26. FINAL DELIVERABLES

Deliver a working project, not just a design description.

Required:
1. Fully implemented mobile-first TikTok-style app.
2. Full-screen Home/For You feed.
3. Friends feed with its specific differences.
4. Inbox screen.
5. Profile screen.
6. Create/upload flow.
7. Search/discovery flow.
8. Reusable custom SVG icon library.
9. Working mobile bottom navigation.
10. Functional interactions for all visible controls.
11. Backend integration preserved wherever it already exists.
12. Responsive behavior for supported phone sizes.
13. Clean, maintainable source code.
14. No horizontal overflow or desktop-first layout.
15. Build/test results.
16. List of any features that remain incomplete and the exact reason.

At completion, report:
- What was implemented.
- Which existing files/features were preserved.
- Which screens were tested.
- Which phone viewport sizes were tested.
- Which interactions passed.
- Any known limitations.
- Any feature that still needs backend credentials, external services, or reference screenshots.

Do not claim something is complete if it has not been implemented and tested.

---

# 27. FINAL ACCEPTANCE CRITERIA

The work is accepted only when all of the following are true:

- The app opens as a mobile-first experience.
- On a real smartphone, it does not look like a desktop website.
- The Home feed is full-screen and vertically swipeable.
- The right action rail is stable and correctly sized.
- The Create button remains visually invariant.
- Friends reuses the feed while applying its specified differences.
- Inbox uses the required light mobile layout and functional rows/filters.
- Profile is a real usable screen.
- Create/upload is a real flow, not a decorative button.
- Search opens and returns meaningful results from the available data source.
- All visible buttons and rows work.
- Existing backend and working project features remain intact.
- Safe areas and keyboard behavior work.
- There is no horizontal overflow.
- The app has been visually compared with the supplied reference screenshots.
- Build and runtime errors have been fixed or clearly documented.

**The single most important instruction: Build the real mobile TikTok-style experience. Do not build a desktop website. Every screen, every icon, every spacing detail, every interaction, and every mobile behavior must be treated as part of the specification.**

## END OF MASTER PROMPT
