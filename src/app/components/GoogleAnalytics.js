'use client';

import { useEffect } from 'react';
import { GA_TRACKING_ID, initGA, setupEngagementTracking } from '@/lib/analytics';

// initGA sends the first page view; GA4 Enhanced Measurement counts later
// in-app navigations, so sending them here too would double count.
export default function GoogleAnalytics() {
  useEffect(() => {
    if (!GA_TRACKING_ID) return;
    initGA();
    setupEngagementTracking();
  }, []);

  return null;
}
