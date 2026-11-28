'use client';

import { NewsCarouselBlock } from './JourneyAndNewsSection';

export default function Posters({ site, posters = [], lmsUrl }) {
  return <NewsCarouselBlock site={site} posters={posters} lmsUrl={lmsUrl} />;
}
