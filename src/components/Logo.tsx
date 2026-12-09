import { Bell, Waves } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="group inline-flex items-center gap-3" aria-label="దైవనాదం home">
      <span className="relative grid h-11 w-11 place-items-center rounded-full border border-gold/50 bg-maroon text-gold shadow-md dark:bg-gold dark:text-maroon">
        <Bell size={21} strokeWidth={1.7} aria-hidden="true" />
        <Waves className="absolute -bottom-1" size={16} strokeWidth={1.5} aria-hidden="true" />
      </span>
      {!compact && <span className="leading-none"><strong className="telugu block text-xl text-maroon dark:text-ivory">దైవనాదం</strong><small className="mt-1 block font-serif text-[10px] font-semibold tracking-[.18em] text-brown/60 dark:text-gold">DAIVA NAADAM</small></span>}
    </Link>
  );
}
