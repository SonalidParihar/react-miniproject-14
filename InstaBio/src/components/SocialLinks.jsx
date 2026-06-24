const icons = {
  Instagram: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="5" />
      <circle cx="12" cy="12" r="3.5" />
      <circle cx="17" cy="7" r="1" />
    </svg>
  ),
  LinkedIn: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6.5 9.5V19" />
      <path d="M10.5 19v-9.5" />
      <path d="M10.5 13.5c0-2.4 1.5-4 3.7-4 2.1 0 3.3 1.4 3.3 3.8V19" />
      <circle cx="6.5" cy="6" r="1.5" />
    </svg>
  ),
  GitHub: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M9 19c-4 1.2-4-2-5.5-2.5" />
      <path d="M15 22v-3.5c0-1 .3-1.7.8-2.2 2.8-.3 5.7-1.4 5.7-6.2 0-1.4-.5-2.6-1.3-3.5.1-.3.6-1.7-.1-3.5 0 0-1.1-.4-3.6 1.3A12.6 12.6 0 0 0 12 3.5c-1.5 0-3 .2-4.5.6C5 2.4 3.9 2.8 3.9 2.8c-.7 1.8-.2 3.2-.1 3.5A5 5 0 0 0 2.5 10c0 4.8 2.9 5.9 5.7 6.2.4.4.8 1.1.8 2.2V22" />
    </svg>
  ),
};

function SocialLinks({ links, theme = 'light' }) {
  const themeClass = theme === 'dark' ? 'social-links social-links-dark' : 'social-links social-links-light';

  return (
    <nav className={themeClass} aria-label="Social media links">
      {links.map((link) => (
        <a key={link.platform} href={link.url} target="_blank" rel="noreferrer" aria-label={link.platform}>
          {icons[link.platform]}
          <span>{link.platform}</span>
        </a>
      ))}
    </nav>
  );
}

export default SocialLinks;
