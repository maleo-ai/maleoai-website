'use client';

import { trackCTA } from '@/lib/analytics';

// An outside link whose clicks are counted, for use in server components
export default function TrackedLink({ cta, location, href, className, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" onClick={() => trackCTA(cta, location, { destination: href })} className={className}>
      {children}
    </a>
  );
}
