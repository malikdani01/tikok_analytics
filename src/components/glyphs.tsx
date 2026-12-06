import type { ReactNode } from "react";
import commentIconUrl from "../assets/icons/comment-icon.png";

type IconProps = { className?: string; filled?: boolean };

function Svg({
  className,
  children,
  viewBox = "0 0 24 24",
}: {
  className?: string;
  children: ReactNode;
  viewBox?: string;
}) {
  return (
    <svg viewBox={viewBox} className={className} aria-hidden="true">
      {children}
    </svg>
  );
}

export function HomeIcon({ className, filled = true }: IconProps) {
  return (
    <Svg className={className} viewBox="0 0 48 48">
      <path
        fill={filled ? "currentColor" : "none"}
        stroke={filled ? "none" : "currentColor"}
        strokeWidth={filled ? 0 : 3}
        strokeLinejoin="round"
        fillRule="evenodd"
        d="M24 4.2c-.7 0-1.35.28-1.82.78L6.2 19.2c-.75.7-1.2 1.7-1.2 2.72V38.6c0 3.4 2.75 6.15 6.15 6.15h25.7c3.4 0 6.15-2.75 6.15-6.15V21.92c0-1.02-.45-2.02-1.2-2.72L25.82 5c-.47-.5-1.12-.78-1.82-.78ZM20.4 28.8c0-1.05.85-1.9 1.9-1.9h3.4c1.05 0 1.9.85 1.9 1.9V44.75h-7.2V28.8Z"
      />
    </Svg>
  );
}

export function FriendsIcon({ className, filled = false }: IconProps) {
  return (
    <Svg className={className} viewBox="4 10 82 68">
      <g
        fill={filled ? "currentColor" : "none"}
        stroke={filled ? "none" : "currentColor"}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="34.5" cy="25.5" r="10.2" strokeWidth="5.1" />
        <path
          d="M9.8 66.8C10.7 53.1 18.9 44.5 34.5 44.5 50.2 44.5 58.1 53.1 59.2 66.8 59.4 70.2 57.1 72.2 53.7 72.5 42.2 73.7 26.4 73.7 15.1 72.5 11.8 72.2 9.5 70.2 9.8 66.8Z"
          strokeWidth="5.1"
        />
        <circle cx="62.2" cy="29.1" r="8.3" strokeWidth="5.1" />
        <path
          d="M62.3 47.5C73.2 47.7 80.1 55.3 81.1 66.4 81.4 69.7 79.4 71.8 76.1 72.2 72.8 72.6 69.2 72.7 66.1 72.5"
          strokeWidth="5.1"
        />
      </g>
    </Svg>
  );
}

export function InboxIcon({ className, filled = false }: IconProps) {
  return (
    <Svg className={className} viewBox="0 0 48 48">
      <path
        d="M14.2 6.2H34.1C39.1 6.2 42.2 9.4 42.2 14.1V25.7C42.2 30.4 39.1 33.5 34.1 33.5H25L14 41.5V33.4C8.9 33 5.8 30 5.8 25.4V14.2C5.8 9.3 9 6.2 14.2 6.2Z"
        fill={filled ? "currentColor" : "none"}
        stroke={filled ? "none" : "currentColor"}
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17.2 20H30.8"
        fill="none"
        stroke={filled ? "#0c1110" : "currentColor"}
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function ProfileIcon({ className, filled = false }: IconProps) {
  return (
    <Svg className={className} viewBox="0 0 48 48">
      <g
        fill={filled ? "currentColor" : "none"}
        stroke={filled ? "none" : "currentColor"}
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="24" cy="13.2" r="8.15" />
        <path d="M7.4 39.8C8.4 31.2 14.2 27.2 24 27.2s15.6 4 16.6 12.6c.2 1.7-1.1 3.5-3.2 4.2-3.6 1.2-8.2 1.8-13.4 1.8s-9.8-.6-13.4-1.8c-2.1-.7-3.4-2.5-3.2-4.2Z" />
      </g>
    </Svg>
  );
}

export function HeartIcon({ className, filled }: IconProps) {
  return (
    <Svg className={className}>
      <path
        d="M12 20.55c-.4-.3-7.55-5.45-7.55-10.4C4.45 7.2 6.6 5.05 9.2 5.05c1.35 0 2.5.6 3.2 1.65.7-1.05 1.85-1.65 3.2-1.65 2.6 0 4.75 2.15 4.75 5.1 0 4.95-7.15 10.1-7.55 10.4Z"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth={filled ? 0 : 2.05}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function CommentIcon({ className }: IconProps) {
  return <img src={commentIconUrl} alt="" draggable={false} className={className} />;
}

export function SaveIcon({ className, filled = true }: IconProps) {
  return (
    <Svg className={className}>
      <path
        d="M6.15 2.9h11.7c.72 0 1.25.55 1.25 1.25v17.1l-7.1-3.9-7.1 3.9V4.15c0-.7.53-1.25 1.25-1.25Z"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth={filled ? 0 : 1.8}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function ShareIcon({ className }: IconProps) {
  return (
    <Svg className={className} viewBox="0 0 48 48">
      <path
        fill="currentColor"
        d="M5.2 29C6.4 22.5 11.1 17.6 18 16 20 15.5 22 15.2 24 15.2V7.7c0-2.7 3.1-3.9 5-2L43 19.1c1.7 1.7 1.7 3.9 0 5.6L29 38.2c-1.9 1.9-5 .6-5-2v-6.4c-6.8 0-12.4 3.2-16.5 8.8-1.5 2-3.8.6-3.3-1.7Z"
      />
    </Svg>
  );
}

export function SearchIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <circle cx="10.6" cy="10.6" r="6" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M15.2 15.2 20.2 20.2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </Svg>
  );
}

export function CreateIcon({ className, filled = true }: IconProps) {
  if (!filled) {
    return (
      <Svg className={className} viewBox="0 0 112 68">
        <rect x="8" y="10" width="80" height="48" rx="16" fill="none" stroke="#25F4EE" strokeWidth="5" />
        <rect x="24" y="10" width="80" height="48" rx="16" fill="none" stroke="#FE2C55" strokeWidth="5" />
        <path d="M56 24v20M46 34h20" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      </Svg>
    );
  }
  return (
    <Svg className={className} viewBox="0 0 112 68">
      <rect x="4" y="8" width="88" height="52" rx="18" fill="#25F4EE" />
      <rect x="20" y="8" width="88" height="52" rx="18" fill="#FE2C55" />
      <rect x="12" y="8" width="88" height="52" rx="18" fill="#FFFFFF" />
      <path d="M56 24v20M46 34h20" fill="none" stroke="#111111" strokeWidth="6.2" strokeLinecap="square" />
    </Svg>
  );
}

export function PlusIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M12 4v16M4 12h16" fill="none" stroke="currentColor" strokeWidth="2.7" strokeLinecap="round" />
    </Svg>
  );
}

export function PauseIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <rect x="6.2" y="4.2" width="3.6" height="15.6" rx="1.2" fill="currentColor" />
      <rect x="14.2" y="4.2" width="3.6" height="15.6" rx="1.2" fill="currentColor" />
    </Svg>
  );
}

