export function Arrow({ direction = "out" }) {
  return (
    <svg className={`arrow arrow-${direction}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 12h16m-7-7 7 7-7 7" />
    </svg>
  );
}

export function Monogram() {
  return (
    <svg className="monogram" viewBox="0 0 48 30" fill="currentColor" aria-hidden="true">
      <path d="M1 1h24v5L10.5 22.5H25V29H0v-5L14.5 7.5H1zM27 1h21v6.5h-7V29h-7V7.5h-7z" />
    </svg>
  );
}

export function ThemeIcon({ dark }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {dark ? (
        <>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5" />
        </>
      ) : (
        <path d="M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z" />
      )}
    </svg>
  );
}

export function SocialIcon({ name }) {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      {name === "Email" && (
        <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="4.5" width="20" height="15" rx="2.5" />
          <path d="m3 6 9 7 9-7" />
        </g>
      )}
      {name === "GitHub" && (
        <path d="M12 .6a11.7 11.7 0 0 0-3.7 22.8c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.7.4-1.2.7-1.5-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.2-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.7 1.6.3 2.8.2 3.1.8.8 1.2 1.9 1.2 3.2 0 4.5-2.7 5.5-5.3 5.8.4.4.8 1.1.8 2.2v3.1c0 .3.2.7.8.6A11.7 11.7 0 0 0 12 .6Z" />
      )}
      {name === "LinkedIn" && (
        <path fillRule="evenodd" d="M3.2 1.5h17.6c1 0 1.7.7 1.7 1.7v17.6c0 1-.7 1.7-1.7 1.7H3.2c-1 0-1.7-.7-1.7-1.7V3.2c0-1 .7-1.7 1.7-1.7ZM5 9h3v10H5zm1.5-5a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 1 0 0-3.6ZM10 9h3v1.4c.5-.9 1.6-1.7 3.1-1.7 3.1 0 3.7 2.1 3.7 4.8V19h-3.1v-5c0-1.2 0-2.6-1.7-2.6s-1.9 1.3-1.9 2.6v5H10z" />
      )}
    </svg>
  );
}
