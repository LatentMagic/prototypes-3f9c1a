// PLAYGROUND (public-site): a design's own pages, kept in the URL as &at=<page>, so a link opens the page it was copied from and
// Back works. `const [at, open] = useSitePage('front');`
import React from 'react';

const read = (first) => new URLSearchParams(window.location.search).get('at') || first;
export const useSitePage = (first) => {
  const [at, setAt] = React.useState(() => read(first));
  React.useEffect(() => { const f = () => setAt(read(first)); window.addEventListener('popstate', f); return () => window.removeEventListener('popstate', f); }, [first]);
  const open = (page) => {
    const url = new URL(window.location.href);
    if (page === first) url.searchParams.delete('at'); else url.searchParams.set('at', page);
    window.history.pushState(window.history.state, '', url); setAt(page); window.scrollTo(0, 0);
  };
  return [at, open];
};
