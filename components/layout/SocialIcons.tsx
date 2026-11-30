import { SITE } from "@/lib/site";

const paths = {
  facebook: "M14 8h3V4h-3c-2.8 0-4.5 1.7-4.5 4.6V11H7v4h2.5v9h4v-9h3l.5-4h-3.5V8.8c0-.5.3-.8.5-.8Z",
  instagram:
    "M12 7.4A4.6 4.6 0 1 0 12 16.6 4.6 4.6 0 0 0 12 7.4Zm0 7.6a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm5.9-7.8a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0ZM21 8.2c-.1-1.5-.4-2.8-1.5-3.8-1-1-2.3-1.4-3.8-1.5H8.3c-1.5.1-2.8.4-3.8 1.5-1 1-1.4 2.3-1.5 3.8v7.6c.1 1.5.4 2.8 1.5 3.8 1 1 2.3 1.4 3.8 1.5h7.4c1.5-.1 2.8-.4 3.8-1.5 1-1 1.4-2.3 1.5-3.8V8.2Zm-2.3 9.8c-.3.8-1 1.5-1.8 1.8-1.3.5-4.3.4-4.9.4s-3.6.1-4.9-.4c-.8-.3-1.5-1-1.8-1.8-.5-1.3-.4-4.3-.4-4.9s-.1-3.6.4-4.9c.3-.8 1-1.5 1.8-1.8C8.4 5.9 11.4 6 12 6s3.6-.1 4.9.4c.8.3 1.5 1 1.8 1.8.5 1.3.4 4.3.4 4.9s.1 3.6-.4 4.9Z",
  linkedin: "M6.9 8.8H3.3V21h3.6V8.8ZM5.1 3a2.1 2.1 0 1 0 0 4.2 2.1 2.1 0 0 0 0-4.2ZM21 14.3c0-3.3-.7-5.8-4.6-5.8-1.9 0-3.1 1-3.6 2V8.8H9.4V21H13v-6c0-1.6.3-3.2 2.3-3.2s2 1.9 2 3.3V21H21v-6.7Z",
  youtube:
    "M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.8 15V9l5.8 3-5.8 3Z",
  x: "M17.8 3h3.3l-7.2 8.2L22.4 21h-6.6l-5.2-6.8L4.6 21H1.3l7.7-8.8L.9 3h6.8l4.7 6.2L17.8 3Zm-1.2 16.1h1.8L6.7 4.8H4.8l11.8 14.3Z",
};

const labels: Record<keyof typeof paths, string> = {
  facebook: "Facebook",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  youtube: "YouTube",
  x: "X (Twitter)",
};

export function SocialIcons({ size = "size-10" }: { size?: string }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {(Object.keys(paths) as (keyof typeof paths)[]).map((k) => (
        <li key={k}>
          <a
            href={SITE.social[k]}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${SITE.name} on ${labels[k]}`}
            className={`grid ${size} place-items-center rounded-full border border-line text-muted transition-colors hover:border-brand hover:text-brand`}
          >
            <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
              <path d={paths[k]} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
