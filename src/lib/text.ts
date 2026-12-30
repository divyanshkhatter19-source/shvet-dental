/** Keeps "X-ray" on one line. Input is our own copy, never visitor input. */
export const nb = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/X-rays?/g, '<span style="white-space:nowrap">$&</span>');
