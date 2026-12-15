export function Arrow({ direction = "up-right" }: { direction?: "up-right" | "right" | "left" | "down" | "up" }) {
  return <svg className={`arrow ${direction}`} aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M3 12h17m-7-7 7 7-7 7" />
  </svg>;
}

export function Mark() {
  return <svg className="mark" aria-hidden="true" viewBox="0 0 84 32" fill="currentColor">
    <path d="M0 28 7 4h8l2 13L26 4h9l-7 24h-7l4-13-9 13h-4l-2-13-4 13z"/>
    <path d="M59 4H43c-9 0-14 13-4 15l7 1c2 .4 1 2.4-1 2.4H32L30.4 28H46c10 0 14-13 4-15l-7-1c-1.8-.3-1.3-2.4 1-2.4h13zM62 4h14l-4.5 16C70 25 67 28 61 28h-7l1.8-6h4.5c2.7 0 3.6-1.1 4.3-3.8L67 10h-7z"/>
    <circle cx="79" cy="24.5" r="3.7" fill="var(--accent)"/>
  </svg>;
}

export function Stripes() {
  return <svg aria-hidden="true" className="stripes" width="30" height="22" viewBox="0 0 30 22" fill="currentColor">
    <path d="M0 21 9 1h5L5 21zm8 0 9-20h5l-9 20zm8 0 9-20h5l-9 20z"/>
  </svg>;
}
