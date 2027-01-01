const P: Record<string, string> = {
  home: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z',
  review: 'M20 12a8 8 0 1 1-2.5-5.8M20 3v5h-5',
  glossary: 'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM9 9h6M9 13h6',
  progress: 'M5 20v-7M12 20V5M19 20v-11',
  settings: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 4.5v5M9 14.5v5',
  back: 'M15 5l-7 7 7 7',
  close: 'M6 6l12 12M18 6L6 18',
  check: 'M5 13l4.5 4.5L19 7',
  cross: 'M7 7l10 10M17 7L7 17',
  sound: 'M4 10v4h4l5 4V6L8 10zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11',
  stop: 'M7 7h10v10H7z',
  warn: 'M12 4l9 16H3zM12 10v4M12 17v.5',
  plomberie: 'M4 5h8a5 5 0 0 1 5 5v1M13 11h8v3h-8zM17 17c-2 2.6-2 4 0 4s2-1.4 0-4z',
  chauffage: 'M12 3c4 5 6 7 6 11a6 6 0 0 1-12 0c0-2 1-4 2.5-5 .5 1.5 1 2 2 2.5 0-3 0-5 1.5-8.5z',
  electricite: 'M13 3L5 14h6l-1 7 8-11h-6z',
  pac: 'M3 6h18v12H3zM15 12m-3.5 0a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0M6 9v6',
  ventilation: 'M12 12m-2 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0M12 10c-3-2-3-7 0-7s3 4 0 7M14 12c2-3 7-3 7 0s-4 3-7 0M12 14c3 2 3 7 0 7s-3-4 0-7M10 12c-2 3-7 3-7 0s4-3 7 0',
  bases: 'M4 17a8 8 0 0 1 16 0M2 17h20v3H2zM10 9V5h4v4',
  calc: 'M6 3h12v18H6zM9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01',
  target: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 12h.01',
  star: 'M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z',
  memo: 'M4 5h16v14H4zM4 10h16M4 14.5h16M10 5v14',
  search: 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 1 0 0-13M15.5 15.5L20 20',
  clim: 'M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M12 6l-2-2M12 6l2-2M12 18l-2 2M12 18l2 2',
};
export const Icon = ({ n }: { n: string }) => (
  <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d={P[n]} /></svg>
);
