import { site } from "@/lib/site";
const paths: Record<string, string> = {
  Instagram: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm5 5.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9ZM17.5 6v.01",
  LinkedIn: "M4 9v11M4 4.5v.01M9 20V9m0 5a4 4 0 0 1 4-4.5c3 0 4 2 4 4.5v6",
  YouTube: "M3 7.5A3 3 0 0 1 5.6 5C9 4.6 15 4.6 18.4 5A3 3 0 0 1 21 7.5c.4 3 .4 6 0 9a3 3 0 0 1-2.6 2.5c-3.4.4-9.4.4-12.8 0A3 3 0 0 1 3 16.5c-.4-3-.4-6 0-9ZM10 9l5 3-5 3Z",
};
export default function Social({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex gap-2 ${className}`}>
      {Object.entries(site.social).map(([name, href]) => (
        <li key={name}>
          <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`Soffit on ${name}`} className="grid h-11 w-11 place-items-center border border-current/25 transition-colors duration-300 hover:border-lamp hover:bg-lamp hover:text-dusk-950">
            <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={paths[name]} /></svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