export function PlayIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path fill="currentColor" d="M8.2 4.7v14.6c0 .75.82 1.2 1.45.8l10.4-7.3a.95.95 0 0 0 0-1.6L9.65 3.9c-.63-.4-1.45.05-1.45.8Z" />
    </Svg>
  );
}

export function PlaylistIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <rect x="3" y="5" width="12" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M17 8.5 21 7v9.2a2 2 0 1 1-1.4-1.9V9.2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </Svg>
  );
}

export function ChevronIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="m9 6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function PostsTabIcon({ className, caret = false }: IconProps & { caret?: boolean }) {
  return (
    <svg viewBox="0 0 32 24" className={className} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
        <rect x="1.2" y="2.2" width="6.2" height="8.2" rx="1" />
        <rect x="9.2" y="2.2" width="6.2" height="8.2" rx="1" />
        <rect x="17.2" y="2.2" width="6.2" height="8.2" rx="1" />
        <rect x="1.2" y="12.6" width="6.2" height="8.2" rx="1" />
        <rect x="9.2" y="12.6" width="6.2" height="8.2" rx="1" />
        <rect x="17.2" y="12.6" width="6.2" height="8.2" rx="1" />
      </g>
      {caret ? (
        <path d="M26.2 13.2 28.6 15.8 31 13.2" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      ) : null}
    </svg>
  );
}

export function LockTabIcon({ className }: IconProps) {
  return (
    <Svg className={className} viewBox="0 0 24 24">
      <rect x="5" y="10.2" width="14" height="10" rx="2" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <path d="M8.2 10.2V7.6a3.8 3.8 0 0 1 7.6 0v2.6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </Svg>
  );
}

export function RepostTabIcon({ className }: IconProps) {
  return (
    <Svg className={className} viewBox="0 0 24 24">
      <path d="M7 7.2h8.2l-1.8-1.9M17 16.8H8.8l1.8 1.9" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16.6 5.2A7.2 7.2 0 0 0 6.2 9.4M7.4 18.8A7.2 7.2 0 0 0 17.8 14.6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </Svg>
  );
}

export function BookmarkTabIcon({ className }: IconProps) {
  return (
    <Svg className={className} viewBox="0 0 24 24">
      <path d="M7 3.8h10c.7 0 1.2.5 1.2 1.2v15.2l-6.2-3.6-6.2 3.6V5c0-.7.5-1.2 1.2-1.2Z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </Svg>
  );
}

export function SmileTabIcon({ className }: IconProps) {
  return (
    <Svg className={className} viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="8.2" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="9" cy="10.2" r="0.9" fill="currentColor" />
      <circle cx="15" cy="10.2" r="0.9" fill="currentColor" />
      <path d="M8.6 13.6c.8 1.6 2 2.4 3.4 2.4s2.6-.8 3.4-2.4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </Svg>
  );
}

export function PencilIcon({ className }: IconProps) {
  return (
    <Svg className={className} viewBox="0 0 24 24">
      <path d="M14.2 4.6 19.4 9.8 8.6 20.6 3.2 21l.4-5.4L14.2 4.6Z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="m12.6 6.2 5.2 5.2" fill="none" stroke="currentColor" strokeWidth="1.7" />
    </Svg>
  );
}

export function MenuIcon({ className }: IconProps) {
  return (
    <Svg className={className} viewBox="0 0 24 24">
      <path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </Svg>
  );
}

export function StarCalendarIcon({ className }: IconProps) {
  return (
    <Svg className={className} viewBox="0 0 24 24">
      <rect x="3.4" y="3.4" width="17.2" height="17.2" rx="3.2" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <path d="m12 7.2 1.15 2.45 2.7.3-2.02 1.85.56 2.65L12 13.15 9.61 14.45l.56-2.65-2.02-1.85 2.7-.3L12 7.2Z" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </Svg>
  );
}

